import { describe, expect, it, vi } from "vitest";
import {
  buildCameraSelector,
  detectProtectCameraPicker,
} from "../editors/ha-form-helper";
import type { HomeAssistant, ProtectCamera } from "../types";
import {
  GestureHandler,
  findDefaultProtectCamera,
  formatRelativeAge,
  getDisplayedViewerControls,
  hasAction,
  hasInteractiveControlSwap,
  resolveCardSections,
  resolveEffectiveControlSet,
  resolveViewerControlSets,
} from "../utils/ha-actions";

function makeHass(
  states: Record<string, { friendly_name: string }>,
  entities?: Record<string, { platform?: string }>
): HomeAssistant {
  const fullStates: HomeAssistant["states"] = {};
  for (const [id, attrs] of Object.entries(states)) {
    fullStates[id] = {
      entity_id: id,
      state: "recording",
      attributes: attrs,
    };
  }
  const fullEntities: HomeAssistant["entities"] = entities
    ? Object.fromEntries(
        Object.entries(entities).map(([id, entry]) => [
          id,
          { entity_id: id, platform: entry.platform },
        ])
      )
    : undefined;

  return {
    states: fullStates,
    entities: fullEntities,
    async callWS<T>() {
      return {} as T;
    },
  };
}

describe("ui helpers", () => {
  it("prefers unifiprotect camera entities in findDefaultProtectCamera", () => {
    const hass = makeHass(
      {
        "camera.aaa_generic": { friendly_name: "Generic" },
        "camera.zzz_doorbell": { friendly_name: "Doorbell" },
      },
      {
        "camera.aaa_generic": { platform: "generic" },
        "camera.zzz_doorbell": { platform: "unifiprotect" },
      }
    );
    expect(findDefaultProtectCamera(hass)).toBe("camera.zzz_doorbell");

    const fallbackHass = makeHass({
      "camera.generic_one": { friendly_name: "Generic One" },
    });
    expect(findDefaultProtectCamera(fallbackHass)).toBe("camera.generic_one");
  });

  it("detects all UniFi camera picker strategies including direct_nvr fallback", () => {
    const withProtect = makeHass(
      {
        "camera.front_door": { friendly_name: "Front Door" },
        "camera.garage": { friendly_name: "Garage" },
      },
      {
        "camera.front_door": { platform: "unifiprotect" },
        "camera.garage": { platform: "generic" },
      }
    );
    const strat1 = detectProtectCameraPicker(withProtect);
    expect(strat1).toEqual({
      kind: "entity_integration",
      filter: { domain: "camera", integration: "unifiprotect" },
    });
    expect(buildCameraSelector(strat1, true)).toEqual({
      entity: {
        multiple: true,
        filter: { domain: "camera", integration: "unifiprotect" },
      },
    });

    const protectCamsWithEntities: ProtectCamera[] = [
      {
        camera_id: "cam1",
        entity_id: "camera.mapped_cam",
        entity_ids: ["camera.mapped_cam"],
        name: "Mapped Cam",
        model: "G5",
        is_connected: true,
        is_recording: true,
        smart_detect_types: [],
        channels: [],
        high_channel: 0,
        scrub_channel: 0,
        earliest_recording: null,
      },
    ];
    const withoutPlatform = makeHass({
      "camera.mapped_cam": { friendly_name: "Mapped Cam" },
    });
    const strat2 = detectProtectCameraPicker(withoutPlatform, protectCamsWithEntities);
    expect(strat2).toEqual({
      kind: "entity_include",
      includeEntities: ["camera.mapped_cam"],
    });

    const directOnlyCams: ProtectCamera[] = [
      {
        ...protectCamsWithEntities[0],
        camera_id: "nvr_cam_1",
        entity_id: null,
        entity_ids: [],
        name: "Direct NVR Cam",
      },
    ];
    const strat3 = detectProtectCameraPicker(makeHass({}), directOnlyCams);
    expect(strat3).toEqual({
      kind: "select_camera_id",
      options: [{ value: "nvr_cam_1", label: "Direct NVR Cam" }],
    });
    expect(buildCameraSelector(strat3, false)).toEqual({
      select: {
        multiple: false,
        mode: "dropdown",
        options: [{ value: "nvr_cam_1", label: "Direct NVR Cam" }],
      },
    });

    expect(detectProtectCameraPicker(makeHass({}))).toEqual({
      kind: "entity_domain",
      filter: { domain: "camera" },
    });
  });

  it("resolves two-tier viewer control sets cleanly (legacy compat)", () => {
    expect(resolveEffectiveControlSet("auto", "full", "none", false)).toBe("none");
    expect(resolveEffectiveControlSet("auto", "full", "none", true)).toBe("full");
    expect(resolveEffectiveControlSet("auto", "full", "minimal", false)).toBe("minimal");
    expect(resolveEffectiveControlSet("auto", "full", "minimal", true)).toBe("full");
    expect(resolveEffectiveControlSet("always", "full", "none", false)).toBe("full");
    expect(resolveEffectiveControlSet("never", "full", "none", true)).toBe("none");
    expect(resolveEffectiveControlSet("never", "full", "minimal", true)).toBe("minimal");
  });

  it("resolves inactive/active control sets, preserves explicit empty arrays, and migrates beta.8 configs", () => {
    const timelineDefaults = {
      inactive: [] as const,
      active: ["live_badge", "audio", "fullscreen", "zoom", "speed", "download"] as const,
      legacyIsTimeline: true,
    };
    const cameraDefaults = {
      inactive: [] as const,
      active: [] as const,
      legacyIsTimeline: false,
    };

    // Fresh defaults
    expect(
      resolveViewerControlSets(
        {},
        {
          inactive: [...timelineDefaults.inactive],
          active: [...timelineDefaults.active],
          legacyIsTimeline: true,
        }
      )
    ).toEqual({
      inactive: [],
      active: ["live_badge", "audio", "fullscreen", "zoom", "speed", "download"],
    });
    expect(
      resolveViewerControlSets(
        {},
        {
          inactive: [...cameraDefaults.inactive],
          active: [...cameraDefaults.active],
          legacyIsTimeline: false,
        }
      )
    ).toEqual({ inactive: [], active: [] });

    // Explicit empty arrays override defaults and are never dropped
    expect(
      resolveViewerControlSets(
        { inactive_controls: [], active_controls: [] },
        {
          inactive: ["camera_name"],
          active: ["audio", "fullscreen"],
          legacyIsTimeline: true,
        }
      )
    ).toEqual({ inactive: [], active: [] });

    // Deduplicates and sanitizes unknown keys
    expect(
      resolveViewerControlSets(
        {
          inactive_controls: ["camera_name", "camera_name", "bogus" as never],
          active_controls: ["audio", "fullscreen", "audio"],
        },
        { inactive: [], active: [] }
      )
    ).toEqual({
      inactive: ["camera_name"],
      active: ["audio", "fullscreen"],
    });

    // Legacy beta.8 migration: auto + full + minimal idle
    expect(
      resolveViewerControlSets(
        {
          controls_visibility: "auto",
          controls_style: "full",
          idle_controls: "minimal",
          show_camera_name: true,
          show_live_badge: true,
          show_zoom_controls: false,
          show_last_event: true,
        },
        { inactive: [], active: [], legacyIsTimeline: true }
      )
    ).toEqual({
      inactive: ["camera_name", "live_badge", "last_event", "audio", "fullscreen"],
      active: [
        "camera_name",
        "live_badge",
        "last_event",
        "audio",
        "fullscreen",
        "speed",
        "download",
      ],
    });

    // Legacy beta.8 migration: always
    expect(
      resolveViewerControlSets(
        {
          controls_visibility: "always",
          controls_style: "minimal",
          show_live_badge: true,
        },
        { inactive: [], active: [], legacyIsTimeline: false }
      )
    ).toEqual({
      inactive: ["live_badge", "audio", "fullscreen"],
      active: ["live_badge", "audio", "fullscreen"],
    });

    // Legacy beta.8 migration: never keeps static badges on inactive with empty active
    expect(
      resolveViewerControlSets(
        {
          controls_visibility: "never",
          controls_style: "none",
          idle_controls: "none",
          show_camera_name: true,
          show_last_event: true,
        },
        { inactive: [], active: [], legacyIsTimeline: false }
      )
    ).toEqual({
      inactive: ["camera_name", "last_event"],
      active: [],
    });
  });

  it("handles control swap semantics and fullscreen override", () => {
    expect(hasInteractiveControlSwap(["camera_name"], [])).toBe(false);
    expect(hasInteractiveControlSwap(["audio", "fullscreen"], ["fullscreen", "audio"])).toBe(
      false
    );
    expect(hasInteractiveControlSwap([], ["audio", "fullscreen"])).toBe(true);
    expect(hasInteractiveControlSwap(["camera_name"], ["audio"])).toBe(true);

    // Empty active keeps inactive visible on interaction
    expect(
      Array.from(getDisplayedViewerControls(["camera_name", "last_event"], [], true, false))
    ).toEqual(["camera_name", "last_event"]);

    // Non-empty active swaps on interaction
    expect(
      Array.from(
        getDisplayedViewerControls(["camera_name"], ["audio", "fullscreen"], true, false)
      )
    ).toEqual(["audio", "fullscreen"]);

    // Fullscreen always enables full control set
    const fsSet = getDisplayedViewerControls([], [], false, true);
    expect(fsSet.has("audio")).toBe(true);
    expect(fsSet.has("fullscreen")).toBe(true);
    expect(fsSet.has("zoom")).toBe(true);
    expect(fsSet.has("speed")).toBe(true);
    expect(fsSet.has("download")).toBe(true);
  });

  it("suppresses GestureHandler actions when disabled or during multi-touch pinch", () => {
    vi.useFakeTimers();
    try {
      const fired: string[] = [];
      let disabled = false;
      const handler = new GestureHandler(
        (action) => fired.push(action),
        () => ({
          tap_action: { action: "navigate", navigation_path: "#popup" },
          hold_action: { action: "more-info" },
        }),
        () => disabled
      );

      const makePtr = (pointerId: number, x = 10, y = 10) =>
        ({
          pointerId,
          pointerType: "touch",
          button: 0,
          clientX: x,
          clientY: y,
          composedPath: () => [],
        }) as unknown as PointerEvent;

      // Normal tap fires when enabled
      handler.handlePointerDown(makePtr(1));
      handler.handlePointerUp(makePtr(1));
      expect(fired).toEqual(["tap"]);

      // Disabled (fullscreen) ignores tap and hold
      disabled = true;
      handler.handlePointerDown(makePtr(2));
      vi.advanceTimersByTime(600);
      handler.handlePointerUp(makePtr(2));
      expect(fired).toEqual(["tap"]);

      // Multi-touch pinch suppresses both hold and tap
      disabled = false;
      handler.handlePointerDown(makePtr(3, 10, 10));
      handler.handlePointerDown(makePtr(4, 40, 40));
      vi.advanceTimersByTime(600);
      handler.handlePointerUp(makePtr(3, 10, 10));
      handler.handlePointerUp(makePtr(4, 40, 40));
      expect(fired).toEqual(["tap"]);

      // Single tap works again after pinch finishes
      handler.handlePointerDown(makePtr(5));
      handler.handlePointerUp(makePtr(5));
      expect(fired).toEqual(["tap", "tap"]);
      handler.destroy();
    } finally {
      vi.useRealTimers();
    }
  });

  it("resolves card section ordering, show_* overrides, and beta.7 show_filmstrip compat", () => {
    expect(resolveCardSections({})).toEqual([
      "video",
      "timeline",
      "controls",
      "events",
    ]);
    expect(
      resolveCardSections({
        sections: ["timeline", "video", "timeline", "controls"],
        show_controls: false,
      })
    ).toEqual(["timeline", "video"]);
    expect(
      resolveCardSections({ show_filmstrip: false })
    ).toEqual(["video", "timeline", "controls"]);
    expect(
      resolveCardSections({ show_filmstrip: false, detections_view: "list" })
    ).toEqual(["video", "timeline", "controls", "events"]);
    expect(
      resolveCardSections({ show_video: false, show_events: false })
    ).toEqual(["timeline", "controls"]);
  });

  it("formats relative event ages and detects configured actions", () => {
    const now = 1_700_000_000_000;
    expect(formatRelativeAge(now - 20_000, now)).toBe("Just now");
    expect(formatRelativeAge(now - 4 * 60_000, now)).toBe("4m ago");
    expect(formatRelativeAge(now - 3 * 3600_000, now)).toBe("3h ago");
    expect(formatRelativeAge(now - 2 * 86_400_000, now)).toBe("2d ago");

    expect(hasAction(undefined)).toBe(false);
    expect(hasAction({ action: "none" })).toBe(false);
    expect(hasAction({ action: "navigate", navigation_path: "#popup" })).toBe(true);
  });
});
