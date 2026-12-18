# UniFi Protect Timeline for Home Assistant

A **single HACS Integration** (`custom_components/unifi_protect_timeline/`) that bundles and auto-registers a custom Lovelace card delivering a **native UniFi Protect–like experience** inside Home Assistant: low-latency live view, a scrollable/zoomable/scrubbable 24/7 timeline with detection markers, a date/time picker, smart-detection filters, hover thumbnail previews, and clip downloads.

---

## Enhanced Mode vs. Basic Mode

The card automatically probes `unifi_protect_timeline/status` over WebSocket and selects the best available mode:

| Capability | Enhanced Mode (Integration Configured) | Basic Mode (Card Only / Fallback) |
| --- | --- | --- |
| **24/7 Continuous Scrubbing** | Yes (chunked MP4 streaming + prefetch) | No (event clip playback only) |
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
5. Hard-refresh your browser (`Ctrl+F5` / `Cmd+Shift+R`), edit a dashboard, click **Add Card**, and choose **UniFi Protect Timeline Card**.

*(Standalone Basic Mode)*: Download `unifi-protect-timeline-card.js` from a GitHub Release, place it in `/config/www/`, and register it as a JavaScript Module dashboard resource.

---

## Card Configuration Examples

### Single-Camera Mode

```yaml
type: custom:unifi-protect-timeline-card
title: Front Door Timeline
camera: camera.front_door_high_resolution_channel
mode: single
default_zoom: 1h
playback_quality: auto
show_event_drawer: false
timeline_height: 150
```

### Multi-Camera Mode (Stacked Lanes + Live Grid)

```yaml
type: custom:unifi-protect-timeline-card
title: Exterior Cameras
cameras:
  - camera.front_door_high_resolution_channel
  - camera.driveway_high_resolution_channel
  - camera.backyard_high_resolution_channel
mode: multi
show_live_grid: true
default_zoom: 6h
playback_quality: auto
visible_filters:
  - person
  - vehicle
  - animal
  - package
  - ring
  - motion
timeline_height: 240
```

### Configuration Options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `camera` | `string` | — | Primary camera entity ID (`camera.*`). |
| `cameras` | `string[]` | `[]` | List of camera entity IDs for multi-camera mode or camera switcher. |
| `mode` | `'single' \| 'multi'` | `'single'` | Single-camera lane or stacked multi-camera synchronized lanes. |
| `show_live_grid` | `boolean` | `false` | Optional compact multi-camera live grid above the timeline in multi mode. |
| `default_zoom` | `'24h' \| '6h' \| '1h' \| '15m' \| '5m'` | `'1h'` | Initial timeline time span. |
| `playback_quality` | `'auto' \| 'high' \| 'medium' \| 'low'` | `'auto'` | `'auto'` uses low/medium stream while scrubbing and high stream during playback. |
| `visible_filters` | `string[]` | All core filters | Which detection filter chips appear in the controls bar. |
| `show_filmstrip` | `boolean` | `true` | Whether to display the recent detections section below the controls bar. |
| `detections_view` | `'strip' \| 'list'` | `'strip'` | Default layout for the detections section (`strip` filmstrip or `list` drawer). |
| `group_overlapping_events` | `boolean` | `true` | Merge overlapping detections of different types (e.g. Animal + Motion) into a single card/row with multiple chips in the strip & list while keeping separate tracks on the timeline. |
| `show_event_drawer` | `boolean` | `false` | Legacy alias for starting detections in expanded list mode when `detections_view` is unset. |
| `timeline_collapsed` | `boolean` | `false` | Whether the timeline scrub bar starts collapsed by default. |
| `timeline_height` | `number` | `150` | Timeline canvas height in pixels. |
| `title` | `string` | `""` | Optional card header title. |

---

## Local Development & Preview

A mock Home Assistant + synthetic UniFi Protect preview harness is included for rapid UI iteration:

```powershell
cd frontend
npm.cmd install
npm.cmd run dev
```

Before committing changes, run the verification checklist in [AGENTS.md](AGENTS.md):

```powershell
cd frontend
npm.cmd run typecheck
npm.cmd test
npm.cmd run build
cd ..
python -m unittest discover -s tests -v
python -m py_compile custom_components/unifi_protect_timeline/*.py
```
