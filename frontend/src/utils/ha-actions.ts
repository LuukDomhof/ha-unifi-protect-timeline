import {
  ALL_VIEWER_CONTROLS,
  DEFAULT_CARD_SECTIONS,
  OVERLAY_ZONES,
} from "../constants";
import type {
  ActionConfig,
  CardConfig,
  CardSection,
  HomeAssistant,
  OverlayZone,
  OverlayZoneMap,
  ViewerControl,
} from "../types";

export interface CardActionSet {
  tap_action?: ActionConfig;
  hold_action?: ActionConfig;
  double_tap_action?: ActionConfig;
}

const VALID_SECTIONS = new Set<CardSection>(DEFAULT_CARD_SECTIONS);
const VALID_VIEWER_CONTROLS = new Set<ViewerControl>(ALL_VIEWER_CONTROLS);
const INTERACTIVE_SELECTOR = "button, a, input, select, textarea, .no-card-action";

export function hasAction(config?: ActionConfig): boolean {
  return Boolean(config && config.action && config.action !== "none");
}

export function executeHaAction(
  node: HTMLElement,
  entityId: string | undefined,
  actionType: "tap" | "hold" | "double_tap",
  actions: CardActionSet
): boolean {
  const selected =
    actionType === "tap"
      ? actions.tap_action
      : actionType === "hold"
        ? actions.hold_action
        : actions.double_tap_action;
  if (!hasAction(selected)) {
    return false;
  }

  node.dispatchEvent(
    new CustomEvent("hass-action", {
      detail: {
        config: {
          entity: entityId,
          ...actions,
        },
        action: actionType,
      },
      bubbles: true,
      composed: true,
    })
  );
  return true;
}

/**
 * Prefer a UniFi Protect camera entity when choosing a default stub camera,
 * falling back to the first available camera.* state.
 */
export function findDefaultProtectCamera(hass?: HomeAssistant): string {
  const states = hass?.states ?? {};
  const entities = hass?.entities ?? {};

  const protectIds = Object.keys(entities)
    .filter((id) => id.startsWith("camera.") && entities[id]?.platform === "unifiprotect")
    .sort();

  const presentProtect = protectIds.find((id) => id in states);
  if (presentProtect) return presentProtect;
  if (protectIds.length > 0) return protectIds[0];

  const firstStateCam = Object.keys(states)
    .filter((id) => id.startsWith("camera."))
    .sort()[0];
  return firstStateCam ?? "";
}

/**
 * Resolve visible card sections in order across the 5 independent sections.
 * Explicit `sections` arrays (including `[]`) take precedence directly.
 */
export function resolveCardSections(
  config: Pick<
    CardConfig,
    | "sections"
    | "show_video"
    | "show_timeline"
    | "show_controls"
    | "show_events"
    | "show_filmstrip"
    | "show_event_drawer"
    | "detections_view"
  >
): CardSection[] {
  if (Array.isArray(config.sections)) {
    const seen = new Set<CardSection>();
    const ordered: CardSection[] = [];
    for (const item of config.sections) {
      if (VALID_SECTIONS.has(item) && !seen.has(item)) {
        seen.add(item);
        ordered.push(item);
      }
    }
    return ordered;
  }

  return DEFAULT_CARD_SECTIONS.filter((section) => {
    if (section === "video" && config.show_video === false) return false;
    if (section === "timeline" && config.show_timeline === false) return false;
    if (section === "controls" && config.show_controls === false) return false;
    if (section === "events") {
      if (config.show_events === false) return false;
      const legacyDrawer =
        config.detections_view === "list" || Boolean(config.show_event_drawer);
      if (
        config.show_events === undefined &&
        config.show_filmstrip === false &&
        !legacyDrawer
      ) {
        return false;
      }
    }
    return true;
  });
}

export function sanitizeViewerControls(values: unknown): ViewerControl[] {
  if (!Array.isArray(values)) return [];
  const seen = new Set<ViewerControl>();
  const out: ViewerControl[] = [];
  for (const raw of values) {
    if (
      typeof raw === "string" &&
      VALID_VIEWER_CONTROLS.has(raw as ViewerControl) &&
      !seen.has(raw as ViewerControl)
    ) {
      seen.add(raw as ViewerControl);
      out.push(raw as ViewerControl);
    }
  }
  return out;
}

/**
 * Normalize an 8-zone overlay control map (deduplicating controls across zones,
 * omitting empty zones). Also maps flat beta.9 arrays into sensible default zones
 * if encountered.
 */
export function sanitizeOverlayZones(raw: unknown): OverlayZoneMap {
  if (!raw) return {};

  if (Array.isArray(raw)) {
    const controls = sanitizeViewerControls(raw);
    const out: OverlayZoneMap = {};
    const topLeft: ViewerControl[] = [];
    const bottomLeft: ViewerControl[] = [];
    const bottomRight: ViewerControl[] = [];
    for (const ctrl of controls) {
      if (ctrl === "camera_name") {
        topLeft.push(ctrl);
      } else if (ctrl === "live_badge" || ctrl === "last_event") {
        bottomLeft.push(ctrl);
      } else {
        bottomRight.push(ctrl);
      }
    }
    if (topLeft.length > 0) out.top_left = topLeft;
    if (bottomLeft.length > 0) out.bottom_left = bottomLeft;
    if (bottomRight.length > 0) out.bottom_right = bottomRight;
    return out;
  }

  if (typeof raw !== "object") return {};

  const record = raw as Record<string, unknown>;
  const used = new Set<ViewerControl>();
  const out: OverlayZoneMap = {};
  for (const zone of OVERLAY_ZONES) {
    const items = sanitizeViewerControls(record[zone]).filter((ctrl) => {
      if (used.has(ctrl)) return false;
      used.add(ctrl);
      return true;
    });
    if (items.length > 0) {
      out[zone] = items;
    }
  }
  return out;
}

export function setZoneControls(
  map: OverlayZoneMap,
  zone: OverlayZone,
  controls: ViewerControl[]
): OverlayZoneMap {
  const nextControls = sanitizeViewerControls(controls);
  const movedSet = new Set(nextControls);
  const out: OverlayZoneMap = {};

  for (const z of OVERLAY_ZONES) {
    if (z === zone) {
      if (nextControls.length > 0) {
        out[z] = nextControls;
      }
      continue;
    }
    const existing = sanitizeViewerControls(map[z]).filter(
      (ctrl) => !movedSet.has(ctrl)
    );
    if (existing.length > 0) {
      out[z] = existing;
    }
  }
  return out;
}

export function removeOverlayZone(
  map: OverlayZoneMap,
  zone: OverlayZone
): OverlayZoneMap {
  const out: OverlayZoneMap = {};
  for (const z of OVERLAY_ZONES) {
    if (z === zone) continue;
    const existing = sanitizeViewerControls(map[z]);
    if (existing.length > 0) {
      out[z] = existing;
    }
  }
  return out;
}

export function resolveOverlayControlZones(
  config: { inactive_controls?: unknown; active_controls?: unknown },
  defaults: { inactive: OverlayZoneMap; active: OverlayZoneMap }
): { inactive: OverlayZoneMap; active: OverlayZoneMap } {
  return {
    inactive:
      config.inactive_controls !== undefined
        ? sanitizeOverlayZones(config.inactive_controls)
        : sanitizeOverlayZones(defaults.inactive),
    active:
      config.active_controls !== undefined
        ? sanitizeOverlayZones(config.active_controls)
        : sanitizeOverlayZones(defaults.active),
  };
}

export function overlayZonesHasControl(
  zones: OverlayZoneMap,
  control: ViewerControl
): boolean {
  for (const z of OVERLAY_ZONES) {
    if (zones[z]?.includes(control)) return true;
  }
  return false;
}

export function overlayZonesCount(zones: OverlayZoneMap): number {
  let count = 0;
  for (const z of OVERLAY_ZONES) {
    count += zones[z]?.length ?? 0;
  }
  return count;
}

/**
 * Returns true only when interaction should switch from `inactive` to `active`.
 * Empty `active` intentionally disables swapping so static overlays never flicker.
 */
export function hasInteractiveZoneSwap(
  inactive: OverlayZoneMap,
  active: OverlayZoneMap
): boolean {
  if (overlayZonesCount(active) === 0) return false;
  for (const zone of OVERLAY_ZONES) {
    const a = inactive[zone] ?? [];
    const b = active[zone] ?? [];
    if (a.length !== b.length) return true;
    for (let i = 0; i < a.length; i++) {
      if (a[i] !== b[i]) return true;
    }
  }
  return false;
}

export function getDisplayedOverlayZones(
  inactive: OverlayZoneMap,
  active: OverlayZoneMap,
  isInteracting: boolean
): OverlayZoneMap {
  if (isInteracting && overlayZonesCount(active) > 0) {
    return active;
  }
  return inactive;
}

export function formatRelativeAge(timestampMs: number, nowMs = Date.now()): string {
  const diffSec = Math.max(0, Math.floor((nowMs - timestampMs) / 1000));
  if (diffSec < 45) return "Just now";
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  const diffDays = Math.floor(diffHr / 24);
  return `${diffDays}d ago`;
}

export type GestureActionType = "tap" | "hold" | "double_tap";

/**
 * Lightweight pointer gesture recognizer supporting tap, double-tap, and 500ms hold
 * without interfering with nested buttons/links/inputs, fullscreen, or pinch-to-zoom.
 */
export class GestureHandler {
  private holdTimer: ReturnType<typeof globalThis.setTimeout> | null = null;
  private tapTimer: ReturnType<typeof globalThis.setTimeout> | null = null;
  private startX = 0;
  private startY = 0;
  private pointerDown = false;
  private holdFired = false;
  private movedTooFar = false;
  private activePointers = new Set<number>();
  private multiTouch = false;

  constructor(
    private readonly onAction: (action: GestureActionType) => void,
    private readonly getActions: () => CardActionSet,
    private readonly isDisabled?: () => boolean
  ) {}

  private shouldIgnore(e: Event): boolean {
    const path = typeof e.composedPath === "function" ? e.composedPath() : [];
    for (const node of path) {
      if (
        typeof Element !== "undefined" &&
        node instanceof Element &&
        node.matches(INTERACTIVE_SELECTOR)
      ) {
        return true;
      }
    }
    return false;
  }

  private clearHoldTimer(): void {
    if (this.holdTimer !== null) {
      globalThis.clearTimeout(this.holdTimer);
      this.holdTimer = null;
    }
  }

  handlePointerDown = (e: PointerEvent): void => {
    if (this.isDisabled?.()) {
      this.handlePointerCancel();
      return;
    }
    if (e.pointerType === "mouse" && e.button !== 0) return;
    if (this.shouldIgnore(e)) return;

    this.activePointers.add(e.pointerId);
    if (this.activePointers.size > 1) {
      this.multiTouch = true;
      this.pointerDown = false;
      this.clearHoldTimer();
      return;
    }

    this.pointerDown = true;
    this.holdFired = false;
    this.movedTooFar = false;
    this.startX = e.clientX;
    this.startY = e.clientY;
    this.clearHoldTimer();

    const actions = this.getActions();
    if (hasAction(actions.hold_action)) {
      this.holdTimer = globalThis.setTimeout(() => {
        this.holdTimer = null;
        if (this.pointerDown && !this.movedTooFar && !this.multiTouch) {
          this.holdFired = true;
          this.onAction("hold");
        }
      }, 500);
    }
  };

  handlePointerMove = (e: PointerEvent): void => {
    if (!this.pointerDown || this.movedTooFar) return;
    const dist = Math.hypot(e.clientX - this.startX, e.clientY - this.startY);
    if (dist > 8) {
      this.movedTooFar = true;
      this.clearHoldTimer();
    }
  };

  handlePointerUp = (e: PointerEvent): void => {
    this.activePointers.delete(e.pointerId);
    this.clearHoldTimer();

    if (this.multiTouch) {
      this.pointerDown = false;
      if (this.activePointers.size === 0) {
        this.multiTouch = false;
      }
      return;
    }

    if (this.isDisabled?.()) {
      this.pointerDown = false;
      if (this.tapTimer !== null) {
        globalThis.clearTimeout(this.tapTimer);
        this.tapTimer = null;
      }
      return;
    }

    if (!this.pointerDown) return;
    this.pointerDown = false;

    if (this.holdFired || this.movedTooFar || this.shouldIgnore(e)) {
      return;
    }

    const actions = this.getActions();
    const canDoubleTap = hasAction(actions.double_tap_action);
    const canTap = hasAction(actions.tap_action);

    if (!canTap && !canDoubleTap) return;

    if (!canDoubleTap) {
      this.onAction("tap");
      return;
    }

    if (this.tapTimer !== null) {
      globalThis.clearTimeout(this.tapTimer);
      this.tapTimer = null;
      this.onAction("double_tap");
      return;
    }

    this.tapTimer = globalThis.setTimeout(() => {
      this.tapTimer = null;
      if (canTap && !this.isDisabled?.()) {
        this.onAction("tap");
      }
    }, 260);
  };

  handlePointerCancel = (e?: PointerEvent): void => {
    if (e) {
      this.activePointers.delete(e.pointerId);
    } else {
      this.activePointers.clear();
    }
    if (this.activePointers.size === 0) {
      this.multiTouch = false;
    }
    this.pointerDown = false;
    this.movedTooFar = false;
    this.holdFired = false;
    this.clearHoldTimer();
  };

  destroy(): void {
    this.activePointers.clear();
    this.multiTouch = false;
    this.clearHoldTimer();
    if (this.tapTimer !== null) {
      globalThis.clearTimeout(this.tapTimer);
      this.tapTimer = null;
    }
  }
}
