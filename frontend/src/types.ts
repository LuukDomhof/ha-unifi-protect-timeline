export type ZoomPreset = "24h" | "6h" | "1h" | "15m" | "5m";

export type ViewMode = "single" | "multi";

export type PlaybackQuality = "auto" | "high" | "medium" | "low";

export type DataMode = "enhanced" | "basic";

export type DetectionsView = "strip" | "list";

/** @deprecated Replaced by inactive_controls and active_controls. */
export type ControlsVisibility = "auto" | "always" | "never";

/** @deprecated Replaced by inactive_controls and active_controls. */
export type ControlSet = "full" | "minimal" | "none";

/** @deprecated Replaced by inactive_controls and active_controls. */
export type IdleControlSet = "none" | "minimal";

export type ViewerControl =
  | "camera_name"
  | "live_badge"
  | "last_event"
  | "audio"
  | "fullscreen"
  | "zoom"
  | "speed"
  | "download";

export type AspectRatio = "16:9" | "4:3" | "1:1" | "21:9" | "auto";

export type CardSection = "video" | "timeline" | "controls" | "events";

export type DetectionType =
  | "motion"
  | "person"
  | "vehicle"
  | "animal"
  | "package"
  | "face"
  | "license_plate"
  | "ring"
  | "audio";

export type FilterValue = "all" | DetectionType;

export interface ActionConfig {
  action:
    | "none"
    | "more-info"
    | "navigate"
    | "url"
    | "perform-action"
    | "call-service"
    | "toggle"
    | "assist"
    | "fire-dom-event";
  navigation_path?: string;
  navigation_replace?: boolean;
  url_path?: string;
  perform_action?: string;
  service?: string;
  target?: Record<string, unknown>;
  data?: Record<string, unknown>;
  service_data?: Record<string, unknown>;
  confirmation?: boolean | { text?: string; exemptions?: { user: string }[] };
}

export interface LovelaceGridOptions {
  columns?: number | "full";
  rows?: number | "auto";
  min_columns?: number;
  max_columns?: number;
  min_rows?: number;
  max_rows?: number;
}

export interface HassEntityRegistryDisplayEntry {
  entity_id: string;
  platform?: string;
  device_id?: string | null;
  area_id?: string | null;
  name?: string | null;
}

export interface CameraChannel {
  id: number;
  name: string;
  width: number;
  height: number;
  fps: number;
  enabled: boolean;
}

export interface ProtectCamera {
  camera_id: string;
  entity_id: string | null;
  entity_ids: string[];
  name: string;
  model: string;
  is_connected: boolean;
  is_recording: boolean;
  smart_detect_types: DetectionType[];
  channels: CameraChannel[];
  high_channel: number;
  scrub_channel: number;
  earliest_recording: number | null;
}

export interface TimelineEvent {
  id: string;
  camera_id: string;
  entity_id: string | null;
  type: DetectionType;
  smart_detect_types: DetectionType[];
  start: number;
  end: number;
  score: number | null;
  thumbnail_url: string | null;
  media_content_id?: string | null;
}

export interface GroupedTimelineEvent extends TimelineEvent {
  merged_types: DetectionType[];
  member_event_ids: string[];
}

export interface VideoUrlResult {
  url: string;
  download_url: string | null;
  start: number;
  end: number;
  channel: number;
  fps?: number;
}

export interface IntegrationStatus {
  version: string;
  mode: string;
  connected: boolean;
  cameras: ProtectCamera[];
  supported_smart_detect_types: DetectionType[];
  earliest_recording: number | null;
}

export interface CardConfig {
  type: string;
  title?: string;
  camera?: string;
  cameras?: string[];
  mode?: ViewMode;
  sync_group?: string;
  sections?: CardSection[];
  show_video?: boolean;
  show_timeline?: boolean;
  show_controls?: boolean;
  show_events?: boolean;
  show_live_grid?: boolean;
  default_zoom?: ZoomPreset;
  playback_quality?: PlaybackQuality;
  visible_filters?: DetectionType[];
  detections_view?: DetectionsView;
  show_event_drawer?: boolean;
  show_filmstrip?: boolean;
  group_overlapping_events?: boolean;
  timeline_collapsed?: boolean;
  timeline_height?: number;
  inactive_controls?: ViewerControl[];
  active_controls?: ViewerControl[];
  controls_visibility?: ControlsVisibility;
  controls_style?: ControlSet;
  idle_controls?: IdleControlSet;
  show_camera_name?: boolean;
  show_live_badge?: boolean;
  show_zoom_controls?: boolean;
  show_last_event?: boolean;
  enable_zoom?: boolean;
  aspect_ratio?: AspectRatio;
  tap_action?: ActionConfig;
  hold_action?: ActionConfig;
  double_tap_action?: ActionConfig;
}

export interface CameraCardConfig {
  type: string;
  camera?: string;
  cameras?: string[];
  show_live_grid?: boolean;
  sync_group?: string;
  aspect_ratio?: AspectRatio;
  playback_quality?: PlaybackQuality;
  inactive_controls?: ViewerControl[];
  active_controls?: ViewerControl[];
  controls_visibility?: ControlsVisibility;
  controls_style?: ControlSet;
  idle_controls?: IdleControlSet;
  show_camera_name?: boolean;
  show_live_badge?: boolean;
  show_zoom_controls?: boolean;
  show_last_event?: boolean;
  enable_zoom?: boolean;
  tap_action?: ActionConfig;
  hold_action?: ActionConfig;
  double_tap_action?: ActionConfig;
}

export interface ScrubberCardConfig {
  type: string;
  title?: string;
  camera?: string;
  cameras?: string[];
  mode?: ViewMode;
  sync_group?: string;
  default_zoom?: ZoomPreset;
  timeline_height?: number;
  timeline_collapsed?: boolean;
  playback_quality?: PlaybackQuality;
}

export interface ControlsCardConfig {
  type: string;
  title?: string;
  camera?: string;
  cameras?: string[];
  mode?: ViewMode;
  sync_group?: string;
  visible_filters?: DetectionType[];
  show_transport_dock?: boolean;
  show_filter_chips?: boolean;
}

export interface EventsCardConfig {
  type: string;
  title?: string;
  camera?: string;
  cameras?: string[];
  mode?: ViewMode;
  sync_group?: string;
  default_zoom?: ZoomPreset;
  detections_view?: DetectionsView;
  group_overlapping_events?: boolean;
  visible_filters?: DetectionType[];
  show_filters?: boolean;
  max_height?: number;
  max_events?: number;
  tap_action?: ActionConfig;
}

export interface HassEntityState {
  entity_id: string;
  state: string;
  attributes: Record<string, unknown>;
  last_changed?: string;
  last_updated?: string;
}

export interface HomeAssistant {
  states: Record<string, HassEntityState>;
  entities?: Record<string, HassEntityRegistryDisplayEntry>;
  devices?: Record<string, unknown>;
  themes?: {
    darkMode?: boolean;
  };
  localize?: (key: string, ...args: unknown[]) => string;
  callService?: (
    domain: string,
    service: string,
    serviceData?: Record<string, unknown>,
    target?: Record<string, unknown>
  ) => Promise<unknown>;
  callWS<T = unknown>(msg: Record<string, unknown>): Promise<T>;
  callApi?<T = unknown>(
    method: string,
    path: string,
    parameters?: Record<string, unknown>
  ): Promise<T>;
}

export interface TimeTick {
  time: number;
  ratio: number;
  label: string;
  major: boolean;
}
