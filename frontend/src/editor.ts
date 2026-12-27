import { customElement } from "lit/decorators.js";
import { DEFAULT_VISIBLE_FILTERS } from "./constants";
import type { CardConfig } from "./types";
import {
  ASPECT_RATIO_OPTIONS,
  CONTROLS_STYLE_OPTIONS,
  CONTROLS_VISIBILITY_OPTIONS,
  IDLE_CONTROLS_OPTIONS,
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
  show_video: "Show live / recorded viewer",
  show_timeline: "Show timeline scrubber",
  show_controls: "Show transport & filter bar",
  show_events: "Show recent detections",
  show_live_grid: "Show multi-camera live grid",
  aspect_ratio: "Aspect ratio",
  timeline_height: "Timeline height (px)",
  timeline_collapsed: "Collapse timeline scrub bar by default",
  detections_view: "Default detections layout",
  group_overlapping_events: "Group overlapping detections in strip & list",
  controls_visibility: "Controls visibility",
  controls_style: "Active controls style",
  idle_controls: "Idle controls (when auto-hidden)",
  show_camera_name: "Show camera name overlay",
  show_live_badge: "Show LIVE badge",
  show_zoom_controls: "Show digital zoom button",
  enable_zoom: "Enable pinch / double-tap zoom",
  show_last_event: "Show last event badge",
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
    "Cards sharing the same sync group stay synchronized (camera, playhead, filters, and events).",
  tap_action:
    "Tip: Use Navigate with #popup-name to open a Bubble Card popup.",
  controls_visibility:
    "Auto shows Active controls on hover/tap and reverts to Idle controls after inactivity.",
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

  protected override emitConfigValues(nextValues: Record<string, unknown>): void {
    const patched: Record<string, unknown> = { ...nextValues };
    if (patched.detections_view === "strip" || patched.detections_view === "list") {
      patched.show_event_drawer = patched.detections_view === "list";
    }
    if (typeof patched.show_events === "boolean") {
      patched.show_filmstrip = patched.show_events;
    }
    super.emitConfigValues(patched);
  }

  protected getFormData(config: CardConfig): Record<string, unknown> {
    const legacyList =
      config.detections_view === "list" || Boolean(config.show_event_drawer);
    return {
      mode: config.mode ?? "single",
      camera: config.camera ?? "",
      cameras: config.cameras ?? (config.camera ? [config.camera] : []),
      title: config.title ?? "",
      show_video: config.show_video ?? true,
      show_timeline: config.show_timeline ?? true,
      show_controls: config.show_controls ?? true,
      show_events:
        config.show_events ?? (config.show_filmstrip !== false || legacyList),
      show_live_grid: Boolean(config.show_live_grid),
      aspect_ratio: config.aspect_ratio ?? "16:9",
      timeline_height: config.timeline_height ?? 150,
      timeline_collapsed: Boolean(config.timeline_collapsed),
      detections_view:
        config.detections_view ?? (config.show_event_drawer ? "list" : "strip"),
      group_overlapping_events: config.group_overlapping_events !== false,
      controls_visibility: config.controls_visibility ?? "auto",
      controls_style: config.controls_style ?? "full",
      idle_controls: config.idle_controls ?? "none",
      show_camera_name: Boolean(config.show_camera_name),
      show_live_badge: config.show_live_badge ?? true,
      show_zoom_controls: config.show_zoom_controls ?? true,
      enable_zoom: config.enable_zoom ?? true,
      show_last_event: Boolean(config.show_last_event),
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
    cameraStrategy: CameraPickerStrategy
  ): HaFormSchema[] {
    const mode = config.mode ?? "single";
    const visibility = config.controls_visibility ?? "auto";

    const sectionSchema: HaFormSchema[] = [
      { name: "show_video", selector: { boolean: {} } },
      { name: "show_timeline", selector: { boolean: {} } },
      { name: "show_controls", selector: { boolean: {} } },
      { name: "show_events", selector: { boolean: {} } },
      ...(mode === "multi"
        ? [{ name: "show_live_grid", selector: { boolean: {} } }]
        : []),
      {
        name: "aspect_ratio",
        selector: {
          select: { mode: "dropdown", options: ASPECT_RATIO_OPTIONS },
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
      { name: "timeline_collapsed", selector: { boolean: {} } },
      {
        name: "detections_view",
        selector: {
          select: { mode: "dropdown", options: DETECTIONS_VIEW_OPTIONS },
        },
      },
      { name: "group_overlapping_events", selector: { boolean: {} } },
    ];

    const overlaySchema: HaFormSchema[] = [
      {
        name: "controls_visibility",
        selector: {
          select: { mode: "dropdown", options: CONTROLS_VISIBILITY_OPTIONS },
        },
      },
      {
        name: "controls_style",
        selector: {
          select: { mode: "dropdown", options: CONTROLS_STYLE_OPTIONS },
        },
      },
      ...(visibility === "auto"
        ? [
            {
              name: "idle_controls",
              selector: {
                select: { mode: "dropdown", options: IDLE_CONTROLS_OPTIONS },
              },
            },
          ]
        : []),
      { name: "show_camera_name", selector: { boolean: {} } },
      { name: "show_live_badge", selector: { boolean: {} } },
      { name: "show_zoom_controls", selector: { boolean: {} } },
      { name: "enable_zoom", selector: { boolean: {} } },
      { name: "show_last_event", selector: { boolean: {} } },
    ];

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
        title: "Sections & Layout",
        icon: "mdi:view-dashboard-outline",
        schema: sectionSchema,
      },
      {
        type: "expandable",
        title: "Viewer Overlays & Controls",
        icon: "mdi:television-play",
        schema: overlaySchema,
      },
      {
        type: "expandable",
        title: "Timeline & Playback",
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
          { name: "sync_group", selector: { text: {} } },
          { name: "tap_action", selector: { ui_action: {} } },
          { name: "hold_action", selector: { ui_action: {} } },
          { name: "double_tap_action", selector: { ui_action: {} } },
        ],
      },
    ];
  }
}
