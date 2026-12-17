import type { DetectionType, FilterValue, TimelineEvent } from "../types";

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
  const priority: DetectionType[] = [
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
  const tokens = getEventTokens(event);
  for (const p of priority) {
    if (tokens.includes(p)) return p;
  }
  return event.type;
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
