import { afterEach, describe, expect, it, vi } from "vitest";
import {
  acquireSession,
  clearSharedSessions,
} from "../state/timeline-store";
import type { HomeAssistant, ProtectCamera, TimelineEvent } from "../types";

const MOCK_CAMERAS: ProtectCamera[] = [
  {
    camera_id: "cam_front",
    entity_id: "camera.front_door",
    entity_ids: ["camera.front_door"],
    name: "Front Door",
    model: "G4 Doorbell",
    is_connected: true,
    is_recording: true,
    smart_detect_types: ["person", "ring"],
    channels: [
      { id: 0, name: "High", width: 1600, height: 1200, fps: 30, enabled: true },
      { id: 2, name: "Low", width: 640, height: 480, fps: 15, enabled: true },
    ],
    high_channel: 0,
    scrub_channel: 2,
    earliest_recording: null,
  },
  {
    camera_id: "cam_drive",
    entity_id: "camera.driveway",
    entity_ids: ["camera.driveway"],
    name: "Driveway",
    model: "G5 Pro",
    is_connected: true,
    is_recording: true,
    smart_detect_types: ["vehicle"],
    channels: [
      { id: 0, name: "High", width: 3840, height: 2160, fps: 30, enabled: true },
      { id: 2, name: "Low", width: 640, height: 360, fps: 15, enabled: true },
    ],
    high_channel: 0,
    scrub_channel: 2,
    earliest_recording: null,
  },
];

function createTestHass(events: TimelineEvent[] = []) {
  const calls: Record<string, unknown>[] = [];
  const hass: HomeAssistant = {
    states: {
      "camera.front_door": {
        entity_id: "camera.front_door",
        state: "recording",
        attributes: {
          friendly_name: "Front Door",
          entity_picture: "/api/camera_proxy/camera.front_door",
        },
      },
      "camera.driveway": {
        entity_id: "camera.driveway",
        state: "recording",
        attributes: { friendly_name: "Driveway" },
      },
    },
    async callWS<T>(msg: Record<string, unknown>): Promise<T> {
      calls.push(msg);
      const type = String(msg.type);
      if (type === "unifi_protect_timeline/status") {
        return {
          version: "0.1.0-beta.8",
          mode: "auto_reuse",
          connected: true,
          cameras: MOCK_CAMERAS,
          supported_smart_detect_types: ["person", "vehicle", "ring"],
          earliest_recording: null,
        } as T;
      }
      if (type === "unifi_protect_timeline/events") {
        const camIds = (msg.camera_ids as string[] | undefined) ?? [];
        return {
          events: events.filter(
            (ev) => camIds.length === 0 || camIds.includes(ev.camera_id)
          ),
        } as T;
      }
      if (type === "unifi_protect_timeline/video_url") {
        return {
          url: `/api/video/${msg.camera_id}?start=${msg.start}&end=${msg.end}&ch=${msg.channel}&fps=${msg.fps ?? ""}`,
          download_url: `/api/download/${msg.camera_id}`,
          start: Number(msg.start),
          end: Number(msg.end),
          channel: Number(msg.channel ?? 0),
          fps: msg.fps ? Number(msg.fps) : undefined,
        } as T;
      }
      throw new Error(`Unexpected WS: ${type}`);
    },
  };
  return { hass, calls };
}

async function flushAsync() {
  for (let i = 0; i < 12; i++) {
    await Promise.resolve();
  }
}

describe("TimelineStore (beta.7 playback engine)", () => {
  afterEach(() => {
    clearSharedSessions();
    vi.useRealTimers();
  });

  it("shares session state across sync_group and isolates empty sync_group", () => {
    const sharedA = acquireSession("living_room");
    const sharedB = acquireSession(" living_room ");
    const isolatedA = acquireSession("");
    const isolatedB = acquireSession(undefined);

    expect(sharedA).toBe(sharedB);
    expect(isolatedA).not.toBe(isolatedB);
    expect(isolatedA).not.toBe(sharedA);
  });

  it("skips data source, events, scrub track, and timers when blank viewer does not need them", async () => {
    const { hass, calls } = createTestHass();
    const session = acquireSession();
    const unsub = session.attachSubscriber(
      "blank_cam",
      {
        hass,
        entityIds: ["camera.front_door"],
        needsEvents: false,
        needsDataSource: false,
        needsScrubTrack: false,
      },
      () => undefined
    );

    await flushAsync();
    expect(calls).toEqual([]);
    expect(session.hasTickTimer).toBe(false);
    unsub();
  });

  it("stops timers on last detach while keeping shared state for reopening popups", async () => {
    const now = Date.now();
    const events: TimelineEvent[] = [
      {
        id: "ev1",
        camera_id: "cam_front",
        entity_id: "camera.front_door",
        type: "person",
        smart_detect_types: ["person"],
        start: now - 10 * 60_000,
        end: now - 9 * 60_000,
        score: 95,
        thumbnail_url: "/thumb/1.jpg",
      },
    ];
    const { hass } = createTestHass(events);
    const session = acquireSession("popup_sync");

    const unsubA = session.attachSubscriber(
      "card_a",
      {
        hass,
        entityIds: ["camera.front_door", "camera.driveway"],
        needsEvents: true,
        needsDataSource: true,
        needsScrubTrack: false,
      },
      () => undefined
    );
    const listenerB = vi.fn();
    const unsubB = session.attachSubscriber(
      "card_b",
      {
        hass,
        entityIds: [],
        needsEvents: false,
        needsDataSource: true,
      },
      listenerB
    );

    await flushAsync();
    expect(session.hasTickTimer).toBe(true);
    expect(session.state.cameras).toHaveLength(2);
    expect(session.state.events).toHaveLength(1);

    session.selectEvent(events[0]);
    await flushAsync();
    expect(session.state.isLive).toBe(false);
    expect(session.state.activeEventId).toBe("ev1");
    expect(session.getActiveEventThumb(hass)).toBe("/thumb/1.jpg");
    expect(listenerB).toHaveBeenCalled();

    unsubA();
    expect(session.hasTickTimer).toBe(true);
    unsubB();
    expect(session.hasTickTimer).toBe(false);

    const reopened = acquireSession("popup_sync");
    expect(reopened.state.isLive).toBe(false);
    expect(reopened.state.playheadMs).toBe(events[0].start);
  });

  it("supports instant in-buffer seek, center-locked windowing, prefetch, and overlap grouping", async () => {
    const now = Date.now();
    const events: TimelineEvent[] = [
      {
        id: "ev_person",
        camera_id: "cam_front",
        entity_id: "camera.front_door",
        type: "person",
        smart_detect_types: ["person"],
        start: now - 15 * 60_000,
        end: now - 14 * 60_000,
        score: 92,
        thumbnail_url: "/thumb/p.jpg",
      },
      {
        id: "ev_motion",
        camera_id: "cam_front",
        entity_id: "camera.front_door",
        type: "motion",
        smart_detect_types: [],
        start: now - 14 * 60_000 - 30_000,
        end: now - 13 * 60_000 - 30_000,
        score: 70,
        thumbnail_url: null,
      },
    ];
    const { hass, calls } = createTestHass(events);
    const session = acquireSession("beta7_engine");
    const unsub = session.attachSubscriber(
      "main",
      {
        hass,
        entityIds: ["camera.front_door", "camera.driveway"],
        mode: "single",
        defaultZoom: "1h",
        needsEvents: true,
        needsDataSource: true,
        needsScrubTrack: false,
      },
      () => undefined
    );

    await flushAsync();
    // Overlapping events group into 1 entry when enabled, remain 2 when disabled.
    expect(session.getDisplayEvents(true)).toHaveLength(1);
    expect(session.getDisplayEvents(false)).toHaveLength(2);

    // Jump to event loads a 60s initial chunk and centers window around event start.
    session.selectEvent(events[0]);
    await flushAsync();
    const mid = (session.state.viewStart + session.state.viewEnd) / 2;
    expect(Math.abs(mid - events[0].start)).toBeLessThan(1000);
    const loadedStart = session.state.chunkStartMs;
    const loadedEnd = session.state.chunkEndMs;
    expect(loadedEnd - loadedStart).toBeLessThanOrEqual(65_000);

    // Seeking inside the already-loaded chunk increments seekSeq with zero extra WS fetch.
    const videoCallsBefore = calls.filter((c) => c.type === "unifi_protect_timeline/video_url").length;
    const prevSeekSeq = session.state.seekSeq;
    session.seekTime(Math.min(loadedEnd - 2_000, loadedStart + 10_000));
    await flushAsync();
    expect(session.state.seekSeq).toBe(prevSeekSeq + 1);
    expect(calls.filter((c) => c.type === "unifi_protect_timeline/video_url").length).toBe(
      videoCallsBefore
    );

    // Progress near chunk end prefetches continuation chunk.
    session.reportPlaybackProgress(loadedEnd - 5_000);
    await flushAsync();
    expect(calls.filter((c) => c.type === "unifi_protect_timeline/video_url").length).toBe(
      videoCallsBefore + 1
    );

    session.selectCamera("cam_drive");
    await flushAsync();
    expect(session.state.activeCameraId).toBe("cam_drive");

    session.returnToLive();
    expect(session.state.isLive).toBe(true);
    unsub();
  });

  it("fetches timelapse scrub track only when a subscriber sets needsScrubTrack", async () => {
    vi.useFakeTimers();
    const { hass, calls } = createTestHass();
    const session = acquireSession("scrub_track_test");
    const unsub = session.attachSubscriber(
      "scrubber",
      {
        hass,
        entityIds: ["camera.front_door"],
        needsEvents: true,
        needsDataSource: true,
        needsScrubTrack: true,
      },
      () => undefined
    );

    await flushAsync();
    vi.advanceTimersByTime(300);
    await flushAsync();

    const videoCalls = calls.filter((c) => c.type === "unifi_protect_timeline/video_url");
    expect(videoCalls.length).toBeGreaterThanOrEqual(1);
    expect(Number(videoCalls[0].fps)).toBeGreaterThan(0);
    expect(session.state.scrubTrackUrl).toBeTruthy();
    unsub();
  });

  it("steps zoom cleanly through the 6 discrete presets without jumping to 1h", () => {
    const session = acquireSession("zoom_step_test");
    session.zoom(24 * 60 * 60 * 1000);
    expect(session.state.activeZoom).toBe("24h");

    session.stepZoom("in");
    expect(session.state.activeZoom).toBe("6h");
    session.stepZoom("in");
    expect(session.state.activeZoom).toBe("3h");
    session.stepZoom("in");
    expect(session.state.activeZoom).toBe("1h");
    session.stepZoom("in");
    expect(session.state.activeZoom).toBe("15m");
    session.stepZoom("in");
    expect(session.state.activeZoom).toBe("5m");
    // Clamps at narrowest preset
    session.stepZoom("in");
    expect(session.state.activeZoom).toBe("5m");

    session.stepZoom("out");
    expect(session.state.activeZoom).toBe("15m");
    session.stepZoom("out");
    expect(session.state.activeZoom).toBe("1h");
    session.stepZoom("out");
    expect(session.state.activeZoom).toBe("3h");
    session.stepZoom("out");
    expect(session.state.activeZoom).toBe("6h");
    session.stepZoom("out");
    expect(session.state.activeZoom).toBe("24h");
    // Clamps at widest preset
    session.stepZoom("out");
    expect(session.state.activeZoom).toBe("24h");

    // Intermediate custom span (45m) steps cleanly to nearest narrower/wider preset
    session.zoom(45 * 60 * 1000);
    expect(session.state.activeZoom).toBeNull();
    session.stepZoom("in");
    expect(session.state.activeZoom).toBe("15m");

    session.zoom(45 * 60 * 1000);
    session.stepZoom("out");
    expect(session.state.activeZoom).toBe("1h");
  });

  it("initializes activeFilters from defaultFilters, reacts to editor edits, and preserves user chip toggles", async () => {
    const now = Date.now();
    const events: TimelineEvent[] = [
      {
        id: "ev_person",
        camera_id: "cam_front",
        entity_id: "camera.front_door",
        type: "motion",
        smart_detect_types: ["person"],
        start: now - 120_000,
        end: now - 100_000,
        score: 90,
        thumbnail_url: null,
      },
      {
        id: "ev_motion",
        camera_id: "cam_front",
        entity_id: "camera.front_door",
        type: "motion",
        smart_detect_types: [],
        start: now - 90_000,
        end: now - 80_000,
        score: 50,
        thumbnail_url: null,
      },
    ];
    const { hass, calls } = createTestHass(events);
    const session = acquireSession("default_filters_test");

    const unsubMain = session.attachSubscriber(
      "main",
      {
        hass,
        entityIds: ["camera.front_door"],
        defaultFilters: ["person", "vehicle", "person"],
        needsEvents: true,
        needsDataSource: true,
      },
      () => undefined
    );

    expect(session.state.activeFilters).toEqual(["person", "vehicle"]);

    await flushAsync();
    // Initial filtered events exclude motion while full event pool stays cached client-side
    expect(session.getFilteredEvents().map((e) => e.id)).toEqual(["ev_person"]);
    const eventCallsBeforeToggle = calls.filter(
      (c) => c.type === "unifi_protect_timeline/events"
    );
    expect(eventCallsBeforeToggle.length).toBe(1);
    expect(eventCallsBeforeToggle[0].types).toBeUndefined();

    // Updating defaultFilters before user clicks a chip updates activeFilters (editor preview)
    session.updateSubscriber("main", {
      hass,
      entityIds: ["camera.front_door"],
      defaultFilters: ["ring"],
      needsEvents: true,
      needsDataSource: true,
    });
    expect(session.state.activeFilters).toEqual(["ring"]);

    // Clearing defaultFilters before user interaction reverts to ["all"]
    session.updateSubscriber("main", {
      hass,
      entityIds: ["camera.front_door"],
      defaultFilters: [],
      needsEvents: true,
      needsDataSource: true,
    });
    expect(session.state.activeFilters).toEqual(["all"]);

    // Once user toggles a chip, subsequent config updates never overwrite their choice
    session.setFilters(["motion"]);
    expect(session.getFilteredEvents().map((e) => e.id)).toEqual([
      "ev_person",
      "ev_motion",
    ]);
    // Chip toggling is purely client-side (zero extra WS calls)
    expect(
      calls.filter((c) => c.type === "unifi_protect_timeline/events").length
    ).toBe(1);

    const unsubFilters = session.attachSubscriber(
      "filters",
      {
        hass,
        entityIds: [],
        defaultFilters: ["person"],
        needsEvents: false,
        needsDataSource: false,
      },
      () => undefined
    );
    expect(session.state.activeFilters).toEqual(["motion"]);

    unsubFilters();
    unsubMain();
  });
});
