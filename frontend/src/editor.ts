import { html, nothing } from "lit";
import { customElement } from "lit/decorators.js";
import {
  DEFAULT_VISIBLE_FILTERS,
  UI_ICONS,
} from "./constants";
import "./editors/overlay-zones-editor";
import "./editors/sections-order-editor";
import type {
  CardConfig,
  CardSection,
  FullscreenZoneMap,
  OverlayZoneMap,
} from "./types";
import {
  addCameraSwitcherToTopLeft,
  hasAction,
  needsCameraSwitcherWarning,
  resolveCardSections,
  resolveFullscreenControlZones,
  resolveTimelineOverlayControlZones,
} from "./utils/ha-actions";
import { buildSyncGroupSelector } from "./utils/sync-groups";
import {
  ASPECT_RATIO_OPTIONS,
  DOUBLE_TAP_ZOOM_WARNING,
  FULLSCREEN_CONTROL_OPTIONS,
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

const CONFIGURABLE_SECTIONS: CardSection[] = [
  "video",
  "timeline",
  "filters",
  "events",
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
  default_filters: "Default active filters",
  sync_group: "Sync group (optional)",
  tap_action: "Tap action",
  hold_action: "Hold action",
  double_tap_action: "Double-tap action",
};

const HELPERS: Record<string, string> = {
  camera: "Filtered to UniFi Protect cameras when available.",
  cameras: "Select cameras for stacked lanes or quick switching.",
  default_filters:
    "Pre-selected detection types when the card loads. Leave empty to show all events.",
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
    const prevMode = this._config.mode ?? "single";
    const nextMode = (patched.mode as string | undefined) ?? prevMode;
    if (prevMode !== "multi" && nextMode === "multi") {
      patched.cameras =
        Array.isArray(patched.cameras) && patched.cameras.length > 0
          ? patched.cameras
          : this._config.cameras?.length
            ? this._config.cameras
            : this._config.camera
              ? [this._config.camera]
              : [];
      patched.camera = undefined;
    } else if (prevMode === "multi" && nextMode === "single") {
      patched.camera =
        typeof patched.camera === "string" && patched.camera
          ? patched.camera
          : this._config.camera || this._config.cameras?.[0] || "";
      patched.cameras = undefined;
    }
    if (patched.detections_view === "strip" || patched.detections_view === "list") {
      patched.show_event_drawer = patched.detections_view === "list";
    }
    super.emitConfigValues(patched);
  }

  protected getFormData(config: CardConfig): Record<string, unknown> {
    const mode = config.mode ?? "single";
    if (mode === "single") {
      return {
        mode,
        camera: config.camera ?? "",
        title: config.title ?? "",
      };
    }
    return {
      mode,
      cameras: config.cameras ?? (config.camera ? [config.camera] : []),
      title: config.title ?? "",
    };
  }

  protected getSchema(
    config: CardConfig,
    cameraStrategy: CameraPickerStrategy,
    _syncGroups: string[]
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
    ];
  }

  protected override renderAfterForm() {
    const config = this._config;
    const mode = config.mode ?? "single";
    const sections = resolveCardSections(config);
    const controls = resolveTimelineOverlayControlZones(config);
    const showSwitcherWarning = needsCameraSwitcherWarning(config, controls);
    const fullscreenControls = resolveFullscreenControlZones(config);

    const videoSchema: HaFormSchema[] = [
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
    ];
    const videoData: Record<string, unknown> = {
      show_live_grid: Boolean(config.show_live_grid),
      aspect_ratio: config.aspect_ratio ?? "16:9",
      enable_zoom: config.enable_zoom !== false,
    };

    const timelineSchema: HaFormSchema[] = [
      { name: "timeline_collapsed", selector: { boolean: {} } },
      {
        name: "default_zoom",
        selector: {
          select: { mode: "dropdown", options: ZOOM_OPTIONS },
        },
      },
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
    ];
    const timelineData: Record<string, unknown> = {
      timeline_collapsed: Boolean(config.timeline_collapsed),
      default_zoom: config.default_zoom ?? "1h",
      timeline_height: config.timeline_height ?? 150,
    };

    const filtersSchema: HaFormSchema[] = [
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
      {
        name: "default_filters",
        selector: {
          select: {
            multiple: true,
            mode: "dropdown",
            options: SHARED_FILTER_OPTIONS,
          },
        },
      },
    ];
    const filtersData: Record<string, unknown> = {
      visible_filters: config.visible_filters ?? DEFAULT_VISIBLE_FILTERS,
      default_filters: config.default_filters ?? [],
    };

    const eventsSchema: HaFormSchema[] = [
      {
        name: "detections_view",
        selector: {
          select: { mode: "dropdown", options: DETECTIONS_VIEW_OPTIONS },
        },
      },
      { name: "group_overlapping_events", selector: { boolean: {} } },
    ];
    const eventsData: Record<string, unknown> = {
      detections_view:
        config.detections_view ?? (config.show_event_drawer ? "list" : "strip"),
      group_overlapping_events: config.group_overlapping_events !== false,
    };

    const interactionsSchema: HaFormSchema[] = [
      { name: "tap_action", selector: { ui_action: {} } },
      { name: "hold_action", selector: { ui_action: {} } },
      { name: "double_tap_action", selector: { ui_action: {} } },
    ];
    const interactionsData: Record<string, unknown> = {
      tap_action: config.tap_action,
      hold_action: config.hold_action,
      double_tap_action: config.double_tap_action,
    };

    const syncSchema: HaFormSchema[] = [
      { name: "sync_group", selector: buildSyncGroupSelector(this._syncGroups) },
      {
        name: "playback_quality",
        selector: {
          select: { mode: "dropdown", options: QUALITY_OPTIONS },
        },
      },
    ];
    const syncData: Record<string, unknown> = {
      sync_group: config.sync_group ?? "",
      playback_quality: config.playback_quality ?? "auto",
    };

    return html`
      ${showSwitcherWarning
        ? html`
            <div class="editor-warning editor-warning-inline" role="alert">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d=${UI_ICONS.alertCircle}></path>
              </svg>
              <div class="editor-warning-body">
                <span>
                  Multiple cameras are configured, but <strong>Camera name / switcher</strong> isn't enabled in your viewer overlay controls, so you won't be able to switch cameras outside fullscreen.
                </span>
                <button
                  type="button"
                  class="editor-warning-btn"
                  @click=${() =>
                    this.emitConfigValues(addCameraSwitcherToTopLeft(controls))}
                >
                  Add to Top left
                </button>
              </div>
            </div>
          `
        : nothing}
      <div class="upt-panels">
        <details class="upt-expand" open>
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
              .configurableSections=${CONFIGURABLE_SECTIONS}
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
            >
              <div slot="settings-video">
                ${this.renderSubForm(videoSchema, videoData)}
              </div>
              <div slot="settings-timeline">
                ${this.renderSubForm(timelineSchema, timelineData)}
              </div>
              <div slot="settings-filters">
                ${this.renderSubForm(filtersSchema, filtersData)}
              </div>
              <div slot="settings-events">
                ${this.renderSubForm(eventsSchema, eventsData)}
              </div>
            </upt-sections-order-editor>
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

        <details class="upt-expand">
          <summary>
            <span class="upt-expand-title">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d=${UI_ICONS.fullscreen}></path>
              </svg>
              <span>Controls in fullscreen</span>
            </span>
            <svg class="upt-expand-chevron" viewBox="0 0 24 24" aria-hidden="true">
              <path d=${UI_ICONS.chevronDown}></path>
            </svg>
          </summary>
          <div class="upt-expand-body">
            <upt-overlay-zones-editor
              .hass=${this.hass}
              .haFormReady=${this.haFormReady}
              .controlOptions=${FULLSCREEN_CONTROL_OPTIONS}
              .value=${fullscreenControls}
              emptyHint="No custom fullscreen zones — only the Exit Fullscreen safety button will appear."
              hint="Exit Fullscreen is always kept available as a safety hatch if omitted."
              @zones-changed=${(e: CustomEvent<{ zones: FullscreenZoneMap }>) => {
                this.emitConfigValues({ fullscreen_controls: e.detail.zones });
              }}
            ></upt-overlay-zones-editor>
          </div>
        </details>

        <details class="upt-expand">
          <summary>
            <span class="upt-expand-title">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d=${UI_ICONS.gestureTap}></path>
              </svg>
              <span>Interactions</span>
            </span>
            <svg class="upt-expand-chevron" viewBox="0 0 24 24" aria-hidden="true">
              <path d=${UI_ICONS.chevronDown}></path>
            </svg>
          </summary>
          <div class="upt-expand-body">
            ${this.renderSubForm(interactionsSchema, interactionsData)}
          </div>
        </details>

        <details class="upt-expand">
          <summary>
            <span class="upt-expand-title">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d=${UI_ICONS.timeline}></path>
              </svg>
              <span>Playback &amp; Sync</span>
            </span>
            <svg class="upt-expand-chevron" viewBox="0 0 24 24" aria-hidden="true">
              <path d=${UI_ICONS.chevronDown}></path>
            </svg>
          </summary>
          <div class="upt-expand-body">
            ${this.renderSubForm(syncSchema, syncData)}
          </div>
        </details>
      </div>
    `;
  }
}
