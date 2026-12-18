"""Unit tests for WebSocket API handlers."""

from __future__ import annotations

import unittest
from unittest.mock import AsyncMock

from tests.ha_stubs import install_stubs

install_stubs()

from homeassistant.components.websocket_api import ActiveConnection
from homeassistant.core import HomeAssistant

from custom_components.unifi_protect_timeline.const import DOMAIN
from custom_components.unifi_protect_timeline.websocket_api import (
    async_register_websocket_commands,
    ws_events,
    ws_status,
    ws_video_url,
)


class TestWebSocketApi(unittest.IsolatedAsyncioTestCase):
    def setUp(self) -> None:
        self.hass = HomeAssistant()
        self.bridge = type("Bridge", (), {})()
        self.bridge.entry = type("Entry", (), {"options": {}})()
        self.bridge.async_get_status = AsyncMock(
            return_value={
                "version": "0.1.0",
                "mode": "auto_reuse",
                "connected": True,
                "cameras": [{"camera_id": "cam1", "entity_id": "camera.cam1"}],
                "supported_smart_detect_types": ["person"],
                "earliest_recording": 1700000000000,
            }
        )
        self.bridge.async_get_events = AsyncMock(
            return_value=[
                {
                    "id": "ev1",
                    "camera_id": "cam1",
                    "entity_id": "camera.cam1",
                    "type": "smartDetectZone",
                    "smart_detect_types": ["person"],
                    "start": 1700000010000,
                    "end": 1700000025000,
                    "score": 92,
                    "thumbnail_id": "ev1",
                }
            ]
        )
        self.hass.data[DOMAIN] = {"version": "0.1.0", "bridge": self.bridge}
        async_register_websocket_commands(self.hass)

    async def test_ws_status(self) -> None:
        conn = ActiveConnection()
        await ws_status(self.hass, conn, {"id": 1, "type": "unifi_protect_timeline/status"})
        self.assertEqual(len(conn.results), 1)
        msg_id, payload = conn.results[0]
        self.assertEqual(msg_id, 1)
        self.assertEqual(payload["version"], "0.1.0")
        self.assertTrue(payload["connected"])

    async def test_ws_events_signs_thumbnail_url(self) -> None:
        conn = ActiveConnection()
        await ws_events(
            self.hass,
            conn,
            {"id": 2, "type": "unifi_protect_timeline/events", "start": 1000, "end": 2000},
        )
        self.assertEqual(len(conn.results), 1)
        events = conn.results[0][1]["events"]
        self.assertEqual(len(events), 1)
        self.assertIn("authSig=", events[0]["thumbnail_url"])

    async def test_ws_video_url_signs_playback_and_download(self) -> None:
        conn = ActiveConnection()
        await ws_video_url(
            self.hass,
            conn,
            {
                "id": 3,
                "type": "unifi_protect_timeline/video_url",
                "camera_id": "cam1",
                "start": 1000,
                "end": 61000,
                "channel": 2,
            },
        )
        self.assertEqual(len(conn.results), 1)
        res = conn.results[0][1]
        self.assertIn("/api/unifi_protect_timeline/video/cam1", res["url"])
        self.assertIn("authSig=", res["url"])
        self.assertIn("/api/unifi_protect_timeline/download/cam1", res["download_url"])
        self.assertIn("authSig=", res["download_url"])
        self.assertEqual(res["channel"], 2)

    async def test_ws_video_url_with_timelapse_fps(self) -> None:
        conn = ActiveConnection()
        await ws_video_url(
            self.hass,
            conn,
            {
                "id": 4,
                "type": "unifi_protect_timeline/video_url",
                "camera_id": "cam1",
                "start": 1000,
                "end": 3601000,
                "channel": 2,
                "fps": 4,
            },
        )
        self.assertEqual(len(conn.results), 1)
        res = conn.results[0][1]
        self.assertIn("fps=4", res["url"])
        self.assertIn("authSig=", res["url"])
        self.assertEqual(res["fps"], 4)
        self.assertIsNone(res["download_url"])


if __name__ == "__main__":
    unittest.main()
