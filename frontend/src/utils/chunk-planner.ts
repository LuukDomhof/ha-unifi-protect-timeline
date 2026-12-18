import type { PlaybackQuality, ProtectCamera } from "../types";

export const INITIAL_CHUNK_DURATION_MS = 60 * 1000;
export const DEFAULT_CHUNK_DURATION_MS = 3 * 60 * 1000;
export const PREFETCH_LEAD_MS = 25 * 1000;
export const LIVE_EDGE_THRESHOLD_MS = 4 * 1000;
export const IN_BUFFER_END_MARGIN_MS = 1500;
export const SCRUB_TRACK_LIVE_MARGIN_MS = 5000;

export interface ChunkWindow {
  start: number;
  end: number;
}

export interface ScrubTrackPlan {
  start: number;
  end: number;
  fps: number;
}

export function isNearLiveEdge(playheadMs: number, nowMs: number): boolean {
  return nowMs - playheadMs <= LIVE_EDGE_THRESHOLD_MS;
}

export function isTimestampInLoadedChunk(
  targetMs: number,
  chunkStartMs: number,
  chunkEndMs: number,
  endMarginMs: number = IN_BUFFER_END_MARGIN_MS
): boolean {
  if (chunkStartMs <= 0 || chunkEndMs <= chunkStartMs) return false;
  const usableEnd = Math.max(chunkStartMs, chunkEndMs - endMarginMs);
  return targetMs >= chunkStartMs && targetMs <= usableEnd;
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

/**
 * Plan a bucket-aligned low-res Protect timelapse MP4 covering the visible past
 * timeline window so scrubbing can seek keyframes locally at 60fps.
 */
export function planScrubTrack(
  viewStart: number,
  viewEnd: number,
  nowMs: number
): ScrubTrackPlan | null {
  const safeNow = Math.max(0, Math.round(nowMs - SCRUB_TRACK_LIVE_MARGIN_MS));
  const visibleSpan = Math.max(60_000, viewEnd - viewStart);

  let windowMs: number;
  let bucketMs: number;
  let fps: number;

  if (visibleSpan <= 90 * 60 * 1000) {
    windowMs = 60 * 60 * 1000; // 1h window at 60x (~60s clip)
    bucketMs = 15 * 60 * 1000;
    fps = 4;
  } else if (visibleSpan <= 4 * 60 * 60 * 1000) {
    windowMs = 3 * 60 * 60 * 1000; // 3h window at 120x (~90s clip)
    bucketMs = 30 * 60 * 1000;
    fps = 8;
  } else {
    windowMs = 6 * 60 * 60 * 1000; // 6h window at 300x (~72s clip)
    bucketMs = 60 * 60 * 1000;
    fps = 20;
  }

  const centerMs = Math.min(safeNow, (viewStart + viewEnd) / 2);
  let start = Math.max(
    0,
    Math.floor((centerMs - windowMs / 2) / bucketMs) * bucketMs
  );
  let end = Math.min(safeNow, start + windowMs);

  // If the bucket sits against the live edge, shift start back so we still cover a full window.
  if (end - start < windowMs && end === safeNow) {
    start = Math.max(0, Math.floor((safeNow - windowMs) / bucketMs) * bucketMs);
    end = safeNow;
  }

  // Round end down to 30s boundaries when near live edge so rapid ticks don't churn the cache key.
  if (end === safeNow) {
    end = Math.floor(safeNow / 30_000) * 30_000;
  }

  if (end - start < 60_000) {
    return null;
  }

  return {
    start: Math.round(start),
    end: Math.round(end),
    fps,
  };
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
