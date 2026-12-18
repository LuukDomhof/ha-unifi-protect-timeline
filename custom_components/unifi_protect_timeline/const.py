"""Constants for the UniFi Protect Timeline integration."""

from __future__ import annotations

DOMAIN = "unifi_protect_timeline"
UNIFIPROTECT_DOMAIN = "unifiprotect"

CONF_MODE = "mode"
MODE_AUTO_REUSE = "auto_reuse"
MODE_DIRECT_NVR = "direct_nvr"

CONF_HOST = "host"
CONF_PORT = "port"
CONF_USERNAME = "username"
CONF_PASSWORD = "password"
CONF_VERIFY_SSL = "verify_ssl"
CONF_THUMBNAIL_CACHE_SIZE = "thumbnail_cache_size"
CONF_SIGNED_URL_TTL = "signed_url_ttl"

DEFAULT_PORT = 443
DEFAULT_VERIFY_SSL = False
DEFAULT_THUMBNAIL_CACHE_SIZE = 256
DEFAULT_THUMBNAIL_CACHE_TTL = 600
DEFAULT_SIGNED_URL_TTL = 300
MAX_VIDEO_WINDOW_MS = 15 * 60 * 1000
MAX_TIMELAPSE_WINDOW_MS = 6 * 60 * 60 * 1000
DEFAULT_CHUNK_WINDOW_MS = 3 * 60 * 1000
DEFAULT_VIDEO_CACHE_ENTRIES = 6
DEFAULT_VIDEO_CACHE_MAX_BYTES = 48 * 1024 * 1024
DEFAULT_VIDEO_CACHE_TTL = 120
MIN_TIMELAPSE_FPS = 1
MAX_TIMELAPSE_FPS = 60

STATIC_URL_BASE = "/unifi_protect_timeline"
CARD_JS_FILENAME = "unifi-protect-timeline-card.js"

WS_TYPE_STATUS = "unifi_protect_timeline/status"
WS_TYPE_EVENTS = "unifi_protect_timeline/events"
WS_TYPE_VIDEO_URL = "unifi_protect_timeline/video_url"

API_VIDEO_PATH = "/api/unifi_protect_timeline/video/{camera_id}"
API_THUMBNAIL_PATH = "/api/unifi_protect_timeline/thumbnail/{thumbnail_id}"
API_DOWNLOAD_PATH = "/api/unifi_protect_timeline/download/{camera_id}"

SMART_DETECT_TYPES = (
    "person",
    "vehicle",
    "animal",
    "package",
    "face",
    "licensePlate",
    "smoke",
    "cmonx",
    "alrmSpeak",
    "alrmBark",
    "alrmBabyCry",
    "alrmCarAlarm",
    "alrmSiren",
    "alrmGlassBreak",
)
