import { describe, expect, it } from "vitest";
import { inferDetectionTypeFromEntity } from "../data/basic-source";
import { createDataSource } from "../data/data-source";
import type { HomeAssistant } from "../types";

describe("data sources", () => {
  it("selects Enhanced mode when integration WS status succeeds", async () => {
    const hass: HomeAssistant = {
      states: {},
      async callWS<T>(msg: Record<string, unknown>): Promise<T> {
        if (msg.type === "unifi_protect_timeline/status") {
          return {
            version: "0.1.0",
            mode: "auto_reuse",
            connected: true,
            cameras: [
              {
                camera_id: "cam1",
                entity_id: "camera.front_door",
                entity_ids: ["camera.front_door"],
                name: "Front Door",
                model: "G4",
                is_connected: true,
                is_recording: true,
                smart_detect_types: ["person"],
                channels: [],
                high_channel: 0,
                scrub_channel: 2,
                earliest_recording: null,
              },
            ],
            supported_smart_detect_types: ["person"],
            earliest_recording: null,
          } as T;
        }
        if (msg.type === "unifi_protect_timeline/video_url") {
          return {
            url: `/api/unifi_protect_timeline/video/${msg.camera_id}?fps=${msg.fps ?? ""}`,
            download_url: msg.fps ? null : "/api/download",
            start: msg.start,
            end: msg.end,
            channel: msg.channel,
            fps: msg.fps,
          } as T;
        }
        return { events: [] } as T;
      },
    };

    const { source, cameras } = await createDataSource(hass, ["camera.front_door"]);
    expect(source.mode).toBe("enhanced");
    expect(cameras[0].camera_id).toBe("cam1");

    const scrubRes = await source.getVideoUrl(
      cameras[0],
      1000,
      3601000,
      2,
      undefined,
      4
    );
    expect(scrubRes?.fps).toBe(4);
    expect(scrubRes?.url).toContain("fps=4");
    expect(scrubRes?.download_url).toBeNull();
  });

  it("falls back to Basic mode and parses entity registry, recorder history, and media source", async () => {
    const startSec = 1_700_000_000;
    const hass: HomeAssistant = {
      states: {
        "camera.front_door": {
          entity_id: "camera.front_door",
          state: "recording",
          attributes: { friendly_name: "Front Door" },
        },
        "binary_sensor.front_door_person_detected": {
          entity_id: "binary_sensor.front_door_person_detected",
          state: "off",
          attributes: { friendly_name: "Front Door Person" },
        },
      },
      async callWS<T>(msg: Record<string, unknown>): Promise<T> {
        if (msg.type === "unifi_protect_timeline/status") {
          throw new Error("unknown_command");
        }
        if (msg.type === "config/entity_registry/list") {
          return [
            { entity_id: "camera.front_door", device_id: "dev_1" },
            {
              entity_id: "binary_sensor.front_door_person_detected",
              device_id: "dev_1",
            },
          ] as T;
        }
        if (msg.type === "history/history_during_period") {
          return {
            "binary_sensor.front_door_person_detected": [
              { s: "on", lu: startSec },
              { s: "off", lu: startSec + 12 },
            ],
          } as T;
        }
        if (msg.type === "media_source/browse_media") {
          return {
            title: "UniFi Protect",
            children: [
              {
                title: "Front Door 2023-11-14T22:13:20Z",
                media_content_id: "media-source://unifiprotect/clip_1",
                media_content_type: "video/mp4",
                can_play: true,
                can_expand: false,
              },
            ],
          } as T;
        }
        if (msg.type === "media_source/resolve_media") {
          return { url: "/media/local/clip_1.mp4" } as T;
        }
        throw new Error(`Unexpected WS: ${msg.type}`);
      },
    };

    const { source, cameras } = await createDataSource(hass, ["camera.front_door"]);
    expect(source.mode).toBe("basic");
    expect(cameras).toHaveLength(1);
    expect(cameras[0].smart_detect_types).toContain("person");

    const events = await source.getEvents(
      ["camera.front_door"],
      (startSec - 60) * 1000,
      (startSec + 60) * 1000
    );
    expect(events).toHaveLength(1);
    expect(events[0].type).toBe("person");
    expect(events[0].start).toBe(startSec * 1000);

    const resolved = await source.getVideoUrl(
      cameras[0],
      startSec * 1000,
      (startSec + 12) * 1000,
      0,
      events[0]
    );
    expect(resolved?.url).toBe("/media/local/clip_1.mp4");

    const timelapse = await source.getVideoUrl(
      cameras[0],
      startSec * 1000,
      (startSec + 3600) * 1000,
      2,
      undefined,
      4
    );
    expect(timelapse).toBeNull();
  });

  it("infers detection types from entity ids", () => {
    expect(inferDetectionTypeFromEntity("binary_sensor.cam_person_detected")).toBe("person");
    expect(inferDetectionTypeFromEntity("binary_sensor.cam_license_plate")).toBe("license_plate");
    expect(inferDetectionTypeFromEntity("event.doorbell_ring")).toBe("ring");
    expect(inferDetectionTypeFromEntity("binary_sensor.yard_motion")).toBe("motion");
  });
});
