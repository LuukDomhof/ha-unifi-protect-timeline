import type {
  DetectionType,
  HomeAssistant,
  ProtectCamera,
  TimelineEvent,
  VideoUrlResult,
} from "../types";
import type { TimelineDataSource } from "./data-source";

interface RegistryEntry {
  entity_id: string;
  device_id: string | null;
  platform?: string;
  original_name?: string | null;
  name?: string | null;
}

interface HistoryPoint {
  s: string;
  lu?: number;
  lc?: number;
  a?: Record<string, unknown>;
}

interface BrowseMediaNode {
  title: string;
  media_content_id: string;
  media_content_type: string;
  can_play: boolean;
  can_expand: boolean;
  thumbnail?: string | null;
  children?: BrowseMediaNode[];
}

export function inferDetectionTypeFromEntity(
  entityId: string,
  friendlyName = ""
): DetectionType | null {
  const haystack = `${entityId} ${friendlyName}`.toLowerCase();
  if (haystack.includes("doorbell") || haystack.includes("ring")) return "ring";
  if (haystack.includes("license_plate") || haystack.includes("vehicle_plate")) {
    return "license_plate";
  }
  if (haystack.includes("face")) return "face";
  if (haystack.includes("package")) return "package";
  if (haystack.includes("person") || haystack.includes("human")) return "person";
  if (haystack.includes("vehicle") || haystack.includes("car")) return "vehicle";
  if (haystack.includes("animal") || haystack.includes("pet")) return "animal";
  if (
    haystack.includes("audio") ||
    haystack.includes("speak") ||
    haystack.includes("bark") ||
    haystack.includes("cry") ||
    haystack.includes("alarm")
  ) {
    return "audio";
  }
  if (haystack.includes("motion")) return "motion";
  return null;
}

function parseTimestampMs(raw: unknown): number | null {
  if (typeof raw === "number" && Number.isFinite(raw)) {
    return raw < 1e11 ? Math.round(raw * 1000) : Math.round(raw);
  }
  if (typeof raw === "string") {
    const parsed = Date.parse(raw);
    return Number.isNaN(parsed) ? null : parsed;
  }
  return null;
}

export class BasicDataSource implements TimelineDataSource {
  readonly mode = "basic" as const;
  private sensorMap = new Map<string, { entityId: string; type: DetectionType }[]>();
  private mediaClipCache: {
    expiresAt: number;
    clips: { title: string; mediaContentId: string; startMs: number | null }[];
  } | null = null;

  constructor(private readonly hass: HomeAssistant) {}

  async initialize(configuredEntityIds: string[]): Promise<ProtectCamera[]> {
    let registry: RegistryEntry[] = [];
    try {
      registry = await this.hass.callWS<RegistryEntry[]>({
        type: "config/entity_registry/list",
      });
    } catch {
      registry = [];
    }

    const byEntity = new Map(registry.map((e) => [e.entity_id, e]));
    const targetCameraIds =
      configuredEntityIds.length > 0
        ? configuredEntityIds
        : Object.keys(this.hass.states).filter((id) => id.startsWith("camera."));

    const cameras: ProtectCamera[] = [];
    this.sensorMap.clear();

    for (const entityId of targetCameraIds) {
      const stateObj = this.hass.states[entityId];
      const regEntry = byEntity.get(entityId);
      const deviceId = regEntry?.device_id ?? null;
      const friendlyName = String(
        stateObj?.attributes?.friendly_name ??
          regEntry?.name ??
          regEntry?.original_name ??
          entityId
      );

      const linkedSensors: { entityId: string; type: DetectionType }[] = [];
      const supportedTypes: DetectionType[] = [];

      for (const entry of registry) {
        if (deviceId && entry.device_id !== deviceId) continue;
        if (!deviceId) {
          // Fallback name prefix matching if entity registry lacked device_id
          const camSlug = entityId.replace(/^camera\./, "").split("_")[0];
          if (!entry.entity_id.includes(camSlug)) continue;
        }
        if (
          !entry.entity_id.startsWith("binary_sensor.") &&
          !entry.entity_id.startsWith("event.")
        ) {
          continue;
        }
        const stateAttrs = this.hass.states[entry.entity_id]?.attributes ?? {};
        const detType = inferDetectionTypeFromEntity(
          entry.entity_id,
          String(stateAttrs.friendly_name ?? entry.original_name ?? "")
        );
        if (detType) {
          linkedSensors.push({ entityId: entry.entity_id, type: detType });
          if (!supportedTypes.includes(detType)) supportedTypes.push(detType);
        }
      }

      this.sensorMap.set(entityId, linkedSensors);
      cameras.push({
        camera_id: entityId,
        entity_id: entityId,
        entity_ids: [entityId],
        name: friendlyName,
        model: "Home Assistant Camera (Basic Mode)",
        is_connected: stateObj?.state !== "unavailable",
        is_recording: stateObj?.state === "recording",
        smart_detect_types:
          supportedTypes.length > 0 ? supportedTypes : ["motion", "person"],
        channels: [
          {
            id: 0,
            name: "Primary",
            width: 1920,
            height: 1080,
            fps: 24,
            enabled: true,
          },
        ],
        high_channel: 0,
        scrub_channel: 0,
        earliest_recording: null,
      });
    }

    return cameras;
  }

  async getEvents(
    cameraIds: string[],
    startMs: number,
    endMs: number,
    types?: DetectionType[]
  ): Promise<TimelineEvent[]> {
    const entityToCam = new Map<string, { cameraId: string; type: DetectionType }>();
    for (const camId of cameraIds) {
      for (const sensor of this.sensorMap.get(camId) ?? []) {
        if (!types || types.length === 0 || types.includes(sensor.type)) {
          entityToCam.set(sensor.entityId, { cameraId: camId, type: sensor.type });
        }
      }
    }

    const entityIds = Array.from(entityToCam.keys());
    if (entityIds.length === 0) return [];

    let history: Record<string, HistoryPoint[]> = {};
    try {
      history = await this.hass.callWS<Record<string, HistoryPoint[]>>({
        type: "history/history_during_period",
        start_time: new Date(startMs).toISOString(),
        end_time: new Date(endMs).toISOString(),
        entity_ids: entityIds,
        minimal_response: false,
        significant_changes_only: false,
      });
    } catch {
      return [];
    }

    const events: TimelineEvent[] = [];
    for (const [sensorId, points] of Object.entries(history)) {
      const meta = entityToCam.get(sensorId);
      if (!meta || !Array.isArray(points)) continue;

      let activeStart: number | null = null;
      for (let i = 0; i < points.length; i++) {
        const pt = points[i];
        const ts = parseTimestampMs(pt.lc ?? pt.lu ?? pt.a?.last_triggered);
        if (ts === null) continue;

        if (sensorId.startsWith("event.")) {
          if (pt.s && pt.s !== "unavailable" && pt.s !== "unknown") {
            events.push({
              id: `${sensorId}_${ts}`,
              camera_id: meta.cameraId,
              entity_id: meta.cameraId,
              type: meta.type,
              smart_detect_types: meta.type === "motion" ? [] : [meta.type],
              start: ts,
              end: ts + 15_000,
              score: null,
              thumbnail_url: null,
            });
          }
          continue;
        }

        if (pt.s === "on") {
          if (activeStart === null) activeStart = ts;
        } else if (activeStart !== null) {
          events.push({
            id: `${sensorId}_${activeStart}`,
            camera_id: meta.cameraId,
            entity_id: meta.cameraId,
            type: meta.type,
            smart_detect_types: meta.type === "motion" ? [] : [meta.type],
            start: activeStart,
            end: Math.max(activeStart + 5000, ts),
            score: null,
            thumbnail_url: null,
          });
          activeStart = null;
        }
      }

      if (activeStart !== null) {
        events.push({
          id: `${sensorId}_${activeStart}`,
          camera_id: meta.cameraId,
          entity_id: meta.cameraId,
          type: meta.type,
          smart_detect_types: meta.type === "motion" ? [] : [meta.type],
          start: activeStart,
          end: Math.min(endMs, activeStart + 20_000),
          score: null,
          thumbnail_url: null,
        });
      }
    }

    events.sort((a, b) => a.start - b.start);
    return events;
  }

  private async _loadProtectMediaClips(): Promise<
    { title: string; mediaContentId: string; startMs: number | null }[]
  > {
    if (this.mediaClipCache && Date.now() < this.mediaClipCache.expiresAt) {
      return this.mediaClipCache.clips;
    }

    const clips: { title: string; mediaContentId: string; startMs: number | null }[] =
      [];
    const visited = new Set<string>();
    const queue: string[] = ["media-source://unifiprotect"];

    let depth = 0;
    while (queue.length > 0 && depth < 12) {
      depth++;
      const currentId = queue.shift()!;
      if (visited.has(currentId)) continue;
      visited.add(currentId);

      try {
        const node = await this.hass.callWS<BrowseMediaNode>({
          type: "media_source/browse_media",
          media_content_id: currentId,
        });
        for (const child of node.children ?? []) {
          if (child.can_play) {
            clips.push({
              title: child.title,
              mediaContentId: child.media_content_id,
              startMs: parseClipTimeFromTitle(child.title),
            });
          } else if (child.can_expand && queue.length < 20) {
            queue.push(child.media_content_id);
          }
        }
      } catch {
        // media_source unavailable or folder empty
      }
    }

    this.mediaClipCache = { expiresAt: Date.now() + 60_000, clips };
    return clips;
  }

  async getVideoUrl(
    camera: ProtectCamera,
    startMs: number,
    endMs: number,
    channel: number,
    event?: TimelineEvent,
    fps?: number
  ): Promise<VideoUrlResult | null> {
    if (fps !== undefined) return null;
    const targetTime = event?.start ?? startMs;
    const directId = event?.media_content_id;

    let mediaContentId = directId ?? null;
    if (!mediaContentId) {
      const clips = await this._loadProtectMediaClips();
      const camTokens = camera.name.toLowerCase().split(/\s+/).filter(Boolean);
      let bestScore = Infinity;

      for (const clip of clips) {
        const titleLower = clip.title.toLowerCase();
        const nameMatch =
          camTokens.length === 0 || camTokens.some((t) => titleLower.includes(t));
        if (!nameMatch) continue;
        const diff =
          clip.startMs !== null ? Math.abs(clip.startMs - targetTime) : 60_000;
        if (diff < 5 * 60 * 1000 && diff < bestScore) {
          bestScore = diff;
          mediaContentId = clip.mediaContentId;
        }
      }
    }

    if (!mediaContentId) return null;

    try {
      const resolved = await this.hass.callWS<{ url: string }>({
        type: "media_source/resolve_media",
        media_content_id: mediaContentId,
      });
      if (!resolved?.url) return null;
      return {
        url: resolved.url,
        download_url: null,
        start: startMs,
        end: endMs,
        channel,
      };
    } catch {
      return null;
    }
  }
}

function parseClipTimeFromTitle(title: string): number | null {
  const isoMatch = title.match(
    /\d{4}-\d{2}-\d{2}[T\s]\d{2}:\d{2}(?::\d{2})?(?:Z|[+-]\d{2}:?\d{2})?/
  );
  if (!isoMatch) return null;
  const parsed = Date.parse(isoMatch[0].replace(" ", "T"));
  return Number.isNaN(parsed) ? null : parsed;
}
