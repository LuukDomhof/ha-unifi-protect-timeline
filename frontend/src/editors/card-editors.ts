import { customElement } from "lit/decorators.js";
import {
  DEFAULT_CAMERA_ACTIVE_CONTROLS,
  DEFAULT_CAMERA_INACTIVE_CONTROLS,
  DEFAULT_VISIBLE_FILTERS,
} from "../constants";
import type {
  CameraCardConfig,
  ControlsCardConfig,
  EventsCardConfig,
  ScrubberCardConfig,
} from "../types";
import {
  hasAction,
  LEGACY_VIEWER_CONTROL_KEYS,
  resolveViewerControlSets,
} from "../utils/ha-actions";
import { buildSyncGroupSelector } from "../utils/sync-groups";
import {
  ASPECT_RATIO_OPTIONS,
  DOUBLE_TAP_ZOOM_WARNING,
  QUALITY_OPTIONS,
  SHARED_FILTER_OPTIONS,
  UptBaseEditor,
  VIEWER_CONTROL_OPTIONS,
  VIEW_MODE_OPTIONS,
  ZOOM_OPTIONS,
  buildCameraSelector,
  type CameraPickerStrategy,
  type HaFormSchema,
  type HaFormSelectorOption,
} from "./ha-form-helper";

const DETECTIONS_VIEW_OPTIONS: HaFormSelectorOption[] = [
  { value: "strip", label: "Strip (Horizontal Filmstrip)" },
  { value: "list", label: "List (Vertical Drawer)" },
];

const SHARED_LABELS: Record<string, string> = {
  title: "Title (optional)",
  camera: "Camera",
  cameras: "Cameras",
  mode: "View mode",
  sync_group: "Sync group (optional)",
  aspect_ratio: "Aspect ratio",
  playback_quality: "Playback quality",
  inactive_controls: "Controls when idle",
  active_controls: "Controls on hover / tap",
  enable_zoom: "Enable pinch & double-tap zoom",
  show_live_grid: "Show multi-camera live grid",
  default_zoom: "Default zoom",
  timeline_height: "Timeline height (px)",
  timeline_collapsed: "Collapse timeline scrub bar by default",
  show_transport_dock: "Show 5-button transport dock",
  show_filter_chips: "Show detection filter chips",
  visible_filters: "Visible detection filter chips",
  detections_view: "Default detections layout",
  group_overlapping_events: "Group overlapping detections",
  show_filters: "Show inline filter chips",
  max_height: "Max list height (px, 0 = unlimited)",
  max_events: "Max events shown (0 = unlimited)",
  tap_action: "Tap action",
  hold_action: "Hold action",
  double_tap_action: "Double-tap action",
};

const SHARED_HELPERS: Record<string, string> = {
  camera: "Filtered to UniFi Protect cameras when available.",
  cameras: "Select cameras for multi-camera display.",
  sync_group:
    "Pick an existing sync group from this dashboard or type a new name to link cards together.",
  tap_action:
    "Use Navigate with #popup-name to open a Bubble Card popup directly.",
  double_tap_action:
    "Overrides inline double-tap zoom on the card (double-tap zoom still works in fullscreen).",
  inactive_controls:
    "Shown when there is no input. Leave empty for a completely clean viewer.",
  active_controls:
    "Shown on hover or tap, then reverts after ~2.5s. Leave empty to keep idle controls static without flickering.",
};

@customElement("unifi-protect-camera-card-editor")
export class UnifiProtectCameraCardEditor extends UptBaseEditor<CameraCardConfig> {
  constructor() {
    super("custom:unifi-protect-camera-card");
  }

  protected getLabel(name: string): string {
    return SHARED_LABELS[name] ?? name;
  }

  protected getHelper(name: string): string | undefined {
    return SHARED_HELPERS[name];
  }

  protected override getWarnings(config: CameraCardConfig): string[] {
    if (config.enable_zoom !== false && hasAction(config.double_tap_action)) {
      return [DOUBLE_TAP_ZOOM_WARNING];
    }
    return [];
  }

  protected override emitConfigValues(nextValues: Record<string, unknown>): void {
    const patched: Record<string, unknown> = { ...nextValues };
    patched.inactive_controls = Array.isArray(patched.inactive_controls)
      ? patched.inactive_controls
      : [];
    patched.active_controls = Array.isArray(patched.active_controls)
      ? patched.active_controls
      : [];
    for (const key of LEGACY_VIEWER_CONTROL_KEYS) {
      patched[key] = undefined;
    }
    super.emitConfigValues(patched);
  }

  protected getFormData(config: CameraCardConfig): Record<string, unknown> {
    const controls = resolveViewerControlSets(config, {
      inactive: DEFAULT_CAMERA_INACTIVE_CONTROLS,
      active: DEFAULT_CAMERA_ACTIVE_CONTROLS,
      legacyIsTimeline: false,
    });
    return {
      camera: config.camera ?? "",
      cameras:
        config.cameras && config.cameras.length > 0
          ? config.cameras
          : config.camera
            ? [config.camera]
            : [],
      show_live_grid: Boolean(config.show_live_grid),
      aspect_ratio: config.aspect_ratio ?? "16:9",
      tap_action: config.tap_action,
      hold_action: config.hold_action,
      double_tap_action: config.double_tap_action,
      inactive_controls: controls.inactive,
      active_controls: controls.active,
      enable_zoom: config.enable_zoom !== false,
      sync_group: config.sync_group ?? "",
      playback_quality: config.playback_quality ?? "auto",
    };
  }

  protected getSchema(
    config: CameraCardConfig,
    cameraStrategy: CameraPickerStrategy,
    syncGroups: string[]
  ): HaFormSchema[] {
    return [
      config.show_live_grid
        ? {
            name: "cameras",
            selector: buildCameraSelector(cameraStrategy, true),
          }
        : {
            name: "camera",
            selector: buildCameraSelector(cameraStrategy, false),
          },
      {
        name: "aspect_ratio",
        selector: {
          select: { mode: "dropdown", options: ASPECT_RATIO_OPTIONS },
        },
      },
      { name: "show_live_grid", selector: { boolean: {} } },
      {
        type: "expandable",
        title: "Interactions",
        icon: "mdi:gesture-tap",
        expanded: true,
        schema: [
          { name: "tap_action", selector: { ui_action: {} } },
          { name: "hold_action", selector: { ui_action: {} } },
          { name: "double_tap_action", selector: { ui_action: {} } },
        ],
      },
      {
        type: "expandable",
        title: "Overlays & Controls",
        icon: "mdi:television-play",
        schema: [
          {
            name: "inactive_controls",
            selector: {
              select: {
                multiple: true,
                mode: "dropdown",
                options: VIEWER_CONTROL_OPTIONS,
              },
            },
          },
          {
            name: "active_controls",
            selector: {
              select: {
                multiple: true,
                mode: "dropdown",
                options: VIEWER_CONTROL_OPTIONS,
              },
            },
          },
          { name: "enable_zoom", selector: { boolean: {} } },
        ],
      },
      {
        type: "expandable",
        title: "Sync & Playback",
        icon: "mdi:sync",
        schema: [
          { name: "sync_group", selector: buildSyncGroupSelector(syncGroups) },
          {
            name: "playback_quality",
            selector: {
              select: { mode: "dropdown", options: QUALITY_OPTIONS },
            },
          },
        ],
      },
    ];
  }
}

@customElement("unifi-protect-scrubber-card-editor")
export class UnifiProtectScrubberCardEditor extends UptBaseEditor<ScrubberCardConfig> {
  constructor() {
    super("custom:unifi-protect-scrubber-card");
  }

  protected getLabel(name: string): string {
    return SHARED_LABELS[name] ?? name;
  }

  protected getHelper(name: string): string | undefined {
    return SHARED_HELPERS[name];
  }

  protected getFormData(config: ScrubberCardConfig): Record<string, unknown> {
    return {
      mode: config.mode ?? "single",
      camera: config.camera ?? "",
      cameras: config.cameras ?? (config.camera ? [config.camera] : []),
      sync_group: config.sync_group ?? "",
      title: config.title ?? "",
      default_zoom: config.default_zoom ?? "1h",
      timeline_height: config.timeline_height ?? 150,
      timeline_collapsed: Boolean(config.timeline_collapsed),
      playback_quality: config.playback_quality ?? "auto",
    };
  }

  protected getSchema(
    config: ScrubberCardConfig,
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
        ? { name: "camera", selector: buildCameraSelector(cameraStrategy, false) }
        : { name: "cameras", selector: buildCameraSelector(cameraStrategy, true) },
      { name: "sync_group", selector: buildSyncGroupSelector(syncGroups) },
      {
        type: "expandable",
        title: "Timeline Options",
        icon: "mdi:timeline-clock-outline",
        schema: [
          { name: "title", selector: { text: {} } },
          {
            name: "default_zoom",
            selector: { select: { mode: "dropdown", options: ZOOM_OPTIONS } },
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
          { name: "timeline_collapsed", selector: { boolean: {} } },
          {
            name: "playback_quality",
            selector: { select: { mode: "dropdown", options: QUALITY_OPTIONS } },
          },
        ],
      },
    ];
  }
}

@customElement("unifi-protect-controls-card-editor")
export class UnifiProtectControlsCardEditor extends UptBaseEditor<ControlsCardConfig> {
  constructor() {
    super("custom:unifi-protect-controls-card");
  }

  protected getLabel(name: string): string {
    return SHARED_LABELS[name] ?? name;
  }

  protected getHelper(name: string): string | undefined {
    return SHARED_HELPERS[name];
  }

  protected getFormData(config: ControlsCardConfig): Record<string, unknown> {
    return {
      sync_group: config.sync_group ?? "",
      mode: config.mode ?? "single",
      camera: config.camera ?? "",
      cameras: config.cameras ?? (config.camera ? [config.camera] : []),
      title: config.title ?? "",
      show_transport_dock: config.show_transport_dock ?? true,
      show_filter_chips: config.show_filter_chips ?? true,
      visible_filters: config.visible_filters ?? DEFAULT_VISIBLE_FILTERS,
    };
  }

  protected getSchema(
    config: ControlsCardConfig,
    cameraStrategy: CameraPickerStrategy,
    syncGroups: string[]
  ): HaFormSchema[] {
    const mode = config.mode ?? "single";
    return [
      { name: "sync_group", selector: buildSyncGroupSelector(syncGroups) },
      {
        name: "mode",
        selector: {
          select: { mode: "dropdown", options: VIEW_MODE_OPTIONS },
        },
      },
      mode === "single"
        ? { name: "camera", selector: buildCameraSelector(cameraStrategy, false) }
        : { name: "cameras", selector: buildCameraSelector(cameraStrategy, true) },
      { name: "title", selector: { text: {} } },
      {
        type: "expandable",
        title: "Visible Controls",
        icon: "mdi:tune-variant",
        schema: [
          { name: "show_transport_dock", selector: { boolean: {} } },
          { name: "show_filter_chips", selector: { boolean: {} } },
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
    ];
  }
}

@customElement("unifi-protect-events-card-editor")
export class UnifiProtectEventsCardEditor extends UptBaseEditor<EventsCardConfig> {
  constructor() {
    super("custom:unifi-protect-events-card");
  }

  protected getLabel(name: string): string {
    return SHARED_LABELS[name] ?? name;
  }

  protected getHelper(name: string): string | undefined {
    if (name === "tap_action") {
      return "Optional action executed after selecting an event (e.g., navigate to a Bubble Card #popup).";
    }
    return SHARED_HELPERS[name];
  }

  protected getFormData(config: EventsCardConfig): Record<string, unknown> {
    return {
      mode: config.mode ?? "single",
      camera: config.camera ?? "",
      cameras: config.cameras ?? (config.camera ? [config.camera] : []),
      sync_group: config.sync_group ?? "",
      title: config.title ?? "",
      detections_view: config.detections_view ?? "strip",
      group_overlapping_events: config.group_overlapping_events !== false,
      default_zoom: config.default_zoom ?? "6h",
      max_height: config.max_height ?? 360,
      max_events: config.max_events ?? 0,
      show_filters: config.show_filters ?? true,
      visible_filters: config.visible_filters ?? DEFAULT_VISIBLE_FILTERS,
      tap_action: config.tap_action,
    };
  }

  protected getSchema(
    config: EventsCardConfig,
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
        ? { name: "camera", selector: buildCameraSelector(cameraStrategy, false) }
        : { name: "cameras", selector: buildCameraSelector(cameraStrategy, true) },
      { name: "sync_group", selector: buildSyncGroupSelector(syncGroups) },
      { name: "title", selector: { text: {} } },
      {
        type: "expandable",
        title: "Display & Filters",
        icon: "mdi:format-list-bulleted",
        schema: [
          {
            name: "detections_view",
            selector: {
              select: { mode: "dropdown", options: DETECTIONS_VIEW_OPTIONS },
            },
          },
          { name: "group_overlapping_events", selector: { boolean: {} } },
          {
            name: "default_zoom",
            selector: { select: { mode: "dropdown", options: ZOOM_OPTIONS } },
          },
          {
            name: "max_height",
            selector: {
              number: {
                min: 0,
                max: 1200,
                step: 20,
                mode: "box",
                unit_of_measurement: "px",
              },
            },
          },
          {
            name: "max_events",
            selector: {
              number: { min: 0, max: 500, step: 5, mode: "box" },
            },
          },
          { name: "show_filters", selector: { boolean: {} } },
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
        title: "Interactions",
        icon: "mdi:gesture-tap",
        schema: [{ name: "tap_action", selector: { ui_action: {} } }],
      },
    ];
  }
}
