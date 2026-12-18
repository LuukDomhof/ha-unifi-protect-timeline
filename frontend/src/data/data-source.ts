import type {
  DataMode,
  DetectionType,
  HomeAssistant,
  ProtectCamera,
  TimelineEvent,
  VideoUrlResult,
} from "../types";
import { BasicDataSource } from "./basic-source";
import { EnhancedDataSource } from "./enhanced-source";

export interface TimelineDataSource {
  readonly mode: DataMode;
  initialize(configuredEntityIds: string[]): Promise<ProtectCamera[]>;
  getEvents(
    cameraIds: string[],
    startMs: number,
    endMs: number,
    types?: DetectionType[]
  ): Promise<TimelineEvent[]>;
  getVideoUrl(
    camera: ProtectCamera,
    startMs: number,
    endMs: number,
    channel: number,
    event?: TimelineEvent,
    fps?: number
  ): Promise<VideoUrlResult | null>;
}

export async function createDataSource(
  hass: HomeAssistant,
  configuredEntityIds: string[]
): Promise<{ source: TimelineDataSource; cameras: ProtectCamera[] }> {
  const enhanced = new EnhancedDataSource(hass);
  try {
    const cameras = await enhanced.initialize(configuredEntityIds);
    if (enhanced.isConnected) {
      return { source: enhanced, cameras };
    }
  } catch {
    // Integration absent or unavailable: fall back cleanly to Basic Mode.
  }

  const basic = new BasicDataSource(hass);
  const cameras = await basic.initialize(configuredEntityIds);
  return { source: basic, cameras };
}
