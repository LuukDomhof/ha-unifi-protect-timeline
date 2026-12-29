# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0-beta.15] - 2026-12-29

### Added
- **Multi-Camera Switcher Warning in Editor (#4)**: Added an actionable warning banner underneath the camera selector in the Timeline card editor whenever multiple cameras are configured without a reachable **Camera name / switcher** overlay control (outside live-grid / hidden-video configs), with a one-click **Add to Top left** button that adds it to both `inactive_controls` and `active_controls`. Also renamed the control option label from **Camera name** to **Camera name / switcher**.

### Fixed
- **Dynamic Multi-Camera Default Overlay Controls (#4)**: Multi-camera Timeline cards with untouched (omitted) overlay controls now automatically include `camera_name` in `top_left` on hover/tap while keeping single-camera cards and idle overlays clean. Removed hardcoded `inactive_controls` and `active_controls` from `UnifiProtectTimelineCard.getStubConfig` (explicit `{}` clears remain preserved) and cleanly migrated `camera` ↔ `cameras` when switching view modes in the editor.

## [0.1.0-beta.14] - 2026-12-28

### Added
- **Configurable Default Event Filters (`default_filters`)**: Added `default_filters` to both the Timeline card (`custom:unifi-protect-timeline-card`) and standalone Filters card (`custom:unifi-protect-filters-card`), along with a **Default active filters** multi-select in their visual editors. Pre-selects detection types on initial load (leaving empty shows all events) while preserving instant client-side chip toggling and never overwriting manual selections.

### Fixed
- **Device Registry Unpacking Crash & HA 2027.9 Deprecation (#3)**: Hardened `ProtectBridge._match_ha_camera_entities` against variable-length `identifiers` and `connections` tuples (e.g., AdGuard Home's 4-tuple identifiers) so unrelated integrations can no longer crash `unifi_protect_timeline/status`. Replaced deprecated `device_registry.devices.values()` mapping access with HA 2027.9-compatible scoped/direct iteration and hoisted registry collection out of the per-camera loop.
- **Clipped Multi-Camera Switcher Popover (#4)**: Refactored `.camera-popover` into a scrollable, viewport-clamped floating overlay (using the HTML Top Layer with `position: fixed` fallback) mounted outside transformed overlay slots so 10+ camera lists are never clipped by `.player-root` or `ha-card` across all 8 overlay zones and fullscreen modes.

## [0.1.0-beta.13] - 2026-12-27

### Added
- **Draggable & Reorderable Overlay Control Chips**: Replaced the non-reorderable multi-select dropdown inside **Controls when idle**, **Controls on hover / tap**, and **Controls in fullscreen** with draggable control chips that can be reordered within a zone, dragged across zones, or nudged with `‹`/`›` step buttons (with `Left → Right` / `Top → Bottom` order hints and a `+ Add control…` dropdown showing cross-zone moves).

## [0.1.0-beta.12] - 2026-12-27

### Changed
- **Floating Zoom Popover**: Replaced the inline expanding zoom pill (`− 2x + ×`) with a compact zoom button (`2x` when zoomed) that opens a floating glass slider popover matching **Playback speed**, preventing bottom-edge wrapping and keeping button alignment crisp in narrow tiles.
- **Top-Level Interactions Panel**: Moved `tap_action`, `hold_action`, and `double_tap_action` out of **Sections & Order → Viewer** into a dedicated top-level **Interactions** panel in the Timeline card editor (right before **Playback & Sync**) so card-wide actions match standard Home Assistant expectations.

### Fixed
- **Overlay Row Width When Center Zone Is Empty**: Switched `.overlay-row` to flex layout (`no-center`) whenever `top_center` or `bottom_center` has no controls so left and right overlay zones share 100% of the viewer width instead of being capped at 50%.

## [0.1.0-beta.11] - 2026-12-27

### Added
- **Inline Expandable Section Settings (`Sections & Order`)**: Moved section-specific options directly inside expandable rows for **Viewer**, **Timeline Scrubber**, **Detection Filters**, and **Recent Detections** in the Timeline card editor, while keeping viewer overlay editors and **Playback & Sync** as clean top-level panels below. Drag-and-drop now ignores sliders/inputs/buttons inside expanded rows.
- **8-Zone Customizable Fullscreen Controls (`fullscreen_controls`)**: Added a third **Controls in fullscreen** 8-zone editor panel to both Timeline and Camera card editors, supporting all viewer controls plus `transport` (5-button playback dock, vertical in middle-left/right zones) and `timeline_toggle` (compact timeline drawer). Exit Fullscreen and zoomed-in reset controls remain safeguarded automatically.

### Fixed
- **Timeline Timestamp Pill Vertical Jump**: Matched scrubber header top padding (`8px`) across expanded and collapsed states and normalized `.header-pill-btn`, `.timestamp-pill`, and `.live-jump-chip` heights (`36px`, `30px` compact) so the date/time pill never shifts when toggling the timeline.
- **Uniform Viewer Overlay Button Sizing**: Unified all overlay controls (`camera_name`, `live_badge`, `last_event`, `audio`, `fullscreen`, `zoom`, `speed`, `download`, and fullscreen transport buttons) around shared `--upt-ctrl-size`/`--upt-ctrl-icon`/`--upt-ctrl-font` tokens (`36px` inline, `40px` fullscreen, `30px` narrow `≤380px` tiles) and removed resting `opacity: 0.72` on the zoom button.
- **Editor Dropdown Clipping**: Switched expandable editor panels from `overflow: hidden` to `overflow: visible` and stopped nested sub-form `value-changed` events from double-bubbling.

## [0.1.0-beta.10] - 2026-12-27

### Added
- **8-Zone Modular Overlay Editor (`+ Add zone`)**: Upgraded `inactive_controls` and `active_controls` into 8 edge-zone maps (`top_left`, `top_center`, `top_right`, `middle_left`, `middle_right`, `bottom_left`, `bottom_center`, `bottom_right`) with smart directional popovers (down/up/left/right/center), automatic control-move deduplication across zones, and a zoom reset safeguard while zoomed in. Default Timeline active controls now sit cleanly along the bottom edge (`bottom_left: [live_badge]`, `bottom_right: [speed, download, audio, zoom, fullscreen]`).
- **Dedicated Detection Filters Section & Card (`custom:unifi-protect-filters-card`)**: Separated detection filters from playback transport and events into a standalone `<upt-filter-bar>` component, an independent `filters` section on the Timeline card, and a dedicated `unifi-protect-filters-card` synced via `sync_group`. Removed duplicated filter toggles/bars from Controls and Events cards.
- **Reorderable Sections & Order Editor**: Replaced separate section toggle booleans in the Timeline card editor with a drag-and-drop + ↑/↓ arrow + toggle-switch list controlling all 5 sections (`video`, `timeline`, `controls`, `filters`, `events`).
- **Floating Timeline Zoom Dropdown (6 Presets)**: Replaced the horizontal inline zoom drawer with a floating popover right below the zoom button (`24h`, `6h`, `3h`, `1h`, `15m`, `5m`) with outside-click and `Escape` dismissal, plus card overflow handling so popovers never clip.

### Fixed
- **Collapsed Timeline Header**: Removed the duplicate left `Timeline ⌄` button when collapsed so only the centered timestamp, optional `LIVE` pill, and single right expand arrow appear (calendar & zoom remain hidden until expanded).
- **Timeline Zoom `+`/`-` Preset Stepping**: Fixed `stepZoom` to step cleanly through the 6 discrete zoom presets instead of multiplying by `0.5`/`2` (which landed on unrecognized spans coerced to `"1h"`), and displayed accurate labels (e.g., `45m`, `2.5h`) for custom pinch/wheel zoom spans.

## [0.1.0-beta.9] - 2026-12-27

### Added
- **Identical Idle & Active Control Sets (`inactive_controls` / `active_controls`)**: Replaced the overlapping `controls_visibility`, `controls_style`, `idle_controls`, and individual `show_*` toggles with two identical chips multi-select pickers (`camera_name`, `live_badge`, `last_event`, `audio`, `fullscreen`, `zoom`, `speed`, `download`) in both the Timeline and Camera card editors. Empty `active_controls` keeps `inactive_controls` static without flickering on hover. Existing `beta.8` YAML configs remain auto-migrated.
- **Dynamic Sync Group Combobox**: Replaced the plain `sync_group` text box across all five card editors with a native HA `select` combobox (`custom_value: true`) that automatically discovers existing sync groups from active `TimelineStore` sessions, the current dashboard config (`lovelace/config` WS, including stacks/grids/Bubble Card popups), and recent `localStorage` entries while still letting you type new group names.
- **Double-Tap Zoom Conflict Warning**: Enabled pinch/double-tap zoom (`enable_zoom: true`) by default on standalone Camera cards and added a warning banner in both Timeline and Camera card editors whenever `enable_zoom` is enabled alongside a `double_tap_action` (which overrides inline double-tap zoom while leaving pinch zoom and fullscreen double-tap zoom intact).

### Fixed
- **Standalone Camera Card Fullscreen Controls & Zoom**: Decoupled tap-to-toggle HUD from `enableZoom`, always enabled pinch/double-tap zoom and tap-to-toggle HUD in fullscreen, paused card `GestureHandler` while fullscreen is active (and during multi-touch pinch), and emitted `fullscreen-change` so standalone Camera cards lazily attach/upgrade a session with events and scrub tracks while in fullscreen.
- **Duplicate Camera Selectors in Editors**: Removed simultaneous single/multi camera pickers from the Camera, Controls, and Events card editors so only one camera selector renders at a time (driven by `show_live_grid` on Camera card and `mode` on Controls/Events cards).

## [0.1.0-beta.8] - 2026-12-27

### Added
- **Modular Synced Lovelace Cards (`sync_group`)**: Added four standalone companion cards in the same bundle, all synchronized via a shared `TimelineStore` (`sync_group`) powered by the full `beta.7` playback/caching/timelapse engine:
  - `custom:unifi-protect-camera-card` — Blank-by-default minimal live viewer with zero polling when standalone, optional badges (`show_camera_name`, `show_live_badge`, `show_last_event`), optional zoom/controls, and native Home Assistant / Bubble Card `#popup` actions (`tap_action`, `hold_action`, `double_tap_action`).
  - `custom:unifi-protect-scrubber-card` — Standalone center-locked timeline scrubber with multi-track detections, inline zoom & jump-to-time sheets, and collapse toggle.
  - `custom:unifi-protect-controls-card` — Standalone 5-button playback transport dock and scrollable detection filter strip (`show_transport_dock`, `show_filter_chips`).
  - `custom:unifi-protect-events-card` — Standalone Recent Detections filmstrip/list with overlapping event grouping, optional inline filters, and post-select `tap_action`.
- **Two-Tier Viewer Auto-Hide & Overlay Controls**: Extended auto-hide beyond fullscreen into normal card mode with `controls_visibility` (`auto` / `always` / `never`), `controls_style` (`full` / `minimal` / `none`), `idle_controls` (`none` to hide all, or `minimal` to drop from full to minimal), `aspect_ratio` (`16:9`, `4:3`, `1:1`, `21:9`, `auto`), `show_camera_name`, `show_live_badge`, `show_zoom_controls`, `enable_zoom`, `show_last_event`, and `@container (max-width: 380px)` compact tile scaling.
- **Configurable Card Sections & Actions on Main Card**: Added `sections`, `show_video`, `show_timeline`, `show_controls`, `show_events`, `sync_group`, and HA `tap_action`/`hold_action`/`double_tap_action` to `unifi-protect-timeline-card` while keeping backwards compatibility with `show_filmstrip` and `show_event_drawer`.

### Changed
- **Native Home Assistant `<ha-form>` Editors with UniFi-Only Camera Filtering**: Replaced the raw HTML card editor with native `<ha-form>` visual editors for all five cards using collapsible sections and filtering camera pickers to `integration: "unifiprotect"` (with automatic fallback for `direct_nvr` setups). Default stub configs also prefer UniFi Protect cameras.

## [0.1.0-beta.7] - 2026-12-18

### Added
- **Real-Time Low-Res Scrubbing (UniFi Protect Timelapse Track)**: In Enhanced Mode, the card preloads a lightweight, bucket-aligned low-resolution timelapse MP4 from UniFi Protect (`fps=4`/`8`/`20` depending on zoom level) in the background. Dragging the timeline now seeks smoothly frame-by-frame in real time without spamming NVR clip exports, and holds the last scrubbed frame behind the frosted loader pill on release until the full-resolution clip is ready.
- **Instant In-Buffer Seeking**: Scrubbing, tapping the timeline, stepping detections, or pressing `-10s` / `+10s` inside the currently loaded video chunk now seeks `video.currentTime` directly at 0ms latency with zero network reload or buffering flash.

### Changed
- **Faster Clip Loading (MP4 Cache + Coalescing + 60s Initial Chunks)**:
  - Added a byte-bounded short-TTL LRU MP4 chunk cache (`48 MiB` / `120s`) and concurrent in-flight request coalescing to `ProtectBridge` so browser HTTP `Range` probes (`bytes=0-1`, `bytes=0-`, moov atom reads) hit memory instead of triggering 2–3× redundant NVR exports per clip.
  - Reduced initial playback chunk length from `180s` to `60s` for faster time-to-first-frame while keeping background continuation prefetches at `180s`.
  - Added `Cache-Control: private, max-age=120` on video proxy responses and optional timelapse `fps` (`1..60`, up to 6h window) support on the WebSocket and HTTP proxy endpoints.

## [0.1.0-beta.6] - 2026-12-18

### Fixed
- **Clean Custom Clip Loading Overlay**: Added a dark SVG `poster` on `<video>` to eliminate Android WebView's default gray play-button placeholder while clips buffer, and added a sleek frosted-glass `"Loading clip…"` pill over a softly blurred preview backdrop tied to real `<video>` buffering events (`loadstart`/`waiting`/`loadeddata`/`canplay`).
- **Single-Finger Panning When Zoomed In**: Fixed single-finger touch pan stopping after 1–2 pixels by ignoring bubbled `lostpointercapture` events emitted when Android/mobile browsers transfer implicit touch capture from child `<video>` / `<ha-camera-stream>` elements to `.media-viewport`, capturing immediately on `pointerdown` while zoomed, and applying `touch-action: none` to zoomed children.
- **Touch Gesture Reliability on Timeline & Strip**: Applied the same `e.target !== e.currentTarget` guard on `@lostpointercapture` in the timeline canvas and detections strip so touch gestures (including double-tap-and-drag zoom) are never cancelled by child capture handoffs.

## [0.1.0-beta.5] - 2026-12-18

### Added
- **Video Player Digital Pan & Zoom (`1x`–`5x`)**: Added two-finger pinch-to-zoom, double-tap/double-click zoom (`1x ↔ 2.5x`), drag-to-pan while zoomed in, and a subtle zoom/reset pill in the player without hijacking desktop dashboard scrolling.
- **Fullscreen Playback HUD & Toggleable Simplified Timeline**: Added an auto-hiding fullscreen bottom HUD with `Prev`, `-10s`, `Play/Pause` (or `LIVE`), `+10s`, `Next`, keyboard shortcuts (`Space`, `←`/`→`, `Shift+←`/`→`, `T`, `M`, `F`, `+`/`-`/`0`), and a **Timeline** toggle button (hidden by default) that reveals a compact dark-glass scrub bar right inside fullscreen. Also added Shadow DOM `fullscreenElement` support and a viewport-fill fallback for webviews/iOS where native fullscreen is unavailable.
- **Overlapping Detection Grouping in Strip & List**: Automatically groups overlapping detections of different types on the same camera (e.g. `Animal` + `Motion` or `Face` + `Person` + `Motion`) into a single card/row with responsive color-coded chips (stacking horizontally/vertically and showing the smartest chip + `+1`/`+2` overflow when tight), preferring the smartest detection's thumbnail while unioning the duration. Individual raw tracks remain separate on the timeline, and grouping can be toggled via `group_overlapping_events` (default `true`) in YAML or the visual card editor.

### Changed
- **Cleaner Playback Speed Slider Popover**: Removed the redundant row of `0.5x`–`8x` preset buttons beneath the notched speed slider for a tighter, cleaner popover.

## [0.1.0-beta.4] - 2026-12-17

### Added
- **Notched Playback Speed Slider Popover**: Tapping the playback speed button (`1x`) now opens a floating glass popover with a notched range slider and direct-tap speed buttons (`0.5x`, `1x`, `2x`, `4x`, `8x`), so you can jump straight to any speed without cycling through every option.
- **Collapsible Timeline Scrub Bar**: Added a collapse/expand toggle in the scrubber header and a `timeline_collapsed` card option (plus visual editor checkbox) to control whether the scrub bar starts collapsed by default.
- **Double-Tap-and-Drag Zoom**: Added smooth vertical double-tap-and-drag zoom (drag down to zoom in, drag up to zoom out) alongside fixed two-finger pinch-to-zoom on touch devices.
- **`detections_view` Card Setting**: Added an explicit `detections_view` (`strip` | `list`) setting in YAML and the visual card editor with horizontal **Strip** as the default.

### Changed
- **Multi-Track Timeline Detection Lines**: Replaced oversized overlapping detection circles on the timeline with stacked, color-coded horizontal tracks (one track per detection type) sized accurately to event duration (`min-width: 3px`) so simultaneous overlapping detections remain visible side-by-side; detection icons now render inline only when zoomed in or wide enough (`>= 22px`).

### Fixed
- **Desktop Sticky Playhead**: Moved `pointerup`, `pointercancel`, and `lostpointercapture` listeners directly onto the pointer-capturing `.lanes-area` container so releasing the mouse button cleanly ends scrubbing every time.
- **Mobile Phantom Zoom & Broken Pinch**: Eliminated stale pointer ID leaks caused by the missing `pointerup` handler on `.lanes-area` (which previously turned subsequent single-finger scrubs into unintended pinch zooms and broke two-finger pinching), and applied `touch-action: none` directly on the scrub lanes.
- **Desktop Detections Strip Scrolling**: Enabled horizontal scrolling on the detections filmstrip on desktop via mouse wheel, mouse click-and-drag, floating left/right scroll buttons, and a subtle fine-pointer scrollbar (plus mouse-wheel horizontal scrolling on the filter chips row).
- **Detections Strip Left Padding**: Added `scroll-padding-inline: 12px` so scroll-snap no longer clips the `12px` left padding on the first detection card.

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
