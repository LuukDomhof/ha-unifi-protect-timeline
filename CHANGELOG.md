# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0-beta.3] - 2026-12-17

### Changed
- **Mobile-First Home Assistant UI Redesign (UniFi Mobile × HA Scrubber)**:
  - Redesigned the video stage with an edge-to-edge 16:9 layout, floating glass camera-switcher pill/popover, 40px circular Material Design icon buttons (Mute, Fullscreen, Download, Playback Speed), and clean `LIVE` / `PLAYBACK` / `PAUSED` status badges.
  - Upgraded the timeline to a **center-locked scrubber** with direct-manipulation thumb glide physics, shaded future region past `NOW`, inline Zoom (`24h`–`5m`) and Jump-to-Time sheets, and a `Today • HH:MM:SS` readout pill.
  - Replaced cramped multi-row desktop buttons with a 44–48px 5-button thumb transport dock (`Prev`, `-10s`, `LIVE` / `Play-Pause`, `+10s`, `Next`) and a single-row horizontally scrollable detection filter chip strip.
  - Added a swipeable **Recent Detections filmstrip** with a one-tap `Strip / List` view toggle and a `show_filmstrip` option in the card editor.
  - Adopted Home Assistant semantic theme variables (`--ha-card-*`, `--ha-color-*`, `--ha-space-*`) and added `getGridOptions()` for native Home Assistant **Sections** view sizing.

### Fixed
- Fixed UniFi Protect event fetching in Enhanced Mode by calling `uiprotect`'s `get_events_raw` (with `EventType` filters) and parsing raw event dicts alongside model objects.
- Fixed Home Assistant camera entity matching by normalizing MAC addresses across device `connections`, `identifiers`, and entity `unique_id` prefixes.

## [0.1.0-beta.2] - 2026-12-17

### Added
- MIT `LICENSE` and local HACS brand icons (`brand/icon.png`, `brand/icon@2x.png`).

### Fixed
- Defined `CONFIG_SCHEMA = cv.empty_config_schema(DOMAIN)` in `__init__.py` to satisfy Hassfest validation without warnings.

## [0.1.0-beta.1] - 2026-12-17

### Added
- Initial release of the **UniFi Protect Timeline** HACS Integration (`custom_components/unifi_protect_timeline/`) and bundled Lovelace card (`unifi-protect-timeline-card`).
- **Enhanced Mode** integration:
  - Zero-config discovery and reuse of Home Assistant's existing `unifiprotect` `ProtectApiClient`, plus optional direct NVR fallback config flow.
  - WebSocket API (`status`, `events`, `video_url`) with short-lived signed URLs via `async_sign_path`.
  - HTTP proxy views for Range-aware MP4 video streaming, LRU-cached event thumbnails, and MP4 clip downloads.
- **Basic Mode** automatic frontend fallback using entity registry discovery, Recorder history, and `media-source://unifiprotect` clip resolution.
- **Lovelace Card (`unifi-protect-timeline-card`)**:
  - Single-camera and multi-camera stacked timeline modes with optional compact multi-camera live grid.
  - Low-latency live view (`ha-camera-stream`) with LIVE pill and seamless swap to chunked 24/7 MP4 playback (`auto` channel quality: low/medium while scrubbing, high when playing).
  - Zoom (`24h`, `6h`, `1h`, `15m`, `5m`, wheel, pinch, `+/-`), pan/scrub, color-coded detection markers & MDI icons, hover thumbnail preview, Now marker, date/time picker, filter chips, Prev/Next event stepping, and collapsible event drawer.
  - Visual Card Editor (`getConfigElement`) and HA Light/Dark theme CSS variables.
  - Local dev preview (`npm run dev`) with mock Home Assistant and UniFi Protect data.
