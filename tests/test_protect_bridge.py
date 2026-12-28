"""Unit tests for ProtectBridge and ThumbnailLRUCache."""

from __future__ import annotations

import asyncio
from dataclasses import dataclass, field
from datetime import datetime, timezone
import time
import unittest
from unittest.mock import AsyncMock

from tests.ha_stubs import install_stubs

install_stubs()

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers import device_registry as dr, entity_registry as er

from custom_components.unifi_protect_timeline.const import (
    CONF_MODE,
    MODE_AUTO_REUSE,
    UNIFIPROTECT_DOMAIN,
)
from custom_components.unifi_protect_timeline.protect_bridge import (
    ProtectBridge,
    ThumbnailLRUCache,
    VideoChunkLRUCache,
)


@dataclass
class FakeChannel:
    id: int
    name: str
    width: int
    height: int
    fps: int = 24
    enabled: bool = True


@dataclass
class FakeFeatureFlags:
    smart_detect_types: list[str] = field(default_factory=lambda: ["person", "vehicle"])


@dataclass
class FakeCamera:
    id: str
    name: str
    mac: str = "aa:bb:cc:dd:ee:01"
    type: str = "UVC G5 Bullet"
    is_connected: bool = True
    is_recording: bool = True
    channels: list[FakeChannel] = field(
        default_factory=lambda: [
            FakeChannel(0, "High", 2688, 1512, 30, True),
            FakeChannel(1, "Medium", 1280, 720, 24, True),
            FakeChannel(2, "Low", 640, 360, 15, True),
            FakeChannel(3, "Package Camera", 1600, 1200, 2, True),
        ]
    )
    feature_flags: FakeFeatureFlags = field(default_factory=FakeFeatureFlags)


@dataclass
class FakeEvent:
    id: str
    camera_id: str
    type: str
    start: datetime
    end: datetime | None = None
    smart_detect_types: list[str] = field(default_factory=list)
    score: int | None = 85
    thumbnail: str | None = None


class FakeBootstrap:
    def __init__(self, cameras: dict[str, FakeCamera]) -> None:
        self.cameras = cameras
        self.nvr = None


class FakeProtectApi:
    def __init__(self, cameras: dict[str, FakeCamera]) -> None:
        self.bootstrap = FakeBootstrap(cameras)
        self.get_events = AsyncMock(return_value=[])
        self.get_camera_video = AsyncMock(return_value=b"mp4bytes")
        self.get_event_thumbnail = AsyncMock(return_value=b"jpegbytes")


class TestThumbnailLRUCache(unittest.TestCase):
    def test_lru_eviction_and_hit(self) -> None:
        cache = ThumbnailLRUCache(max_entries=2, ttl_seconds=60)
        cache.set("a", b"1")
        cache.set("b", b"2")
        self.assertEqual(cache.get("a"), b"1")  # refreshes 'a'
        cache.set("c", b"3")  # should evict 'b'
        self.assertIsNone(cache.get("b"))
        self.assertEqual(cache.get("a"), b"1")
        self.assertEqual(cache.get("c"), b"3")


class TestProtectBridge(unittest.IsolatedAsyncioTestCase):
    def setUp(self) -> None:
        self.hass = HomeAssistant()
        self.cam = FakeCamera(id="cam_front", name="Front Door")
        self.api = FakeProtectApi({"cam_front": self.cam})

        protect_entry = ConfigEntry(
            entry_id="protect_1",
            domain=UNIFIPROTECT_DOMAIN,
            runtime_data=type("RuntimeData", (), {"api": self.api})(),
        )
        self.hass.config_entries.by_domain[UNIFIPROTECT_DOMAIN] = [protect_entry]

        ent_reg = er.async_get(self.hass)
        dev_reg = dr.async_get(self.hass)
        dev_reg.devices["dev_1"] = type(
            "Dev", (), {"id": "dev_1", "identifiers": {(UNIFIPROTECT_DOMAIN, "cam_front")}}
        )()
        ent_reg.entities["cam_high"] = type(
            "Ent",
            (),
            {
                "domain": "camera",
                "entity_id": "camera.front_door_high",
                "unique_id": "cam_front_0",
                "device_id": "dev_1",
            },
        )()
        ent_reg.entities["cam_low"] = type(
            "Ent",
            (),
            {
                "domain": "camera",
                "entity_id": "camera.front_door_low",
                "unique_id": "cam_front_2",
                "device_id": "dev_1",
            },
        )()

        self.entry = ConfigEntry(data={CONF_MODE: MODE_AUTO_REUSE})
        self.bridge = ProtectBridge(self.hass, self.entry)

    async def test_camera_mapping_and_channels(self) -> None:
        cameras = await self.bridge.async_get_cameras()
        self.assertEqual(len(cameras), 1)
        cam = cameras[0]
        self.assertEqual(cam["camera_id"], "cam_front")
        self.assertEqual(cam["entity_id"], "camera.front_door_high")
        self.assertEqual(cam["high_channel"], 0)
        self.assertEqual(cam["scrub_channel"], 2)  # Low channel, ignoring Package Camera

    async def test_events_normalization_and_filtering(self) -> None:
        now = datetime.now(timezone.utc)
        ev1 = FakeEvent(
            id="ev1",
            camera_id="cam_front",
            type="smartDetectZone",
            start=now,
            smart_detect_types=["person", "licensePlate"],
        )
        ev2 = FakeEvent(
            id="ev2",
            camera_id="cam_other",
            type="motion",
            start=now,
        )
        self.api.get_events.return_value = [ev1, ev2]

        events = await self.bridge.async_get_events(
            start_ms=int((now.timestamp() - 60) * 1000),
            end_ms=int((now.timestamp() + 60) * 1000),
            camera_ids=["camera.front_door_high"],
            types=["license_plate"],
        )
        self.assertEqual(len(events), 1)
        self.assertEqual(events[0]["id"], "ev1")
        self.assertEqual(events[0]["entity_id"], "camera.front_door_high")
        self.assertIn("license_plate", events[0]["smart_detect_types"])

    async def test_video_gap_and_thumbnail_cache(self) -> None:
        now_ms = int(time.time() * 1000)
        data = await self.bridge.async_get_video(
            "camera.front_door_high", now_ms - 60_000, now_ms - 1_000, channel=2
        )
        self.assertEqual(data, b"mp4bytes")

        self.api.get_camera_video.side_effect = RuntimeError("404 footage gap")
        gap = await self.bridge.async_get_video(
            "cam_front", now_ms - 60_000, now_ms - 1_000, channel=0
        )
        self.assertIsNone(gap)

        thumb1 = await self.bridge.async_get_thumbnail("ev1", 320, 180)
        thumb2 = await self.bridge.async_get_thumbnail("ev1", 320, 180)
        self.assertEqual(thumb1, b"jpegbytes")
        self.assertEqual(thumb2, b"jpegbytes")
        self.assertEqual(self.api.get_event_thumbnail.await_count, 1)

    async def test_get_events_raw_dict_payload_and_mac_connection_matching(self) -> None:
        now_ms = int(datetime.now(timezone.utc).timestamp() * 1000)
        cam_raw = FakeCamera(id="cam_mac_id", name="Driveway", mac="AABBCCDDEE02")

        class FakeRawProtectApi:
            def __init__(self) -> None:
                self.bootstrap = FakeBootstrap({"cam_mac_id": cam_raw})
                self.get_events_raw = AsyncMock(
                    return_value=[
                        {
                            "id": "raw_ev_1",
                            "camera": "cam_mac_id",
                            "type": "smartDetectZone",
                            "start": now_ms - 30_000,
                            "end": now_ms - 10_000,
                            "smartDetectTypes": ["person", "licensePlate"],
                            "score": 91,
                            "thumbnail": "e-raw_ev_1",
                        },
                        {
                            "id": "nvr_ev_no_camera",
                            "type": "update",
                            "start": now_ms - 20_000,
                        },
                    ]
                )

        raw_api = FakeRawProtectApi()
        protect_entry = ConfigEntry(
            entry_id="protect_raw",
            domain=UNIFIPROTECT_DOMAIN,
            runtime_data=type("RuntimeData", (), {"api": raw_api})(),
        )
        self.hass.config_entries.by_domain[UNIFIPROTECT_DOMAIN] = [protect_entry]

        ent_reg = er.async_get(self.hass)
        dev_reg = dr.async_get(self.hass)
        dev_reg.devices["dev_mac"] = type(
            "Dev",
            (),
            {
                "id": "dev_mac",
                "identifiers": set(),
                "connections": {("mac", "aa:bb:cc:dd:ee:02")},
            },
        )()
        ent_reg.entities["cam_driveway"] = type(
            "Ent",
            (),
            {
                "domain": "camera",
                "entity_id": "camera.driveway_high",
                "unique_id": "aabbccddee02_0",
                "device_id": "dev_mac",
            },
        )()

        cameras = await self.bridge.async_get_cameras()
        self.assertEqual(len(cameras), 1)
        self.assertEqual(cameras[0]["entity_id"], "camera.driveway_high")

        events = await self.bridge.async_get_events(
            start_ms=now_ms - 60_000,
            end_ms=now_ms,
            camera_ids=["camera.driveway_high"],
        )
        self.assertEqual(len(events), 1)
        self.assertEqual(events[0]["id"], "raw_ev_1")
        self.assertEqual(events[0]["camera_id"], "cam_mac_id")
        self.assertEqual(events[0]["entity_id"], "camera.driveway_high")
        self.assertEqual(events[0]["thumbnail_id"], "e-raw_ev_1")
        self.assertEqual(events[0]["smart_detect_types"], ["person", "license_plate"])

    async def test_public_only_client_returns_empty_events_cleanly(self) -> None:
        now_ms = int(datetime.now(timezone.utc).timestamp() * 1000)
        self.api.is_public_only = True
        events = await self.bridge.async_get_events(
            start_ms=now_ms - 60_000,
            end_ms=now_ms,
        )
        self.assertEqual(events, [])

    async def test_video_cache_and_inflight_coalescing(self) -> None:
        now_ms = int(time.time() * 1000)
        start_ms = now_ms - 120_000
        end_ms = now_ms - 60_000

        started = asyncio.Event()
        release = asyncio.Event()

        async def slow_export(*args, **kwargs):
            started.set()
            await release.wait()
            return b"coalesced_mp4"

        self.api.get_camera_video = AsyncMock(side_effect=slow_export)

        task1 = asyncio.create_task(
            self.bridge.async_get_video("cam_front", start_ms, end_ms, channel=0)
        )
        await started.wait()
        task2 = asyncio.create_task(
            self.bridge.async_get_video("cam_front", start_ms, end_ms, channel=0)
        )
        await asyncio.sleep(0)
        release.set()

        res1, res2 = await asyncio.gather(task1, task2)
        self.assertEqual(res1, b"coalesced_mp4")
        self.assertEqual(res2, b"coalesced_mp4")
        self.assertEqual(self.api.get_camera_video.await_count, 1)

        # Subsequent Range-style fetch hits the short-TTL LRU cache without hitting NVR
        res3 = await self.bridge.async_get_video("cam_front", start_ms, end_ms, channel=0)
        self.assertEqual(res3, b"coalesced_mp4")
        self.assertEqual(self.api.get_camera_video.await_count, 1)

    async def test_video_timelapse_fps_forwarding_and_window_cap(self) -> None:
        now_ms = int(time.time() * 1000)
        # 2-hour timelapse window exceeds normal 10m cap but is allowed when fps is set
        start_ms = now_ms - 2 * 3600 * 1000
        end_ms = now_ms - 10_000
        data = await self.bridge.async_get_video(
            "cam_front", start_ms, end_ms, channel=2, fps=4
        )
        self.assertEqual(data, b"mp4bytes")
        _, kwargs = self.api.get_camera_video.call_args
        self.assertEqual(kwargs["channel_index"], 2)
        self.assertEqual(kwargs["fps"], 4)
        self.assertAlmostEqual(
            (kwargs["end"] - kwargs["start"]).total_seconds(),
            (end_ms - start_ms) / 1000.0,
            places=2,
        )

        # Over-6h timelapse window gets clamped to 6h
        long_start = now_ms - 10 * 3600 * 1000
        await self.bridge.async_get_video(
            "cam_front", long_start, end_ms, channel=2, fps=20
        )
        _, kwargs2 = self.api.get_camera_video.call_args
        self.assertEqual(kwargs2["fps"], 20)
        self.assertAlmostEqual(
            (kwargs2["end"] - kwargs2["start"]).total_seconds(),
            6 * 3600,
            places=1,
        )

    async def test_variable_length_identifiers_and_connections_do_not_crash(self) -> None:
        dev_reg = dr.async_get(self.hass)
        # Reproduces Issue #3: AdGuard Home registers 4-tuple identifiers; also test 1-tuple/empty/connections
        dev_reg.devices["adguard_dev"] = type(
            "Dev",
            (),
            {
                "id": "adguard_dev",
                "identifiers": {
                    ("adguard", "192.168.1.228", 80, "/control/"),
                    ("single_elem",),
                    (),
                    ("unifiprotect", 12345),
                },
                "connections": {
                    ("mac", "00:11:22:33:44:55", "extra"),
                    ("malformed",),
                },
            },
        )()

        cameras = await self.bridge.async_get_cameras()
        self.assertEqual(len(cameras), 1)
        self.assertEqual(cameras[0]["camera_id"], "cam_front")
        self.assertEqual(cameras[0]["entity_id"], "camera.front_door_high")

    async def test_device_registry_ha_2026_9_container_iteration_without_values(self) -> None:
        dev_entry = type(
            "Dev",
            (),
            {"id": "dev_1", "identifiers": {(UNIFIPROTECT_DOMAIN, "cam_front")}},
        )()

        class Ha20269DeviceContainer:
            def __iter__(self):
                return iter([dev_entry])

            def values(self):
                raise AssertionError("Deprecated .values() must not be called")

        class Ha20269DeviceRegistry:
            def __init__(self) -> None:
                self.devices = Ha20269DeviceContainer()

        self.hass.data["_device_registry"] = Ha20269DeviceRegistry()
        cameras = await self.bridge.async_get_cameras()
        self.assertEqual(len(cameras), 1)
        self.assertEqual(cameras[0]["entity_id"], "camera.front_door_high")

    async def test_device_registry_key_iteration_resolves_via_async_get(self) -> None:
        dev_entry = type(
            "Dev",
            (),
            {"id": "dev_1", "identifiers": {(UNIFIPROTECT_DOMAIN, "cam_front")}},
        )()

        class LegacyDeviceContainer:
            def __iter__(self):
                return iter(["dev_1"])

            def values(self):
                raise AssertionError("Deprecated .values() must not be called")

        class LegacyDeviceRegistry:
            def __init__(self) -> None:
                self.devices = LegacyDeviceContainer()

            def async_get(self, dev_id: str):
                return dev_entry if dev_id == "dev_1" else None

        self.hass.data["_device_registry"] = LegacyDeviceRegistry()
        cameras = await self.bridge.async_get_cameras()
        self.assertEqual(len(cameras), 1)
        self.assertEqual(cameras[0]["entity_id"], "camera.front_door_high")


class TestVideoChunkLRUCache(unittest.TestCase):
    def test_byte_budget_and_entry_eviction(self) -> None:
        cache = VideoChunkLRUCache(max_entries=3, max_bytes=10, ttl_seconds=60)
        cache.set("a", b"12345")  # 5 bytes
        cache.set("b", b"67890")  # 10 bytes total
        self.assertEqual(cache.get("a"), b"12345")  # refresh 'a'
        cache.set("c", b"abcde")  # exceeds 10 bytes -> evicts 'b'
        self.assertIsNone(cache.get("b"))
        self.assertEqual(cache.get("a"), b"12345")
        self.assertEqual(cache.get("c"), b"abcde")

        # Oversized single payload is ignored without crashing
        cache.set("huge", b"x" * 11)
        self.assertIsNone(cache.get("huge"))
        self.assertEqual(cache.get("a"), b"12345")


if __name__ == "__main__":
    unittest.main()
