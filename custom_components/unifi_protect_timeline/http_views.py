"""HTTP proxy views for UniFi Protect Timeline video, thumbnails, and downloads."""

from __future__ import annotations

import re
from typing import Any

from aiohttp import web

from homeassistant.components.http import HomeAssistantView
from homeassistant.core import HomeAssistant

from .const import (
    API_DOWNLOAD_PATH,
    API_THUMBNAIL_PATH,
    API_VIDEO_PATH,
    DOMAIN,
    MAX_TIMELAPSE_FPS,
    MIN_TIMELAPSE_FPS,
)

_RANGE_RE = re.compile(r"^bytes=(\d*)-(\d*)$")


def _get_bridge(request: web.Request) -> Any | None:
    """Resolve the active ProtectBridge from Home Assistant state."""
    hass: HomeAssistant = request.app["hass"]
    return hass.data.get(DOMAIN, {}).get("bridge")


def _parse_video_query(request: web.Request) -> tuple[int, int, int, int | None] | None:
    """Parse start, end, channel, and optional timelapse fps query parameters."""
    try:
        start_ms = int(request.query["start"])
        end_ms = int(request.query["end"])
        channel = int(request.query.get("channel", "0"))
        raw_fps = request.query.get("fps")
        fps = int(raw_fps) if raw_fps not in (None, "") else None
    except (KeyError, TypeError, ValueError):
        return None
    if start_ms < 0 or end_ms <= start_ms or channel < 0:
        return None
    if fps is not None and not (MIN_TIMELAPSE_FPS <= fps <= MAX_TIMELAPSE_FPS):
        return None
    return start_ms, end_ms, channel, fps


def _parse_byte_range(header_val: str, total_len: int) -> tuple[int, int] | None:
    """Parse an HTTP Range header into inclusive (start, end) byte offsets."""
    match = _RANGE_RE.match(header_val.strip())
    if not match or total_len <= 0:
        return None
    raw_start, raw_end = match.groups()
    if not raw_start and not raw_end:
        return None

    if not raw_start:
        suffix_len = int(raw_end)
        if suffix_len <= 0:
            return None
        start = max(0, total_len - suffix_len)
        end = total_len - 1
        return start, end

    start = int(raw_start)
    end = int(raw_end) if raw_end else total_len - 1
    end = min(end, total_len - 1)
    if start < 0 or start >= total_len or end < start:
        return None
    return start, end


async def _fetch_video_bytes(
    request: web.Request, camera_id: str
) -> tuple[bytes, int, int] | web.Response:
    """Shared helper to validate query parameters and fetch MP4 bytes."""
    bridge = _get_bridge(request)
    if bridge is None:
        return web.Response(status=503, text="UniFi Protect Timeline not configured")

    parsed = _parse_video_query(request)
    if parsed is None:
        return web.Response(
            status=400, text="Invalid start, end, channel, or fps parameters"
        )

    start_ms, end_ms, channel, fps = parsed
    if fps is not None:
        video_bytes = await bridge.async_get_video(
            camera_id, start_ms=start_ms, end_ms=end_ms, channel=channel, fps=fps
        )
    else:
        video_bytes = await bridge.async_get_video(
            camera_id, start_ms=start_ms, end_ms=end_ms, channel=channel
        )
    if not video_bytes:
        return web.Response(status=404, text="No recorded video for requested range")

    return video_bytes, start_ms, end_ms


class VideoProxyView(HomeAssistantView):
    """Stream recorded MP4 chunks with HTTP Range support."""

    url = API_VIDEO_PATH
    name = "api:unifi_protect_timeline:video"
    requires_auth = True

    async def get(self, request: web.Request, camera_id: str) -> web.Response:
        """Serve full or partial MP4 bytes for a camera time window."""
        result = await _fetch_video_bytes(request, camera_id)
        if isinstance(result, web.Response):
            return result

        video_bytes, _, _ = result
        total_len = len(video_bytes)
        range_header = request.headers.get("Range")

        if range_header:
            byte_range = _parse_byte_range(range_header, total_len)
            if byte_range is None:
                return web.Response(
                    status=416,
                    headers={"Content-Range": f"bytes */{total_len}"},
                )
            start_b, end_b = byte_range
            chunk = video_bytes[start_b : end_b + 1]
            return web.Response(
                body=chunk,
                status=206,
                headers={
                    "Content-Type": "video/mp4",
                    "Content-Range": f"bytes {start_b}-{end_b}/{total_len}",
                    "Accept-Ranges": "bytes",
                    "Content-Length": str(len(chunk)),
                    "Cache-Control": "private, max-age=120",
                },
            )

        return web.Response(
            body=video_bytes,
            status=200,
            headers={
                "Content-Type": "video/mp4",
                "Accept-Ranges": "bytes",
                "Content-Length": str(total_len),
                "Cache-Control": "private, max-age=120",
            },
        )


class ThumbnailProxyView(HomeAssistantView):
    """Serve LRU-cached event thumbnails."""

    url = API_THUMBNAIL_PATH
    name = "api:unifi_protect_timeline:thumbnail"
    requires_auth = True

    async def get(self, request: web.Request, thumbnail_id: str) -> web.Response:
        """Serve JPEG event thumbnail or 404 when unavailable."""
        bridge = _get_bridge(request)
        if bridge is None:
            return web.Response(status=503, text="UniFi Protect Timeline not configured")

        try:
            width = max(64, min(1280, int(request.query.get("w", "320"))))
            height = max(36, min(720, int(request.query.get("h", "180"))))
        except ValueError:
            width, height = 320, 180

        image_bytes = await bridge.async_get_thumbnail(
            thumbnail_id, width=width, height=height
        )
        if not image_bytes:
            return web.Response(status=404, text="Thumbnail not available")

        return web.Response(
            body=image_bytes,
            status=200,
            headers={
                "Content-Type": "image/jpeg",
                "Cache-Control": "private, max-age=300",
            },
        )


class DownloadProxyView(HomeAssistantView):
    """Serve MP4 clip downloads with Content-Disposition attachment."""

    url = API_DOWNLOAD_PATH
    name = "api:unifi_protect_timeline:download"
    requires_auth = True

    async def get(self, request: web.Request, camera_id: str) -> web.Response:
        """Return an MP4 clip as a downloadable file attachment."""
        result = await _fetch_video_bytes(request, camera_id)
        if isinstance(result, web.Response):
            return result

        video_bytes, start_ms, end_ms = result
        safe_cam = re.sub(r"[^A-Za-z0-9._-]+", "_", camera_id).strip("_") or "camera"
        filename = f"protect_{safe_cam}_{start_ms}_{end_ms}.mp4"
        return web.Response(
            body=video_bytes,
            status=200,
            headers={
                "Content-Type": "video/mp4",
                "Content-Disposition": f'attachment; filename="{filename}"',
                "Content-Length": str(len(video_bytes)),
            },
        )
