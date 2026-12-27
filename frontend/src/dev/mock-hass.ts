import type {
  DetectionType,
  HomeAssistant,
  ProtectCamera,
  TimelineEvent,
} from "../types";

function makeSvgDataUrl(title: string, subtitle: string, bg: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bg}"/>
        <stop offset="100%" stop-color="#090d16"/>
      </linearGradient>
    </defs>
    <rect width="640" height="360" fill="url(#g)"/>
    <text x="320" y="176" text-anchor="middle" fill="#f8fafc" font-family="system-ui, sans-serif" font-size="24" font-weight="600" opacity="0.92">${title}</text>
    <text x="320" y="210" text-anchor="middle" fill="#cbd5e1" font-family="system-ui, sans-serif" font-size="15" opacity="0.75">${subtitle}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

const MOCK_CAMERAS: ProtectCamera[] = [
  {
    camera_id: "cam_front",
    entity_id: "camera.front_door_high",
    entity_ids: ["camera.front_door_high"],
    name: "Front Doorbell",
    model: "UVC G4 Doorbell Pro",
    is_connected: true,
    is_recording: true,
    smart_detect_types: ["person", "package", "face", "ring"],
    channels: [
      { id: 0, name: "High", width: 1600, height: 1200, fps: 30, enabled: true },
      { id: 1, name: "Medium", width: 1024, height: 768, fps: 24, enabled: true },
      { id: 2, name: "Low", width: 640, height: 480, fps: 15, enabled: true },
    ],
    high_channel: 0,
    scrub_channel: 2,
    earliest_recording: Date.now() - 14 * 24 * 60 * 60 * 1000,
  },
  {
    camera_id: "cam_driveway",
    entity_id: "camera.driveway_high",
    entity_ids: ["camera.driveway_high"],
    name: "Driveway G5 Pro",
    model: "UVC G5 Pro",
    is_connected: true,
    is_recording: true,
    smart_detect_types: ["person", "vehicle", "license_plate", "animal"],
    channels: [
      { id: 0, name: "High", width: 3840, height: 2160, fps: 30, enabled: true },
      { id: 1, name: "Medium", width: 1280, height: 720, fps: 24, enabled: true },
      { id: 2, name: "Low", width: 640, height: 360, fps: 15, enabled: true },
    ],
    high_channel: 0,
    scrub_channel: 2,
    earliest_recording: Date.now() - 14 * 24 * 60 * 60 * 1000,
  },
  {
    camera_id: "cam_backyard",
    entity_id: "camera.backyard_high",
    entity_ids: ["camera.backyard_high"],
    name: "Backyard Bullet",
    model: "UVC G5 Bullet",
    is_connected: true,
    is_recording: true,
    smart_detect_types: ["person", "animal", "audio"],
    channels: [
      { id: 0, name: "High", width: 2688, height: 1512, fps: 30, enabled: true },
      { id: 1, name: "Medium", width: 1280, height: 720, fps: 24, enabled: true },
      { id: 2, name: "Low", width: 640, height: 360, fps: 15, enabled: true },
    ],
    high_channel: 0,
    scrub_channel: 2,
    earliest_recording: Date.now() - 14 * 24 * 60 * 60 * 1000,
  },
];

function buildSyntheticEvents(): TimelineEvent[] {
  const now = Date.now();
  const templates: Array<{
    camIdx: number;
    offsetMin: number;
    durSec: number;
    type: DetectionType;
    smart: DetectionType[];
    score: number;
  }> = [
    { camIdx: 0, offsetMin: 4, durSec: 18, type: "ring", smart: ["person", "ring"], score: 98 },
    { camIdx: 0, offsetMin: 4.1, durSec: 45, type: "motion", smart: [], score: 74 },
    { camIdx: 0, offsetMin: 11, durSec: 26, type: "animal", smart: ["animal"], score: 88 },
    { camIdx: 0, offsetMin: 11.2, durSec: 34, type: "motion", smart: [], score: 72 },
    { camIdx: 0, offsetMin: 14, durSec: 22, type: "package", smart: ["person", "package"], score: 94 },
    { camIdx: 0, offsetMin: 21, durSec: 95, type: "person", smart: ["person", "face"], score: 96 },
    { camIdx: 0, offsetMin: 21.3, durSec: 70, type: "animal", smart: ["animal"], score: 84 },
    { camIdx: 0, offsetMin: 28, durSec: 16, type: "motion", smart: [], score: 69 },
    { camIdx: 0, offsetMin: 35, durSec: 30, type: "person", smart: ["person"], score: 91 },
    { camIdx: 0, offsetMin: 41, durSec: 16, type: "face", smart: ["person", "face"], score: 95 },
    { camIdx: 0, offsetMin: 48, durSec: 24, type: "animal", smart: ["animal"], score: 87 },
    { camIdx: 0, offsetMin: 56, durSec: 40, type: "motion", smart: [], score: 71 },
    { camIdx: 1, offsetMin: 19, durSec: 30, type: "vehicle", smart: ["vehicle", "license_plate"], score: 91 },
    { camIdx: 2, offsetMin: 27, durSec: 15, type: "animal", smart: ["animal"], score: 86 },
    { camIdx: 1, offsetMin: 55, durSec: 25, type: "motion", smart: [], score: 70 },
    { camIdx: 2, offsetMin: 78, durSec: 19, type: "audio", smart: ["audio"], score: 82 },
    { camIdx: 1, offsetMin: 125, durSec: 28, type: "vehicle", smart: ["vehicle"], score: 89 },
    { camIdx: 0, offsetMin: 190, durSec: 24, type: "person", smart: ["person"], score: 92 },
    { camIdx: 2, offsetMin: 310, durSec: 20, type: "animal", smart: ["animal"], score: 84 },
    { camIdx: 1, offsetMin: 540, durSec: 35, type: "vehicle", smart: ["vehicle", "license_plate"], score: 96 },
  ];

  return templates.map((tpl, idx) => {
    const cam = MOCK_CAMERAS[tpl.camIdx];
    const start = now - tpl.offsetMin * 60 * 1000;
    const end = start + tpl.durSec * 1000;
    return {
      id: `mock_ev_${idx}`,
      camera_id: cam.camera_id,
      entity_id: cam.entity_id,
      type: tpl.type,
      smart_detect_types: tpl.smart,
      start,
      end,
      score: tpl.score,
      thumbnail_url: makeSvgDataUrl(
        `${cam.name} • ${tpl.type.toUpperCase()}`,
        new Date(start).toLocaleTimeString(),
        "#1e3a5f"
      ),
      media_content_id: `media-source://unifiprotect/mock_ev_${idx}`,
    };
  });
}

export function createMockHass(mode: "enhanced" | "basic", darkMode: boolean): HomeAssistant {
  const events = buildSyntheticEvents();

  return {
    themes: { darkMode },
    entities: {
      "camera.front_door_high": {
        entity_id: "camera.front_door_high",
        platform: "unifiprotect",
        device_id: "dev_front",
        name: "Front Doorbell",
      },
      "camera.driveway_high": {
        entity_id: "camera.driveway_high",
        platform: "unifiprotect",
        device_id: "dev_driveway",
        name: "Driveway G5 Pro",
      },
      "camera.backyard_high": {
        entity_id: "camera.backyard_high",
        platform: "unifiprotect",
        device_id: "dev_backyard",
        name: "Backyard Bullet",
      },
      "camera.generic_garage": {
        entity_id: "camera.generic_garage",
        platform: "generic",
        device_id: "dev_garage",
        name: "Generic Garage Cam",
      },
    },
    states: {
      "camera.front_door_high": {
        entity_id: "camera.front_door_high",
        state: "recording",
        attributes: {
          friendly_name: "Front Doorbell",
          entity_picture: makeSvgDataUrl("Front Doorbell (LIVE)", "UVC G4 Doorbell Pro • 1600x1200", "#134e4a"),
        },
      },
      "camera.driveway_high": {
        entity_id: "camera.driveway_high",
        state: "recording",
        attributes: {
          friendly_name: "Driveway G5 Pro",
          entity_picture: makeSvgDataUrl("Driveway G5 Pro (LIVE)", "UVC G5 Pro • 4K", "#1e3a8a"),
        },
      },
      "camera.backyard_high": {
        entity_id: "camera.backyard_high",
        state: "recording",
        attributes: {
          friendly_name: "Backyard Bullet",
          entity_picture: makeSvgDataUrl("Backyard Bullet (LIVE)", "UVC G5 Bullet • 2K", "#3b0764"),
        },
      },
      "camera.generic_garage": {
        entity_id: "camera.generic_garage",
        state: "idle",
        attributes: {
          friendly_name: "Generic Garage Cam",
          entity_picture: makeSvgDataUrl("Generic Garage Cam", "Non-UniFi camera (filtered out)", "#475569"),
        },
      },
      "binary_sensor.front_door_person_detected": {
        entity_id: "binary_sensor.front_door_person_detected",
        state: "off",
        attributes: { friendly_name: "Front Door Person Detected" },
      },
      "binary_sensor.driveway_vehicle_detected": {
        entity_id: "binary_sensor.driveway_vehicle_detected",
        state: "off",
        attributes: { friendly_name: "Driveway Vehicle Detected" },
      },
    },
    async callWS<T>(msg: Record<string, unknown>): Promise<T> {
      const type = String(msg.type);
      if (type === "unifi_protect_timeline/status") {
        if (mode === "basic") {
          throw new Error("unknown_command");
        }
        return {
          version: "0.1.0",
          mode: "auto_reuse",
          connected: true,
          cameras: MOCK_CAMERAS,
          supported_smart_detect_types: [
            "person",
            "vehicle",
            "animal",
            "package",
            "face",
            "license_plate",
            "audio",
          ],
          earliest_recording: Date.now() - 14 * 24 * 60 * 60 * 1000,
        } as T;
      }

      if (type === "unifi_protect_timeline/events") {
        const start = Number(msg.start ?? 0);
        const end = Number(msg.end ?? Date.now());
        const camIds = (msg.camera_ids as string[] | undefined) ?? [];
        const filtered = events.filter(
          (ev) =>
            ev.end >= start &&
            ev.start <= end &&
            (camIds.length === 0 || camIds.includes(ev.camera_id))
        );
        return { events: filtered } as T;
      }

      if (type === "unifi_protect_timeline/video_url") {
        return {
          url: "",
          download_url: "#mock-download",
          start: Number(msg.start),
          end: Number(msg.end),
          channel: Number(msg.channel ?? 0),
        } as T;
      }

      if (type === "config/entity_registry/list") {
        return [
          { entity_id: "camera.front_door_high", device_id: "dev_front", platform: "unifiprotect" },
          { entity_id: "binary_sensor.front_door_person_detected", device_id: "dev_front", platform: "unifiprotect" },
          { entity_id: "camera.driveway_high", device_id: "dev_driveway", platform: "unifiprotect" },
          { entity_id: "binary_sensor.driveway_vehicle_detected", device_id: "dev_driveway", platform: "unifiprotect" },
          { entity_id: "camera.backyard_high", device_id: "dev_backyard", platform: "unifiprotect" },
          { entity_id: "camera.generic_garage", device_id: "dev_garage", platform: "generic" },
        ] as T;
      }

      if (type === "history/history_during_period") {
        const t = Date.now() - 12 * 60 * 1000;
        return {
          "binary_sensor.front_door_person_detected": [
            { s: "on", lu: t / 1000 },
            { s: "off", lu: (t + 18_000) / 1000 },
          ],
          "binary_sensor.driveway_vehicle_detected": [
            { s: "on", lu: (t - 10 * 60 * 1000) / 1000 },
            { s: "off", lu: (t - 10 * 60 * 1000 + 25_000) / 1000 },
          ],
        } as T;
      }

      if (type === "media_source/browse_media") {
        return { title: "UniFi Protect", children: [] } as T;
      }

      throw new Error(`Unhandled mock WS command: ${type}`);
    },
  };
}
