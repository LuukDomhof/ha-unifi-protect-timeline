import type { DetectionType, FilterValue, TimelineEvent } from "../types";

export const DETECTION_TRACK_PRIORITY: DetectionType[] = [
  "ring",
  "package",
  "face",
  "license_plate",
  "person",
  "vehicle",
  "animal",
  "audio",
  "motion",
];

export function getEventTokens(event: TimelineEvent): DetectionType[] {
  const tokens: DetectionType[] = [];
  for (const st of event.smart_detect_types) {
    if (!tokens.includes(st)) tokens.push(st);
  }
  if (!tokens.includes(event.type)) {
    tokens.push(event.type);
  }
  return tokens;
}

export function getEventPrimaryType(event: TimelineEvent): DetectionType {
  const tokens = getEventTokens(event);
  for (const p of DETECTION_TRACK_PRIORITY) {
    if (tokens.includes(p)) return p;
  }
  return event.type;
}

export function getEventTrackTypes(
  event: TimelineEvent,
  activeFilters: FilterValue[] = ["all"]
): DetectionType[] {
  const raw: DetectionType[] = [];
  if (event.smart_detect_types.length > 0) {
    for (const st of event.smart_detect_types) {
      if (!raw.includes(st)) raw.push(st);
    }
    if (event.type !== "motion" && !raw.includes(event.type)) {
      raw.push(event.type);
    }
  } else {
    raw.push(event.type);
  }

  const isAll = activeFilters.length === 0 || activeFilters.includes("all");
  const filtered = isAll ? raw : raw.filter((t) => activeFilters.includes(t));
  if (filtered.length > 0) return filtered;

  // Fallback if filter matched event.type (e.g. "motion") on a smart event
  return isAll ? [event.type] : getEventTokens(event).filter((t) => activeFilters.includes(t));
}

export interface TimelineTrackSegment {
  event: TimelineEvent;
  type: DetectionType;
  leftPct: number;
  widthPct: number;
  widthPx: number;
  showIcon: boolean;
}

export interface TimelineTrack {
  type: DetectionType;
  hasIcons: boolean;
  segments: TimelineTrackSegment[];
}

export const TIMELINE_ICON_MIN_WIDTH_PX = 22;

export function buildTimelineTracks(
  events: TimelineEvent[],
  activeFilters: FilterValue[],
  viewStart: number,
  viewEnd: number,
  canvasWidthPx: number,
  iconMinWidthPx: number = TIMELINE_ICON_MIN_WIDTH_PX
): TimelineTrack[] {
  const span = Math.max(1, viewEnd - viewStart);
  const width = Math.max(1, canvasWidthPx);
  const byType = new Map<DetectionType, TimelineTrackSegment[]>();

  for (const ev of events) {
    if (ev.end < viewStart || ev.start > viewEnd) continue;
    const clippedStart = Math.max(ev.start, viewStart);
    const clippedEnd = Math.max(clippedStart, Math.min(ev.end, viewEnd));
    const leftPct = Math.max(0, ((clippedStart - viewStart) / span) * 100);
    const rawWidthPct = ((clippedEnd - clippedStart) / span) * 100;
    const widthPx = (rawWidthPct / 100) * width;
    const showIcon = widthPx >= iconMinWidthPx;

    const trackTypes = getEventTrackTypes(ev, activeFilters);
    for (const type of trackTypes) {
      const list = byType.get(type) ?? [];
      list.push({
        event: ev,
        type,
        leftPct,
        widthPct: rawWidthPct,
        widthPx,
        showIcon,
      });
      byType.set(type, list);
    }
  }

  const tracks: TimelineTrack[] = [];
  for (const type of DETECTION_TRACK_PRIORITY) {
    const segments = byType.get(type);
    if (!segments || segments.length === 0) continue;
    tracks.push({
      type,
      hasIcons: segments.some((s) => s.showIcon),
      segments,
    });
  }
  return tracks;
}

export function eventMatchesFilters(
  event: TimelineEvent,
  activeFilters: FilterValue[]
): boolean {
  if (activeFilters.length === 0 || activeFilters.includes("all")) {
    return true;
  }
  const tokens = getEventTokens(event);
  return tokens.some((token) => activeFilters.includes(token));
}

export function filterEvents(
  events: TimelineEvent[],
  activeFilters: FilterValue[]
): TimelineEvent[] {
  return events.filter((event) => eventMatchesFilters(event, activeFilters));
}

export function dedupeAndSortEvents(events: TimelineEvent[]): TimelineEvent[] {
  const byId = new Map<string, TimelineEvent>();
  for (const ev of events) {
    byId.set(ev.id, ev);
  }
  return Array.from(byId.values()).sort((a, b) => a.start - b.start);
}

export function findAdjacentEvent(
  events: TimelineEvent[],
  playheadMs: number,
  direction: "prev" | "next",
  activeFilters: FilterValue[]
): TimelineEvent | null {
  const filtered = dedupeAndSortEvents(filterEvents(events, activeFilters));
  if (filtered.length === 0) return null;

  if (direction === "prev") {
    for (let i = filtered.length - 1; i >= 0; i--) {
      if (filtered[i].start < playheadMs - 1500) {
        return filtered[i];
      }
    }
    return filtered[0].start < playheadMs ? filtered[0] : null;
  }

  for (let i = 0; i < filtered.length; i++) {
    if (filtered[i].start > playheadMs + 1500) {
      return filtered[i];
    }
  }
  return null;
}
