import { describe, expect, it } from "vitest";
import type { TimelineEvent } from "../types";
import {
  filterEvents,
  findAdjacentEvent,
  getEventPrimaryType,
} from "../utils/events";

const sampleEvents: TimelineEvent[] = [
  {
    id: "e1",
    camera_id: "cam1",
    entity_id: "camera.cam1",
    type: "motion",
    smart_detect_types: [],
    start: 10_000,
    end: 20_000,
    score: 60,
    thumbnail_url: null,
  },
  {
    id: "e2",
    camera_id: "cam1",
    entity_id: "camera.cam1",
    type: "motion",
    smart_detect_types: ["person", "package"],
    start: 50_000,
    end: 70_000,
    score: 94,
    thumbnail_url: null,
  },
  {
    id: "e3",
    camera_id: "cam1",
    entity_id: "camera.cam1",
    type: "vehicle",
    smart_detect_types: ["vehicle", "license_plate"],
    start: 120_000,
    end: 140_000,
    score: 90,
    thumbnail_url: null,
  },
];

describe("event utilities", () => {
  it("prioritizes specific smart detection types for icon/color", () => {
    expect(getEventPrimaryType(sampleEvents[1])).toBe("package");
    expect(getEventPrimaryType(sampleEvents[2])).toBe("license_plate");
  });

  it("filters events by active chips", () => {
    expect(filterEvents(sampleEvents, ["all"])).toHaveLength(3);
    expect(filterEvents(sampleEvents, ["person"])).toHaveLength(1);
    expect(filterEvents(sampleEvents, ["license_plate", "motion"])).toHaveLength(3);
  });

  it("steps to previous and next filtered events", () => {
    const prev = findAdjacentEvent(sampleEvents, 120_000, "prev", ["person"]);
    expect(prev?.id).toBe("e2");

    const next = findAdjacentEvent(sampleEvents, 20_000, "next", ["vehicle"]);
    expect(next?.id).toBe("e3");

    const none = findAdjacentEvent(sampleEvents, 120_000, "next", ["vehicle"]);
    expect(none).toBeNull();
  });
});
