import { describe, expect, it, vi } from "vitest";
import {
  ALL_FULLSCREEN_CONTROLS,
  DEFAULT_FULLSCREEN_CONTROLS,
} from "../constants";
import {
  buildCameraSelector,
  detectProtectCameraPicker,
} from "../editors/ha-form-helper";
import type {
  FullscreenControl,
  HomeAssistant,
  ProtectCamera,
} from "../types";
import {
  GestureHandler,
  addCameraSwitcherToTopLeft,
  findDefaultProtectCamera,
  formatRelativeAge,
  getDisplayedOverlayZones,
  hasAction,
  hasInteractiveZoneSwap,
  hasReachableCameraSwitcher,
  moveOverlayControl,
  needsCameraSwitcherWarning,
  overlayZonesCount,
  overlayZonesHasControl,
  removeOverlayZone,
  resolveCardSections,
  resolveFullscreenControlZones,
  resolveOverlayControlZones,
  resolveTimelineOverlayControlZones,
  sanitizeFullscreenOverlayZones,
  sanitizeOverlayZones,
  setZoneControls,
} from "../utils/ha-actions";
import { computeFloatingPopoverPosition } from "../utils/popover";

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

  it("sanitizes 8-zone overlay maps, deduplicates across zones, and maps flat beta.9 arrays", () => {
    expect(
      sanitizeOverlayZones({
        top_left: ["camera_name", "bogus" as never],
        bottom_left: ["live_badge", "camera_name"],
        middle_right: ["audio", "audio", "fullscreen"],
        top_center: [],
      })
    ).toEqual({
      top_left: ["camera_name"],
      middle_right: ["audio", "fullscreen"],
      bottom_left: ["live_badge"],
    });

    // Flat beta.9 array fallback
    expect(
      sanitizeOverlayZones(["camera_name", "live_badge", "last_event", "audio", "zoom"])
    ).toEqual({
      top_left: ["camera_name"],
      bottom_left: ["live_badge", "last_event"],
      bottom_right: ["audio", "zoom"],
    });
  });

  it("moves controls cleanly across zones, removes zones, and preserves empty {} config", () => {
    const start = {
      top_right: ["audio", "fullscreen"] as const,
      bottom_left: ["live_badge"] as const,
    };
    const moved = setZoneControls(
      {
        top_right: [...start.top_right],
        bottom_left: [...start.bottom_left],
      },
      "bottom_right",
      ["audio", "zoom"]
    );
    expect(moved).toEqual({
      top_right: ["fullscreen"],
      bottom_left: ["live_badge"],
      bottom_right: ["audio", "zoom"],
    });

    expect(removeOverlayZone(moved, "top_right")).toEqual({
      bottom_left: ["live_badge"],
      bottom_right: ["audio", "zoom"],
    });

    // Preserves explicit empty {} instead of falling back to defaults
    expect(
      resolveOverlayControlZones(
        { inactive_controls: {}, active_controls: {} },
        {
          inactive: { top_left: ["camera_name"] },
          active: { bottom_right: ["audio", "fullscreen"] },
        }
      )
    ).toEqual({ inactive: {}, active: {} });

    expect(overlayZonesHasControl(moved, "zoom")).toBe(true);
    expect(overlayZonesHasControl(moved, "speed")).toBe(false);
    expect(overlayZonesCount(moved)).toBe(4);
  });

  it("sanitizes, resolves, moves, and removes 8-zone fullscreen controls including transport and timeline_toggle", () => {
    const allowed = new Set<FullscreenControl>(ALL_FULLSCREEN_CONTROLS);

    expect(
      sanitizeFullscreenOverlayZones({
        top_left: ["camera_name", "invalid_ctrl" as never],
        bottom_center: ["transport", "timeline_toggle", "camera_name"],
        middle_right: ["timeline_toggle", "audio", "audio"],
        top_center: [],
      })
    ).toEqual({
      top_left: ["camera_name"],
      middle_right: ["timeline_toggle", "audio"],
      bottom_center: ["transport"],
    });

    // Defaults when undefined
    expect(resolveFullscreenControlZones({})).toEqual(
      DEFAULT_FULLSCREEN_CONTROLS
    );

    // Explicit empty {} is preserved (not overwritten with defaults)
    expect(resolveFullscreenControlZones({ fullscreen_controls: {} })).toEqual(
      {}
    );

    const moved = setZoneControls<FullscreenControl>(
      {
        bottom_center: ["transport", "timeline_toggle"],
        top_right: ["audio", "fullscreen"],
      },
      "middle_left",
      ["transport", "audio"],
      allowed
    );
    expect(moved).toEqual({
      top_right: ["fullscreen"],
      middle_left: ["transport", "audio"],
      bottom_center: ["timeline_toggle"],
    });
    expect(overlayZonesHasControl(moved, "transport")).toBe(true);
    expect(overlayZonesHasControl(moved, "timeline_toggle")).toBe(true);
    expect(overlayZonesHasControl(moved, "zoom")).toBe(false);

    const removed = removeOverlayZone<FullscreenControl>(
      moved,
      "bottom_center",
      allowed
    );
    expect(removed).toEqual({
      top_right: ["fullscreen"],
      middle_left: ["transport", "audio"],
    });
    expect(overlayZonesHasControl(removed, "timeline_toggle")).toBe(false);
    expect(overlayZonesHasControl(removed, "transport")).toBe(true);
  });

  it("reorders overlay controls within and across zones using moveOverlayControl", () => {
    const start = {
      top_left: ["camera_name"] as const,
      bottom_right: ["speed", "download", "audio", "zoom", "fullscreen"] as const,
    };
    const base = {
      top_left: [...start.top_left],
      bottom_right: [...start.bottom_right],
    };

    // Move audio to the very end (rightmost) of bottom_right
    const toEnd = moveOverlayControl(base, "audio", "bottom_right");
    expect(toEnd.bottom_right).toEqual([
      "speed",
      "download",
      "zoom",
      "fullscreen",
      "audio",
    ]);

    // Move zoom left to index 1
    const movedLeft = moveOverlayControl(toEnd, "zoom", "bottom_right", 1);
    expect(movedLeft.bottom_right).toEqual([
      "speed",
      "zoom",
      "download",
      "fullscreen",
      "audio",
    ]);

    // Clamps out-of-range indices cleanly
    expect(
      moveOverlayControl(movedLeft, "audio", "bottom_right", -5).bottom_right
    ).toEqual(["audio", "speed", "zoom", "download", "fullscreen"]);
    expect(
      moveOverlayControl(movedLeft, "speed", "bottom_right", 99).bottom_right
    ).toEqual(["zoom", "download", "fullscreen", "audio", "speed"]);

    // Move camera_name across zones into bottom_right index 0; source zone key is omitted when empty
    const crossZone = moveOverlayControl(
      movedLeft,
      "camera_name",
      "bottom_right",
      0
    );
    expect(crossZone).toEqual({
      bottom_right: [
        "camera_name",
        "speed",
        "zoom",
        "download",
        "fullscreen",
        "audio",
      ],
    });
    expect("top_left" in crossZone).toBe(false);

    // Works with fullscreen-only controls when allowed set is provided
    const fsAllowed = new Set<FullscreenControl>(ALL_FULLSCREEN_CONTROLS);
    const fsMoved = moveOverlayControl<FullscreenControl>(
      {
        bottom_center: ["transport", "timeline_toggle"],
        bottom_right: ["zoom"],
      },
      "timeline_toggle",
      "bottom_right",
      0,
      fsAllowed
    );
    expect(fsMoved).toEqual({
      bottom_center: ["transport"],
      bottom_right: ["timeline_toggle", "zoom"],
    });
  });

  it("handles zone swap semantics cleanly", () => {
    expect(hasInteractiveZoneSwap({ bottom_left: ["last_event"] }, {})).toBe(false);
    expect(
      hasInteractiveZoneSwap(
        { bottom_left: ["live_badge"] },
        { bottom_left: ["live_badge"] }
      )
    ).toBe(false);
    expect(
      hasInteractiveZoneSwap(
        { bottom_left: ["live_badge"] },
        { bottom_right: ["live_badge"] }
      )
    ).toBe(true);

    // Empty active keeps inactive visible on interaction
    expect(
      getDisplayedOverlayZones({ bottom_left: ["last_event"] }, {}, true)
    ).toEqual({ bottom_left: ["last_event"] });

    // Non-empty active swaps on interaction
    expect(
      getDisplayedOverlayZones(
        { bottom_left: ["last_event"] },
        { bottom_right: ["audio", "fullscreen"] },
        true
      )
    ).toEqual({ bottom_right: ["audio", "fullscreen"] });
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

  it("resolves 5 independent card sections in custom order including explicit empty list", () => {
    expect(resolveCardSections({})).toEqual([
      "video",
      "timeline",
      "controls",
      "filters",
      "events",
    ]);
    expect(
      resolveCardSections({
        sections: ["filters", "timeline", "video", "filters", "events"],
      })
    ).toEqual(["filters", "timeline", "video", "events"]);
    expect(resolveCardSections({ sections: [] })).toEqual([]);
    expect(
      resolveCardSections({ show_filmstrip: false })
    ).toEqual(["video", "timeline", "controls", "filters"]);
    expect(
      resolveCardSections({ show_video: false, show_events: false })
    ).toEqual(["timeline", "controls", "filters"]);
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

  it("computes viewport-clamped floating popover layouts across all 8 overlay zones", () => {
    const vp = { width: 1200, height: 800 };

    // top_left opens downward and left-aligned, capping maxHeight for 10+ cameras
    const topLeft = computeFloatingPopoverPosition(
      { top: 100, bottom: 136, left: 40, right: 180, width: 140, height: 36 },
      "top_left",
      vp,
      { popoverWidth: 240 }
    );
    expect(topLeft.left).toBe(40);
    expect(topLeft.top).toBe(142);
    expect(topLeft.bottom).toBeUndefined();
    expect(topLeft.maxHeight).toBe(320);

    // top_right aligns right edge to trigger without overflowing viewport
    const topRight = computeFloatingPopoverPosition(
      { top: 100, bottom: 136, left: 1050, right: 1180, width: 130, height: 36 },
      "top_right",
      vp,
      { popoverWidth: 240 }
    );
    expect(topRight.left).toBe(940);
    expect(topRight.top).toBe(142);

    // bottom_left opens upward hugging above the trigger
    const bottomLeft = computeFloatingPopoverPosition(
      { top: 680, bottom: 716, left: 40, right: 180, width: 140, height: 36 },
      "bottom_left",
      vp,
      { popoverWidth: 240 }
    );
    expect(bottomLeft.left).toBe(40);
    expect(bottomLeft.bottom).toBe(126); // 800 - 680 + 6
    expect(bottomLeft.top).toBeUndefined();
    expect(bottomLeft.maxHeight).toBe(320);

    // top_left near bottom of viewport flips upward automatically
    const flippedUp = computeFloatingPopoverPosition(
      { top: 700, bottom: 736, left: 40, right: 180, width: 140, height: 36 },
      "top_left",
      vp,
      { popoverWidth: 240 }
    );
    expect(flippedUp.bottom).toBe(106);
    expect(flippedUp.top).toBeUndefined();

    // middle_left opens to the right of the trigger, vertically centered
    const midLeft = computeFloatingPopoverPosition(
      { top: 380, bottom: 416, left: 20, right: 150, width: 130, height: 36 },
      "middle_left",
      vp,
      { popoverWidth: 240, popoverHeight: 200 }
    );
    expect(midLeft.left).toBe(156);
    expect(midLeft.top).toBe(298);

    // middle_right opens to the left of the trigger
    const midRight = computeFloatingPopoverPosition(
      { top: 380, bottom: 416, left: 1050, right: 1180, width: 130, height: 36 },
      "middle_right",
      vp,
      { popoverWidth: 240, popoverHeight: 200 }
    );
    expect(midRight.left).toBe(804);
    expect(midRight.top).toBe(298);

    // Narrow mobile viewport clamps left & maxWidth cleanly
    const narrow = computeFloatingPopoverPosition(
      { top: 50, bottom: 86, left: 2, right: 150, width: 148, height: 36 },
      "top_center",
      { width: 320, height: 560 },
      { popoverWidth: 280 }
    );
    expect(narrow.left).toBeGreaterThanOrEqual(8);
    expect(narrow.left + narrow.maxWidth).toBeLessThanOrEqual(320 - 8);
    expect(narrow.maxHeight).toBeLessThanOrEqual(Math.floor(560 * 0.45));
  });

  it("resolves dynamic single vs multi-camera timeline overlay defaults while preserving explicit empty overrides", () => {
    const single = resolveTimelineOverlayControlZones({
      mode: "single",
      camera: "camera.front",
    });
    expect(single.inactive).toEqual({});
    expect(single.active).toEqual({
      bottom_left: ["live_badge"],
      bottom_right: ["speed", "download", "audio", "zoom", "fullscreen"],
    });

    const multiMode = resolveTimelineOverlayControlZones({ mode: "multi" });
    expect(multiMode.inactive).toEqual({});
    expect(multiMode.active).toEqual({
      top_left: ["camera_name"],
      bottom_left: ["live_badge"],
      bottom_right: ["speed", "download", "audio", "zoom", "fullscreen"],
    });

    const multiCams = resolveTimelineOverlayControlZones({
      mode: "single",
      cameras: ["camera.front", "camera.drive"],
    });
    expect(multiCams.inactive).toEqual({});
    expect(multiCams.active.top_left).toEqual(["camera_name"]);

    // Reverting to single camera with no saved controls returns clean single default
    const reverted = resolveTimelineOverlayControlZones({
      mode: "single",
      camera: "camera.front",
    });
    expect(overlayZonesHasControl(reverted.active, "camera_name")).toBe(false);

    // Explicit empty {} is preserved and never snaps back to defaults
    const cleared = resolveTimelineOverlayControlZones({
      mode: "multi",
      cameras: ["camera.front", "camera.drive"],
      inactive_controls: {},
      active_controls: {},
    });
    expect(cleared).toEqual({ inactive: {}, active: {} });

    // Custom user controls are preserved untouched
    const custom = resolveTimelineOverlayControlZones({
      mode: "multi",
      cameras: ["camera.front", "camera.drive"],
      inactive_controls: { bottom_left: ["live_badge"] },
      active_controls: { bottom_right: ["fullscreen"] },
    });
    expect(custom).toEqual({
      inactive: { bottom_left: ["live_badge"] },
      active: { bottom_right: ["fullscreen"] },
    });
  });

  it("evaluates camera switcher reachability and warning conditions accurately", () => {
    const base = { type: "custom:unifi-protect-timeline-card" };

    // Default single & default multi cards never warn
    expect(
      needsCameraSwitcherWarning({ ...base, mode: "single", camera: "camera.front" })
    ).toBe(false);
    expect(
      needsCameraSwitcherWarning({
        ...base,
        mode: "multi",
        cameras: ["camera.front", "camera.drive"],
      })
    ).toBe(false);

    // Explicit active_controls lacking camera_name warns on multi-camera setups
    expect(
      needsCameraSwitcherWarning({
        ...base,
        mode: "multi",
        cameras: ["camera.front", "camera.drive"],
        active_controls: { bottom_right: ["fullscreen"] },
      })
    ).toBe(true);

    // mode: "multi" with empty cameras list still warns when switcher is missing
    expect(
      needsCameraSwitcherWarning({
        ...base,
        mode: "multi",
        active_controls: {},
        inactive_controls: {},
      })
    ).toBe(true);

    // Hidden video section or live grid suppresses the warning
    expect(
      needsCameraSwitcherWarning({
        ...base,
        mode: "multi",
        cameras: ["camera.front", "camera.drive"],
        sections: ["timeline", "events"],
        active_controls: { bottom_right: ["fullscreen"] },
      })
    ).toBe(false);
    expect(
      needsCameraSwitcherWarning({
        ...base,
        mode: "multi",
        cameras: ["camera.front", "camera.drive"],
        show_live_grid: true,
        active_controls: { bottom_right: ["fullscreen"] },
      })
    ).toBe(false);

    // Reachability: active empty -> falls back to inactive; active non-empty -> must be in active
    expect(hasReachableCameraSwitcher({ top_left: ["camera_name"] }, {})).toBe(true);
    expect(
      hasReachableCameraSwitcher(
        { top_left: ["camera_name"] },
        { bottom_right: ["fullscreen"] }
      )
    ).toBe(false);
    expect(
      needsCameraSwitcherWarning({
        ...base,
        mode: "multi",
        cameras: ["camera.front", "camera.drive"],
        inactive_controls: { top_left: ["camera_name"] },
        active_controls: { bottom_right: ["fullscreen"] },
      })
    ).toBe(true);
  });

  it("adds camera_name to top_left index 0 of both inactive and active without clobbering existing controls", () => {
    const added = addCameraSwitcherToTopLeft({
      inactive: { top_left: ["live_badge"], bottom_right: ["audio"] },
      active: { bottom_right: ["fullscreen"] },
    });
    expect(added).toEqual({
      inactive_controls: {
        top_left: ["camera_name", "live_badge"],
        bottom_right: ["audio"],
      },
      active_controls: {
        top_left: ["camera_name"],
        bottom_right: ["fullscreen"],
      },
    });

    // Preserves an existing camera_name zone if one map already includes it
    const preserved = addCameraSwitcherToTopLeft({
      inactive: { bottom_left: ["camera_name"] },
      active: { bottom_right: ["fullscreen"] },
    });
    expect(preserved).toEqual({
      inactive_controls: { bottom_left: ["camera_name"] },
      active_controls: {
        top_left: ["camera_name"],
        bottom_right: ["fullscreen"],
      },
    });
  });
});
