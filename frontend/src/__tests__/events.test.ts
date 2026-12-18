import { describe, expect, it } from "vitest";
import type { TimelineEvent } from "../types";
import {
  buildTimelineTracks,
  filterEvents,
  findAdjacentEvent,
  getEventPrimaryType,
  getEventTrackTypes,
  groupOverlappingEvents,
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

  it("expands multi-type smart detections into distinct filtered track types", () => {
    expect(getEventTrackTypes(sampleEvents[1], ["all"])).toEqual(["person", "package"]);
    expect(getEventTrackTypes(sampleEvents[1], ["person"])).toEqual(["person"]);
    expect(getEventTrackTypes(sampleEvents[0], ["all"])).toEqual(["motion"]);
  });

  it("stacks overlapping detections on separate tracks and shows icons only when wide enough", () => {
    const overlapping: TimelineEvent[] = [
      sampleEvents[0], // motion 10s..20s
      {
        id: "e_animal",
        camera_id: "cam1",
        entity_id: "camera.cam1",
        type: "animal",
        smart_detect_types: ["animal"],
        start: 12_000,
        end: 22_000,
        score: 88,
        thumbnail_url: null,
      },
      sampleEvents[1], // person + package 50s..70s
    ];

    // Zoomed out (1h span on 360px): 10-20s events are < 2px wide -> no icons
    const zoomedOut = buildTimelineTracks(
      overlapping,
      ["all"],
      0,
      3_600_000,
      360
    );
    expect(zoomedOut.map((t) => t.type)).toEqual([
      "package",
      "person",
      "animal",
      "motion",
    ]);
    expect(zoomedOut.every((t) => !t.hasIcons)).toBe(true);

    // Zoomed in (2m span on 360px): 20s event is 60px wide -> shows icon
    const zoomedIn = buildTimelineTracks(
      overlapping,
      ["all"],
      0,
      120_000,
      360
    );
    const personTrack = zoomedIn.find((t) => t.type === "person");
    expect(personTrack?.hasIcons).toBe(true);
    expect(personTrack?.segments[0].showIcon).toBe(true);
    expect(personTrack?.segments[0].widthPx).toBeCloseTo(60, 1);
  });

  it("groups overlapping detections of different types on the same camera while keeping separate/barely-touching events distinct", () => {
    const events: TimelineEvent[] = [
      {
        id: "m1",
        camera_id: "cam1",
        entity_id: "camera.cam1",
        type: "motion",
        smart_detect_types: [],
        start: 100_000,
        end: 130_000,
        score: 65,
        thumbnail_url: "/thumb/motion.jpg",
      },
      {
        id: "a1",
        camera_id: "cam1",
        entity_id: "camera.cam1",
        type: "animal",
        smart_detect_types: ["animal"],
        start: 105_000,
        end: 117_000,
        score: 91,
        thumbnail_url: "/thumb/animal.jpg",
      },
      {
        // Barely grazes m1 by 1s out of 20s (5% overlap) -> must NOT merge
        id: "p_separate",
        camera_id: "cam1",
        entity_id: "camera.cam1",
        type: "person",
        smart_detect_types: ["person"],
        start: 129_000,
        end: 149_000,
        score: 89,
        thumbnail_url: "/thumb/person.jpg",
      },
      {
        // Different camera at identical time -> must NOT merge
        id: "cam2_animal",
        camera_id: "cam2",
        entity_id: "camera.cam2",
        type: "animal",
        smart_detect_types: ["animal"],
        start: 105_000,
        end: 117_000,
        score: 88,
        thumbnail_url: "/thumb/cam2.jpg",
      },
    ];

    const grouped = groupOverlappingEvents(events);
    expect(grouped).toHaveLength(3);

    const merged = grouped[0];
    expect(merged.start).toBe(100_000);
    expect(merged.end).toBe(130_000);
    expect(merged.merged_types).toEqual(["animal", "motion"]);
    expect(merged.member_event_ids).toEqual(["m1", "a1"]);
    expect(merged.thumbnail_url).toBe("/thumb/animal.jpg");
    expect(merged.score).toBe(91);

    expect(grouped.some((g) => g.id === "p_separate")).toBe(true);
    expect(grouped.some((g) => g.id === "cam2_animal")).toBe(true);
  });
});
