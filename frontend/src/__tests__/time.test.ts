import { describe, expect, it } from "vitest";
import { MAX_WINDOW_MS, MIN_WINDOW_MS } from "../constants";
import {
  centerWindowAround,
  clampWindow,
  formatCenterTimestamp,
  formatDuration,
  formatZoomSpanLabel,
  generateTicks,
  panWindow,
  ratioToTime,
  timeToRatio,
  zoomWindowAround,
} from "../utils/time";

describe("time utilities", () => {
  const now = 1_700_000_000_000;

  it("clamps window to nowMs and min/max bounds", () => {
    const tooFuture = clampWindow(now - 60_000, now + 120_000, now);
    expect(tooFuture.end).toBe(now);
    expect(tooFuture.end - tooFuture.start).toBeGreaterThanOrEqual(MIN_WINDOW_MS);

    const tooWide = clampWindow(now - MAX_WINDOW_MS * 2, now, now);
    expect(tooWide.end - tooWide.start).toBe(MAX_WINDOW_MS);
  });

  it("zooms around anchor ratio while clamping to nowMs", () => {
    const start = now - 3600_000;
    const end = now;
    const zoomed = zoomWindowAround(start, end, 900_000, 0.5, now);
    expect(zoomed.end - zoomed.start).toBe(900_000);
    expect(zoomed.end).toBeLessThanOrEqual(now);
  });

  it("pans window without moving past nowMs", () => {
    const start = now - 3600_000;
    const end = now - 1800_000;
    const panned = panWindow(start, end, 3600_000, now);
    expect(panned.end).toBe(now);
    expect(panned.start).toBe(now - 1800_000);
  });

  it("centers window symmetrically around the active playhead", () => {
    const centered = centerWindowAround(now, 3600_000);
    expect(centered.start).toBe(now - 1800_000);
    expect(centered.end).toBe(now + 1800_000);
    expect(timeToRatio(now, centered.start, centered.end)).toBeCloseTo(0.5, 4);
  });

  it("formats center timestamp with Today/Yesterday prefixes", () => {
    expect(formatCenterTimestamp(now, now)).toMatch(/^Today • /);
    expect(formatCenterTimestamp(now - 24 * 60 * 60 * 1000, now)).toMatch(
      /^Yesterday • /
    );
  });

  it("maps ratios to timestamps and generates ticks", () => {
    const start = now - 3600_000;
    const end = now;
    const mid = ratioToTime(0.5, start, end);
    expect(timeToRatio(mid, start, end)).toBeCloseTo(0.5, 4);

    const ticks = generateTicks(start, end, 900);
    expect(ticks.length).toBeGreaterThan(4);
    expect(ticks.some((t) => t.major && t.label.length > 0)).toBe(true);
  });

  it("formats durations cleanly", () => {
    expect(formatDuration(45_000)).toBe("45s");
    expect(formatDuration(90_000)).toBe("1m 30s");
    expect(formatDuration(120_000)).toBe("2m");
  });

  it("formats custom timeline zoom spans accurately", () => {
    expect(formatZoomSpanLabel(5 * 60_000)).toBe("5m");
    expect(formatZoomSpanLabel(30 * 60_000)).toBe("30m");
    expect(formatZoomSpanLabel(60 * 60_000)).toBe("1h");
    expect(formatZoomSpanLabel(2.5 * 60 * 60_000)).toBe("2.5h");
    expect(formatZoomSpanLabel(24 * 60 * 60_000)).toBe("24h");
  });
});
