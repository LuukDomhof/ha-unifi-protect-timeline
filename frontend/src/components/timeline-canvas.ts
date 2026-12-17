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
import { filterEvents, getEventPrimaryType, getEventTokens } from "../utils/events";
import {
  formatCenterTimestamp,
  formatDuration,
  formatTimeFull,
  generateTicks,
  parseLocalDateTimeInputs,
  ratioToTime,
  timeToRatio,
  toLocalDateInputValue,
  toLocalTimeInputValue,
} from "../utils/time";

@customElement("upt-timeline-canvas")
export class UptTimelineCanvas extends LitElement {
  @property({ attribute: false }) cameras: ProtectCamera[] = [];
  @property({ type: String }) activeCameraId = "";
  @property({ type: String }) mode: ViewMode = "single";
  @property({ attribute: false }) events: TimelineEvent[] = [];
  @property({ attribute: false }) activeFilters: FilterValue[] = ["all"];
  @property({ type: Number }) viewStart = Date.now() - 1800_000;
  @property({ type: Number }) viewEnd = Date.now() + 1800_000;
  @property({ type: Number }) playheadMs = Date.now();
  @property({ type: Number }) nowMs = Date.now();
  @property({ type: Boolean }) isLive = true;
  @property({ type: String }) activeZoom: ZoomPreset | null = "1h";
  @property({ type: Number }) heightPx = 150;
  @property({ type: String }) dataMode: DataMode = "enhanced";

  @state() private hoveredEvent: TimelineEvent | null = null;
  @state() private hoverX = 0;
  @state() private hoverY = 0;
  @state() private hoverThumbFailed = false;
  @state() private canvasWidth = 360;
  @state() private zoomMenuOpen = false;
  @state() private jumpSheetOpen = false;

  @query(".lanes-area") private lanesEl?: HTMLElement;

  private activePointers = new Map<number, { x: number; y: number }>();
  private dragStartX = 0;
  private dragStartTime = 0;
  private isDragging = false;
  private didMove = false;
  private pinchStartDist = 0;
  private pinchStartSpan = 0;
  private resizeObserver?: ResizeObserver;

  static styles = css`
    :host {
      display: block;
      position: relative;
      user-select: none;
    }

    .scrubber-section {
      padding: 10px 12px 6px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      background: var(--upt-bg, #ffffff);
    }

    .scrubber-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      position: relative;
    }

    .header-left,
    .header-right {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-shrink: 0;
    }

    .header-pill-btn {
      min-height: 38px;
      min-width: 38px;
      padding: 0 10px;
      border-radius: 10px;
      border: none;
      background: var(--upt-surface, rgba(127, 127, 127, 0.08));
      color: var(--upt-text, inherit);
      font-size: 13px;
      font-weight: 500;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 4px;
      transition: background 0.15s ease;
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
      min-height: 34px;
      padding: 0 12px;
      border-radius: 999px;
      background: var(--upt-primary-soft, rgba(3, 169, 244, 0.16));
      color: var(--upt-primary, #03a9f4);
      font-size: 12px;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 100%;
    }

    .live-jump-chip {
      min-height: 34px;
      padding: 0 10px;
      border-radius: 999px;
      border: none;
      background: var(--upt-danger-soft, rgba(239, 68, 68, 0.16));
      color: var(--upt-danger, #ef4444);
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.03em;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      flex-shrink: 0;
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
    }

    .lanes-area:active {
      cursor: grabbing;
    }

    .lane {
      position: relative;
      min-height: 58px;
      border-bottom: 1px solid var(--upt-divider, rgba(127, 127, 127, 0.12));
      display: flex;
      align-items: center;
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
      top: 6px;
      z-index: 2;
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
      bottom: 8px;
      height: 5px;
      border-radius: 0 999px 999px 0;
      background: color-mix(in srgb, var(--upt-primary, #03a9f4) 42%, transparent);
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

    .event-marker {
      position: absolute;
      top: 50%;
      transform: translateY(-56%);
      height: 26px;
      min-width: 24px;
      border-radius: 999px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0 5px;
      box-sizing: border-box;
      color: #ffffff;
      cursor: pointer;
      z-index: 2;
      opacity: 0.94;
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.25);
      transition: transform 0.12s ease, opacity 0.12s ease;
    }

    .event-marker:hover {
      transform: translateY(-56%) scale(1.08);
      opacity: 1;
      z-index: 4;
    }

    .event-marker svg {
      width: 14px;
      height: 14px;
      fill: currentColor;
      flex-shrink: 0;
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

  connectedCallback(): void {
    super.connectedCallback();
    this.resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        if (entry.contentRect.width > 0) {
          this.canvasWidth = entry.contentRect.width;
        }
      }
    });
  }

  firstUpdated(): void {
    if (this.lanesEl && this.resizeObserver) {
      this.resizeObserver.observe(this.lanesEl);
      this.canvasWidth = this.lanesEl.clientWidth || 360;
    }
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.resizeObserver?.disconnect();
  }

  private emit(name: string, detail?: unknown): void {
    this.dispatchEvent(
      new CustomEvent(name, { detail, bubbles: true, composed: true })
    );
  }

  private getDisplayedCameras(): ProtectCamera[] {
    if (this.mode === "multi" && this.cameras.length > 0) {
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
    if (e.button !== 0 && e.pointerType === "mouse") return;
    this.lanesEl?.setPointerCapture(e.pointerId);
    this.activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (this.activePointers.size === 2) {
      const pts = Array.from(this.activePointers.values());
      this.pinchStartDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      this.pinchStartSpan = this.viewEnd - this.viewStart;
      this.isDragging = false;
      return;
    }

    this.isDragging = true;
    this.didMove = false;
    this.dragStartX = e.clientX;
    this.dragStartTime = this.isLive ? this.nowMs : this.playheadMs;
  }

  private handlePointerMove(e: PointerEvent): void {
    if (this.activePointers.has(e.pointerId)) {
      this.activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    }

    if (this.activePointers.size === 2 && this.pinchStartDist > 10) {
      const pts = Array.from(this.activePointers.values());
      const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      const scale = this.pinchStartDist / Math.max(10, dist);
      const targetSpan = Math.max(
        MIN_WINDOW_MS,
        Math.min(MAX_WINDOW_MS, this.pinchStartSpan * scale)
      );
      this.emit("zoom-change", { targetSpanMs: targetSpan, anchorRatio: 0.5 });
      return;
    }

    if (!this.isDragging || !this.lanesEl) return;
    const dx = e.clientX - this.dragStartX;
    if (Math.abs(dx) > 4) {
      this.didMove = true;
    }
    if (!this.didMove) return;

    const width = Math.max(100, this.lanesEl.clientWidth);
    const span = this.viewEnd - this.viewStart;
    // Direct-manipulation tape physics: dragging right glides earlier footage under the center needle.
    const deltaMs = -(dx / width) * span;
    const nextPlayhead = Math.min(this.nowMs, Math.max(0, this.dragStartTime + deltaMs));
    this.emit("scrub-move", { playheadMs: Math.round(nextPlayhead), panDeltaMs: deltaMs });
  }

  private handlePointerUp(e: PointerEvent, laneCameraId?: string): void {
    this.activePointers.delete(e.pointerId);
    if (!this.isDragging) return;
    this.isDragging = false;

    if (this.didMove) {
      this.emit("scrub-end", { playheadMs: this.playheadMs });
      return;
    }

    if (!this.lanesEl) return;
    const rect = this.lanesEl.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const clickedMs = Math.min(
      this.nowMs,
      Math.max(0, ratioToTime(ratio, this.viewStart, this.viewEnd))
    );
    this.emit("seek-time", { playheadMs: clickedMs, cameraId: laneCameraId });
  }

  private handleEventClick(e: Event, ev: TimelineEvent): void {
    e.stopPropagation();
    this.emit("select-event", { event: ev });
  }

  private handleEventHover(e: MouseEvent, ev: TimelineEvent | null): void {
    if ("ontouchstart" in window && ev !== null) return;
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

  protected render() {
    const lanes = this.getDisplayedCameras();
    const ticks = generateTicks(this.viewStart, this.viewEnd, this.canvasWidth);
    const filteredEvents = filterEvents(this.events, this.activeFilters);
    const span = Math.max(1, this.viewEnd - this.viewStart);
    const nowRatio = timeToRatio(this.nowMs, this.viewStart, this.viewEnd);
    const focusMs = this.isLive ? this.nowMs : this.playheadMs;

    const laneMinHeight =
      lanes.length > 1
        ? Math.max(52, Math.floor(this.heightPx / lanes.length))
        : Math.max(60, Math.min(84, this.heightPx - 64));

    const futureLeftPct = Math.max(0, Math.min(100, nowRatio * 100));
    const dateVal = toLocalDateInputValue(focusMs);
    const timeVal = toLocalTimeInputValue(focusMs);

    return html`
      <div class="scrubber-section">
        <div class="scrubber-header">
          <div class="header-left">
            <button
              type="button"
              class="header-pill-btn ${this.zoomMenuOpen ? "active" : ""}"
              aria-expanded=${String(this.zoomMenuOpen)}
              aria-label="Timeline zoom range"
              @click=${() => {
                this.zoomMenuOpen = !this.zoomMenuOpen;
                if (this.zoomMenuOpen) this.jumpSheetOpen = false;
              }}
            >
              <span>${this.activeZoom ?? "Zoom"}</span>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d=${UI_ICONS.chevronDown}></path>
              </svg>
            </button>
          </div>

          <div class="timestamp-pill" title=${formatTimeFull(focusMs)}>
            ${formatCenterTimestamp(focusMs, this.nowMs)}
          </div>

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
            <button
              type="button"
              class="header-pill-btn ${this.jumpSheetOpen ? "active" : ""}"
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
          </div>
        </div>

        ${this.zoomMenuOpen
          ? html`
              <div class="inline-sheet">
                <div class="sheet-row">
                  <button
                    type="button"
                    class="sheet-btn"
                    aria-label="Zoom out"
                    @click=${() => this.emit("step-zoom", { direction: "out" })}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d=${UI_ICONS.zoomOut}></path>
                    </svg>
                  </button>
                  ${ZOOM_ORDER.map(
                    (preset) => html`
                      <button
                        type="button"
                        class="sheet-btn ${this.activeZoom === preset ? "active" : ""}"
                        @click=${() => {
                          this.emit("select-zoom", { preset });
                          this.zoomMenuOpen = false;
                        }}
                      >
                        ${preset}
                      </button>
                    `
                  )}
                  <button
                    type="button"
                    class="sheet-btn"
                    aria-label="Zoom in"
                    @click=${() => this.emit("step-zoom", { direction: "in" })}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d=${UI_ICONS.zoomIn}></path>
                    </svg>
                  </button>
                </div>
              </div>
            `
          : nothing}

        ${this.jumpSheetOpen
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
            class="lanes-area"
            style="max-height: ${Math.max(120, this.heightPx)}px"
            @wheel=${this.handleWheel}
            @pointerdown=${this.handlePointerDown}
            @pointermove=${this.handlePointerMove}
            @pointercancel=${() => {
              this.isDragging = false;
              this.activePointers.clear();
            }}
          >
            ${lanes.map((cam) => {
              const camEvents = filteredEvents.filter(
                (ev) => ev.camera_id === cam.camera_id || ev.entity_id === cam.entity_id
              );
              const showLaneBadge = lanes.length > 1;
              return html`
                <div
                  class="lane ${cam.camera_id === this.activeCameraId && lanes.length > 1
                    ? "focused"
                    : ""}"
                  style="min-height: ${laneMinHeight}px"
                  @pointerup=${(e: PointerEvent) =>
                    this.handlePointerUp(e, cam.camera_id)}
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

                  ${camEvents.map((ev) => {
                    const leftPct = Math.max(
                      0,
                      timeToRatio(ev.start, this.viewStart, this.viewEnd) * 100
                    );
                    const widthPct = Math.max(
                      0.5,
                      ((Math.min(ev.end, this.viewEnd) -
                        Math.max(ev.start, this.viewStart)) /
                        span) *
                        100
                    );
                    if (leftPct > 100 || leftPct + widthPct < 0) return nothing;

                    const primary = getEventPrimaryType(ev);
                    const meta = DETECTION_META[primary] ?? DETECTION_META.motion;
                    return html`
                      <div
                        class="event-marker"
                        style="left: ${leftPct.toFixed(3)}%; width: ${widthPct.toFixed(
                          3
                        )}%; background: ${meta.color};"
                        @pointerdown=${(e: Event) => e.stopPropagation()}
                        @pointerup=${(e: Event) => e.stopPropagation()}
                        @click=${(e: Event) => this.handleEventClick(e, ev)}
                        @mousemove=${(e: MouseEvent) => this.handleEventHover(e, ev)}
                        @mouseleave=${(e: MouseEvent) => this.handleEventHover(e, null)}
                      >
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <path d=${meta.iconPath}></path>
                        </svg>
                      </div>
                    `;
                  })}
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
      </div>

      ${this.hoveredEvent ? this.renderHoverTooltip(this.hoveredEvent) : nothing}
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
