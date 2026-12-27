# UniFi Protect Timeline for Home Assistant

A **single HACS Integration** (`custom_components/unifi_protect_timeline/`) that bundles and auto-registers a suite of Lovelace cards delivering a **native UniFi Protect–like experience** inside Home Assistant: low-latency live view, real-time timelapse scrubbing, instant in-buffer seeking, digital pan & zoom, auto-hiding fullscreen HUD, a center-locked multi-track timeline, smart-detection filters, overlapping event grouping, clip downloads, and modular synced cards.

---

## Included Lovelace Cards

All five cards are bundled in `unifi-protect-timeline-card.js` and use native Home Assistant `<ha-form>` visual editors filtered to **UniFi Protect cameras** (with automatic fallback for `direct_nvr` setups):

| Card | Type | Purpose |
| --- | --- | --- |
| **UniFi Protect Timeline Card** | `custom:unifi-protect-timeline-card` | All-in-one card with configurable/reorderable sections (`video`, `timeline`, `controls`, `events`), auto-hiding controls, timelapse scrubbing, digital zoom, and detections filmstrip/list. |
| **UniFi Protect Camera** | `custom:unifi-protect-camera-card` | Blank-by-default minimal live viewer with zero polling when standalone, optional badges/controls/zoom, and native Home Assistant / Bubble Card actions (`tap_action`, `hold_action`, `double_tap_action`). |
| **UniFi Protect Timeline Scrubber** | `custom:unifi-protect-scrubber-card` | Standalone center-locked timeline scrubber with multi-track detections, inline zoom & jump-to-time sheets, and collapse toggle synced via `sync_group`. |
| **UniFi Protect Controls** | `custom:unifi-protect-controls-card` | Standalone 5-button playback transport dock and scrollable detection filter strip (`show_transport_dock`, `show_filter_chips`) synced via `sync_group`. |
| **UniFi Protect Events** | `custom:unifi-protect-events-card` | Standalone Recent Detections filmstrip/list with overlapping event grouping, optional inline filters, and post-select `tap_action` (e.g., open a popup). |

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

*(Standalone Basic Mode)*: Download `unifi-protect-timeline-card.js` from a GitHub Release, place it in `/config/www/`, and register it as a JavaScript Module dashboard resource.

---

## Card Configuration Examples

### Single-Camera Timeline (Two-Tier Auto-Hiding Controls)

```yaml
type: custom:unifi-protect-timeline-card
camera: camera.front_door_high_resolution_channel
mode: single
default_zoom: 1h
playback_quality: auto
detections_view: strip
group_overlapping_events: true
timeline_collapsed: false
timeline_height: 150
controls_visibility: auto
controls_style: full
idle_controls: none # or "minimal" to keep compact Mute/Fullscreen/LIVE when idle
show_live_badge: true
show_camera_name: false
show_zoom_controls: true
enable_zoom: true
show_last_event: false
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

Any combination of cards sharing the same `sync_group` stays synchronized (active camera, playhead, filters, events, playback state, and zoom):

```yaml
# Video column
type: custom:unifi-protect-camera-card
camera: camera.front_door_high_resolution_channel
sync_group: front_door
controls_visibility: auto
controls_style: full
idle_controls: minimal
show_live_badge: true
show_last_event: true
enable_zoom: true
show_zoom_controls: true

# Scrubber card
type: custom:unifi-protect-scrubber-card
sync_group: front_door
default_zoom: 1h
timeline_height: 150

# Controls card
type: custom:unifi-protect-controls-card
sync_group: front_door
show_transport_dock: true
show_filter_chips: true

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
| `sync_group` | `string` | — | Shared group name linking separate cards together. |
| `sections` | `('video' \| 'timeline' \| 'controls' \| 'events')[]` | All 4 | Optional custom section ordering inside the main card. |
| `show_video` / `show_timeline` / `show_controls` / `show_events` | `boolean` | `true` | Toggle individual sections in the main card. |
| `show_live_grid` | `boolean` | `false` | Optional compact multi-camera live grid above the timeline in multi mode. |
| `aspect_ratio` | `'16:9' \| '4:3' \| '1:1' \| '21:9' \| 'auto'` | `'16:9'` | Viewer aspect ratio (`auto` fills HA Sections grid height). |
| `controls_visibility` | `'auto' \| 'always' \| 'never'` | `'auto'` (`'never'` on Camera card) | When to show active viewer controls. |
| `controls_style` | `'full' \| 'minimal' \| 'none'` | `'full'` (`'none'` on Camera card) | Active overlay control tier. |
| `idle_controls` | `'none' \| 'minimal'` | `'none'` | Control tier displayed when auto-hidden or set to `never`. |
| `show_camera_name` | `boolean` | `false` | Show camera name badge over live video. |
| `show_live_badge` | `boolean` | `true` (`false` on Camera card) | Show the `LIVE` indicator pill. |
| `show_zoom_controls` | `boolean` | `true` (`false` on Camera card) | Show the digital zoom button in the viewer. |
| `enable_zoom` | `boolean` | `true` (`false` on Camera card) | Enable pinch-to-zoom, double-tap zoom, and zoomed pan. |
| `show_last_event` | `boolean` | `false` | Show a subtle latest-event badge (e.g. `Person • 3m ago`). |
| `default_zoom` | `'24h' \| '6h' \| '1h' \| '15m' \| '5m'` | `'1h'` | Initial timeline time span. |
| `playback_quality` | `'auto' \| 'high' \| 'medium' \| 'low'` | `'auto'` | `'auto'` uses low/medium stream while scrubbing and high stream during playback. |
| `visible_filters` | `string[]` | All core filters | Which detection filter chips appear in the controls bar. |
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
