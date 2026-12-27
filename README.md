# UniFi Protect Timeline for Home Assistant

A **single HACS Integration** (`custom_components/unifi_protect_timeline/`) that bundles and auto-registers a suite of Lovelace cards delivering a **native UniFi Protect–like experience** inside Home Assistant: low-latency live view, real-time timelapse scrubbing, instant in-buffer seeking, digital pan & zoom, auto-hiding fullscreen HUD, a center-locked multi-track timeline, smart-detection filters, overlapping event grouping, clip downloads, and modular synced cards.

---

## Included Lovelace Cards

All six cards are bundled in `unifi-protect-timeline-card.js` and use native Home Assistant `<ha-form>` visual editors filtered to **UniFi Protect cameras** (with automatic fallback for `direct_nvr` setups):

| Card | Type | Purpose |
| --- | --- | --- |
| **UniFi Protect Timeline Card** | `custom:unifi-protect-timeline-card` | All-in-one card with 5 reorderable sections (`video`, `timeline`, `controls`, `filters`, `events`), 8-zone modular overlays, floating zoom dropdown, timelapse scrubbing, digital zoom, and detections filmstrip/list. |
| **UniFi Protect Camera** | `custom:unifi-protect-camera-card` | Blank-by-default minimal live viewer with zero polling when standalone, 8-zone configurable overlays, zoom, and native Home Assistant / Bubble Card actions (`tap_action`, `hold_action`, `double_tap_action`). |
| **UniFi Protect Timeline Scrubber** | `custom:unifi-protect-scrubber-card` | Standalone center-locked timeline scrubber with multi-track detections, floating zoom dropdown, jump-to-time sheet, and collapse toggle synced via `sync_group`. |
| **UniFi Protect Controls** | `custom:unifi-protect-controls-card` | Standalone 5-button playback transport dock synced via `sync_group`. |
| **UniFi Protect Filters** | `custom:unifi-protect-filters-card` | Standalone detection filter chip strip synced via `sync_group` to filter Timeline Scrubber and Events cards together. |
| **UniFi Protect Events** | `custom:unifi-protect-events-card` | Standalone Recent Detections filmstrip/list with overlapping event grouping, post-select `tap_action` (e.g., open a popup), and `sync_group` filtering. |

---

## Enhanced Mode vs. Basic Mode

The integration/cards automatically probe `unifi_protect_timeline/status` over WebSocket and select the best available mode:

| Capability | Enhanced Mode (Integration Configured) | Basic Mode (Card Only / Fallback) |
| --- | --- | --- |
| **24/7 Continuous Scrubbing** | Yes (cached MP4 chunks + prefetch + in-buffer seek) | No (event clip playback only) |
| **Real-Time Timelapse Scrubbing** | Yes (background low-res timelapse track) | Unavailable |
| **Arbitrary Date History** | Yes (direct NVR query) | Limited to HA Recorder retention |
| **Hover Event Thumbnails** | Yes (signed proxy + LRU cache) | Unavailable |
| **Download Clip Button** | Yes (MP4 attachment download) | Unavailable |
| **Multi-Camera Stacked Lanes** | Yes | Yes (from HA entities & media source) |
| **Setup** | Zero-config reuse of HA `unifiprotect` | Drop-in JS resource only |

---

## Installation (HACS)

1. Open **HACS** in Home Assistant → **⋮ (top-right)** → **Custom repositories**.
2. Add `https://github.com/LuukDomhof/ha-unifi-protect-timeline` with category **Integration**.
3. Search for **UniFi Protect Timeline**, click **Download**, and **Restart Home Assistant**.
4. *(For Enhanced Mode)* Go to **Settings → Devices & services → Add integration → UniFi Protect Timeline** and complete the zero-config setup (reuses your existing Home Assistant `unifiprotect` integration, or optionally connects directly to an NVR).
5. Hard-refresh your browser (`Ctrl+F5` / `Cmd+Shift+R`), edit a dashboard, click **Add Card**, and search for **UniFi Protect**.

*(Standalone Basic Mode)*: Copy `custom_components/unifi_protect_timeline/www/unifi-protect-timeline-card.js` from the repository, place it in `/config/www/`, and register it as a JavaScript Module dashboard resource.

---

## Card Configuration Examples

### Single-Camera Timeline (8-Zone Overlays & Reorderable Sections)

```yaml
type: custom:unifi-protect-timeline-card
camera: camera.front_door_high_resolution_channel
mode: single
sections:
  - video
  - timeline
  - controls
  - filters
  - events
default_zoom: 1h
playback_quality: auto
detections_view: strip
group_overlapping_events: true
timeline_collapsed: false
timeline_height: 150
inactive_controls: {}
active_controls:
  bottom_left:
    - live_badge
  bottom_right:
    - speed
    - download
    - audio
    - zoom
    - fullscreen
enable_zoom: true
```

### Minimal Camera Viewer (Blank by Default + Bubble Card Popup)

```yaml
type: custom:unifi-protect-camera-card
camera: camera.front_door_high_resolution_channel
aspect_ratio: 16:9
tap_action:
  action: navigate
  navigation_path: "#front-door-popup"
```

### Modular Synced Layout (`sync_group`)

Any combination of cards sharing the same `sync_group` stays synchronized (active camera, playhead, filters, events, playback state, and zoom). In the visual editor, `sync_group` offers a dynamic combobox listing existing groups from the dashboard plus custom entry:

```yaml
# Video column
type: custom:unifi-protect-camera-card
camera: camera.front_door_high_resolution_channel
sync_group: front_door
inactive_controls:
  bottom_left:
    - last_event
active_controls:
  top_left:
    - camera_name
  bottom_left:
    - live_badge
    - last_event
  bottom_right:
    - speed
    - download
    - audio
    - zoom
    - fullscreen
enable_zoom: true

# Scrubber card
type: custom:unifi-protect-scrubber-card
sync_group: front_door
default_zoom: 1h
timeline_height: 150

# Playback transport card
type: custom:unifi-protect-controls-card
sync_group: front_door

# Detection filters card (filters both Scrubber & Events together)
type: custom:unifi-protect-filters-card
sync_group: front_door

# Events feed card (jumps the video AND optionally opens a popup)
type: custom:unifi-protect-events-card
title: Recent Events
sync_group: front_door
detections_view: list
group_overlapping_events: true
default_zoom: 6h
max_height: 420
tap_action:
  action: navigate
  navigation_path: "#front-door-popup"
```

### All-in-One Card Options (`unifi-protect-timeline-card`)

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `camera` | `string` | — | Primary UniFi Protect camera entity ID (`camera.*`). |
| `cameras` | `string[]` | `[]` | List of camera entity IDs for multi-camera mode or camera switcher. |
| `mode` | `'single' \| 'multi'` | `'single'` | Single-camera lane or stacked multi-camera synchronized lanes. |
| `sync_group` | `string` | — | Shared group name linking separate cards together (dynamic picker in visual editor). |
| `sections` | `('video' \| 'timeline' \| 'controls' \| 'filters' \| 'events')[]` | All 5 | Reorderable sections inside the main card (drag or ↑/↓, toggle, and expand each section's settings inline in the visual editor). |
| `show_live_grid` | `boolean` | `false` | Optional compact multi-camera live grid above the timeline in multi mode. |
| `aspect_ratio` | `'16:9' \| '4:3' \| '1:1' \| '21:9' \| 'auto'` | `'16:9'` | Viewer aspect ratio (`auto` fills HA Sections grid height). |
| `inactive_controls` | `OverlayZoneMap` | `{}` | Map of edge zones (`top_left`, `top_center`, `top_right`, `middle_left`, `middle_right`, `bottom_left`, `bottom_center`, `bottom_right`) to control lists shown at rest. |
| `active_controls` | `OverlayZoneMap` | `{ bottom_left: [live_badge], bottom_right: [speed, download, audio, zoom, fullscreen] }` (`{}` on Camera card) | Map of edge zones shown on hover/tap (reverts after ~2.5s; when empty, `inactive_controls` stay static without flickering). |
| `fullscreen_controls` | `FullscreenZoneMap` | `{ top_left: [camera_name], top_right: [speed, download, audio, fullscreen], bottom_left: [live_badge], bottom_center: [transport, timeline_toggle], bottom_right: [zoom] }` | Map of 8 edge zones shown in fullscreen mode. Supports all viewer controls plus `transport` (5-button playback dock) and `timeline_toggle` (compact timeline drawer). Exit Fullscreen is always kept as a safety hatch if omitted. |
| `enable_zoom` | `boolean` | `true` | Enable inline pinch-to-zoom, double-tap zoom, and zoomed pan. Fullscreen always enables zoom; a configured `double_tap_action` overrides inline double-tap zoom (with a warning in the editor). |
| `default_zoom` | `'24h' \| '6h' \| '3h' \| '1h' \| '15m' \| '5m'` | `'1h'` | Initial timeline time span. |
| `playback_quality` | `'auto' \| 'high' \| 'medium' \| 'low'` | `'auto'` | `'auto'` uses low/medium stream while scrubbing and high stream during playback. |
| `visible_filters` | `string[]` | All core filters | Which detection filter chips appear in the filters bar. |
| `detections_view` | `'strip' \| 'list'` | `'strip'` | Default layout for the Recent Detections section. |
| `group_overlapping_events` | `boolean` | `true` | Group overlapping detections of different types into a single card/row. |
| `timeline_collapsed` | `boolean` | `false` | Start with the timeline scrub bar collapsed. |
| `timeline_height` | `number` | `150` | Timeline canvas height in pixels. |
| `title` | `string` | `""` | Optional card fallback label when camera name is unavailable. |
| `tap_action` / `hold_action` / `double_tap_action` | `ActionConfig` | — | Standard Home Assistant actions (supports Bubble Card `#popup` navigation). |

---

## Local Development & Preview

A mock Home Assistant + synthetic UniFi Protect preview harness is included for rapid UI iteration (Full Timeline, Minimal Camera, and Synced Modular Grid):

```bash
cd frontend
npm install
npm run dev
```

Before committing changes, run the verification checklist in [AGENTS.md](AGENTS.md):

```bash
cd frontend
npm run typecheck
npm test
npm run build
cd ..
python3 -m unittest discover -s tests -v
python3 -m py_compile custom_components/unifi_protect_timeline/*.py
```
