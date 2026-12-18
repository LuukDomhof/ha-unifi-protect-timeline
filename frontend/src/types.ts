export type ZoomPreset = "24h" | "6h" | "1h" | "15m" | "5m";

export type ViewMode = "single" | "multi";

export type PlaybackQuality = "auto" | "high" | "medium" | "low";

export type DataMode = "enhanced" | "basic";

export type DetectionsView = "strip" | "list";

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
  themes?: {
    darkMode?: boolean;
  };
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
