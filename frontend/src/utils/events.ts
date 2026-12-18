import type {
  DetectionType,
  FilterValue,
  GroupedTimelineEvent,
  TimelineEvent,
} from "../types";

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

function typePriorityIndex(type: DetectionType): number {
  const idx = DETECTION_TRACK_PRIORITY.indexOf(type);
  return idx === -1 ? DETECTION_TRACK_PRIORITY.length : idx;
}

export function getEventTokens(event: TimelineEvent): DetectionType[] {
  const tokens: DetectionType[] = [];
  for (const st of event.smart_detect_types) {
    if (!tokens.includes(st)) tokens.push(st);
  }
  if (!tokens.includes(event.type)) {
    tokens.push(event.type);
  }
  return tokens.sort((a, b) => typePriorityIndex(a) - typePriorityIndex(b));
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

function overlapCoefficient(a: TimelineEvent, b: TimelineEvent): number {
  const overlap = Math.min(a.end, b.end) - Math.max(a.start, b.start);
  if (overlap <= 0) return 0;
  const durA = Math.max(1, a.end - a.start);
  const durB = Math.max(1, b.end - b.start);
  return overlap / Math.min(durA, durB);
}

/**
 * Group overlapping detections of different types on the same camera into a
 * single card/row for the detections strip & list while preserving all merged
 * detection types, union time range, and preferring the highest-priority smart
 * detection's thumbnail and score.
 */
export function groupOverlappingEvents(
  events: TimelineEvent[],
  minOverlapRatio: number = 0.5
): GroupedTimelineEvent[] {
  const sorted = dedupeAndSortEvents(events);
  const clusters: Array<{
    cameraId: string;
    members: TimelineEvent[];
    start: number;
    end: number;
    primaryTypes: Set<DetectionType>;
  }> = [];

  for (const ev of sorted) {
    const evPrimary = getEventPrimaryType(ev);
    let targetCluster: (typeof clusters)[number] | null = null;

    // Scan existing clusters from most recent backwards; stop early once past end.
    for (let i = clusters.length - 1; i >= 0; i--) {
      const c = clusters[i];
      if (c.cameraId !== ev.camera_id) continue;
      if (ev.start > c.end) continue;

      // Only merge when the incoming event brings a different primary type than
      // an overlapping member (e.g., Motion + Animal, Person + Face, etc.).
      const hasSignificantCrossTypeOverlap = c.members.some((member) => {
        const memberPrimary = getEventPrimaryType(member);
        if (memberPrimary === evPrimary) return false;
        return overlapCoefficient(member, ev) >= minOverlapRatio;
      });

      if (hasSignificantCrossTypeOverlap) {
        targetCluster = c;
        break;
      }
    }

    if (targetCluster) {
      targetCluster.members.push(ev);
      targetCluster.start = Math.min(targetCluster.start, ev.start);
      targetCluster.end = Math.max(targetCluster.end, ev.end);
      targetCluster.primaryTypes.add(evPrimary);
    } else {
      clusters.push({
        cameraId: ev.camera_id,
        members: [ev],
        start: ev.start,
        end: ev.end,
        primaryTypes: new Set([evPrimary]),
      });
    }
  }

  return clusters
    .map((cluster): GroupedTimelineEvent => {
      const mergedTypesSet = new Set<DetectionType>();
      for (const m of cluster.members) {
        for (const t of getEventTokens(m)) {
          mergedTypesSet.add(t);
        }
      }
      const mergedTypes = Array.from(mergedTypesSet).sort(
        (a, b) => typePriorityIndex(a) - typePriorityIndex(b)
      );

      // Pick representative: highest-priority smart detection (preferring one with a thumbnail),
      // breaking ties by longest duration.
      const representative = [...cluster.members].sort((a, b) => {
        const pDiff =
          typePriorityIndex(getEventPrimaryType(a)) -
          typePriorityIndex(getEventPrimaryType(b));
        if (pDiff !== 0) return pDiff;
        const thumbDiff = Number(Boolean(b.thumbnail_url)) - Number(Boolean(a.thumbnail_url));
        if (thumbDiff !== 0) return thumbDiff;
        return b.end - b.start - (a.end - a.start);
      })[0];

      const bestThumb =
        representative.thumbnail_url ??
        cluster.members.find((m) => Boolean(m.thumbnail_url))?.thumbnail_url ??
        null;

      const bestMediaId =
        representative.media_content_id ??
        cluster.members.find((m) => Boolean(m.media_content_id))
          ?.media_content_id ??
        null;

      const smartScores = cluster.members
        .filter((m) => getEventPrimaryType(m) !== "motion" && m.score !== null)
        .map((m) => m.score as number);
      const allScores = cluster.members
        .filter((m) => m.score !== null)
        .map((m) => m.score as number);
      const bestScore =
        smartScores.length > 0
          ? Math.max(...smartScores)
          : allScores.length > 0
            ? Math.max(...allScores)
            : null;

      return {
        id: representative.id,
        camera_id: representative.camera_id,
        entity_id: representative.entity_id,
        type: mergedTypes[0] ?? representative.type,
        smart_detect_types: mergedTypes.filter((t) => t !== "motion"),
        start: cluster.start,
        end: cluster.end,
        score: bestScore,
        thumbnail_url: bestThumb,
        media_content_id: bestMediaId,
        merged_types: mergedTypes,
        member_event_ids: cluster.members.map((m) => m.id),
      };
    })
    .sort((a, b) => a.start - b.start);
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
