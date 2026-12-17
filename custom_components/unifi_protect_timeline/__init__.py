"""UniFi Protect Timeline Home Assistant integration."""

from __future__ import annotations

import json
from pathlib import Path
from typing import Any

from homeassistant.components.frontend import add_extra_js_url
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers import config_validation as cv

from .const import CARD_JS_FILENAME, DOMAIN, STATIC_URL_BASE
from .http_views import DownloadProxyView, ThumbnailProxyView, VideoProxyView
from .protect_bridge import ProtectBridge
from .websocket_api import async_register_websocket_commands

CONFIG_SCHEMA = cv.empty_config_schema(DOMAIN)


def _read_manifest_version() -> str:
    """Read integration version from manifest.json for frontend cache busting."""
    manifest_path = Path(__file__).parent / "manifest.json"
    try:
        data = json.loads(manifest_path.read_text(encoding="utf-8"))
        return str(data.get("version", "0.1.0"))
    except Exception:
        return "0.1.0"


async def _async_ensure_registered(hass: HomeAssistant, version: str) -> None:
    """Register static path, frontend card URL, HTTP views, and WS commands once."""
    domain_data = hass.data.setdefault(DOMAIN, {})
    domain_data["version"] = version

    if domain_data.get("registered"):
        return

    www_dir = Path(__file__).parent / "www"
    await hass.http.async_register_static_paths(
        [StaticPathConfig(STATIC_URL_BASE, str(www_dir), cache_headers=False)]
    )
    add_extra_js_url(hass, f"{STATIC_URL_BASE}/{CARD_JS_FILENAME}?v={version}")

    hass.http.register_view(VideoProxyView)
    hass.http.register_view(ThumbnailProxyView)
    hass.http.register_view(DownloadProxyView)
    async_register_websocket_commands(hass)

    domain_data["registered"] = True


async def async_setup(hass: HomeAssistant, config: dict[str, Any]) -> bool:
    """Set up static card registration even before a config entry is added."""
    version = _read_manifest_version()
    await _async_ensure_registered(hass, version)
    return True


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Set up UniFi Protect Timeline from a config entry."""
    version = _read_manifest_version()
    await _async_ensure_registered(hass, version)

    bridge = ProtectBridge(hass, entry)
    await bridge.async_setup()
    entry.runtime_data = bridge
    hass.data[DOMAIN]["bridge"] = bridge

    entry.async_on_unload(entry.add_update_listener(_async_reload_entry))
    return True


async def _async_reload_entry(hass: HomeAssistant, entry: ConfigEntry) -> None:
    """Reload entry when options change."""
    await hass.config_entries.async_reload(entry.entry_id)


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Unload UniFi Protect Timeline config entry."""
    bridge: ProtectBridge | None = getattr(entry, "runtime_data", None)
    if bridge is not None:
        await bridge.async_close()

    domain_data = hass.data.get(DOMAIN, {})
    if domain_data.get("bridge") is bridge:
        domain_data.pop("bridge", None)
    return True
