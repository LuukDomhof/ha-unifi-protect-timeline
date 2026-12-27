import { html } from "lit";
import { customElement } from "lit/decorators.js";
import {
  DEFAULT_TIMELINE_ACTIVE_CONTROLS,
  DEFAULT_TIMELINE_INACTIVE_CONTROLS,
  DEFAULT_VISIBLE_FILTERS,
  UI_ICONS,
} from "./constants";
import "./editors/overlay-zones-editor";
import "./editors/sections-order-editor";
import type { CardConfig, CardSection, OverlayZoneMap } from "./types";
import {
  hasAction,
  resolveCardSections,
  resolveOverlayControlZones,
} from "./utils/ha-actions";
import { buildSyncGroupSelector } from "./utils/sync-groups";
import {
  ASPECT_RATIO_OPTIONS,
  DOUBLE_TAP_ZOOM_WARNING,
  QUALITY_OPTIONS,
  SHARED_FILTER_OPTIONS,
  UptBaseEditor,
  VIEW_MODE_OPTIONS,
  ZOOM_OPTIONS,
  buildCameraSelector,
  type CameraPickerStrategy,
  type HaFormSchema,
  type HaFormSelectorOption,
} from "./editors/ha-form-helper";

const DETECTIONS_VIEW_OPTIONS: HaFormSelectorOption[] = [
  { value: "strip", label: "Strip (Horizontal Filmstrip)" },
  { value: "list", label: "List (Vertical Drawer)" },
];

const LABELS: Record<string, string> = {
  mode: "View mode",
  camera: "Camera",
  cameras: "Cameras",
  title: "Title (optional)",
  show_live_grid: "Show multi-camera live grid",
  aspect_ratio: "Aspect ratio",
  timeline_height: "Timeline height (px)",
  timeline_collapsed: "Collapse timeline scrub bar by default",
  detections_view: "Default detections layout",
  group_overlapping_events: "Group overlapping detections in strip & list",
  enable_zoom: "Enable pinch & double-tap zoom",
  default_zoom: "Default zoom",
  playback_quality: "Playback quality",
  visible_filters: "Visible detection filter chips",
  sync_group: "Sync group (optional)",
  tap_action: "Tap action",
  hold_action: "Hold action",
  double_tap_action: "Double-tap action",
};

const HELPERS: Record<string, string> = {
  camera: "Filtered to UniFi Protect cameras when available.",
  cameras: "Select cameras for stacked lanes or quick switching.",
  sync_group:
    "Pick an existing sync group from this dashboard or type a new name to link cards together.",
  tap_action:
    "Tip: Use Navigate with #popup-name to open a Bubble Card popup.",
  double_tap_action:
    "Overrides inline double-tap zoom on the card (double-tap zoom still works in fullscreen).",
};

@customElement("unifi-protect-timeline-card-editor")
export class UnifiProtectTimelineCardEditor extends UptBaseEditor<CardConfig> {
  constructor() {
    super("custom:unifi-protect-timeline-card");
  }

  protected getLabel(name: string): string {
    return LABELS[name] ?? name;
  }

  protected getHelper(name: string): string | undefined {
    return HELPERS[name];
  }

  protected override getWarnings(config: CardConfig): string[] {
    if (config.enable_zoom !== false && hasAction(config.double_tap_action)) {
      return [DOUBLE_TAP_ZOOM_WARNING];
    }
    return [];
  }

  protected override emitConfigValues(nextValues: Record<string, unknown>): void {
    const patched: Record<string, unknown> = { ...nextValues };
    if (patched.detections_view === "strip" || patched.detections_view === "list") {
      patched.show_event_drawer = patched.detections_view === "list";
    }
    super.emitConfigValues(patched);
  }

  protected getFormData(config: CardConfig): Record<string, unknown> {
    return {
      mode: config.mode ?? "single",
      camera: config.camera ?? "",
      cameras: config.cameras ?? (config.camera ? [config.camera] : []),
      title: config.title ?? "",
      show_live_grid: Boolean(config.show_live_grid),
      aspect_ratio: config.aspect_ratio ?? "16:9",
      timeline_height: config.timeline_height ?? 150,
      timeline_collapsed: Boolean(config.timeline_collapsed),
      detections_view:
        config.detections_view ?? (config.show_event_drawer ? "list" : "strip"),
      group_overlapping_events: config.group_overlapping_events !== false,
      enable_zoom: config.enable_zoom !== false,
      default_zoom: config.default_zoom ?? "1h",
      playback_quality: config.playback_quality ?? "auto",
      visible_filters: config.visible_filters ?? DEFAULT_VISIBLE_FILTERS,
      sync_group: config.sync_group ?? "",
      tap_action: config.tap_action,
      hold_action: config.hold_action,
      double_tap_action: config.double_tap_action,
    };
  }

  protected getSchema(
    config: CardConfig,
    cameraStrategy: CameraPickerStrategy,
    syncGroups: string[]
  ): HaFormSchema[] {
    const mode = config.mode ?? "single";

    return [
      {
        name: "mode",
        selector: {
          select: { mode: "dropdown", options: VIEW_MODE_OPTIONS },
        },
      },
      mode === "single"
        ? {
            name: "camera",
            selector: buildCameraSelector(cameraStrategy, false),
          }
        : {
            name: "cameras",
            selector: buildCameraSelector(cameraStrategy, true),
          },
      { name: "title", selector: { text: {} } },
      {
        type: "expandable",
        title: "Layout & Display",
        icon: "mdi:view-dashboard-outline",
        schema: [
          ...(mode === "multi"
            ? [{ name: "show_live_grid", selector: { boolean: {} } }]
            : []),
          {
            name: "aspect_ratio",
            selector: {
              select: { mode: "dropdown", options: ASPECT_RATIO_OPTIONS },
            },
          },
          { name: "enable_zoom", selector: { boolean: {} } },
          {
            name: "timeline_height",
            selector: {
              number: {
                min: 80,
                max: 500,
                step: 10,
                mode: "slider",
                unit_of_measurement: "px",
              },
            },
          },
          { name: "timeline_collapsed", selector: { boolean: {} } },
          {
            name: "detections_view",
            selector: {
              select: { mode: "dropdown", options: DETECTIONS_VIEW_OPTIONS },
            },
          },
          { name: "group_overlapping_events", selector: { boolean: {} } },
        ],
      },
      {
        type: "expandable",
        title: "Timeline, Filters & Playback",
        icon: "mdi:timeline-clock-outline",
        schema: [
          {
            type: "grid",
            name: "",
            schema: [
              {
                name: "default_zoom",
                selector: {
                  select: { mode: "dropdown", options: ZOOM_OPTIONS },
                },
              },
              {
                name: "playback_quality",
                selector: {
                  select: { mode: "dropdown", options: QUALITY_OPTIONS },
                },
              },
            ],
          },
          {
            name: "visible_filters",
            selector: {
              select: {
                multiple: true,
                mode: "dropdown",
                options: SHARED_FILTER_OPTIONS,
              },
            },
          },
        ],
      },
      {
        type: "expandable",
        title: "Interactions & Sync",
        icon: "mdi:gesture-tap",
        schema: [
          { name: "sync_group", selector: buildSyncGroupSelector(syncGroups) },
          { name: "tap_action", selector: { ui_action: {} } },
          { name: "hold_action", selector: { ui_action: {} } },
          { name: "double_tap_action", selector: { ui_action: {} } },
        ],
      },
    ];
  }

  protected override renderAfterForm() {
    const sections = resolveCardSections(this._config);
    const controls = resolveOverlayControlZones(this._config, {
      inactive: DEFAULT_TIMELINE_INACTIVE_CONTROLS,
      active: DEFAULT_TIMELINE_ACTIVE_CONTROLS,
    });

    return html`
      <div class="upt-panels">
        <details class="upt-expand">
          <summary>
            <span class="upt-expand-title">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d=${UI_ICONS.formatList}></path>
              </svg>
              <span>Sections &amp; Order</span>
            </span>
            <svg class="upt-expand-chevron" viewBox="0 0 24 24" aria-hidden="true">
              <path d=${UI_ICONS.chevronDown}></path>
            </svg>
          </summary>
          <div class="upt-expand-body">
            <upt-sections-order-editor
              .value=${sections}
              @sections-changed=${(e: CustomEvent<{ sections: CardSection[] }>) => {
                this.emitConfigValues({
                  sections: e.detail.sections,
                  show_video: undefined,
                  show_timeline: undefined,
                  show_controls: undefined,
                  show_events: undefined,
                  show_filmstrip: undefined,
                });
              }}
            ></upt-sections-order-editor>
          </div>
        </details>

        <details class="upt-expand">
          <summary>
            <span class="upt-expand-title">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d=${UI_ICONS.cctv}></path>
              </svg>
              <span>Controls when idle</span>
            </span>
            <svg class="upt-expand-chevron" viewBox="0 0 24 24" aria-hidden="true">
              <path d=${UI_ICONS.chevronDown}></path>
            </svg>
          </summary>
          <div class="upt-expand-body">
            <upt-overlay-zones-editor
              .hass=${this.hass}
              .haFormReady=${this.haFormReady}
              .value=${controls.inactive}
              emptyHint="No controls shown at rest — viewer stays completely clean."
              @zones-changed=${(e: CustomEvent<{ zones: OverlayZoneMap }>) => {
                this.emitConfigValues({ inactive_controls: e.detail.zones });
              }}
            ></upt-overlay-zones-editor>
          </div>
        </details>

        <details class="upt-expand">
          <summary>
            <span class="upt-expand-title">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d=${UI_ICONS.magnifyPlus}></path>
              </svg>
              <span>Controls on hover / tap</span>
            </span>
            <svg class="upt-expand-chevron" viewBox="0 0 24 24" aria-hidden="true">
              <path d=${UI_ICONS.chevronDown}></path>
            </svg>
          </summary>
          <div class="upt-expand-body">
            <upt-overlay-zones-editor
              .hass=${this.hass}
              .haFormReady=${this.haFormReady}
              .value=${controls.active}
              emptyHint="No hover/tap zones — idle controls remain static without flickering."
              @zones-changed=${(e: CustomEvent<{ zones: OverlayZoneMap }>) => {
                this.emitConfigValues({ active_controls: e.detail.zones });
              }}
            ></upt-overlay-zones-editor>
          </div>
        </details>
      </div>
    `;
  }
}
