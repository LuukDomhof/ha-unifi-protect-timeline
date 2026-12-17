import { LitElement, css, html, nothing } from "lit";
import { customElement, property, query, state } from "lit/decorators.js";
import { DETECTION_META, MAX_WINDOW_MS, MIN_WINDOW_MS } from "../constants";
import type {
  DataMode,
  FilterValue,
  ProtectCamera,
  TimelineEvent,
  ViewMode,
} from "../types";
import { filterEvents, getEventPrimaryType, getEventTokens } from "../utils/events";
import {
  formatDuration,
  formatTimeFull,
  generateTicks,
  ratioToTime,
  timeToRatio,
} from "../utils/time";

@customElement("upt-timeline-canvas")
export class UptTimelineCanvas extends LitElement {
  @property({ attribute: false }) cameras: ProtectCamera[] = [];
  @property({ type: String }) activeCameraId = "";
  @property({ type: String }) mode: ViewMode = "single";
  @property({ attribute: false }) events: TimelineEvent[] = [];
  @property({ attribute: false }) activeFilters: FilterValue[] = ["all"];
  @property({ type: Number }) viewStart = Date.now() - 3600_000;
  @property({ type: Number }) viewEnd = Date.now();
  @property({ type: Number }) playheadMs = Date.now();
  @property({ type: Number }) nowMs = Date.now();
  @property({ type: Boolean }) isLive = true;
  @property({ type: Number }) heightPx = 150;
  @property({ type: String }) dataMode: DataMode = "enhanced";

  @state() private hoveredEvent: TimelineEvent | null = null;
  @state() private hoverX = 0;
  @state() private hoverY = 0;
  @state() private hoverThumbFailed = false;
  @state() private canvasWidth = 800;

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
      touch-action: none;
    }

    .timeline-wrapper {
      position: relative;
      background: var(--upt-surface, rgba(127, 127, 127, 0.08));
      border-top: 1px solid var(--upt-divider, rgba(127, 127, 127, 0.2));
      border-bottom: 1px solid var(--upt-divider, rgba(127, 127, 127, 0.2));
      display: flex;
      flex-direction: column;
    }

    .axis-row {
      position: relative;
      height: 26px;
      border-bottom: 1px solid var(--upt-divider, rgba(127, 127, 127, 0.2));
      overflow: hidden;
      font-size: 11px;
      color: var(--upt-text-muted, #6b7280);
    }

    .tick {
      position: absolute;
      top: 0;
      bottom: 0;
      border-left: 1px solid var(--upt-divider, rgba(127, 127, 127, 0.2));
      pointer-events: none;
    }

    .tick.major {
      border-left-color: rgba(127, 127, 127, 0.45);
    }

    .tick-label {
      position: absolute;
      top: 4px;
      left: 4px;
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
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
      min-height: 54px;
      border-bottom: 1px solid var(--upt-divider, rgba(127, 127, 127, 0.14));
      display: flex;
      align-items: center;
    }

    .lane:last-child {
      border-bottom: none;
    }

    .lane.focused {
      background: rgba(3, 169, 244, 0.05);
    }

    .lane-label {
      position: absolute;
      left: 8px;
      top: 6px;
      z-index: 2;
      font-size: 11px;
      font-weight: 600;
      padding: 2px 7px;
      border-radius: 4px;
      background: var(--upt-bg, #ffffff);
      border: 1px solid var(--upt-divider, rgba(127, 127, 127, 0.2));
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
      background: #10b981;
    }

    .lane-dot.offline {
      background: #ef4444;
    }

    .recording-bar {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 8px;
      height: 4px;
      background: rgba(3, 169, 244, 0.25);
      pointer-events: none;
    }

    .event-marker {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      height: 24px;
      min-width: 18px;
      border-radius: 6px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0 3px;
      box-sizing: border-box;
      color: #ffffff;
      cursor: pointer;
      z-index: 1;
      opacity: 0.92;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);
      transition: transform 0.1s ease, opacity 0.1s ease;
    }

    .event-marker:hover {
      transform: translateY(-50%) scale(1.08);
      opacity: 1;
      z-index: 4;
    }

    .event-marker svg {
      width: 14px;
      height: 14px;
      fill: currentColor;
      flex-shrink: 0;
    }

    .now-marker {
      position: absolute;
      top: 0;
      bottom: 0;
      width: 2px;
      background: #ef4444;
      z-index: 3;
      pointer-events: none;
    }

    .now-tag {
      position: absolute;
      top: 2px;
      right: 4px;
      background: #ef4444;
      color: #ffffff;
      font-size: 9px;
      font-weight: 700;
      padding: 1px 4px;
      border-radius: 3px;
      letter-spacing: 0.04em;
    }

    .playhead {
      position: absolute;
      top: 0;
      bottom: 0;
      width: 2px;
      background: var(--upt-primary, #03a9f4);
      z-index: 4;
      pointer-events: none;
    }

    .playhead-knob {
      position: absolute;
      top: 0;
      left: -5px;
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: var(--upt-primary, #03a9f4);
      border: 2px solid #ffffff;
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);
    }

    .tooltip {
      position: fixed;
      z-index: 50;
      width: 230px;
      background: var(--upt-bg, #1e293b);
      color: var(--upt-text, #f8fafc);
      border: 1px solid var(--upt-divider, rgba(127, 127, 127, 0.3));
      border-radius: 10px;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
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
      padding: 2px 6px;
      border-radius: 999px;
      color: #fff;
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
      this.canvasWidth = this.lanesEl.clientWidth || 800;
    }
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.resizeObserver?.disconnect();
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
    const rect = this.lanesEl?.getBoundingClientRect();
    const ratio = rect && rect.width > 0 ? (e.clientX - rect.left) / rect.width : 0.5;
    const currentSpan = this.viewEnd - this.viewStart;
    const factor = e.deltaY > 0 ? 1.25 : 0.8;
    const targetSpan = Math.max(
      MIN_WINDOW_MS,
      Math.min(MAX_WINDOW_MS, currentSpan * factor)
    );
    this.dispatchEvent(
      new CustomEvent("zoom-change", {
        detail: { targetSpanMs: targetSpan, anchorRatio: ratio },
        bubbles: true,
        composed: true,
      })
    );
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
    this.dragStartTime = this.playheadMs;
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
      this.dispatchEvent(
        new CustomEvent("zoom-change", {
          detail: { targetSpanMs: targetSpan, anchorRatio: 0.5 },
          bubbles: true,
          composed: true,
        })
      );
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
    // Dragging mouse right pans backward in time (Protecht-style scrubber feel)
    // OR moves playhead smoothly depending on scrub interaction:
    const deltaMs = -(dx / width) * span;
    const nextPlayhead = Math.min(this.nowMs, Math.max(0, this.dragStartTime + deltaMs));
    this.dispatchEvent(
      new CustomEvent("scrub-move", {
        detail: { playheadMs: Math.round(nextPlayhead), panDeltaMs: deltaMs },
        bubbles: true,
        composed: true,
      })
    );
  }

  private handlePointerUp(e: PointerEvent, laneCameraId?: string): void {
    this.activePointers.delete(e.pointerId);
    if (!this.isDragging) return;
    this.isDragging = false;

    if (this.didMove) {
      this.dispatchEvent(
        new CustomEvent("scrub-end", {
          detail: { playheadMs: this.playheadMs },
          bubbles: true,
          composed: true,
        })
      );
      return;
    }

    if (!this.lanesEl) return;
    const rect = this.lanesEl.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const clickedMs = Math.min(
      this.nowMs,
      ratioToTime(ratio, this.viewStart, this.viewEnd)
    );
    this.dispatchEvent(
      new CustomEvent("seek-time", {
        detail: { playheadMs: clickedMs, cameraId: laneCameraId },
        bubbles: true,
        composed: true,
      })
    );
  }

  private handleEventClick(e: Event, ev: TimelineEvent): void {
    e.stopPropagation();
    this.dispatchEvent(
      new CustomEvent("select-event", {
        detail: { event: ev },
        bubbles: true,
        composed: true,
      })
    );
  }

  private handleEventHover(e: MouseEvent, ev: TimelineEvent | null): void {
    this.hoveredEvent = ev;
    this.hoverThumbFailed = false;
    this.hoverX = Math.min(window.innerWidth - 245, Math.max(12, e.clientX - 115));
    this.hoverY = Math.max(12, e.clientY - 190);
  }

  protected render() {
    const lanes = this.getDisplayedCameras();
    const ticks = generateTicks(this.viewStart, this.viewEnd, this.canvasWidth);
    const filteredEvents = filterEvents(this.events, this.activeFilters);
    const span = Math.max(1, this.viewEnd - this.viewStart);
    const nowRatio = timeToRatio(this.nowMs, this.viewStart, this.viewEnd);
    const playheadRatio = timeToRatio(
      this.isLive ? this.nowMs : this.playheadMs,
      this.viewStart,
      this.viewEnd
    );

    const laneMinHeight =
      lanes.length > 1
        ? Math.max(48, Math.floor(this.heightPx / lanes.length))
        : Math.max(64, this.heightPx - 26);

    return html`
      <div class="timeline-wrapper">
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
            return html`
              <div
                class="lane ${cam.camera_id === this.activeCameraId ? "focused" : ""}"
                style="min-height: ${laneMinHeight}px"
                @pointerup=${(e: PointerEvent) =>
                  this.handlePointerUp(e, cam.camera_id)}
              >
                <div class="lane-label">
                  <span
                    class="lane-dot ${cam.is_connected ? "" : "offline"}"
                  ></span>
                  <span>${cam.name}</span>
                </div>

                ${this.dataMode === "enhanced" && cam.is_recording
                  ? html`<div
                      class="recording-bar"
                      style="right: ${Math.max(0, (1 - nowRatio) * 100).toFixed(2)}%"
                    ></div>`
                  : nothing}

                ${camEvents.map((ev) => {
                  const leftPct = Math.max(
                    0,
                    timeToRatio(ev.start, this.viewStart, this.viewEnd) * 100
                  );
                  const widthPct = Math.max(
                    0.4,
                    ((Math.min(ev.end, this.viewEnd) - Math.max(ev.start, this.viewStart)) /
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

          ${nowRatio >= 0 && nowRatio <= 1
            ? html`
                <div
                  class="now-marker"
                  style="left: ${(nowRatio * 100).toFixed(3)}%"
                >
                  <span class="now-tag">NOW</span>
                </div>
              `
            : nothing}

          ${playheadRatio >= 0 && playheadRatio <= 1
            ? html`
                <div
                  class="playhead"
                  style="left: ${(playheadRatio * 100).toFixed(3)}%"
                >
                  <div class="playhead-knob"></div>
                </div>
              `
            : nothing}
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
