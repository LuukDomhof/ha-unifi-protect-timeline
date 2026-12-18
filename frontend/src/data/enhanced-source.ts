import type {
  DetectionType,
  HomeAssistant,
  IntegrationStatus,
  ProtectCamera,
  TimelineEvent,
  VideoUrlResult,
} from "../types";
import type { TimelineDataSource } from "./data-source";

export class EnhancedDataSource implements TimelineDataSource {
  readonly mode = "enhanced" as const;
  private status: IntegrationStatus | null = null;

  constructor(private readonly hass: HomeAssistant) {}

  get isConnected(): boolean {
    return Boolean(this.status?.connected);
  }

  async initialize(configuredEntityIds: string[]): Promise<ProtectCamera[]> {
    const status = await this.hass.callWS<IntegrationStatus>({
      type: "unifi_protect_timeline/status",
    });
    this.status = status;

    if (configuredEntityIds.length === 0) {
      return status.cameras;
    }

    const wanted = new Set(configuredEntityIds);
    const matched = status.cameras.filter(
      (cam) =>
        (cam.entity_id && wanted.has(cam.entity_id)) ||
        cam.entity_ids.some((id) => wanted.has(id)) ||
        wanted.has(cam.camera_id)
    );

    if (matched.length === 0) {
      return status.cameras;
    }

    // Preserve configured ordering when possible.
    return matched.sort((a, b) => {
      const idxA = configuredEntityIds.findIndex(
        (id) => id === a.entity_id || a.entity_ids.includes(id) || id === a.camera_id
      );
      const idxB = configuredEntityIds.findIndex(
        (id) => id === b.entity_id || b.entity_ids.includes(id) || id === b.camera_id
      );
      return idxA - idxB;
    });
  }

  async getEvents(
    cameraIds: string[],
    startMs: number,
    endMs: number,
    types?: DetectionType[]
  ): Promise<TimelineEvent[]> {
    const payload: Record<string, unknown> = {
      type: "unifi_protect_timeline/events",
      camera_ids: cameraIds,
      start: Math.round(startMs),
      end: Math.round(endMs),
    };
    if (types && types.length > 0) {
      payload.types = types;
    }
    const resp = await this.hass.callWS<{ events: TimelineEvent[] }>(payload);
    return resp.events ?? [];
  }

  async getVideoUrl(
    camera: ProtectCamera,
    startMs: number,
    endMs: number,
    channel: number,
    _event?: TimelineEvent,
    fps?: number
  ): Promise<VideoUrlResult | null> {
    if (endMs <= startMs) return null;
    const payload: Record<string, unknown> = {
      type: "unifi_protect_timeline/video_url",
      camera_id: camera.camera_id,
      start: Math.round(startMs),
      end: Math.round(endMs),
      channel,
    };
    if (fps !== undefined) {
      payload.fps = Math.round(fps);
    }
    return await this.hass.callWS<VideoUrlResult>(payload);
  }
}
