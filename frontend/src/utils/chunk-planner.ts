import type { PlaybackQuality, ProtectCamera } from "../types";

export const DEFAULT_CHUNK_DURATION_MS = 3 * 60 * 1000;
export const PREFETCH_LEAD_MS = 25 * 1000;
export const LIVE_EDGE_THRESHOLD_MS = 4 * 1000;

export interface ChunkWindow {
  start: number;
  end: number;
}

export function isNearLiveEdge(playheadMs: number, nowMs: number): boolean {
  return nowMs - playheadMs <= LIVE_EDGE_THRESHOLD_MS;
}

export function planVideoChunk(
  playheadMs: number,
  nowMs: number,
  chunkDurationMs: number = DEFAULT_CHUNK_DURATION_MS
): ChunkWindow | null {
  const start = Math.max(0, Math.round(playheadMs));
  if (isNearLiveEdge(start, nowMs)) {
    return null;
  }
  const end = Math.min(nowMs, start + Math.max(30_000, chunkDurationMs));
  if (end <= start) {
    return null;
  }
  return { start, end };
}

export function shouldPrefetchNextChunk(
  currentPlayheadMs: number,
  activeChunkEndMs: number,
  nowMs: number
): boolean {
  if (isNearLiveEdge(activeChunkEndMs, nowMs)) {
    return false;
  }
  return activeChunkEndMs - currentPlayheadMs <= PREFETCH_LEAD_MS;
}

export function selectChannelForIntent(
  intent: "scrub" | "play",
  quality: PlaybackQuality,
  camera?: ProtectCamera
): number {
  const highCh = camera?.high_channel ?? 0;
  const scrubCh = camera?.scrub_channel ?? highCh;
  const channels = camera?.channels ?? [];
  const mediumCh =
    channels.find((ch) => ch.enabled && ch.name.toLowerCase().includes("medium"))
      ?.id ??
    (channels.length > 1 ? channels[1].id : highCh);

  switch (quality) {
    case "high":
      return highCh;
    case "medium":
      return mediumCh;
    case "low":
      return scrubCh;
    case "auto":
    default:
      return intent === "scrub" ? scrubCh : highCh;
  }
}
