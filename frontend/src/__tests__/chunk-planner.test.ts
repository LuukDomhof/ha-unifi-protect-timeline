import { describe, expect, it } from "vitest";
import type { ProtectCamera } from "../types";
import {
  isNearLiveEdge,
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
