import { afterEach, describe, expect, it, vi } from "vitest";
import { acquireSession, clearSharedSessions } from "../state/timeline-store";
import type { HomeAssistant } from "../types";
import {
  buildSyncGroupSelector,
  detectLovelaceUrlPath,
  discoverDashboardSyncGroups,
  extractSyncGroupsFromConfig,
} from "../utils/sync-groups";

afterEach(() => {
  clearSharedSessions();
});

describe("sync group discovery", () => {
  it("extracts sync_group names recursively from nested dashboard configs and ignores cycles/other cards", () => {
    const cyclicNode: Record<string, unknown> = {
      type: "custom:stack-in-card",
      cards: [
        {
          type: "custom:unifi-protect-camera-card",
          sync_group: " front_door ",
        },
        {
          type: "custom:bubble-card",
          card_type: "pop-up",
          cards: [
            {
              type: "custom:unifi-protect-timeline-card",
              sync_group: "driveway",
            },
          ],
        },
        {
          type: "custom:other-card",
          sync_group: "should_be_ignored",
        },
      ],
    };
    cyclicNode.self = cyclicNode;

    const config = {
      views: [
        {
          sections: [
            {
              cards: [
                cyclicNode,
                {
                  type: "conditional",
                  card: {
                    type: "custom:unifi-protect-events-card",
                    sync_group: "front_door",
                  },
                },
                {
                  type: "grid",
                  cards: [
                    {
                      type: "custom:unifi-protect-scrubber-card",
                      sync_group: "backyard",
                    },
                    {
                      type: "custom:unifi-protect-filters-card",
                      sync_group: "filters_group",
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    };

    expect(extractSyncGroupsFromConfig(config)).toEqual([
      "backyard",
      "driveway",
      "filters_group",
      "front_door",
    ]);
  });

  it("detects Lovelace dashboard url_path accurately", () => {
    expect(detectLovelaceUrlPath("/")).toBeNull();
    expect(detectLovelaceUrlPath("/lovelace/0")).toBeNull();
    expect(detectLovelaceUrlPath("/config/integrations")).toBeNull();
    expect(detectLovelaceUrlPath("/hacs/entry")).toBeNull();
    expect(detectLovelaceUrlPath("/cameras/living-room")).toBe("cameras");
    expect(detectLovelaceUrlPath("/dashboard-home/security")).toBe(
      "dashboard-home"
    );
  });

  it("builds a custom_value HA dropdown selector with deduplicated sorted options", () => {
    expect(buildSyncGroupSelector(["garage", "front_door", " garage ", ""])).toEqual({
      select: {
        mode: "dropdown",
        custom_value: true,
        options: [
          { value: "front_door", label: "front_door" },
          { value: "garage", label: "garage" },
        ],
      },
    });
  });

  it("merges active TimelineStore sessions, current group, and Lovelace WS config", async () => {
    acquireSession("live_session_group");

    const callWS = vi.fn(async (msg: Record<string, unknown>) => {
      expect(msg.type).toBe("lovelace/config");
      return {
        views: [
          {
            cards: [
              {
                type: "custom:unifi-protect-camera-card",
                sync_group: "ws_group",
              },
            ],
          },
        ],
      };
    });

    const hass: HomeAssistant = {
      states: {},
      callWS: callWS as HomeAssistant["callWS"],
    };

    const groups = await discoverDashboardSyncGroups(hass, "current_group");
    expect(groups).toEqual([
      "current_group",
      "live_session_group",
      "ws_group",
    ]);
    expect(callWS).toHaveBeenCalledTimes(1);
  });

  it("fails silently when lovelace/config rejects", async () => {
    acquireSession("active_only");
    const hass: HomeAssistant = {
      states: {},
      callWS: vi.fn(async () => {
        throw new Error("not found");
      }) as HomeAssistant["callWS"],
    };

    expect(await discoverDashboardSyncGroups(hass)).toEqual(["active_only"]);
  });
});
