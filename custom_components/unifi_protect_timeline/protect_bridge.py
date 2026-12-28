"""Bridge between Home Assistant, uiprotect, and timeline APIs."""

from __future__ import annotations

import asyncio
from collections import OrderedDict
from datetime import datetime, timezone
import inspect
import logging
import time
from typing import Any

from .const import (
    CONF_HOST,
    CONF_MODE,
    CONF_PASSWORD,
    CONF_PORT,
    CONF_THUMBNAIL_CACHE_SIZE,
    CONF_USERNAME,
    CONF_VERIFY_SSL,
    DEFAULT_PORT,
    DEFAULT_THUMBNAIL_CACHE_SIZE,
    DEFAULT_THUMBNAIL_CACHE_TTL,
    DEFAULT_VERIFY_SSL,
    DEFAULT_VIDEO_CACHE_ENTRIES,
    DEFAULT_VIDEO_CACHE_MAX_BYTES,
    DEFAULT_VIDEO_CACHE_TTL,
    MAX_TIMELAPSE_FPS,
    MAX_TIMELAPSE_WINDOW_MS,
    MAX_VIDEO_WINDOW_MS,
    MIN_TIMELAPSE_FPS,
    MODE_AUTO_REUSE,
    MODE_DIRECT_NVR,
    SMART_DETECT_TYPES,
    UNIFIPROTECT_DOMAIN,
)

_LOGGER = logging.getLogger(__name__)


def _to_epoch_ms(value: Any) -> int | None:
    """Convert a datetime, int, or float timestamp to epoch milliseconds."""
    if value is None:
        return None
    if isinstance(value, datetime):
        dt = value if value.tzinfo is not None else value.replace(tzinfo=timezone.utc)
        return int(dt.timestamp() * 1000)
    if isinstance(value, (int, float)):
        # Heuristic: values below 10^11 are seconds; larger are already milliseconds.
        return int(value * 1000) if abs(value) < 100_000_000_000 else int(value)
    return None


def _enum_str(value: Any) -> str:
    """Convert an Enum or string-like value to lowercase/canonical string."""
    if value is None:
        return ""
    raw = getattr(value, "value", value)
    return str(raw)


DEFAULT_PROTECT_EVENT_TYPE_NAMES = (
    "ring",
    "motion",
    "smartDetectZone",
    "smartDetectLine",
    "smartAudioDetect",
)


def _normalize_mac(value: Any) -> str:
    """Normalize a MAC address to lowercase hex without separators."""
    if not value:
        return ""
    return str(value).lower().replace(":", "").replace("-", "").strip()


def _event_field(event: Any, *keys: str, default: Any = None) -> Any:
    """Read a field from either a raw Protect event dict or a model object."""
    if isinstance(event, dict):
        for key in keys:
            if key in event and event[key] is not None:
                return event[key]
        return default
    for key in keys:
        val = getattr(event, key, None)
        if val is not None:
            return val
    return default


def _get_default_protect_event_types() -> list[Any] | None:
    """Return uiprotect EventType enum values for timeline queries when available."""
    try:
        from uiprotect.data import EventType  # type: ignore[import-not-found]
    except ImportError:
        return None
    types: list[Any] = []
    for raw in DEFAULT_PROTECT_EVENT_TYPE_NAMES:
        try:
            types.append(EventType(raw))
        except ValueError:
            continue
    return types or None


def _normalize_detect_type(raw: str) -> str:
    """Normalize UniFi Protect detection type names to frontend canonical tokens."""
    cleaned = raw.strip()
    if not cleaned:
        return ""
    lowered = cleaned.lower()
    mapping = {
        "licenseplate": "license_plate",
        "license_plate": "license_plate",
        "smartdetectzone": "motion",
        "smartdetectline": "motion",
        "smartaudiodetect": "audio",
        "alrmspeak": "audio",
        "alrmbark": "audio",
        "alrmbabycry": "audio",
        "alrmcaralarm": "audio",
        "alrmcarhorn": "audio",
        "alrmsiren": "audio",
        "alrmglassbreak": "audio",
        "alrmsmoke": "audio",
        "alrmcmonx": "audio",
        "alrmsmokecmonx": "audio",
        "alrmco": "audio",
        "alrmburglar": "audio",
        "speak": "audio",
        "bark": "audio",
        "babycry": "audio",
        "caralarm": "audio",
        "carhorn": "audio",
        "siren": "audio",
        "glassbreak": "audio",
        "smoke": "audio",
        "cmonx": "audio",
        "smokecmonx": "audio",
    }
    if lowered in mapping:
        return mapping[lowered]
    if lowered.startswith("alrm"):
        return "audio"
    return lowered


class ThumbnailLRUCache:
    """Bounded in-memory LRU + TTL cache for event thumbnail bytes."""

    def __init__(
        self,
        max_entries: int = DEFAULT_THUMBNAIL_CACHE_SIZE,
        ttl_seconds: int = DEFAULT_THUMBNAIL_CACHE_TTL,
    ) -> None:
        self._max_entries = max(1, int(max_entries))
        self._ttl_seconds = max(1, int(ttl_seconds))
        self._entries: OrderedDict[str, tuple[float, bytes]] = OrderedDict()

    def get(self, key: str) -> bytes | None:
        """Return cached bytes if present and unexpired, refreshing LRU order."""
        item = self._entries.get(key)
        if item is None:
            return None
        expires_at, data = item
        if time.monotonic() > expires_at:
            self._entries.pop(key, None)
            return None
        self._entries.move_to_end(key)
        return data

    def set(self, key: str, data: bytes) -> None:
        """Insert or update a cached thumbnail and evict oldest if over capacity."""
        if not data:
            return
        expires_at = time.monotonic() + self._ttl_seconds
        self._entries[key] = (expires_at, data)
        self._entries.move_to_end(key)
        while len(self._entries) > self._max_entries:
            self._entries.popitem(last=False)

    def clear(self) -> None:
        """Clear all cached entries."""
        self._entries.clear()


class VideoChunkLRUCache:
    """Bounded in-memory LRU + byte-budget + TTL cache for exported MP4 chunks."""

    def __init__(
        self,
        max_entries: int = DEFAULT_VIDEO_CACHE_ENTRIES,
        max_bytes: int = DEFAULT_VIDEO_CACHE_MAX_BYTES,
        ttl_seconds: int = DEFAULT_VIDEO_CACHE_TTL,
    ) -> None:
        self._max_entries = max(1, int(max_entries))
        self._max_bytes = max(1, int(max_bytes))
        self._ttl_seconds = max(1, int(ttl_seconds))
        self._entries: OrderedDict[str, tuple[float, bytes]] = OrderedDict()
        self._total_bytes = 0

    def get(self, key: str) -> bytes | None:
        """Return cached MP4 bytes if present and unexpired, refreshing LRU order."""
        item = self._entries.get(key)
        if item is None:
            return None
        expires_at, data = item
        if time.monotonic() > expires_at:
            self._entries.pop(key, None)
            self._total_bytes = max(0, self._total_bytes - len(data))
            return None
        self._entries.move_to_end(key)
        return data

    def set(self, key: str, data: bytes) -> None:
        """Insert or update a cached MP4 chunk, evicting oldest entries to fit budget."""
        size = len(data)
        if size == 0 or size > self._max_bytes:
            return
        old = self._entries.pop(key, None)
        if old is not None:
            self._total_bytes = max(0, self._total_bytes - len(old[1]))

        expires_at = time.monotonic() + self._ttl_seconds
        self._entries[key] = (expires_at, data)
        self._total_bytes += size
        self._entries.move_to_end(key)

        while (
            len(self._entries) > self._max_entries
            or self._total_bytes > self._max_bytes
        ):
            _, (_, evicted) = self._entries.popitem(last=False)
            self._total_bytes = max(0, self._total_bytes - len(evicted))

    def clear(self) -> None:
        """Clear all cached MP4 chunks."""
        self._entries.clear()
        self._total_bytes = 0


class ProtectBridge:
    """Unified access to UniFi Protect clients, cameras, events, video, and thumbnails."""

    def __init__(self, hass: Any, entry: Any) -> None:
        self.hass = hass
        self.entry = entry
        data = getattr(entry, "data", {}) or {}
        options = getattr(entry, "options", {}) or {}
        self.mode: str = data.get(CONF_MODE, MODE_AUTO_REUSE)
        cache_size = options.get(
            CONF_THUMBNAIL_CACHE_SIZE, DEFAULT_THUMBNAIL_CACHE_SIZE
        )
        self._thumbnail_cache = ThumbnailLRUCache(max_entries=cache_size)
        self._video_cache = VideoChunkLRUCache()
        self._inflight_video: dict[str, asyncio.Future[bytes | None]] = {}
        self._direct_client: Any = None
        self._camera_to_client: dict[str, Any] = {}
        self._entity_to_camera: dict[str, str] = {}

    async def async_setup(self) -> None:
        """Initialize direct NVR connection when configured in direct_nvr mode."""
        if self.mode != MODE_DIRECT_NVR:
            return
        try:
            from uiprotect import ProtectApiClient  # type: ignore[import-not-found]
        except ImportError as err:
            raise RuntimeError("uiprotect package is not installed") from err

        data = getattr(self.entry, "data", {}) or {}
        client = ProtectApiClient(
            host=data[CONF_HOST],
            port=int(data.get(CONF_PORT, DEFAULT_PORT)),
            username=data[CONF_USERNAME],
            password=data[CONF_PASSWORD],
            verify_ssl=bool(data.get(CONF_VERIFY_SSL, DEFAULT_VERIFY_SSL)),
        )
        await client.update()
        self._direct_client = client

    async def async_close(self) -> None:
        """Release resources on integration unload."""
        self._thumbnail_cache.clear()
        self._video_cache.clear()
        self._inflight_video.clear()
        if self._direct_client is not None:
            close_session = getattr(self._direct_client, "close_session", None)
            if callable(close_session):
                result = close_session()
                if inspect.isawaitable(result):
                    await result
            self._direct_client = None

    def get_clients(self) -> list[Any]:
        """Return active ProtectApiClient instances."""
        if self.mode == MODE_DIRECT_NVR:
            return [self._direct_client] if self._direct_client is not None else []

        clients: list[Any] = []
        config_entries = getattr(self.hass, "config_entries", None)
        if config_entries is None:
            return clients

        domain_data = getattr(self.hass, "data", {}).get(UNIFIPROTECT_DOMAIN, {})
        for protect_entry in config_entries.async_entries(UNIFIPROTECT_DOMAIN):
            runtime_data = getattr(protect_entry, "runtime_data", None)
            if runtime_data is None and isinstance(domain_data, dict):
                runtime_data = domain_data.get(getattr(protect_entry, "entry_id", None))
            api = getattr(runtime_data, "api", None)
            if api is not None:
                clients.append(api)
        return clients

    def _get_registries(self) -> tuple[Any, Any]:
        """Return (entity_registry, device_registry) safely even in test stubs."""
        try:
            from homeassistant.helpers import device_registry as dr
            from homeassistant.helpers import entity_registry as er

            return er.async_get(self.hass), dr.async_get(self.hass)
        except Exception:
            return None, None

    def _collect_registry_devices(self, dev_reg: Any) -> list[Any]:
        """Collect DeviceRegistry entries without deprecated mapping access."""
        if dev_reg is None:
            return []

        config_entries = getattr(self.hass, "config_entries", None)
        if config_entries is not None:
            try:
                from homeassistant.helpers import device_registry as dr

                entries_for_config = getattr(
                    dr, "async_entries_for_config_entry", None
                )
            except Exception:
                entries_for_config = None

            if callable(entries_for_config):
                scoped: list[Any] = []
                seen_ids: set[str] = set()
                for protect_entry in config_entries.async_entries(UNIFIPROTECT_DOMAIN):
                    entry_id = getattr(protect_entry, "entry_id", None)
                    if not entry_id:
                        continue
                    for device in entries_for_config(dev_reg, entry_id) or ():
                        dev_id = getattr(device, "id", None)
                        if dev_id is not None and dev_id in seen_ids:
                            continue
                        if dev_id is not None:
                            seen_ids.add(dev_id)
                        scoped.append(device)
                if scoped:
                    return scoped

        devices_container = getattr(dev_reg, "devices", None)
        if devices_container is None:
            return []
        if isinstance(devices_container, dict):
            return list(devices_container.values())

        # HA 2026.9+ yields DeviceEntry directly on iteration (avoiding deprecated
        # .values()), while older HA yields device_id strings resolvable via async_get.
        devices: list[Any] = []
        async_get = getattr(dev_reg, "async_get", None)
        for item in devices_container:
            if isinstance(item, str):
                if callable(async_get):
                    resolved = async_get(item)
                    if resolved is not None:
                        devices.append(resolved)
            else:
                devices.append(item)
        return devices

    def _collect_camera_entities(self, ent_reg: Any) -> list[Any]:
        """Collect camera.* EntityRegistry entries."""
        if ent_reg is None:
            return []
        entities_container = getattr(ent_reg, "entities", None)
        if entities_container is None:
            return []
        raw_entities = (
            entities_container.values()
            if hasattr(entities_container, "values")
            else entities_container
        )
        return [
            entity
            for entity in raw_entities
            if getattr(entity, "domain", None) == "camera"
        ]

    def _match_ha_camera_entities(
        self,
        cam_id: str,
        cam: Any,
        ent_reg: Any,
        dev_reg: Any,
        *,
        devices: list[Any] | None = None,
        camera_entities: list[Any] | None = None,
    ) -> list[str]:
        """Find HA camera.* entity IDs belonging to a UniFi Protect camera."""
        if ent_reg is None and camera_entities is None:
            return []

        cam_mac = _normalize_mac(getattr(cam, "mac", ""))
        matching_device_ids: set[str] = set()
        reg_devices = (
            devices if devices is not None else self._collect_registry_devices(dev_reg)
        )
        for device in reg_devices:
            dev_matched = False
            for raw_ident in getattr(device, "identifiers", ()) or ():
                if not isinstance(raw_ident, (tuple, list)) or len(raw_ident) < 2:
                    continue
                domain, ident = raw_ident[0], raw_ident[1]
                ident_str = str(ident)
                if domain == UNIFIPROTECT_DOMAIN and (
                    ident_str == cam_id
                    or ident_str.endswith(f"_{cam_id}")
                    or (cam_mac and _normalize_mac(ident_str) == cam_mac)
                ):
                    dev_matched = True
                    break
            if not dev_matched and cam_mac:
                for raw_conn in getattr(device, "connections", ()) or ():
                    if not isinstance(raw_conn, (tuple, list)) or len(raw_conn) < 2:
                        continue
                    conn_type, conn_val = raw_conn[0], raw_conn[1]
                    if (
                        str(conn_type).lower() == "mac"
                        and _normalize_mac(conn_val) == cam_mac
                    ):
                        dev_matched = True
                        break
            if dev_matched:
                matching_device_ids.add(device.id)

        candidates: list[tuple[int, str]] = []
        reg_entities = (
            camera_entities
            if camera_entities is not None
            else self._collect_camera_entities(ent_reg)
        )
        for entity in reg_entities:
            if getattr(entity, "domain", None) != "camera":
                continue
            unique_id = str(getattr(entity, "unique_id", "") or "")
            entity_id = str(getattr(entity, "entity_id", "") or "")
            device_id = getattr(entity, "device_id", None)
            uid_prefix = unique_id.split("_", 1)[0]

            matched = (
                (device_id is not None and device_id in matching_device_ids)
                or unique_id == cam_id
                or unique_id.startswith(f"{cam_id}_")
                or (cam_mac and _normalize_mac(uid_prefix) == cam_mac)
            )
            if not matched:
                continue

            # Prioritize primary high-res stream entity over package/low/insecure variants.
            uid_lower = unique_id.lower()
            eid_lower = entity_id.lower()
            rank = 0
            if "insecure" in uid_lower or "insecure" in eid_lower:
                rank += 50
            if "package" in uid_lower or "package" in eid_lower:
                rank += 40
            if "low" in uid_lower or "low" in eid_lower:
                rank += 20
            if "medium" in uid_lower or "medium" in eid_lower:
                rank += 10
            if "high" in uid_lower or "high" in eid_lower or uid_lower.endswith("_0"):
                rank -= 5
            candidates.append((rank, entity_id))

        candidates.sort(key=lambda item: (item[0], item[1]))
        return [eid for _, eid in candidates]

    def _extract_channels(self, cam: Any) -> tuple[list[dict[str, Any]], int, int]:
        """Extract channel metadata and determine high and scrub channel indices."""
        raw_channels = getattr(cam, "channels", None) or []
        channels: list[dict[str, Any]] = []
        for idx, ch in enumerate(raw_channels):
            ch_id = int(getattr(ch, "id", idx))
            name = str(getattr(ch, "name", f"Channel {ch_id}"))
            width = int(getattr(ch, "width", 0) or 0)
            height = int(getattr(ch, "height", 0) or 0)
            fps = int(getattr(ch, "fps", 0) or 0)
            enabled = bool(getattr(ch, "enabled", True))
            channels.append(
                {
                    "id": ch_id,
                    "name": name,
                    "width": width,
                    "height": height,
                    "fps": fps,
                    "enabled": enabled,
                }
            )

        enabled_non_pkg = [
            ch
            for ch in channels
            if ch["enabled"] and "package" not in ch["name"].lower()
        ]
        pool = enabled_non_pkg or [ch for ch in channels if ch["enabled"]] or channels

        if not pool:
            return channels, 0, 0

        high_ch = min(pool, key=lambda c: c["id"])["id"]

        # Scrub channel prefers the lowest-resolution enabled non-package channel
        # (falling back to highest channel id if resolution metadata is absent).
        with_res = [ch for ch in pool if ch["width"] > 0 and ch["height"] > 0]
        if with_res:
            scrub_ch = min(
                with_res,
                key=lambda c: (c["width"] * c["height"], -c["id"]),
            )["id"]
        else:
            scrub_ch = max(pool, key=lambda c: c["id"])["id"]

        return channels, high_ch, scrub_ch

    def _extract_smart_detect_types(self, cam: Any) -> list[str]:
        """Extract supported smart detection types for a camera."""
        feature_flags = getattr(cam, "feature_flags", None)
        raw_types = getattr(feature_flags, "smart_detect_types", None)
        if not raw_types:
            raw_types = getattr(cam, "smart_detect_types", None) or []
        result: list[str] = []
        for item in raw_types:
            norm = _normalize_detect_type(_enum_str(item))
            if norm and norm not in result:
                result.append(norm)
        return result

    async def async_get_cameras(self) -> list[dict[str, Any]]:
        """Return camera descriptors mapped to HA entity IDs."""
        ent_reg, dev_reg = self._get_registries()
        reg_devices = self._collect_registry_devices(dev_reg)
        camera_entities = self._collect_camera_entities(ent_reg)
        cameras: list[dict[str, Any]] = []
        self._camera_to_client.clear()
        self._entity_to_camera.clear()

        for client in self.get_clients():
            bootstrap = getattr(client, "bootstrap", None)
            raw_cameras = getattr(bootstrap, "cameras", None) or {}
            nvr = getattr(bootstrap, "nvr", None)
            nvr_earliest = _to_epoch_ms(
                getattr(nvr, "recording_retention_duration_ms", None)
            )
            _ = nvr_earliest  # retention duration differs from earliest timestamp

            for cam_id, cam in raw_cameras.items():
                cid = str(getattr(cam, "id", cam_id))
                self._camera_to_client[cid] = client
                ha_entities = self._match_ha_camera_entities(
                    cid,
                    cam,
                    ent_reg,
                    dev_reg,
                    devices=reg_devices,
                    camera_entities=camera_entities,
                )
                primary_entity = ha_entities[0] if ha_entities else None
                for eid in ha_entities:
                    self._entity_to_camera[eid] = cid

                channels, high_ch, scrub_ch = self._extract_channels(cam)
                stats = getattr(cam, "stats", None)
                video_stats = getattr(stats, "video", None)
                earliest_ms = _to_epoch_ms(
                    getattr(video_stats, "recording_start", None)
                    or getattr(cam, "recording_start", None)
                )

                cameras.append(
                    {
                        "camera_id": cid,
                        "entity_id": primary_entity,
                        "entity_ids": ha_entities,
                        "name": str(getattr(cam, "name", cid)),
                        "model": str(getattr(cam, "type", "") or ""),
                        "is_connected": bool(getattr(cam, "is_connected", True)),
                        "is_recording": bool(getattr(cam, "is_recording", True)),
                        "smart_detect_types": self._extract_smart_detect_types(cam),
                        "channels": channels,
                        "high_channel": high_ch,
                        "scrub_channel": scrub_ch,
                        "earliest_recording": earliest_ms,
                    }
                )

        return cameras

    async def _resolve_client_for_camera(self, camera_or_entity_id: str) -> tuple[Any, str] | tuple[None, str]:
        """Resolve (ProtectApiClient, protect_camera_id) from a camera_id or entity_id."""
        if not self._camera_to_client:
            await self.async_get_cameras()

        cam_id = self._entity_to_camera.get(camera_or_entity_id, camera_or_entity_id)
        client = self._camera_to_client.get(cam_id)
        if client is not None:
            return client, cam_id

        # Refresh once in case cameras or entries were loaded after setup.
        await self.async_get_cameras()
        cam_id = self._entity_to_camera.get(camera_or_entity_id, camera_or_entity_id)
        return self._camera_to_client.get(cam_id), cam_id

    async def async_get_status(self, version: str) -> dict[str, Any]:
        """Return integration status payload for WS status probe."""
        cameras = await self.async_get_cameras()
        smart_types: list[str] = []
        earliest: int | None = None
        for cam in cameras:
            for st in cam["smart_detect_types"]:
                if st not in smart_types:
                    smart_types.append(st)
            cam_earliest = cam.get("earliest_recording")
            if cam_earliest is not None and (earliest is None or cam_earliest < earliest):
                earliest = cam_earliest

        if not smart_types:
            smart_types = [_normalize_detect_type(t) for t in SMART_DETECT_TYPES[:6]]

        return {
            "version": version,
            "mode": self.mode,
            "connected": len(self.get_clients()) > 0,
            "cameras": cameras,
            "supported_smart_detect_types": smart_types,
            "earliest_recording": earliest,
        }

    async def _fetch_client_events(
        self, client: Any, start_dt: datetime, end_dt: datetime
    ) -> list[Any]:
        """Fetch raw or model events from a ProtectApiClient instance."""
        if getattr(client, "is_public_only", False):
            _LOGGER.warning(
                "UniFi Protect client is configured in API-key-only mode; "
                "historical events require a local Protect user."
            )
            return []

        get_events_raw = getattr(client, "get_events_raw", None)
        if callable(get_events_raw):
            event_types = _get_default_protect_event_types()
            if event_types:
                try:
                    return list(
                        await get_events_raw(
                            start=start_dt,
                            end=end_dt,
                            types=event_types,
                        )
                        or []
                    )
                except TypeError:
                    # Fallback for custom/mock clients that do not accept `types`.
                    pass
            return list(await get_events_raw(start=start_dt, end=end_dt) or [])

        get_events = getattr(client, "get_events", None)
        if callable(get_events):
            return list(await get_events(start=start_dt, end=end_dt) or [])

        _LOGGER.warning(
            "UniFi Protect client %s exposes neither get_events_raw nor get_events",
            type(client).__name__,
        )
        return []

    async def async_get_events(
        self,
        start_ms: int,
        end_ms: int,
        camera_ids: list[str] | None = None,
        types: list[str] | None = None,
    ) -> list[dict[str, Any]]:
        """Query and normalize Protect events across active clients."""
        cameras = await self.async_get_cameras()
        cam_entity_map = {c["camera_id"]: c["entity_id"] for c in cameras}

        target_cam_ids: set[str] | None = None
        if camera_ids:
            target_cam_ids = {
                self._entity_to_camera.get(cid, cid) for cid in camera_ids
            }

        target_types: set[str] | None = None
        if types:
            target_types = {_normalize_detect_type(t) for t in types}

        start_dt = datetime.fromtimestamp(start_ms / 1000.0, tz=timezone.utc)
        end_dt = datetime.fromtimestamp(end_ms / 1000.0, tz=timezone.utc)

        normalized: list[dict[str, Any]] = []
        seen_ids: set[str] = set()

        for client in self.get_clients():
            try:
                raw_events = await self._fetch_client_events(client, start_dt, end_dt)
            except Exception as err:
                _LOGGER.warning("Failed to fetch UniFi Protect events: %s", err)
                continue

            for event in raw_events or []:
                ev_id = str(_event_field(event, "id", default="") or "")
                if not ev_id or ev_id in seen_ids:
                    continue

                ev_cam_id = str(
                    _event_field(event, "camera_id", "camera", "cameraId", default="")
                    or ""
                )
                if not ev_cam_id:
                    continue
                if target_cam_ids is not None and ev_cam_id not in target_cam_ids:
                    continue

                ev_type = _normalize_detect_type(
                    _enum_str(_event_field(event, "type", default=""))
                )
                raw_smart_types = (
                    _event_field(
                        event,
                        "smart_detect_types",
                        "smartDetectTypes",
                        default=[],
                    )
                    or []
                )
                smart_types = [
                    _normalize_detect_type(_enum_str(st)) for st in raw_smart_types
                ]
                smart_types = [st for st in smart_types if st]

                if target_types is not None:
                    event_tokens = {ev_type, *smart_types}
                    if not (event_tokens & target_types):
                        continue

                ev_start = _to_epoch_ms(_event_field(event, "start"))
                if ev_start is None:
                    continue
                ev_end = _to_epoch_ms(_event_field(event, "end")) or (ev_start + 5000)
                if ev_end < ev_start:
                    ev_end = ev_start

                thumb_raw = _event_field(event, "thumbnail")
                thumbnail_id = str(thumb_raw) if thumb_raw else ev_id
                score_raw = _event_field(event, "score")

                seen_ids.add(ev_id)
                normalized.append(
                    {
                        "id": ev_id,
                        "camera_id": ev_cam_id,
                        "entity_id": cam_entity_map.get(ev_cam_id),
                        "type": ev_type or "motion",
                        "smart_detect_types": smart_types,
                        "start": ev_start,
                        "end": ev_end,
                        "score": int(score_raw) if score_raw is not None else None,
                        "thumbnail_id": thumbnail_id,
                    }
                )

        normalized.sort(key=lambda item: item["start"])
        return normalized

    async def async_get_video(
        self,
        camera_or_entity_id: str,
        start_ms: int,
        end_ms: int,
        channel: int = 0,
        fps: int | None = None,
    ) -> bytes | None:
        """Fetch an MP4 clip (or timelapse scrub track) with caching and coalescing."""
        client, cam_id = await self._resolve_client_for_camera(camera_or_entity_id)
        if client is None:
            return None

        fps_val: int | None = None
        if fps is not None:
            fps_val = max(MIN_TIMELAPSE_FPS, min(MAX_TIMELAPSE_FPS, int(fps)))

        now_ms = int(time.time() * 1000)
        max_window = (
            MAX_TIMELAPSE_WINDOW_MS if fps_val is not None else MAX_VIDEO_WINDOW_MS
        )
        clamped_start = max(0, int(start_ms))
        clamped_end = min(
            int(end_ms),
            now_ms,
            clamped_start + max_window,
        )
        if clamped_end <= clamped_start:
            return None

        channel_int = int(channel)
        cache_key = (
            f"{cam_id}:{clamped_start}:{clamped_end}:{channel_int}:{fps_val or 0}"
        )

        cached = self._video_cache.get(cache_key)
        if cached is not None:
            return cached

        existing = self._inflight_video.get(cache_key)
        if existing is not None:
            return await asyncio.shield(existing)

        loop = asyncio.get_running_loop()
        future: asyncio.Future[bytes | None] = loop.create_future()
        self._inflight_video[cache_key] = future

        start_dt = datetime.fromtimestamp(clamped_start / 1000.0, tz=timezone.utc)
        end_dt = datetime.fromtimestamp(clamped_end / 1000.0, tz=timezone.utc)

        data: bytes | None = None
        try:
            if fps_val is not None:
                try:
                    data = await client.get_camera_video(
                        cam_id,
                        start=start_dt,
                        end=end_dt,
                        channel_index=channel_int,
                        fps=fps_val,
                    )
                except TypeError:
                    # Fallback for clients/mocks that do not accept `fps`.
                    data = None
            else:
                data = await client.get_camera_video(
                    cam_id,
                    start=start_dt,
                    end=end_dt,
                    channel_index=channel_int,
                )

            result = data if data else None
            if result is not None:
                self._video_cache.set(cache_key, result)
            if not future.done():
                future.set_result(result)
            return result
        except (asyncio.CancelledError, KeyboardInterrupt):
            if not future.done():
                future.set_result(None)
            raise
        except Exception as err:
            _LOGGER.debug(
                "No video available for camera %s [%s..%s] ch=%s fps=%s: %s",
                cam_id,
                clamped_start,
                clamped_end,
                channel_int,
                fps_val,
                err,
            )
            if not future.done():
                future.set_result(None)
            return None
        finally:
            self._inflight_video.pop(cache_key, None)

    async def async_get_thumbnail(
        self,
        thumbnail_id: str,
        width: int = 320,
        height: int = 180,
    ) -> bytes | None:
        """Fetch an event thumbnail JPEG with bounded LRU caching."""
        if not thumbnail_id:
            return None

        cache_key = f"{thumbnail_id}:{width}x{height}"
        cached = self._thumbnail_cache.get(cache_key)
        if cached is not None:
            return cached

        clients = self.get_clients()
        if not clients:
            return None

        for client in clients:
            try:
                data = await client.get_event_thumbnail(
                    thumbnail_id, width=width, height=height
                )
                if data:
                    self._thumbnail_cache.set(cache_key, data)
                    return data
            except (asyncio.CancelledError, KeyboardInterrupt):
                raise
            except Exception as err:
                _LOGGER.debug(
                    "Thumbnail %s unavailable from client: %s", thumbnail_id, err
                )
                continue
        return None
