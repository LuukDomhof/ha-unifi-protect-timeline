import { describe, expect, it } from "vitest";
import {
  buildCameraSelector,
  detectProtectCameraPicker,
} from "../editors/ha-form-helper";
import type { HomeAssistant, ProtectCamera } from "../types";
import {
  findDefaultProtectCamera,
  formatRelativeAge,
  hasAction,
  resolveCardSections,
  resolveEffectiveControlSet,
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

  it("resolves two-tier viewer control sets cleanly", () => {
    expect(resolveEffectiveControlSet("auto", "full", "none", false)).toBe("none");
    expect(resolveEffectiveControlSet("auto", "full", "none", true)).toBe("full");
    expect(resolveEffectiveControlSet("auto", "full", "minimal", false)).toBe("minimal");
    expect(resolveEffectiveControlSet("auto", "full", "minimal", true)).toBe("full");
    expect(resolveEffectiveControlSet("always", "full", "none", false)).toBe("full");
    expect(resolveEffectiveControlSet("never", "full", "none", true)).toBe("none");
    expect(resolveEffectiveControlSet("never", "full", "minimal", true)).toBe("minimal");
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
