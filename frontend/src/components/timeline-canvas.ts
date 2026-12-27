import { LitElement, css, html, nothing } from "lit";
import { customElement, property, query, state } from "lit/decorators.js";
import {
  DETECTION_META,
  MAX_WINDOW_MS,
  MIN_WINDOW_MS,
  UI_ICONS,
  ZOOM_ORDER,
} from "../constants";
import type {
  DataMode,
  FilterValue,
  ProtectCamera,
  TimelineEvent,
  ViewMode,
  ZoomPreset,
} from "../types";
import {
  buildTimelineTracks,
  filterEvents,
  getEventTokens,
} from "../utils/events";
import {
  formatCenterTimestamp,
  formatDuration,
  formatTimeFull,
  formatZoomSpanLabel,
  generateTicks,
  parseLocalDateTimeInputs,
  ratioToTime,
  timeToRatio,
  toLocalDateInputValue,
  toLocalTimeInputValue,
} from "../utils/time";

type GestureMode = "none" | "scrub" | "pinch" | "double-tap-zoom";

@customElement("upt-timeline-canvas")
export class UptTimelineCanvas extends LitElement {
  @property({ attribute: false }) cameras: ProtectCamera[] = [];
  @property({ type: String }) activeCameraId = "";
  @property({ type: String }) mode: ViewMode = "single";
  @property({ attribute: false }) events: TimelineEvent[] = [];
  @property({ attribute: false }) activeFilters: FilterValue[] = ["all"];
  @property({ type: String }) activeEventId: string | null = null;
  @property({ type: Number }) viewStart = Date.now() - 1800_000;
  @property({ type: Number }) viewEnd = Date.now() + 1800_000;
  @property({ type: Number }) playheadMs = Date.now();
  @property({ type: Number }) nowMs = Date.now();
  @property({ type: Boolean }) isLive = true;
  @property({ type: String }) activeZoom: ZoomPreset | null = "1h";
  @property({ type: Number }) heightPx = 150;
  @property({ type: String }) dataMode: DataMode = "enhanced";
  @property({ type: Boolean }) collapsed = false;
  @property({ type: Boolean }) compact = false;

  @state() private hoveredEvent: TimelineEvent | null = null;
  @state() private hoverX = 0;
  @state() private hoverY = 0;
  @state() private hoverThumbFailed = false;
  @state() private canvasWidth = 360;
  @state() private zoomMenuOpen = false;
  @state() private jumpSheetOpen = false;
  @state() private isActivelyDragging = false;

  @query(".lanes-area") private lanesEl?: HTMLElement;

  private activePointers = new Map<number, { x: number; y: number }>();
  private gestureMode: GestureMode = "none";
  private dragPointerId: number | null = null;
  private dragStartX = 0;
  private dragStartTime = 0;
  private dragStartCameraId?: string;
  private dragStartEventId: string | null = null;
  private didMove = false;
  private pinchStartDist = 0;
  private pinchStartSpan = 0;
  private doubleTapStartY = 0;
  private doubleTapStartSpan = 0;
  private lastTapTime = 0;
  private lastTapX = 0;
  private lastTapY = 0;
  private eventLookup = new Map<string, TimelineEvent>();
  private resizeObserver?: ResizeObserver;
  private observedEl?: HTMLElement;

  static styles = css`
    :host {
      display: block;
      position: relative;
      user-select: none;
    }

    .scrubber-section {
      padding: 8px 12px 10px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      background: var(--upt-bg, #ffffff);
      border-radius: var(--upt-scrubber-radius, 0);
    }

    .scrubber-section.collapsed {
      padding: 8px 12px;
      gap: 0;
    }

    .scrubber-section.compact {
      padding: 0;
      gap: 6px;
      background: transparent;
      color: #f8fafc;
    }

    .scrubber-section.compact .header-pill-btn {
      height: 30px;
      min-height: 30px;
      min-width: 30px;
      padding: 0 8px;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.16);
      background: rgba(15, 18, 24, 0.72);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      color: #f8fafc;
      font-size: 12px;
    }

    .scrubber-section.compact .header-pill-btn.icon-only {
      width: 30px;
      padding: 0;
    }

    .scrubber-section.compact .timestamp-pill {
      height: 30px;
      min-height: 30px;
      background: rgba(15, 18, 24, 0.72);
      border: 1px solid rgba(255, 255, 255, 0.14);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      color: #e2e8f0;
    }

    .scrubber-section.compact .live-jump-chip {
      height: 30px;
      min-height: 30px;
      background: rgba(239, 68, 68, 0.24);
      border: 1px solid rgba(239, 68, 68, 0.35);
      color: #fca5a5;
    }

    .scrubber-section.compact .timeline-well {
      background: rgba(12, 16, 23, 0.76);
      border-color: rgba(255, 255, 255, 0.16);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
    }

    .scrubber-section.compact .axis-row {
      height: 20px;
      font-size: 10px;
      color: rgba(241, 245, 249, 0.72);
      border-bottom-color: rgba(255, 255, 255, 0.12);
    }

    .scrubber-section.compact .tick {
      border-left-color: rgba(255, 255, 255, 0.12);
    }

    .scrubber-section.compact .tick.major {
      border-left-color: rgba(255, 255, 255, 0.28);
    }

    .scrubber-section.compact .lane {
      min-height: 44px;
      padding: 6px 0 10px;
    }

    .scrubber-header {
      display: grid;
      grid-template-columns: 1fr auto 1fr;
      align-items: center;
      gap: 8px;
      position: relative;
    }

    .header-left,
    .header-right {
      display: flex;
      align-items: center;
      gap: 6px;
      min-width: 0;
    }

    .header-left {
      justify-self: start;
    }

    .header-right {
      justify-self: end;
    }

    .zoom-dropdown-wrap {
      position: relative;
      display: inline-flex;
      align-items: center;
    }

    .zoom-popover {
      position: absolute;
      top: calc(100% + 6px);
      left: 0;
      min-width: 112px;
      background: var(--upt-bg, #1c1c1c);
      color: var(--upt-text, #e1e1e1);
      border: 1px solid var(--upt-card-border, rgba(127, 127, 127, 0.22));
      border-radius: 12px;
      box-shadow: 0 12px 30px rgba(0, 0, 0, 0.28);
      padding: 4px;
      z-index: 30;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .zoom-option {
      min-height: 36px;
      padding: 0 10px;
      border-radius: 8px;
      border: none;
      background: transparent;
      color: inherit;
      font-size: 13px;
      font-weight: 500;
      font-variant-numeric: tabular-nums;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      width: 100%;
      box-sizing: border-box;
      text-align: left;
      cursor: pointer;
    }

    .zoom-option:hover {
      background: var(--upt-surface-hover, rgba(127, 127, 127, 0.14));
    }

    .zoom-option.active {
      background: var(--upt-primary-soft, rgba(3, 169, 244, 0.16));
      color: var(--upt-primary, #03a9f4);
      font-weight: 600;
    }

    .zoom-option svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
      flex-shrink: 0;
    }

    .header-pill-btn {
      height: 36px;
      min-height: 36px;
      min-width: 36px;
      padding: 0 10px;
      border-radius: 10px;
      border: none;
      background: var(--upt-surface, rgba(127, 127, 127, 0.08));
      color: var(--upt-text, inherit);
      font-size: 13px;
      font-weight: 500;
      font-variant-numeric: tabular-nums;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 4px;
      box-sizing: border-box;
      cursor: pointer;
      transition: background 0.15s ease;
    }

    .header-pill-btn.icon-only {
      padding: 0;
      width: 36px;
    }

    .header-pill-btn:hover {
      background: var(--upt-surface-hover, rgba(127, 127, 127, 0.14));
    }

    .header-pill-btn.active {
      background: var(--upt-primary-soft, rgba(3, 169, 244, 0.16));
      color: var(--upt-primary, #03a9f4);
    }

    .header-pill-btn svg {
      width: 18px;
      height: 18px;
      fill: currentColor;
      flex-shrink: 0;
    }

    .timestamp-pill {
      justify-self: center;
      height: 36px;
      min-height: 36px;
      padding: 0 12px;
      margin: 0;
      border-radius: 999px;
      border: none;
      background: var(--upt-primary-soft, rgba(3, 169, 244, 0.16));
      color: var(--upt-primary, #03a9f4);
      font-size: 12px;
      font-weight: 600;
      line-height: 1;
      font-variant-numeric: tabular-nums;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 100%;
    }

    button.timestamp-pill {
      cursor: pointer;
    }

    .live-jump-chip {
      height: 36px;
      min-height: 36px;
      padding: 0 10px;
      border-radius: 999px;
      border: none;
      background: var(--upt-danger-soft, rgba(239, 68, 68, 0.16));
      color: var(--upt-danger, #ef4444);
      font-size: 11px;
      font-weight: 700;
      line-height: 1;
      letter-spacing: 0.03em;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      box-sizing: border-box;
      flex-shrink: 0;
      cursor: pointer;
    }

    .live-jump-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: currentColor;
    }

    .inline-sheet {
      background: var(--upt-surface, rgba(127, 127, 127, 0.08));
      border: 1px solid var(--upt-divider, rgba(127, 127, 127, 0.14));
      border-radius: 12px;
      padding: 10px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .sheet-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px;
    }

    .sheet-grid-2 {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 6px;
    }

    button {
      font-family: inherit;
      color: inherit;
    }

    .sheet-btn {
      min-height: 38px;
      padding: 0 10px;
      border-radius: 10px;
      border: 1px solid var(--upt-divider, rgba(127, 127, 127, 0.16));
      background: var(--upt-bg, #ffffff);
      color: var(--upt-text, inherit);
      font-size: 12px;
      font-weight: 500;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 4px;
      flex: 1 1 auto;
      white-space: nowrap;
      cursor: pointer;
    }

    .sheet-btn:hover {
      background: var(--upt-surface-hover, rgba(127, 127, 127, 0.14));
    }

    .sheet-btn.active {
      background: var(--upt-primary, #03a9f4);
      border-color: var(--upt-primary, #03a9f4);
      color: var(--upt-primary-text, #ffffff);
      font-weight: 600;
    }

    .sheet-btn svg {
      width: 18px;
      height: 18px;
      fill: currentColor;
    }

    .sheet-input {
      min-height: 38px;
      padding: 0 10px;
      border-radius: 10px;
      border: 1px solid var(--upt-divider, rgba(127, 127, 127, 0.2));
      background: var(--upt-bg, #ffffff);
      color: var(--upt-text, inherit);
      font-size: 13px;
      font-family: inherit;
      width: 100%;
      min-width: 0;
      box-sizing: border-box;
    }

    .timeline-well {
      position: relative;
      background: var(--upt-surface, rgba(127, 127, 127, 0.08));
      border: 1px solid var(--upt-divider, rgba(127, 127, 127, 0.14));
      border-radius: 12px;
      overflow: hidden;
      touch-action: none;
    }

    .axis-row {
      position: relative;
      height: 24px;
      border-bottom: 1px solid var(--upt-divider, rgba(127, 127, 127, 0.14));
      overflow: hidden;
      font-size: 11px;
      color: var(--upt-text-muted, #6b7280);
      pointer-events: none;
    }

    .tick {
      position: absolute;
      top: 0;
      bottom: 0;
      border-left: 1px solid var(--upt-divider, rgba(127, 127, 127, 0.16));
    }

    .tick.major {
      border-left-color: rgba(127, 127, 127, 0.35);
    }

    .tick-label {
      position: absolute;
      top: 4px;
      left: 5px;
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
      font-weight: 500;
    }

    .lanes-area {
      position: relative;
      overflow-y: auto;
      overflow-x: hidden;
      cursor: grab;
      touch-action: none;
    }

    .lanes-area.dragging {
      cursor: grabbing;
    }

    .lane {
      position: relative;
      min-height: 58px;
      border-bottom: 1px solid var(--upt-divider, rgba(127, 127, 127, 0.12));
      display: flex;
      align-items: center;
      box-sizing: border-box;
      padding: 8px 0 14px;
    }

    .lane.has-badge {
      padding-top: 26px;
    }

    .lane:last-child {
      border-bottom: none;
    }

    .lane.focused {
      background: color-mix(in srgb, var(--upt-primary, #03a9f4) 5%, transparent);
    }

    .lane-label {
      position: absolute;
      left: 8px;
      top: 5px;
      z-index: 3;
      font-size: 11px;
      font-weight: 600;
      padding: 2px 8px;
      border-radius: 999px;
      background: var(--upt-bg, #ffffff);
      border: 1px solid var(--upt-divider, rgba(127, 127, 127, 0.16));
      display: inline-flex;
      align-items: center;
      gap: 5px;
      pointer-events: none;
      opacity: 0.92;
    }

    .lane-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: var(--upt-success, #4caf50);
    }

    .lane-dot.offline {
      background: var(--upt-danger, #ef4444);
    }

    .recording-bar {
      position: absolute;
      left: 0;
      bottom: 5px;
      height: 4px;
      border-radius: 0 999px 999px 0;
      background: color-mix(in srgb, var(--upt-primary, #03a9f4) 38%, transparent);
      pointer-events: none;
    }

    .track-stack {
      position: relative;
      width: 100%;
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 4px;
      z-index: 2;
    }

    .detection-track {
      position: relative;
      width: 100%;
      flex-shrink: 0;
    }

    .event-bar {
      position: absolute;
      top: 0;
      bottom: 0;
      min-width: 3px;
      border-radius: 999px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0 3px;
      box-sizing: border-box;
      color: #ffffff;
      cursor: pointer;
      opacity: 0.92;
      transition: opacity 0.12s ease, filter 0.12s ease;
    }

    .event-bar::before {
      content: "";
      position: absolute;
      inset: -3px -2px;
    }

    .event-bar:hover {
      opacity: 1;
      filter: brightness(1.12);
      z-index: 4;
    }

    .event-bar.active {
      opacity: 1;
      z-index: 4;
      box-shadow: 0 0 0 1.5px #ffffff, 0 0 0 3px var(--bar-color, #03a9f4);
    }

    .event-bar svg {
      width: 11px;
      height: 11px;
      fill: currentColor;
      flex-shrink: 0;
      pointer-events: none;
    }

    .future-shade {
      position: absolute;
      top: 0;
      bottom: 0;
      right: 0;
      pointer-events: none;
      z-index: 1;
      background: repeating-linear-gradient(
        -45deg,
        transparent,
        transparent 6px,
        rgba(127, 127, 127, 0.065) 6px,
        rgba(127, 127, 127, 0.065) 12px
      );
    }

    .now-marker {
      position: absolute;
      top: 0;
      bottom: 0;
      width: 2px;
      background: var(--upt-live-red, #ef4444);
      z-index: 3;
      pointer-events: none;
      opacity: 0.85;
    }

    .center-needle {
      position: absolute;
      top: 0;
      bottom: 0;
      left: 50%;
      width: 2px;
      margin-left: -1px;
      background: var(--upt-primary, #03a9f4);
      z-index: 5;
      pointer-events: none;
    }

    .center-needle-cap {
      position: absolute;
      top: 0;
      left: -4px;
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: var(--upt-primary, #03a9f4);
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.3);
    }

    .tooltip {
      position: fixed;
      z-index: 50;
      width: 230px;
      background: var(--upt-bg, #1c1c1c);
      color: var(--upt-text, #f8fafc);
      border: 1px solid var(--upt-divider, rgba(127, 127, 127, 0.25));
      border-radius: 12px;
      box-shadow: 0 10px 28px rgba(0, 0, 0, 0.34);
      overflow: hidden;
      pointer-events: none;
      font-size: 12px;
    }

    .tooltip img {
      width: 100%;
      height: 120px;
      object-fit: cover;
      display: block;
      background: #0f172a;
    }

    .tooltip-body {
      padding: 8px 10px;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .tooltip-badges {
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
    }

    .tooltip-badge {
      font-size: 10px;
      font-weight: 600;
      padding: 2px 7px;
      border-radius: 999px;
      color: #ffffff;
    }
  `;

  private boundWindowPointerDown = (e: PointerEvent): void => {
    if (!this.zoomMenuOpen) return;
    const path = typeof e.composedPath === "function" ? e.composedPath() : [];
    const insideZoom = path.some(
      (node) =>
        node instanceof HTMLElement &&
        node.classList?.contains("zoom-dropdown-wrap")
    );
    if (!insideZoom) {
      this.zoomMenuOpen = false;
    }
  };

  private boundWindowKeyDown = (e: KeyboardEvent): void => {
    if (e.key === "Escape" && (this.zoomMenuOpen || this.jumpSheetOpen)) {
      this.zoomMenuOpen = false;
      this.jumpSheetOpen = false;
    }
  };

  connectedCallback(): void {
    super.connectedCallback();
    window.addEventListener("pointerdown", this.boundWindowPointerDown);
    window.addEventListener("keydown", this.boundWindowKeyDown);
    this.resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        if (entry.contentRect.width > 0) {
          this.canvasWidth = entry.contentRect.width;
        }
      }
    });
  }

  protected updated(): void {
    this.syncResizeObserver();
  }

  private syncResizeObserver(): void {
    const el = this.lanesEl;
    if (el === this.observedEl) return;
    if (this.observedEl && this.resizeObserver) {
      this.resizeObserver.unobserve(this.observedEl);
    }
    this.observedEl = el;
    if (el && this.resizeObserver) {
      this.resizeObserver.observe(el);
      if (el.clientWidth > 0) {
        this.canvasWidth = el.clientWidth;
      }
    }
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    window.removeEventListener("pointerdown", this.boundWindowPointerDown);
    window.removeEventListener("keydown", this.boundWindowKeyDown);
    this.resizeObserver?.disconnect();
    this.observedEl = undefined;
    this.resetGestureState();
  }

  private emit(name: string, detail?: unknown): void {
    this.dispatchEvent(
      new CustomEvent(name, { detail, bubbles: true, composed: true })
    );
  }

  private resetGestureState(): void {
    this.activePointers.clear();
    this.gestureMode = "none";
    this.dragPointerId = null;
    this.dragStartEventId = null;
    this.dragStartCameraId = undefined;
    this.didMove = false;
    this.isActivelyDragging = false;
  }

  private releaseCaptureSafe(pointerId: number): void {
    try {
      if (this.lanesEl?.hasPointerCapture(pointerId)) {
        this.lanesEl.releasePointerCapture(pointerId);
      }
    } catch {
      // Ignore release errors when pointer is already detached.
    }
  }

  private getDisplayedCameras(): ProtectCamera[] {
    if (!this.compact && this.mode === "multi" && this.cameras.length > 0) {
      return this.cameras;
    }
    const active =
      this.cameras.find((c) => c.camera_id === this.activeCameraId) ??
      this.cameras[0];
    return active ? [active] : [];
  }

  private handleWheel(e: WheelEvent): void {
    e.preventDefault();
    const currentSpan = this.viewEnd - this.viewStart;
    const factor = e.deltaY > 0 ? 1.25 : 0.8;
    const targetSpan = Math.max(
      MIN_WINDOW_MS,
      Math.min(MAX_WINDOW_MS, currentSpan * factor)
    );
    this.emit("zoom-change", { targetSpanMs: targetSpan, anchorRatio: 0.5 });
  }

  private handlePointerDown(e: PointerEvent): void {
    if (e.pointerType === "mouse" && e.button !== 0) return;

    // A mouse only ever has one active pointer; clear any stale pointer records.
    if (e.pointerType === "mouse") {
      this.activePointers.clear();
    }

    try {
      this.lanesEl?.setPointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic events without active pointer capture support.
    }

    this.activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    // Two-finger pinch-to-zoom on touch devices
    if (this.activePointers.size >= 2) {
      const pts = Array.from(this.activePointers.values());
      this.pinchStartDist = Math.max(
        12,
        Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y)
      );
      this.pinchStartSpan = this.viewEnd - this.viewStart;
      this.gestureMode = "pinch";
      this.dragPointerId = null;
      this.dragStartEventId = null;
      this.didMove = true;
      this.lastTapTime = 0;
      this.isActivelyDragging = false;
      this.hoveredEvent = null;
      return;
    }

    const target = e.target as HTMLElement | null;
    const laneEl = target?.closest<HTMLElement>(".lane");
    const barEl = target?.closest<HTMLElement>(".event-bar");
    this.dragStartCameraId = laneEl?.dataset.cameraId || undefined;
    this.dragStartEventId = barEl?.dataset.eventId || null;

    const now = Date.now();
    const isDoubleTap =
      !this.dragStartEventId &&
      now - this.lastTapTime < 340 &&
      Math.hypot(e.clientX - this.lastTapX, e.clientY - this.lastTapY) < 44;

    this.dragPointerId = e.pointerId;
    this.didMove = false;
    this.hoveredEvent = null;

    if (isDoubleTap) {
      this.gestureMode = "double-tap-zoom";
      this.doubleTapStartY = e.clientY;
      this.doubleTapStartSpan = this.viewEnd - this.viewStart;
      this.isActivelyDragging = true;
      return;
    }

    this.gestureMode = "scrub";
    this.dragStartX = e.clientX;
    this.dragStartTime = this.isLive ? this.nowMs : this.playheadMs;
    this.isActivelyDragging = true;
  }

  private handlePointerMove(e: PointerEvent): void {
    // Safety net: if mouse button was released outside our capture lifecycle, end immediately.
    if (e.pointerType === "mouse" && e.buttons === 0 && this.gestureMode !== "none") {
      this.handlePointerCancel(e);
      return;
    }

    if (this.activePointers.has(e.pointerId)) {
      this.activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    }

    if (this.gestureMode === "pinch") {
      if (this.activePointers.size >= 2 && this.pinchStartDist >= 12) {
        const pts = Array.from(this.activePointers.values());
        const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
        const scale = this.pinchStartDist / Math.max(12, dist);
        const targetSpan = Math.max(
          MIN_WINDOW_MS,
          Math.min(MAX_WINDOW_MS, this.pinchStartSpan * scale)
        );
        this.emit("zoom-change", { targetSpanMs: targetSpan, anchorRatio: 0.5 });
      }
      return;
    }

    if (
      this.gestureMode === "double-tap-zoom" &&
      e.pointerId === this.dragPointerId
    ) {
      const dy = e.clientY - this.doubleTapStartY;
      if (Math.abs(dy) > 5) {
        this.didMove = true;
      }
      if (!this.didMove) return;

      // Drag down to zoom in, drag up to zoom out (Google Maps / Apple Maps convention).
      const factor = Math.pow(2, -dy / 90);
      const targetSpan = Math.max(
        MIN_WINDOW_MS,
        Math.min(MAX_WINDOW_MS, this.doubleTapStartSpan * factor)
      );
      this.emit("zoom-change", { targetSpanMs: targetSpan, anchorRatio: 0.5 });
      return;
    }

    if (
      this.gestureMode !== "scrub" ||
      e.pointerId !== this.dragPointerId ||
      !this.lanesEl
    ) {
      return;
    }

    const dx = e.clientX - this.dragStartX;
    if (Math.abs(dx) > 4) {
      this.didMove = true;
    }
    if (!this.didMove) return;

    const width = Math.max(100, this.lanesEl.clientWidth);
    const span = this.viewEnd - this.viewStart;
    // Direct-manipulation tape physics: dragging right glides earlier footage under the center needle.
    const deltaMs = -(dx / width) * span;
    const nextPlayhead = Math.min(
      this.nowMs,
      Math.max(0, this.dragStartTime + deltaMs)
    );
    this.emit("scrub-move", {
      playheadMs: Math.round(nextPlayhead),
      panDeltaMs: deltaMs,
    });
  }

  private handlePointerUp(e: PointerEvent): void {
    this.releaseCaptureSafe(e.pointerId);
    this.activePointers.delete(e.pointerId);

    if (this.gestureMode === "pinch") {
      if (this.activePointers.size === 0) {
        this.resetGestureState();
      }
      return;
    }

    if (
      this.gestureMode === "double-tap-zoom" &&
      e.pointerId === this.dragPointerId
    ) {
      const moved = this.didMove;
      this.lastTapTime = 0;
      this.resetGestureState();
      if (!moved) {
        // Quick double-tap without drag zooms in 2x around the current focus.
        const currentSpan = this.viewEnd - this.viewStart;
        const targetSpan = Math.max(MIN_WINDOW_MS, currentSpan * 0.5);
        this.emit("zoom-change", { targetSpanMs: targetSpan, anchorRatio: 0.5 });
      }
      return;
    }

    if (this.gestureMode !== "scrub" || e.pointerId !== this.dragPointerId) {
      if (this.activePointers.size === 0) {
        this.resetGestureState();
      }
      return;
    }

    const moved = this.didMove;
    const eventId = this.dragStartEventId;
    const cameraId = this.dragStartCameraId;
    this.resetGestureState();

    if (moved) {
      this.lastTapTime = 0;
      this.emit("scrub-end", { playheadMs: this.playheadMs });
      return;
    }

    // Single tap/click: record tap for double-tap-and-drag zoom, then select event or seek.
    this.lastTapTime = Date.now();
    this.lastTapX = e.clientX;
    this.lastTapY = e.clientY;

    if (eventId) {
      const ev = this.eventLookup.get(eventId);
      if (ev) {
        this.emit("select-event", { event: ev });
        return;
      }
    }

    if (!this.lanesEl) return;
    const rect = this.lanesEl.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const clickedMs = Math.min(
      this.nowMs,
      Math.max(0, ratioToTime(ratio, this.viewStart, this.viewEnd))
    );
    this.emit("seek-time", { playheadMs: clickedMs, cameraId });
  }

  private handlePointerCancel(e: PointerEvent): void {
    this.releaseCaptureSafe(e.pointerId);
    this.activePointers.delete(e.pointerId);
    const shouldEndScrub =
      this.gestureMode === "scrub" &&
      e.pointerId === this.dragPointerId &&
      this.didMove;

    if (this.activePointers.size === 0 || e.pointerId === this.dragPointerId) {
      this.resetGestureState();
    }

    if (shouldEndScrub) {
      this.emit("scrub-end", { playheadMs: this.playheadMs });
    }
  }

  private handleLostPointerCapture(e: PointerEvent): void {
    // Ignore bubbled lostpointercapture when implicit touch capture moves from
    // a child (.lane / .event-bar) up to .lanes-area.
    if (e.target !== e.currentTarget) return;
    this.handlePointerCancel(e);
  }

  private handleEventHover(e: MouseEvent, ev: TimelineEvent | null): void {
    if ("ontouchstart" in window && ev !== null) return;
    if (this.isActivelyDragging && ev !== null) return;
    this.hoveredEvent = ev;
    this.hoverThumbFailed = false;
    this.hoverX = Math.min(window.innerWidth - 245, Math.max(12, e.clientX - 115));
    this.hoverY = Math.max(12, e.clientY - 190);
  }

  private handleDateOrTimeChange(): void {
    const dateInput = this.renderRoot.querySelector<HTMLInputElement>("#upt-jump-date");
    const timeInput = this.renderRoot.querySelector<HTMLInputElement>("#upt-jump-time");
    const ts = parseLocalDateTimeInputs(
      dateInput?.value ?? "",
      timeInput?.value ?? "12:00"
    );
    if (ts !== null) {
      this.emit("jump-to-time", { timeMs: Math.min(this.nowMs, ts) });
    }
  }

  private shiftFocus(deltaMs: number): void {
    const base = this.isLive ? this.nowMs : this.playheadMs;
    const target = Math.min(this.nowMs, Math.max(0, base + deltaMs));
    this.emit("jump-to-time", { timeMs: target });
  }

  private handleToggleCollapse(): void {
    if (!this.collapsed) {
      this.zoomMenuOpen = false;
      this.jumpSheetOpen = false;
      this.hoveredEvent = null;
    }
    this.emit("toggle-collapse");
  }

  protected render() {
    const lanes = this.getDisplayedCameras();
    const ticks = generateTicks(this.viewStart, this.viewEnd, this.canvasWidth);
    const filteredEvents = filterEvents(this.events, this.activeFilters);
    const nowRatio = timeToRatio(this.nowMs, this.viewStart, this.viewEnd);
    const focusMs = this.isLive ? this.nowMs : this.playheadMs;

    this.eventLookup.clear();
    for (const ev of filteredEvents) {
      this.eventLookup.set(ev.id, ev);
    }

    const isCollapsed = !this.compact && this.collapsed;
    const laneMinHeight = this.compact
      ? 44
      : lanes.length > 1
        ? Math.max(54, Math.floor(this.heightPx / lanes.length))
        : Math.max(60, Math.min(92, this.heightPx - 58));

    const futureLeftPct = Math.max(0, Math.min(100, nowRatio * 100));
    const dateVal = toLocalDateInputValue(focusMs);
    const timeVal = toLocalTimeInputValue(focusMs);
    const zoomLabel =
      this.activeZoom ?? formatZoomSpanLabel(this.viewEnd - this.viewStart);

    return html`
      <div
        class="scrubber-section ${isCollapsed ? "collapsed" : ""} ${this.compact
          ? "compact"
          : ""}"
      >
        <div class="scrubber-header">
          <div class="header-left">
            ${this.compact
              ? html`
                  <button
                    type="button"
                    class="header-pill-btn icon-only"
                    aria-label="Zoom out timeline"
                    title="Zoom out"
                    @click=${() => this.emit("step-zoom", { direction: "out" })}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d=${UI_ICONS.zoomOut}></path>
                    </svg>
                  </button>
                  <button
                    type="button"
                    class="header-pill-btn icon-only"
                    aria-label="Zoom in timeline"
                    title="Zoom in"
                    @click=${() => this.emit("step-zoom", { direction: "in" })}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d=${UI_ICONS.zoomIn}></path>
                    </svg>
                  </button>
                `
              : isCollapsed
                ? nothing
                : html`
                    <div class="zoom-dropdown-wrap">
                      <button
                        type="button"
                        class="header-pill-btn ${this.zoomMenuOpen ? "active" : ""}"
                        aria-haspopup="listbox"
                        aria-expanded=${String(this.zoomMenuOpen)}
                        aria-label="Timeline zoom range"
                        @click=${() => {
                          this.zoomMenuOpen = !this.zoomMenuOpen;
                          if (this.zoomMenuOpen) this.jumpSheetOpen = false;
                        }}
                      >
                        <span>${zoomLabel}</span>
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <path d=${UI_ICONS.chevronDown}></path>
                        </svg>
                      </button>
                      ${this.zoomMenuOpen
                        ? html`
                            <div
                              class="zoom-popover"
                              role="listbox"
                              aria-label="Timeline zoom range"
                            >
                              ${ZOOM_ORDER.map((preset) => {
                                const selected = this.activeZoom === preset;
                                return html`
                                  <button
                                    type="button"
                                    role="option"
                                    aria-selected=${String(selected)}
                                    class="zoom-option ${selected ? "active" : ""}"
                                    @click=${() => {
                                      this.emit("select-zoom", { preset });
                                      this.zoomMenuOpen = false;
                                    }}
                                  >
                                    <span>${preset}</span>
                                    ${selected
                                      ? html`
                                          <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d=${UI_ICONS.check}></path>
                                          </svg>
                                        `
                                      : nothing}
                                  </button>
                                `;
                              })}
                            </div>
                          `
                        : nothing}
                    </div>
                  `}
          </div>

          ${isCollapsed
            ? html`
                <button
                  type="button"
                  class="timestamp-pill"
                  title=${`${formatTimeFull(focusMs)} — Click to expand timeline`}
                  @click=${this.handleToggleCollapse}
                >
                  ${formatCenterTimestamp(focusMs, this.nowMs)}
                </button>
              `
            : html`
                <div class="timestamp-pill" title=${formatTimeFull(focusMs)}>
                  ${formatCenterTimestamp(focusMs, this.nowMs)}
                </div>
              `}

          <div class="header-right">
            ${!this.isLive
              ? html`
                  <button
                    type="button"
                    class="live-jump-chip"
                    @click=${() => this.emit("return-to-live")}
                    title="Return to Live"
                  >
                    <span class="live-jump-dot"></span>
                    <span>LIVE</span>
                  </button>
                `
              : nothing}
            ${!this.compact && !isCollapsed
              ? html`
                  <button
                    type="button"
                    class="header-pill-btn icon-only ${this.jumpSheetOpen
                      ? "active"
                      : ""}"
                    aria-expanded=${String(this.jumpSheetOpen)}
                    aria-label="Jump to date and time"
                    title="Jump to date & time"
                    @click=${() => {
                      this.jumpSheetOpen = !this.jumpSheetOpen;
                      if (this.jumpSheetOpen) this.zoomMenuOpen = false;
                    }}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d=${UI_ICONS.calendarClock}></path>
                    </svg>
                  </button>
                `
              : nothing}
            ${!this.compact
              ? html`
                  <button
                    type="button"
                    class="header-pill-btn icon-only"
                    aria-expanded=${String(!isCollapsed)}
                    aria-label=${isCollapsed
                      ? "Expand scrub bar"
                      : "Collapse scrub bar"}
                    title=${isCollapsed
                      ? "Expand scrub bar"
                      : "Collapse scrub bar"}
                    @click=${this.handleToggleCollapse}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        d=${isCollapsed ? UI_ICONS.chevronDown : UI_ICONS.chevronUp}
                      ></path>
                    </svg>
                  </button>
                `
              : nothing}
          </div>
        </div>

        ${!this.compact && !isCollapsed && this.jumpSheetOpen
          ? html`
              <div class="inline-sheet">
                <div class="sheet-row">
                  <button
                    type="button"
                    class="sheet-btn"
                    @click=${() => {
                      this.emit("return-to-live");
                      this.jumpSheetOpen = false;
                    }}
                  >
                    Live Now
                  </button>
                  <button
                    type="button"
                    class="sheet-btn"
                    @click=${() => {
                      this.emit("jump-to-time", { timeMs: this.nowMs - 15 * 60 * 1000 });
                      this.jumpSheetOpen = false;
                    }}
                  >
                    -15m
                  </button>
                  <button
                    type="button"
                    class="sheet-btn"
                    @click=${() => {
                      this.emit("jump-to-time", { timeMs: this.nowMs - 60 * 60 * 1000 });
                      this.jumpSheetOpen = false;
                    }}
                  >
                    -1h
                  </button>
                  <button
                    type="button"
                    class="sheet-btn"
                    @click=${() => {
                      this.emit("jump-to-time", {
                        timeMs: this.nowMs - 24 * 60 * 60 * 1000,
                      });
                      this.jumpSheetOpen = false;
                    }}
                  >
                    Yesterday
                  </button>
                </div>
                <div class="sheet-grid-2">
                  <input
                    id="upt-jump-date"
                    class="sheet-input"
                    type="date"
                    .value=${dateVal}
                    @change=${this.handleDateOrTimeChange}
                    aria-label="Date picker"
                  />
                  <input
                    id="upt-jump-time"
                    class="sheet-input"
                    type="time"
                    .value=${timeVal}
                    @change=${this.handleDateOrTimeChange}
                    aria-label="Time picker"
                  />
                </div>
                <div class="sheet-grid-2">
                  <button
                    type="button"
                    class="sheet-btn"
                    aria-label="Previous day"
                    @click=${() => this.shiftFocus(-24 * 60 * 60 * 1000)}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d=${UI_ICONS.chevronLeft}></path>
                    </svg>
                    <span>Prev Day</span>
                  </button>
                  <button
                    type="button"
                    class="sheet-btn"
                    aria-label="Next day"
                    @click=${() => this.shiftFocus(24 * 60 * 60 * 1000)}
                  >
                    <span>Next Day</span>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d=${UI_ICONS.chevronRight}></path>
                    </svg>
                  </button>
                </div>
              </div>
            `
          : nothing}

        ${!isCollapsed
          ? html`
              <div class="timeline-well">
                <div class="axis-row">
                  ${ticks.map(
                    (tick) => html`
                      <div
                        class="tick ${tick.major ? "major" : ""}"
                        style="left: ${(tick.ratio * 100).toFixed(4)}%"
                      >
                        ${tick.label
                          ? html`<span class="tick-label">${tick.label}</span>`
                          : nothing}
                      </div>
                    `
                  )}
                </div>

                <div
                  class="lanes-area ${this.isActivelyDragging ? "dragging" : ""}"
                  style="max-height: ${Math.max(120, this.heightPx)}px"
                  @wheel=${this.handleWheel}
                  @pointerdown=${this.handlePointerDown}
                  @pointermove=${this.handlePointerMove}
                  @pointerup=${this.handlePointerUp}
                  @pointercancel=${this.handlePointerCancel}
                  @lostpointercapture=${this.handleLostPointerCapture}
                >
                  ${lanes.map((cam) => {
                    const camEvents = filteredEvents.filter(
                      (ev) =>
                        ev.camera_id === cam.camera_id ||
                        ev.entity_id === cam.entity_id
                    );
                    const tracks = buildTimelineTracks(
                      camEvents,
                      this.activeFilters,
                      this.viewStart,
                      this.viewEnd,
                      this.canvasWidth
                    );
                    const showLaneBadge = lanes.length > 1;
                    const compactTracks = tracks.length > 4;

                    return html`
                      <div
                        class="lane ${showLaneBadge ? "has-badge" : ""} ${cam.camera_id ===
                          this.activeCameraId && lanes.length > 1
                          ? "focused"
                          : ""}"
                        data-camera-id=${cam.camera_id}
                        style="min-height: ${laneMinHeight}px"
                      >
                        ${showLaneBadge
                          ? html`
                              <div class="lane-label">
                                <span
                                  class="lane-dot ${cam.is_connected ? "" : "offline"}"
                                ></span>
                                <span>${cam.name}</span>
                              </div>
                            `
                          : nothing}

                        ${this.dataMode === "enhanced" && cam.is_recording
                          ? html`<div
                              class="recording-bar"
                              style="width: ${futureLeftPct.toFixed(2)}%"
                            ></div>`
                          : nothing}

                        <div class="track-stack">
                          ${tracks.map((track) => {
                            const meta =
                              DETECTION_META[track.type] ?? DETECTION_META.motion;
                            const trackHeight = track.hasIcons
                              ? compactTracks
                                ? 14
                                : 16
                              : compactTracks
                                ? 5
                                : 7;

                            return html`
                              <div
                                class="detection-track"
                                style="height: ${trackHeight}px"
                                data-track-type=${track.type}
                              >
                                ${track.segments.map((seg) => {
                                  const isActive =
                                    seg.event.id === this.activeEventId;
                                  return html`
                                    <div
                                      class="event-bar ${isActive ? "active" : ""}"
                                      data-event-id=${seg.event.id}
                                      style="left: ${seg.leftPct.toFixed(
                                        3
                                      )}%; width: max(3px, ${seg.widthPct.toFixed(
                                        3
                                      )}%); background: ${meta.color}; --bar-color: ${meta.color};"
                                      @mousemove=${(e: MouseEvent) =>
                                        this.handleEventHover(e, seg.event)}
                                      @mouseleave=${(e: MouseEvent) =>
                                        this.handleEventHover(e, null)}
                                    >
                                      ${seg.showIcon
                                        ? html`
                                            <svg
                                              viewBox="0 0 24 24"
                                              aria-hidden="true"
                                            >
                                              <path d=${meta.iconPath}></path>
                                            </svg>
                                          `
                                        : nothing}
                                    </div>
                                  `;
                                })}
                              </div>
                            `;
                          })}
                        </div>
                      </div>
                    `;
                  })}

                  ${futureLeftPct < 100
                    ? html`<div
                        class="future-shade"
                        style="left: ${futureLeftPct.toFixed(3)}%"
                      ></div>`
                    : nothing}

                  ${nowRatio >= 0 && nowRatio <= 1
                    ? html`<div
                        class="now-marker"
                        style="left: ${(nowRatio * 100).toFixed(3)}%"
                      ></div>`
                    : nothing}
                </div>

                <div class="center-needle">
                  <div class="center-needle-cap"></div>
                </div>
              </div>
            `
          : nothing}
      </div>

      ${!this.collapsed && this.hoveredEvent
        ? this.renderHoverTooltip(this.hoveredEvent)
        : nothing}
    `;
  }

  private renderHoverTooltip(ev: TimelineEvent) {
    const tokens = getEventTokens(ev);
    return html`
      <div class="tooltip" style="left:${this.hoverX}px; top:${this.hoverY}px;">
        ${ev.thumbnail_url && !this.hoverThumbFailed
          ? html`
              <img
                src=${ev.thumbnail_url}
                alt="Event preview"
                @error=${() => {
                  this.hoverThumbFailed = true;
                }}
              />
            `
          : nothing}
        <div class="tooltip-body">
          <strong>${formatTimeFull(ev.start)}</strong>
          <span>Duration: ${formatDuration(ev.end - ev.start)}</span>
          <div class="tooltip-badges">
            ${tokens.map((t) => {
              const meta = DETECTION_META[t] ?? DETECTION_META.motion;
              return html`
                <span class="tooltip-badge" style="background:${meta.color}">
                  ${meta.label}
                </span>
              `;
            })}
          </div>
        </div>
      </div>
    `;
  }
}
