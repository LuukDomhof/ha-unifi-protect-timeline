"""Unit tests for config flow."""

from __future__ import annotations

import unittest

from tests.ha_stubs import install_stubs

install_stubs()

from homeassistant.config_entries import AbortFlow, ConfigEntry
from homeassistant.core import HomeAssistant

from custom_components.unifi_protect_timeline.config_flow import (
    UnifiProtectTimelineConfigFlow,
)
from custom_components.unifi_protect_timeline.const import (
    CONF_MODE,
    DOMAIN,
    MODE_AUTO_REUSE,
    MODE_DIRECT_NVR,
    UNIFIPROTECT_DOMAIN,
)


class TestConfigFlow(unittest.IsolatedAsyncioTestCase):
    def setUp(self) -> None:
        self.hass = HomeAssistant()
        self.flow = UnifiProtectTimelineConfigFlow()
        self.flow.hass = self.hass

    async def test_zero_config_auto_reuse_creates_entry(self) -> None:
        self.hass.config_entries.by_domain[UNIFIPROTECT_DOMAIN] = [
            ConfigEntry(entry_id="p1", domain=UNIFIPROTECT_DOMAIN)
        ]
        form = await self.flow.async_step_user()
        self.assertEqual(form["type"], "form")
        self.assertEqual(form["step_id"], "user")

        result = await self.flow.async_step_user({CONF_MODE: MODE_AUTO_REUSE})
        self.assertEqual(result["type"], "create_entry")
        self.assertEqual(result["data"][CONF_MODE], MODE_AUTO_REUSE)

    async def test_auto_reuse_without_protect_shows_error(self) -> None:
        result = await self.flow.async_step_user({CONF_MODE: MODE_AUTO_REUSE})
        self.assertEqual(result["type"], "form")
        self.assertEqual(result["errors"]["base"], "no_unifiprotect_entries")

    async def test_direct_nvr_routes_to_direct_step(self) -> None:
        result = await self.flow.async_step_user({CONF_MODE: MODE_DIRECT_NVR})
        self.assertEqual(result["type"], "form")
        self.assertEqual(result["step_id"], "direct_nvr")

    async def test_duplicate_entry_aborts(self) -> None:
        self.hass.config_entries.by_domain[DOMAIN] = [ConfigEntry(domain=DOMAIN)]
        with self.assertRaises(AbortFlow):
            await self.flow.async_step_user()


if __name__ == "__main__":
    unittest.main()
