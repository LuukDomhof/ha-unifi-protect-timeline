import { describe, expect, it } from "vitest";
import type { ProtectCamera } from "../types";
import {
  INITIAL_CHUNK_DURATION_MS,
  isNearLiveEdge,
  isTimestampInLoadedChunk,
  planScrubTrack,
  planVideoChunk,
  selectChannelForIntent,
  shouldPrefetchNextChunk,
} from "../utils/chunk-planner";

const camera: ProtectCamera = {
  camera_id: "cam1",
  entity_id: "camera.cam1",
  entity_ids: ["camera.cam1"],
  name: "Front",
  model: "G5",
  is_connected: true,
  is_recording: true,
  smart_detect_types: ["person"],
  channels: [
    { id: 0, name: "High", width: 2688, height: 1512, fps: 30, enabled: true },
    { id: 1, name: "Medium", width: 1280, height: 720, fps: 24, enabled: true },
    { id: 2, name: "Low", width: 640, height: 360, fps: 15, enabled: true },
  ],
  high_channel: 0,
  scrub_channel: 2,
  earliest_recording: null,
};

describe("chunk planner", () => {
  const now = 1_700_000_000_000;

  it("returns null near live edge and clamps chunk end to now", () => {
    expect(isNearLiveEdge(now - 2000, now)).toBe(true);
    expect(planVideoChunk(now - 2000, now)).toBeNull();

    const chunk = planVideoChunk(now - 60_000, now, 180_000);
    expect(chunk).toEqual({ start: now - 60_000, end: now });

    const initialChunk = planVideoChunk(now - 5 * 60_000, now, INITIAL_CHUNK_DURATION_MS);
    expect(initialChunk).toEqual({
      start: now - 5 * 60_000,
      end: now - 4 * 60_000,
    });
  });

  it("detects timestamps inside a loaded chunk with end margin", () => {
    const start = now - 120_000;
    const end = now - 60_000;
    expect(isTimestampInLoadedChunk(start, start, end)).toBe(true);
    expect(isTimestampInLoadedChunk(start + 30_000, start, end)).toBe(true);
    expect(isTimestampInLoadedChunk(end - 1500, start, end)).toBe(true);
    expect(isTimestampInLoadedChunk(end - 500, start, end)).toBe(false);
    expect(isTimestampInLoadedChunk(start - 1, start, end)).toBe(false);
    expect(isTimestampInLoadedChunk(start + 1000, 0, 0)).toBe(false);
  });

  it("plans bucket-aligned timelapse scrub tracks across zoom levels", () => {
    // 1h visible span -> 1h window at fps=4 (60x)
    const plan1h = planScrubTrack(now - 30 * 60_000, now + 30 * 60_000, now);
    expect(plan1h).not.toBeNull();
    expect(plan1h!.fps).toBe(4);
    expect(plan1h!.end).toBeLessThanOrEqual(now - 5_000);
    expect(plan1h!.end - plan1h!.start).toBeGreaterThanOrEqual(45 * 60_000);

    // 3h visible span -> 3h window at fps=8 (120x)
    const plan3h = planScrubTrack(now - 90 * 60_000, now + 90 * 60_000, now);
    expect(plan3h).not.toBeNull();
    expect(plan3h!.fps).toBe(8);

    // 12h visible span -> 6h window at fps=20 (300x)
    const plan12h = planScrubTrack(now - 6 * 3600_000, now + 6 * 3600_000, now);
    expect(plan12h).not.toBeNull();
    expect(plan12h!.fps).toBe(20);
    expect(plan12h!.end - plan12h!.start).toBeLessThanOrEqual(6 * 3600_000 + 3600_000);

    // Too close to epoch / <60s available -> null
    expect(planScrubTrack(0, 30_000, 30_000)).toBeNull();
  });

  it("triggers prefetch within lead window unless near live edge", () => {
    const chunkEnd = now - 60_000;
    expect(shouldPrefetchNextChunk(chunkEnd - 40_000, chunkEnd, now)).toBe(false);
    expect(shouldPrefetchNextChunk(chunkEnd - 15_000, chunkEnd, now)).toBe(true);
    expect(shouldPrefetchNextChunk(now - 5_000, now - 1_000, now)).toBe(false);
  });

  it("selects low/medium channel while scrubbing and high channel when playing in auto mode", () => {
    expect(selectChannelForIntent("scrub", "auto", camera)).toBe(2);
    expect(selectChannelForIntent("play", "auto", camera)).toBe(0);
    expect(selectChannelForIntent("scrub", "high", camera)).toBe(0);
    expect(selectChannelForIntent("play", "medium", camera)).toBe(1);
    expect(selectChannelForIntent("play", "low", camera)).toBe(2);
  });
});
