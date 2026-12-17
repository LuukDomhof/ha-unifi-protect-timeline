"""Lightweight Home Assistant / aiohttp / voluptuous stubs for standalone unit tests."""

from __future__ import annotations

from dataclasses import dataclass, field
from datetime import timedelta
import sys
import types
from typing import Any


def install_stubs() -> None:
    """Install minimal module stubs into sys.modules when packages are absent."""
    _install_voluptuous()
    _install_aiohttp()
    _install_homeassistant()


def _install_voluptuous() -> None:
    if "voluptuous" in sys.modules:
        return
    try:
        import voluptuous  # noqa: F401
        return
    except ImportError:
        pass

    vol = types.ModuleType("voluptuous")

    class _Marker:
        def __init__(self, key: Any, default: Any = None) -> None:
            self.schema = key
            self.default = default

        def __hash__(self) -> int:
            return hash(self.schema)

        def __eq__(self, other: object) -> bool:
            return self.schema == other or (
                isinstance(other, _Marker) and self.schema == other.schema
            )

    class Schema:
        def __init__(self, schema: Any, extra: Any = None) -> None:
            self.schema = schema

        def __call__(self, data: Any) -> Any:
            return data

    vol.Schema = Schema  # type: ignore[attr-defined]
    vol.Required = lambda key, default=None: _Marker(key, default)  # type: ignore[attr-defined]
    vol.Optional = lambda key, default=None: _Marker(key, default)  # type: ignore[attr-defined]
    vol.In = lambda container: container  # type: ignore[attr-defined]
    vol.All = lambda *validators: validators[0] if validators else None  # type: ignore[attr-defined]
    vol.Range = lambda **kwargs: kwargs  # type: ignore[attr-defined]
    sys.modules["voluptuous"] = vol


def _install_aiohttp() -> None:
    if "aiohttp" in sys.modules:
        return
    try:
        import aiohttp  # noqa: F401
        return
    except ImportError:
        pass

    aiohttp_mod = types.ModuleType("aiohttp")
    web_mod = types.ModuleType("aiohttp.web")

    class Response:
        def __init__(
            self,
            *,
            body: bytes | None = None,
            text: str | None = None,
            status: int = 200,
            headers: dict[str, str] | None = None,
        ) -> None:
            self.body = body if body is not None else (text.encode("utf-8") if text else b"")
            self.text = text
            self.status = status
            self.headers = dict(headers or {})

    class Request:
        def __init__(
            self,
            *,
            app: dict[str, Any] | None = None,
            query: dict[str, str] | None = None,
            headers: dict[str, str] | None = None,
        ) -> None:
            self.app = app or {}
            self.query = query or {}
            self.headers = headers or {}

    web_mod.Response = Response  # type: ignore[attr-defined]
    web_mod.Request = Request  # type: ignore[attr-defined]
    aiohttp_mod.web = web_mod  # type: ignore[attr-defined]
    sys.modules["aiohttp"] = aiohttp_mod
    sys.modules["aiohttp.web"] = web_mod


def _install_homeassistant() -> None:
    if "homeassistant" in sys.modules:
        return

    ha = types.ModuleType("homeassistant")
    core = types.ModuleType("homeassistant.core")
    config_entries = types.ModuleType("homeassistant.config_entries")
    components = types.ModuleType("homeassistant.components")
    frontend = types.ModuleType("homeassistant.components.frontend")
    http = types.ModuleType("homeassistant.components.http")
    http_auth = types.ModuleType("homeassistant.components.http.auth")
    ws = types.ModuleType("homeassistant.components.websocket_api")
    helpers = types.ModuleType("homeassistant.helpers")
    cv = types.ModuleType("homeassistant.helpers.config_validation")
    er = types.ModuleType("homeassistant.helpers.entity_registry")
    dr = types.ModuleType("homeassistant.helpers.device_registry")

    class HomeAssistant:
        def __init__(self) -> None:
            self.data: dict[str, Any] = {}
            self.config_entries = FakeConfigEntries()
            self.http = FakeHttp()
            self._ws_commands: dict[str, Any] = {}

    def callback(func: Any) -> Any:
        return func

    core.HomeAssistant = HomeAssistant  # type: ignore[attr-defined]
    core.callback = callback  # type: ignore[attr-defined]

    class ConfigEntry:
        def __init__(
            self,
            entry_id: str = "entry_1",
            domain: str = "unifi_protect_timeline",
            data: dict[str, Any] | None = None,
            options: dict[str, Any] | None = None,
            runtime_data: Any = None,
        ) -> None:
            self.entry_id = entry_id
            self.domain = domain
            self.data = data or {}
            self.options = options or {}
            self.runtime_data = runtime_data

        def async_on_unload(self, func: Any) -> None:
            pass

        def add_update_listener(self, func: Any) -> Any:
            return func

    class AbortFlow(Exception):
        def __init__(self, reason: str) -> None:
            super().__init__(reason)
            self.reason = reason

    class ConfigFlow:
        def __init_subclass__(cls, **kwargs: Any) -> None:
            super().__init_subclass__()

        def __init__(self) -> None:
            self.hass: Any = None
            self._unique_id: str | None = None

        async def async_set_unique_id(self, unique_id: str) -> None:
            self._unique_id = unique_id

        def _abort_if_unique_id_configured(self) -> None:
            existing = self.hass.config_entries.async_entries("unifi_protect_timeline")
            if existing:
                raise AbortFlow("already_configured")

        def async_create_entry(self, *, title: str, data: dict[str, Any]) -> dict[str, Any]:
            return {"type": "create_entry", "title": title, "data": data}

        def async_show_form(
            self,
            *,
            step_id: str,
            data_schema: Any = None,
            errors: dict[str, str] | None = None,
            description_placeholders: dict[str, str] | None = None,
        ) -> dict[str, Any]:
            return {
                "type": "form",
                "step_id": step_id,
                "data_schema": data_schema,
                "errors": errors or {},
                "description_placeholders": description_placeholders or {},
            }

    class OptionsFlow:
        def async_create_entry(self, *, title: str, data: dict[str, Any]) -> dict[str, Any]:
            return {"type": "create_entry", "title": title, "data": data}

        def async_show_form(self, *, step_id: str, data_schema: Any = None) -> dict[str, Any]:
            return {"type": "form", "step_id": step_id, "data_schema": data_schema}

    config_entries.ConfigEntry = ConfigEntry  # type: ignore[attr-defined]
    config_entries.ConfigFlow = ConfigFlow  # type: ignore[attr-defined]
    config_entries.OptionsFlow = OptionsFlow  # type: ignore[attr-defined]
    config_entries.AbortFlow = AbortFlow  # type: ignore[attr-defined]

    frontend.add_extra_js_url = lambda hass, url: hass.data.setdefault("_extra_js", []).append(url)  # type: ignore[attr-defined]

    @dataclass
    class StaticPathConfig:
        url_path: str
        path: str
        cache_headers: bool = True

    class HomeAssistantView:
        url: str = ""
        name: str = ""
        requires_auth: bool = True

    http.StaticPathConfig = StaticPathConfig  # type: ignore[attr-defined]
    http.HomeAssistantView = HomeAssistantView  # type: ignore[attr-defined]

    def async_sign_path(hass: Any, path: str, expiration: timedelta) -> str:
        sep = "&" if "?" in path else "?"
        return f"{path}{sep}authSig=test_sig_{int(expiration.total_seconds())}"

    http_auth.async_sign_path = async_sign_path  # type: ignore[attr-defined]

    class ActiveConnection:
        def __init__(self) -> None:
            self.results: list[tuple[int, Any]] = []
            self.errors: list[tuple[int, str, str]] = []

        def send_result(self, msg_id: int, payload: Any) -> None:
            self.results.append((msg_id, payload))

        def send_error(self, msg_id: int, code: str, message: str) -> None:
            self.errors.append((msg_id, code, message))

    def websocket_command(schema: Any) -> Any:
        def decorator(func: Any) -> Any:
            func._ws_schema = schema
            return func
        return decorator

    def async_response(func: Any) -> Any:
        return func

    def async_register_command(hass: Any, handler: Any) -> None:
        hass._ws_commands[handler.__name__] = handler

    ws.ActiveConnection = ActiveConnection  # type: ignore[attr-defined]
    ws.websocket_command = websocket_command  # type: ignore[attr-defined]
    ws.async_response = async_response  # type: ignore[attr-defined]
    ws.async_register_command = async_register_command  # type: ignore[attr-defined]

    class FakeRegistry:
        def __init__(self) -> None:
            self.entities: dict[str, Any] = {}
            self.devices: dict[str, Any] = {}

    cv.empty_config_schema = lambda domain: (lambda cfg: cfg)  # type: ignore[attr-defined]
    er.async_get = lambda hass: hass.data.setdefault("_entity_registry", FakeRegistry())  # type: ignore[attr-defined]
    dr.async_get = lambda hass: hass.data.setdefault("_device_registry", FakeRegistry())  # type: ignore[attr-defined]

    sys.modules["homeassistant"] = ha
    sys.modules["homeassistant.core"] = core
    sys.modules["homeassistant.config_entries"] = config_entries
    sys.modules["homeassistant.components"] = components
    sys.modules["homeassistant.components.frontend"] = frontend
    sys.modules["homeassistant.components.http"] = http
    sys.modules["homeassistant.components.http.auth"] = http_auth
    sys.modules["homeassistant.components.websocket_api"] = ws
    sys.modules["homeassistant.helpers"] = helpers
    sys.modules["homeassistant.helpers.config_validation"] = cv
    sys.modules["homeassistant.helpers.entity_registry"] = er
    sys.modules["homeassistant.helpers.device_registry"] = dr


@dataclass
class FakeConfigEntries:
    by_domain: dict[str, list[Any]] = field(default_factory=dict)

    def async_entries(self, domain: str) -> list[Any]:
        return list(self.by_domain.get(domain, []))

    async def async_reload(self, entry_id: str) -> None:
        pass


class FakeHttp:
    def __init__(self) -> None:
        self.static_paths: list[Any] = []
        self.views: list[Any] = []

    async def async_register_static_paths(self, configs: list[Any]) -> None:
        self.static_paths.extend(configs)

    def register_view(self, view: Any) -> None:
        self.views.append(view)
