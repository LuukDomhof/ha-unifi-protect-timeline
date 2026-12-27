import { ALL_VIEWER_CONTROLS, DEFAULT_CARD_SECTIONS } from "../constants";
import type {
  ActionConfig,
  CameraCardConfig,
  CardConfig,
  CardSection,
  ControlSet,
  ControlsVisibility,
  HomeAssistant,
  IdleControlSet,
  ViewerControl,
} from "../types";

export interface CardActionSet {
  tap_action?: ActionConfig;
  hold_action?: ActionConfig;
  double_tap_action?: ActionConfig;
}

const VALID_SECTIONS = new Set<CardSection>(DEFAULT_CARD_SECTIONS);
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
 * Resolve visible card sections in order, combining explicit `sections` ordering
 * with `show_*` boolean overrides and beta.7 `show_filmstrip` compatibility.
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
  const base =
    Array.isArray(config.sections) && config.sections.length > 0
      ? config.sections
      : DEFAULT_CARD_SECTIONS;

  const seen = new Set<CardSection>();
  const ordered: CardSection[] = [];
  for (const item of base) {
    if (VALID_SECTIONS.has(item) && !seen.has(item)) {
      seen.add(item);
      ordered.push(item);
    }
  }

  return ordered.filter((section) => {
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

export const LEGACY_VIEWER_CONTROL_KEYS = [
  "controls_visibility",
  "controls_style",
  "idle_controls",
  "show_camera_name",
  "show_live_badge",
  "show_zoom_controls",
  "show_last_event",
] as const;

const VALID_VIEWER_CONTROLS = new Set<ViewerControl>(ALL_VIEWER_CONTROLS);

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

type LegacyControlConfig = Pick<
  CardConfig & CameraCardConfig,
  | "inactive_controls"
  | "active_controls"
  | "controls_visibility"
  | "controls_style"
  | "idle_controls"
  | "show_camera_name"
  | "show_live_badge"
  | "show_zoom_controls"
  | "show_last_event"
>;

/**
 * Resolve idle (`inactive_controls`) and interaction (`active_controls`) sets,
 * preserving explicit empty arrays and translating legacy beta.8 YAML keys.
 */
export function resolveViewerControlSets(
  config: LegacyControlConfig,
  defaults: {
    inactive: ViewerControl[];
    active: ViewerControl[];
    legacyIsTimeline?: boolean;
  }
): { inactive: ViewerControl[]; active: ViewerControl[] } {
  if (
    config.inactive_controls !== undefined ||
    config.active_controls !== undefined
  ) {
    return {
      inactive:
        config.inactive_controls !== undefined
          ? sanitizeViewerControls(config.inactive_controls)
          : [...defaults.inactive],
      active:
        config.active_controls !== undefined
          ? sanitizeViewerControls(config.active_controls)
          : [...defaults.active],
    };
  }

  const hasLegacy = LEGACY_VIEWER_CONTROL_KEYS.some(
    (key) => config[key] !== undefined
  );
  if (hasLegacy) {
    const isTimeline = Boolean(defaults.legacyIsTimeline);
    const vis = config.controls_visibility ?? (isTimeline ? "auto" : "never");
    const style = config.controls_style ?? (isTimeline ? "full" : "none");
    const idle = config.idle_controls ?? "none";
    const showCam = Boolean(config.show_camera_name);
    const showBadge = config.show_live_badge ?? isTimeline;
    const showZoom = config.show_zoom_controls ?? isTimeline;
    const showLastEv = Boolean(config.show_last_event);

    const tierToControls = (
      tier: "full" | "minimal" | "none",
      allowStaticBadges: boolean
    ): ViewerControl[] => {
      const badges: ViewerControl[] = [
        ...(showCam ? (["camera_name"] as const) : []),
        ...(showBadge ? (["live_badge"] as const) : []),
        ...(showLastEv ? (["last_event"] as const) : []),
      ];
      if (tier === "full") {
        return [
          ...badges,
          "audio",
          "fullscreen",
          ...(showZoom ? (["zoom"] as const) : []),
          "speed",
          "download",
        ];
      }
      if (tier === "minimal") {
        return [...badges, "audio", "fullscreen"];
      }
      return allowStaticBadges ? badges : [];
    };

    if (vis === "never") {
      return { inactive: tierToControls(idle, true), active: [] };
    }
    if (vis === "always") {
      const c = tierToControls(style, false);
      return { inactive: c, active: [...c] };
    }
    return {
      inactive: tierToControls(idle, false),
      active: tierToControls(style, false),
    };
  }

  return {
    inactive: [...defaults.inactive],
    active: [...defaults.active],
  };
}

/**
 * Returns true only when interaction should switch from `inactive` to `active`.
 * Empty `active` intentionally disables swapping so static badges never flicker.
 */
export function hasInteractiveControlSwap(
  inactive: ViewerControl[],
  active: ViewerControl[]
): boolean {
  if (active.length === 0) return false;
  const inactiveSet = new Set(inactive);
  const activeSet = new Set(active);
  if (inactiveSet.size !== activeSet.size) return true;
  for (const item of activeSet) {
    if (!inactiveSet.has(item)) return true;
  }
  return false;
}

export function getDisplayedViewerControls(
  inactive: ViewerControl[],
  active: ViewerControl[],
  isInteracting: boolean,
  isFullscreen: boolean
): Set<ViewerControl> {
  if (isFullscreen) {
    return new Set(ALL_VIEWER_CONTROLS);
  }
  if (isInteracting && active.length > 0) {
    return new Set(active);
  }
  return new Set(inactive);
}

/**
 * @deprecated Replaced by `resolveViewerControlSets` and `getDisplayedViewerControls`.
 * Determine which control tier should render based on visibility mode,
 * active/idle presets, and current interaction state.
 */
export function resolveEffectiveControlSet(
  visibility: ControlsVisibility,
  activeStyle: ControlSet,
  idleStyle: IdleControlSet,
  isActive: boolean
): ControlSet {
  if (visibility === "never") return idleStyle;
  if (visibility === "always") return activeStyle;
  return isActive ? activeStyle : idleStyle;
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
