"""WebSocket API handlers for UniFi Protect Timeline."""

from __future__ import annotations

from datetime import timedelta
from typing import Any
from urllib.parse import quote, urlencode

import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.components.http.auth import async_sign_path
from homeassistant.core import HomeAssistant, callback

from .const import (
    CONF_SIGNED_URL_TTL,
    DEFAULT_SIGNED_URL_TTL,
    DOMAIN,
    WS_TYPE_EVENTS,
    WS_TYPE_STATUS,
    WS_TYPE_VIDEO_URL,
)


def _get_bridge(hass: HomeAssistant) -> Any | None:
    """Return the active ProtectBridge instance if configured."""
    domain_data = hass.data.get(DOMAIN, {})
    return domain_data.get("bridge")


def _get_signed_ttl(bridge: Any) -> timedelta:
    """Return signed URL expiration timedelta from entry options."""
    entry = getattr(bridge, "entry", None)
    options = getattr(entry, "options", {}) or {}
    ttl = int(options.get(CONF_SIGNED_URL_TTL, DEFAULT_SIGNED_URL_TTL))
    return timedelta(seconds=max(60, ttl))


def _sign_url(hass: HomeAssistant, path: str, ttl: timedelta) -> str:
    """Generate a short-lived Home Assistant signed path."""
    return async_sign_path(hass, path, ttl)


@callback
def async_register_websocket_commands(hass: HomeAssistant) -> None:
    """Register all WebSocket commands for UniFi Protect Timeline."""
    websocket_api.async_register_command(hass, ws_status)
    websocket_api.async_register_command(hass, ws_events)
    websocket_api.async_register_command(hass, ws_video_url)


@websocket_api.websocket_command({vol.Required("type"): WS_TYPE_STATUS})
@websocket_api.async_response
async def ws_status(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Return integration status, mapped cameras, and capabilities."""
    bridge = _get_bridge(hass)
    if bridge is None:
        connection.send_error(msg["id"], "not_configured", "Integration not active")
        return

    version = str(hass.data.get(DOMAIN, {}).get("version", "0.1.0"))
    payload = await bridge.async_get_status(version)
    connection.send_result(msg["id"], payload)


@websocket_api.websocket_command(
    {
        vol.Required("type"): WS_TYPE_EVENTS,
        vol.Optional("camera_ids"): [str],
        vol.Required("start"): int,
        vol.Required("end"): int,
        vol.Optional("types"): [str],
    }
)
@websocket_api.async_response
async def ws_events(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Return normalized Protect events with signed thumbnail URLs."""
    bridge = _get_bridge(hass)
    if bridge is None:
        connection.send_error(msg["id"], "not_configured", "Integration not active")
        return

    events = await bridge.async_get_events(
        start_ms=int(msg["start"]),
        end_ms=int(msg["end"]),
        camera_ids=msg.get("camera_ids"),
        types=msg.get("types"),
    )

    ttl = _get_signed_ttl(bridge)
    enriched: list[dict[str, Any]] = []
    for event in events:
        thumb_id = event.get("thumbnail_id")
        thumbnail_url: str | None = None
        if thumb_id:
            raw_path = (
                f"/api/unifi_protect_timeline/thumbnail/{quote(str(thumb_id), safe='')}"
                f"?w=320&h=180"
            )
            thumbnail_url = _sign_url(hass, raw_path, ttl)

        enriched.append(
            {
                "id": event["id"],
                "camera_id": event["camera_id"],
                "entity_id": event["entity_id"],
                "type": event["type"],
                "smart_detect_types": event["smart_detect_types"],
                "start": event["start"],
                "end": event["end"],
                "score": event["score"],
                "thumbnail_url": thumbnail_url,
            }
        )

    connection.send_result(msg["id"], {"events": enriched})


@websocket_api.websocket_command(
    {
        vol.Required("type"): WS_TYPE_VIDEO_URL,
        vol.Required("camera_id"): str,
        vol.Required("start"): int,
        vol.Required("end"): int,
        vol.Optional("channel", default=0): int,
        vol.Optional("fps"): vol.All(int, vol.Range(min=1, max=60)),
    }
)
@websocket_api.async_response
async def ws_video_url(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Return short-lived signed video playback and download URLs."""
    bridge = _get_bridge(hass)
    if bridge is None:
        connection.send_error(msg["id"], "not_configured", "Integration not active")
        return

    camera_id = str(msg["camera_id"])
    start_ms = int(msg["start"])
    end_ms = int(msg["end"])
    channel = int(msg.get("channel", 0))
    fps = int(msg["fps"]) if msg.get("fps") is not None else None

    if end_ms <= start_ms:
        connection.send_error(msg["id"], "invalid_range", "end must be greater than start")
        return

    ttl = _get_signed_ttl(bridge)
    cam_escaped = quote(camera_id, safe="")
    params: dict[str, int] = {"start": start_ms, "end": end_ms, "channel": channel}
    if fps is not None:
        params["fps"] = fps
    query = urlencode(params)

    video_url = _sign_url(
        hass, f"/api/unifi_protect_timeline/video/{cam_escaped}?{query}", ttl
    )
    download_url = (
        None
        if fps is not None
        else _sign_url(
            hass, f"/api/unifi_protect_timeline/download/{cam_escaped}?{query}", ttl
        )
    )

    result: dict[str, Any] = {
        "url": video_url,
        "download_url": download_url,
        "start": start_ms,
        "end": end_ms,
        "channel": channel,
    }
    if fps is not None:
        result["fps"] = fps

    connection.send_result(msg["id"], result)
