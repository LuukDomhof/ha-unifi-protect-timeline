"""Config flow and options flow for UniFi Protect Timeline."""

from __future__ import annotations

import inspect
import logging
from typing import Any

import voluptuous as vol

from homeassistant.config_entries import ConfigFlow, OptionsFlow
from homeassistant.core import callback

from .const import (
    CONF_HOST,
    CONF_MODE,
    CONF_PASSWORD,
    CONF_PORT,
    CONF_SIGNED_URL_TTL,
    CONF_THUMBNAIL_CACHE_SIZE,
    CONF_USERNAME,
    CONF_VERIFY_SSL,
    DEFAULT_PORT,
    DEFAULT_SIGNED_URL_TTL,
    DEFAULT_THUMBNAIL_CACHE_SIZE,
    DEFAULT_VERIFY_SSL,
    DOMAIN,
    MODE_AUTO_REUSE,
    MODE_DIRECT_NVR,
    UNIFIPROTECT_DOMAIN,
)

_LOGGER = logging.getLogger(__name__)


async def _validate_direct_nvr(user_input: dict[str, Any]) -> str | None:
    """Validate direct NVR credentials; return error key or None on success."""
    try:
        from uiprotect import ProtectApiClient  # type: ignore[import-not-found]
    except ImportError:
        return "missing_uiprotect"

    client = ProtectApiClient(
        host=user_input[CONF_HOST],
        port=int(user_input.get(CONF_PORT, DEFAULT_PORT)),
        username=user_input[CONF_USERNAME],
        password=user_input[CONF_PASSWORD],
        verify_ssl=bool(user_input.get(CONF_VERIFY_SSL, DEFAULT_VERIFY_SSL)),
    )
    try:
        await client.update()
    except Exception as err:
        msg = str(err).lower()
        if "401" in msg or "403" in msg or "auth" in msg or "unauthorized" in msg:
            return "invalid_auth"
        _LOGGER.debug("Direct NVR connection failed: %s", err)
        return "cannot_connect"
    finally:
        close_session = getattr(client, "close_session", None)
        if callable(close_session):
            res = close_session()
            if inspect.isawaitable(res):
                await res
    return None


class UnifiProtectTimelineConfigFlow(ConfigFlow, domain=DOMAIN):
    """Handle config flow for UniFi Protect Timeline."""

    VERSION = 1

    async def async_step_user(
        self, user_input: dict[str, Any] | None = None
    ) -> Any:
        """Choose zero-config reuse of HA unifiprotect or direct NVR fallback."""
        await self.async_set_unique_id(DOMAIN)
        self._abort_if_unique_id_configured()

        protect_entries = self.hass.config_entries.async_entries(UNIFIPROTECT_DOMAIN)
        has_protect = len(protect_entries) > 0
        errors: dict[str, str] = {}

        if user_input is not None:
            mode = user_input.get(CONF_MODE, MODE_AUTO_REUSE)
            if mode == MODE_DIRECT_NVR:
                return await self.async_step_direct_nvr()
            if not has_protect:
                errors["base"] = "no_unifiprotect_entries"
            else:
                return self.async_create_entry(
                    title="UniFi Protect Timeline",
                    data={CONF_MODE: MODE_AUTO_REUSE},
                )

        status_msg = (
            f"Detected {len(protect_entries)} existing UniFi Protect integration(s) in Home Assistant. "
            "Zero-config mode reuses them automatically without storing duplicate credentials."
            if has_protect
            else "No existing UniFi Protect integration was detected. You can still configure a direct NVR connection."
        )

        default_mode = MODE_AUTO_REUSE if has_protect else MODE_DIRECT_NVR
        schema = vol.Schema(
            {
                vol.Required(CONF_MODE, default=default_mode): vol.In(
                    {
                        MODE_AUTO_REUSE: "Reuse existing Home Assistant UniFi Protect integration (Recommended)",
                        MODE_DIRECT_NVR: "Connect directly to UniFi Protect NVR",
                    }
                )
            }
        )
        return self.async_show_form(
            step_id="user",
            data_schema=schema,
            errors=errors,
            description_placeholders={"status_message": status_msg},
        )

    async def async_step_direct_nvr(
        self, user_input: dict[str, Any] | None = None
    ) -> Any:
        """Configure direct NVR connection fallback."""
        errors: dict[str, str] = {}
        if user_input is not None:
            err = await _validate_direct_nvr(user_input)
            if err is None:
                return self.async_create_entry(
                    title=f"UniFi Protect Timeline ({user_input[CONF_HOST]})",
                    data={
                        CONF_MODE: MODE_DIRECT_NVR,
                        CONF_HOST: user_input[CONF_HOST],
                        CONF_PORT: int(user_input.get(CONF_PORT, DEFAULT_PORT)),
                        CONF_USERNAME: user_input[CONF_USERNAME],
                        CONF_PASSWORD: user_input[CONF_PASSWORD],
                        CONF_VERIFY_SSL: bool(
                            user_input.get(CONF_VERIFY_SSL, DEFAULT_VERIFY_SSL)
                        ),
                    },
                )
            errors["base"] = err

        schema = vol.Schema(
            {
                vol.Required(CONF_HOST): str,
                vol.Optional(CONF_PORT, default=DEFAULT_PORT): int,
                vol.Required(CONF_USERNAME): str,
                vol.Required(CONF_PASSWORD): str,
                vol.Optional(CONF_VERIFY_SSL, default=DEFAULT_VERIFY_SSL): bool,
            }
        )
        return self.async_show_form(
            step_id="direct_nvr",
            data_schema=schema,
            errors=errors,
        )

    @staticmethod
    @callback
    def async_get_options_flow(config_entry: Any) -> OptionsFlow:
        """Return options flow handler."""
        return UnifiProtectTimelineOptionsFlow(config_entry)


class UnifiProtectTimelineOptionsFlow(OptionsFlow):
    """Handle options for UniFi Protect Timeline."""

    def __init__(self, config_entry: Any) -> None:
        self._config_entry = config_entry

    async def async_step_init(
        self, user_input: dict[str, Any] | None = None
    ) -> Any:
        """Manage cache size and signed URL lifetime."""
        if user_input is not None:
            return self.async_create_entry(title="", data=user_input)

        options = getattr(self._config_entry, "options", {}) or {}
        schema = vol.Schema(
            {
                vol.Optional(
                    CONF_THUMBNAIL_CACHE_SIZE,
                    default=options.get(
                        CONF_THUMBNAIL_CACHE_SIZE, DEFAULT_THUMBNAIL_CACHE_SIZE
                    ),
                ): vol.All(int, vol.Range(min=32, max=2048)),
                vol.Optional(
                    CONF_SIGNED_URL_TTL,
                    default=options.get(CONF_SIGNED_URL_TTL, DEFAULT_SIGNED_URL_TTL),
                ): vol.All(int, vol.Range(min=60, max=3600)),
            }
        )
        return self.async_show_form(step_id="init", data_schema=schema)
