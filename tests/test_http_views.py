"""Unit tests for HTTP proxy views."""

from __future__ import annotations

import unittest
from unittest.mock import AsyncMock

from tests.ha_stubs import install_stubs

install_stubs()

from aiohttp import web
from homeassistant.core import HomeAssistant

from custom_components.unifi_protect_timeline.const import DOMAIN
from custom_components.unifi_protect_timeline.http_views import (
    DownloadProxyView,
    ThumbnailProxyView,
    VideoProxyView,
)


class TestHttpViews(unittest.IsolatedAsyncioTestCase):
    def setUp(self) -> None:
        self.hass = HomeAssistant()
        self.bridge = type("Bridge", (), {})()
        self.bridge.async_get_video = AsyncMock(return_value=b"0123456789")
        self.bridge.async_get_thumbnail = AsyncMock(return_value=b"\xff\xd8\xff\xe0")
        self.hass.data[DOMAIN] = {"bridge": self.bridge}

    async def test_video_proxy_full_and_range(self) -> None:
        view = VideoProxyView()
        req = web.Request(
            app={"hass": self.hass},
            query={"start": "1000", "end": "2000", "channel": "0"},
        )
        resp = await view.get(req, "cam1")
        self.assertEqual(resp.status, 200)
        self.assertEqual(resp.body, b"0123456789")
        self.assertEqual(resp.headers["Accept-Ranges"], "bytes")

        range_req = web.Request(
            app={"hass": self.hass},
            query={"start": "1000", "end": "2000", "channel": "0"},
            headers={"Range": "bytes=2-5"},
        )
        range_resp = await view.get(range_req, "cam1")
        self.assertEqual(range_resp.status, 206)
        self.assertEqual(range_resp.body, b"2345")
        self.assertEqual(range_resp.headers["Content-Range"], "bytes 2-5/10")

        bad_range_req = web.Request(
            app={"hass": self.hass},
            query={"start": "1000", "end": "2000"},
            headers={"Range": "bytes=50-100"},
        )
        bad_resp = await view.get(bad_range_req, "cam1")
        self.assertEqual(bad_resp.status, 416)

    async def test_video_proxy_gap_returns_404(self) -> None:
        self.bridge.async_get_video.return_value = None
        view = VideoProxyView()
        req = web.Request(
            app={"hass": self.hass},
            query={"start": "1000", "end": "2000"},
        )
        resp = await view.get(req, "cam1")
        self.assertEqual(resp.status, 404)

    async def test_thumbnail_proxy_ok_and_404(self) -> None:
        view = ThumbnailProxyView()
        req = web.Request(app={"hass": self.hass}, query={"w": "320", "h": "180"})
        resp = await view.get(req, "ev1")
        self.assertEqual(resp.status, 200)
        self.assertEqual(resp.headers["Content-Type"], "image/jpeg")

        self.bridge.async_get_thumbnail.return_value = None
        miss_resp = await view.get(req, "missing")
        self.assertEqual(miss_resp.status, 404)

    async def test_download_proxy_attachment_header(self) -> None:
        view = DownloadProxyView()
        req = web.Request(
            app={"hass": self.hass},
            query={"start": "1000", "end": "2000"},
        )
        resp = await view.get(req, "cam1")
        self.assertEqual(resp.status, 200)
        self.assertIn("attachment;", resp.headers["Content-Disposition"])
        self.assertIn("protect_cam1_1000_2000.mp4", resp.headers["Content-Disposition"])

    async def test_video_proxy_timelapse_fps_and_validation(self) -> None:
        view = VideoProxyView()
        req = web.Request(
            app={"hass": self.hass},
            query={"start": "1000", "end": "3601000", "channel": "2", "fps": "4"},
        )
        resp = await view.get(req, "cam1")
        self.assertEqual(resp.status, 200)
        self.assertEqual(resp.headers["Cache-Control"], "private, max-age=120")
        self.bridge.async_get_video.assert_awaited_with(
            "cam1", start_ms=1000, end_ms=3601000, channel=2, fps=4
        )

        bad_fps_req = web.Request(
            app={"hass": self.hass},
            query={"start": "1000", "end": "2000", "fps": "999"},
        )
        bad_resp = await view.get(bad_fps_req, "cam1")
        self.assertEqual(bad_resp.status, 400)

        non_int_fps_req = web.Request(
            app={"hass": self.hass},
            query={"start": "1000", "end": "2000", "fps": "fast"},
        )
        non_int_resp = await view.get(non_int_fps_req, "cam1")
        self.assertEqual(non_int_resp.status, 400)


if __name__ == "__main__":
    unittest.main()
