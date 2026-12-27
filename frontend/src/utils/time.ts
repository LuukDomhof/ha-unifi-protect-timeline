import { MAX_WINDOW_MS, MIN_WINDOW_MS } from "../constants";
import type { TimeTick } from "../types";

export function clampWindow(
  startMs: number,
  endMs: number,
  nowMs: number
): { start: number; end: number } {
  const span = Math.max(MIN_WINDOW_MS, Math.min(MAX_WINDOW_MS, endMs - startMs));
  let clampedEnd = Math.min(endMs, nowMs);
  let clampedStart = clampedEnd - span;
  if (clampedStart < 0) {
    clampedStart = 0;
    clampedEnd = span;
  }
  return { start: Math.round(clampedStart), end: Math.round(clampedEnd) };
}

export function zoomWindowAround(
  viewStart: number,
  viewEnd: number,
  targetSpanMs: number,
  anchorRatio: number,
  nowMs: number
): { start: number; end: number } {
  const clampedSpan = Math.max(MIN_WINDOW_MS, Math.min(MAX_WINDOW_MS, targetSpanMs));
  const clampedRatio = Math.max(0, Math.min(1, anchorRatio));
  const anchorTime = viewStart + (viewEnd - viewStart) * clampedRatio;
  const rawStart = anchorTime - clampedSpan * clampedRatio;
  const rawEnd = rawStart + clampedSpan;
  return clampWindow(rawStart, rawEnd, nowMs);
}

export function panWindow(
  viewStart: number,
  viewEnd: number,
  deltaMs: number,
  nowMs: number
): { start: number; end: number } {
  return clampWindow(viewStart + deltaMs, viewEnd + deltaMs, nowMs);
}

export function timeToRatio(ts: number, viewStart: number, viewEnd: number): number {
  const span = viewEnd - viewStart;
  if (span <= 0) return 0;
  return (ts - viewStart) / span;
}

export function ratioToTime(ratio: number, viewStart: number, viewEnd: number): number {
  return Math.round(viewStart + ratio * (viewEnd - viewStart));
}

const NICE_INTERVALS_MS = [
  30 * 1000,
  60 * 1000,
  2 * 60 * 1000,
  5 * 60 * 1000,
  10 * 60 * 1000,
  15 * 60 * 1000,
  30 * 60 * 1000,
  60 * 60 * 1000,
  2 * 60 * 60 * 1000,
  3 * 60 * 60 * 1000,
  6 * 60 * 60 * 1000,
  12 * 60 * 60 * 1000,
];

export function generateTicks(
  viewStart: number,
  viewEnd: number,
  widthPx: number
): TimeTick[] {
  const span = viewEnd - viewStart;
  if (span <= 0 || widthPx <= 0) return [];

  const desiredMajorCount = Math.max(3, Math.floor(widthPx / 110));
  const rawStep = span / desiredMajorCount;
  const majorStep =
    NICE_INTERVALS_MS.find((step) => step >= rawStep) ??
    NICE_INTERVALS_MS[NICE_INTERVALS_MS.length - 1];
  const minorStep = majorStep / 4;

  // Align to local timezone offset so hour ticks fall on :00 local time.
  const tzOffsetMs = new Date(viewStart).getTimezoneOffset() * 60 * 1000;
  const firstTickLocal =
    Math.ceil((viewStart - tzOffsetMs) / minorStep) * minorStep + tzOffsetMs;

  const ticks: TimeTick[] = [];
  for (let t = firstTickLocal; t <= viewEnd; t += minorStep) {
    const localMod = Math.abs((t - tzOffsetMs) % majorStep);
    const isMajor = localMod < 1000 || Math.abs(majorStep - localMod) < 1000;
    ticks.push({
      time: t,
      ratio: timeToRatio(t, viewStart, viewEnd),
      major: isMajor,
      label: isMajor ? formatTickLabel(t, span) : "",
    });
  }
  return ticks;
}

export function formatTickLabel(ms: number, spanMs: number): string {
  const d = new Date(ms);
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  const ss = String(d.getSeconds()).padStart(2, "0");
  if (spanMs <= 10 * 60 * 1000 && d.getSeconds() !== 0) {
    return `${hh}:${mm}:${ss}`;
  }
  if (hh === "00" && mm === "00") {
    return d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
  }
  return `${hh}:${mm}`;
}

export function formatTimeShort(ms: number): string {
  const d = new Date(ms);
  return d.toLocaleTimeString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
}

export function formatTimeFull(ms: number): string {
  const d = new Date(ms);
  return d.toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
}

export function formatDuration(ms: number): string {
  const totalSec = Math.max(0, Math.round(ms / 1000));
  if (totalSec < 60) return `${totalSec}s`;
  const min = Math.floor(totalSec / 60);
  const sec = totalSec % 60;
  return sec > 0 ? `${min}m ${sec}s` : `${min}m`;
}

export function toLocalDateInputValue(ms: number): string {
  const d = new Date(ms);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function toLocalTimeInputValue(ms: number): string {
  const d = new Date(ms);
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  return `${hh}:${mm}`;
}

export function parseLocalDateTimeInputs(dateStr: string, timeStr: string): number | null {
  if (!dateStr) return null;
  const normalizedTime = timeStr && /^\d{2}:\d{2}$/.test(timeStr) ? timeStr : "12:00";
  const parsed = new Date(`${dateStr}T${normalizedTime}:00`);
  return Number.isNaN(parsed.getTime()) ? null : parsed.getTime();
}

export function centerWindowAround(
  centerMs: number,
  spanMs: number
): { start: number; end: number } {
  const clampedSpan = Math.max(MIN_WINDOW_MS, Math.min(MAX_WINDOW_MS, spanMs));
  const half = clampedSpan / 2;
  const start = Math.max(0, Math.round(centerMs - half));
  return { start, end: Math.round(start + clampedSpan) };
}

export function formatCenterTimestamp(ms: number, nowMs: number = Date.now()): string {
  const target = new Date(ms);
  const now = new Date(nowMs);
  const timeStr = formatTimeShort(ms);

  const sameDay =
    target.getFullYear() === now.getFullYear() &&
    target.getMonth() === now.getMonth() &&
    target.getDate() === now.getDate();
  if (sameDay) {
    return `Today • ${timeStr}`;
  }

  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  const isYesterday =
    target.getFullYear() === yesterday.getFullYear() &&
    target.getMonth() === yesterday.getMonth() &&
    target.getDate() === yesterday.getDate();
  if (isYesterday) {
    return `Yesterday • ${timeStr}`;
  }

  const datePart = target.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
  });
  return `${datePart} • ${timeStr}`;
}

export function formatZoomSpanLabel(spanMs: number): string {
  const safeMs = Math.max(60_000, spanMs);
  if (safeMs >= 60 * 60 * 1000) {
    const hours = safeMs / (60 * 60 * 1000);
    if (Math.abs(hours - Math.round(hours)) < 0.08) {
      return `${Math.round(hours)}h`;
    }
    return `${Number(hours.toFixed(1))}h`;
  }
  return `${Math.max(1, Math.round(safeMs / 60_000))}m`;
}

