"""Unit tests for ProtectBridge and ThumbnailLRUCache."""

from __future__ import annotations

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


if __name__ == "__main__":
    unittest.main()
