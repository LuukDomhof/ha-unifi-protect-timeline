import { DEFAULT_CARD_SECTIONS } from "../constants";
import type {
  ActionConfig,
  CardConfig,
  CardSection,
  ControlSet,
  ControlsVisibility,
  HomeAssistant,
  IdleControlSet,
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

/**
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
 * without interfering with nested buttons/links/inputs.
 */
export class GestureHandler {
  private holdTimer: ReturnType<typeof globalThis.setTimeout> | null = null;
  private tapTimer: ReturnType<typeof globalThis.setTimeout> | null = null;
  private startX = 0;
  private startY = 0;
  private pointerDown = false;
  private holdFired = false;
  private movedTooFar = false;

  constructor(
    private readonly onAction: (action: GestureActionType) => void,
    private readonly getActions: () => CardActionSet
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
    if (e.pointerType === "mouse" && e.button !== 0) return;
    if (this.shouldIgnore(e)) return;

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
        if (this.pointerDown && !this.movedTooFar) {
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
    this.clearHoldTimer();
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
      if (canTap) {
        this.onAction("tap");
      }
    }, 260);
  };

  handlePointerCancel = (): void => {
    this.pointerDown = false;
    this.movedTooFar = false;
    this.holdFired = false;
    this.clearHoldTimer();
  };

  destroy(): void {
    this.clearHoldTimer();
    if (this.tapTimer !== null) {
      globalThis.clearTimeout(this.tapTimer);
      this.tapTimer = null;
    }
  }
}
