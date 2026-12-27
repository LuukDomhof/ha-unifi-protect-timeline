import { LitElement, css, html, nothing } from "lit";
import { customElement, property, query, state } from "lit/decorators.js";
import { DETECTION_META, UI_ICONS } from "../constants";
import type {
  DetectionType,
  GroupedTimelineEvent,
  ProtectCamera,
  TimelineEvent,
} from "../types";
import { getEventPrimaryType, getEventTokens } from "../utils/events";
import { formatDuration, formatTimeShort } from "../utils/time";

type DrawerEvent = TimelineEvent | GroupedTimelineEvent;

@customElement("upt-event-drawer")
export class UptEventDrawer extends LitElement {
  @property({ type: Boolean }) visible = true;
  @property({ type: Boolean }) listExpanded = false;
  @property({ attribute: false }) events: DrawerEvent[] = [];
  @property({ attribute: false }) cameras: ProtectCamera[] = [];
  @property({ type: Boolean }) showCameraName = false;
  @property({ type: String }) activeEventId: string | null = null;
  @property({ type: Boolean }) standalone = false;
  @property({ type: Boolean }) showHeader = true;
  @property({ type: String }) headerTitle = "Detections";
  @property({ type: Number }) maxHeightPx = 320;
  @property({ type: Number }) maxEvents = 0;

  @state() private canScrollLeft = false;
  @state() private canScrollRight = false;
  @state() private isDraggingStrip = false;

  @query(".filmstrip") private filmstripEl?: HTMLElement;

  private stripPointerId: number | null = null;
  private stripDragStartX = 0;
  private stripDragStartScrollLeft = 0;
  private stripDidDrag = false;
  private suppressNextClick = false;
  private resizeObserver?: ResizeObserver;
  private observedStripEl?: HTMLElement;

  static styles = css`
    :host {
      display: block;
    }

    button {
      font-family: inherit;
      color: var(--upt-text, inherit);
      cursor: pointer;
    }

    .detections-section {
      border-top: 1px solid var(--upt-divider, rgba(127, 127, 127, 0.14));
      background: var(--upt-bg, #ffffff);
      display: flex;
      flex-direction: column;
    }

    .detections-section.standalone {
      border-top: none;
    }

    .section-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 6px 12px 4px;
      gap: 8px;
      min-height: 40px;
      box-sizing: border-box;
    }

    .header-title {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 13px;
      font-weight: 600;
      color: var(--upt-text, inherit);
    }

    .count-badge {
      padding: 2px 8px;
      border-radius: 999px;
      background: var(--upt-surface, rgba(127, 127, 127, 0.1));
      color: var(--upt-text-muted, #6b7280);
      font-size: 11px;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
    }

    .mode-toggle-btn {
      min-height: 36px;
      padding: 0 10px;
      border-radius: 10px;
      border: none;
      background: transparent;
      color: var(--upt-text-muted, #6b7280);
      font-size: 12px;
      font-weight: 500;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      transition: background 0.15s ease, color 0.15s ease;
    }

    .mode-toggle-btn:hover {
      background: var(--upt-surface, rgba(127, 127, 127, 0.1));
      color: var(--upt-text, inherit);
    }

    .mode-toggle-btn svg {
      width: 18px;
      height: 18px;
      fill: currentColor;
    }

    .empty {
      padding: 12px 12px 16px;
      text-align: center;
      color: var(--upt-text-muted, #6b7280);
      font-size: 12px;
    }

    /* Horizontal swipeable / scrollable filmstrip */
    .filmstrip-wrap {
      position: relative;
      width: 100%;
    }

    .filmstrip {
      display: flex;
      gap: 10px;
      overflow-x: auto;
      overflow-y: hidden;
      padding: 4px 12px 12px;
      scroll-padding-inline: 12px;
      box-sizing: border-box;
      scroll-snap-type: x proximity;
      -webkit-overflow-scrolling: touch;
      scrollbar-width: none;
      user-select: none;
    }

    .filmstrip::-webkit-scrollbar {
      display: none;
    }

    @media (pointer: fine) {
      .filmstrip {
        cursor: grab;
        scrollbar-width: thin;
        scrollbar-color: rgba(127, 127, 127, 0.35) transparent;
        padding-bottom: 10px;
      }

      .filmstrip::-webkit-scrollbar {
        display: block;
        height: 6px;
      }

      .filmstrip::-webkit-scrollbar-track {
        background: transparent;
        margin: 0 12px;
      }

      .filmstrip::-webkit-scrollbar-thumb {
        background: rgba(127, 127, 127, 0.32);
        border-radius: 999px;
      }

      .filmstrip::-webkit-scrollbar-thumb:hover {
        background: rgba(127, 127, 127, 0.52);
      }
    }

    .filmstrip.dragging {
      cursor: grabbing;
      scroll-snap-type: none;
    }

    .strip-nav-btn {
      position: absolute;
      top: 50%;
      transform: translateY(-56%);
      z-index: 3;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      border: 1px solid var(--upt-divider, rgba(127, 127, 127, 0.25));
      background: color-mix(in srgb, var(--upt-bg, #1c1c1c) 90%, transparent);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      color: var(--upt-text, inherit);
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.28);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 0;
      opacity: 0.92;
      transition: opacity 0.15s ease, background 0.15s ease, transform 0.12s ease;
    }

    @media (hover: hover) and (pointer: fine) {
      .strip-nav-btn {
        display: inline-flex;
      }
    }

    .strip-nav-btn:hover {
      opacity: 1;
      background: var(--upt-bg, #1c1c1c);
      transform: translateY(-56%) scale(1.06);
    }

    .strip-nav-btn.prev {
      left: 6px;
    }

    .strip-nav-btn.next {
      right: 6px;
    }

    .strip-nav-btn svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
    }

    .strip-card {
      width: 134px;
      flex-shrink: 0;
      scroll-snap-align: start;
      border-radius: 12px;
      overflow: hidden;
      border: 1.5px solid var(--upt-divider, rgba(127, 127, 127, 0.16));
      background: var(--upt-surface, rgba(127, 127, 127, 0.06));
      padding: 0;
      text-align: left;
      display: flex;
      flex-direction: column;
      transition: border-color 0.15s ease, transform 0.1s ease;
    }

    .strip-card:hover {
      border-color: color-mix(in srgb, var(--upt-primary, #03a9f4) 55%, transparent);
    }

    .strip-card:active {
      transform: scale(0.97);
    }

    .strip-card.active {
      border-color: var(--upt-primary, #03a9f4);
      box-shadow: 0 0 0 1px var(--upt-primary, #03a9f4);
    }

    .strip-media {
      position: relative;
      width: 100%;
      height: 75px;
      background: #0f172a;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .strip-media img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      pointer-events: none;
    }

    .strip-fallback {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #ffffff;
      opacity: 0.9;
    }

    .strip-fallback svg {
      width: 24px;
      height: 24px;
      fill: currentColor;
    }

    .strip-tags-stack {
      position: absolute;
      top: 6px;
      left: 6px;
      right: 6px;
      display: flex;
      flex-wrap: wrap;
      align-items: flex-start;
      gap: 4px;
      pointer-events: none;
    }

    .strip-tag {
      padding: 2px 6px;
      border-radius: 999px;
      font-size: 10px;
      font-weight: 600;
      line-height: 1.3;
      color: #ffffff;
      display: inline-flex;
      align-items: center;
      gap: 3px;
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);
      max-width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      box-sizing: border-box;
    }

    .strip-tag.overflow {
      background: rgba(15, 23, 42, 0.78);
      border: 1px solid rgba(255, 255, 255, 0.2);
      backdrop-filter: blur(6px);
      -webkit-backdrop-filter: blur(6px);
    }

    .strip-tag svg {
      width: 11px;
      height: 11px;
      fill: currentColor;
      flex-shrink: 0;
    }

    .strip-info {
      padding: 7px 9px;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .strip-time-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 4px;
      font-size: 12px;
      font-variant-numeric: tabular-nums;
    }

    .strip-time {
      font-weight: 600;
      color: var(--upt-text, inherit);
    }

    .strip-dur {
      font-size: 11px;
      color: var(--upt-text-muted, #6b7280);
    }

    .strip-cam {
      font-size: 11px;
      color: var(--upt-text-muted, #6b7280);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    /* Expanded vertical HA list view */
    .list-drawer {
      max-height: 260px;
      overflow-y: auto;
      padding: 4px 12px 12px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .event-row {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 8px 10px;
      min-height: 56px;
      border-radius: 12px;
      border: 1px solid var(--upt-divider, rgba(127, 127, 127, 0.14));
      background: var(--upt-surface, rgba(127, 127, 127, 0.06));
      cursor: pointer;
      width: 100%;
      text-align: left;
      box-sizing: border-box;
      transition: background 0.15s ease, border-color 0.15s ease;
    }

    .event-row:hover {
      background: var(--upt-surface-hover, rgba(127, 127, 127, 0.12));
    }

    .event-row.active {
      border-color: var(--upt-primary, #03a9f4);
      background: var(--upt-primary-soft, rgba(3, 169, 244, 0.12));
    }

    .thumb {
      width: 72px;
      height: 42px;
      border-radius: 8px;
      object-fit: cover;
      background: #0f172a;
      flex-shrink: 0;
    }

    .thumb-placeholder {
      width: 72px;
      height: 42px;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #ffffff;
      flex-shrink: 0;
    }

    .thumb-placeholder svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
    }

    .meta {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .list-chips {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 4px;
      min-width: 0;
    }

    .list-chip {
      padding: 2px 7px;
      border-radius: 999px;
      font-size: 11px;
      font-weight: 600;
      line-height: 1.3;
      color: #ffffff;
      display: inline-flex;
      align-items: center;
      gap: 3px;
      white-space: nowrap;
      flex-shrink: 0;
    }

    .list-chip.overflow {
      background: var(--upt-surface-strong, rgba(127, 127, 127, 0.24));
      color: var(--upt-text, inherit);
    }

    .list-chip svg {
      width: 12px;
      height: 12px;
      fill: currentColor;
      flex-shrink: 0;
    }

    .sub-line {
      font-size: 11px;
      color: var(--upt-text-muted, #6b7280);
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }

    .score {
      font-size: 11px;
      font-weight: 600;
      padding: 2px 7px;
      border-radius: 999px;
      background: var(--upt-bg, #ffffff);
      color: var(--upt-text-muted, #6b7280);
      flex-shrink: 0;
    }

    @container (min-width: 560px) {
      .strip-card {
        width: 156px;
      }

      .strip-media {
        height: 88px;
      }
    }
  `;

  connectedCallback(): void {
    super.connectedCallback();
    this.resizeObserver = new ResizeObserver(() => {
      this.updateStripScrollButtons();
    });
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.resizeObserver?.disconnect();
    this.observedStripEl = undefined;
  }

  protected updated(): void {
    const el = this.filmstripEl;
    if (el !== this.observedStripEl) {
      if (this.observedStripEl && this.resizeObserver) {
        this.resizeObserver.unobserve(this.observedStripEl);
      }
      this.observedStripEl = el;
      if (el && this.resizeObserver) {
        this.resizeObserver.observe(el);
      }
    }
    this.updateStripScrollButtons();
  }

  private updateStripScrollButtons(): void {
    const el = this.filmstripEl;
    if (!el) {
      this.canScrollLeft = false;
      this.canScrollRight = false;
      return;
    }
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const nextLeft = el.scrollLeft > 2;
    const nextRight = maxScroll > 2 && el.scrollLeft < maxScroll - 2;
    if (nextLeft !== this.canScrollLeft) this.canScrollLeft = nextLeft;
    if (nextRight !== this.canScrollRight) this.canScrollRight = nextRight;
  }

  private scrollStripBy(direction: -1 | 1): void {
    const el = this.filmstripEl;
    if (!el) return;
    const step = Math.max(180, Math.round(el.clientWidth * 0.75));
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  }

  private handleStripWheel(e: WheelEvent): void {
    const el = this.filmstripEl;
    if (!el || el.scrollWidth <= el.clientWidth + 1) return;
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && e.deltaY !== 0) {
      e.preventDefault();
      el.scrollLeft += e.deltaY;
      this.updateStripScrollButtons();
    }
  }

  private handleStripPointerDown(e: PointerEvent): void {
    if (e.pointerType !== "mouse" || e.button !== 0 || !this.filmstripEl) return;
    if (this.filmstripEl.scrollWidth <= this.filmstripEl.clientWidth + 1) return;
    this.stripPointerId = e.pointerId;
    this.stripDragStartX = e.clientX;
    this.stripDragStartScrollLeft = this.filmstripEl.scrollLeft;
    this.stripDidDrag = false;
    this.suppressNextClick = false;
  }

  private handleStripPointerMove(e: PointerEvent): void {
    if (
      e.pointerType !== "mouse" ||
      this.stripPointerId !== e.pointerId ||
      !this.filmstripEl
    ) {
      return;
    }
    if (e.buttons === 0) {
      this.endStripDrag(e);
      return;
    }

    const dx = e.clientX - this.stripDragStartX;
    if (!this.stripDidDrag && Math.abs(dx) > 5) {
      this.stripDidDrag = true;
      this.isDraggingStrip = true;
      try {
        this.filmstripEl.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if capture is unavailable.
      }
    }

    if (this.stripDidDrag) {
      this.filmstripEl.scrollLeft = this.stripDragStartScrollLeft - dx;
      this.updateStripScrollButtons();
    }
  }

  private endStripDrag(e: PointerEvent): void {
    if (this.stripPointerId !== e.pointerId) return;
    try {
      if (this.filmstripEl?.hasPointerCapture(e.pointerId)) {
        this.filmstripEl.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore release errors.
    }
    if (this.stripDidDrag) {
      this.suppressNextClick = true;
    }
    this.stripPointerId = null;
    this.stripDidDrag = false;
    this.isDraggingStrip = false;
  }

  private handleStripLostPointerCapture(e: PointerEvent): void {
    if (e.target !== e.currentTarget) return;
    this.endStripDrag(e);
  }

  private handleStripCardClick(ev: TimelineEvent): void {
    if (this.suppressNextClick) {
      this.suppressNextClick = false;
      return;
    }
    this.emitSelect(ev);
  }

  private emitSelect(ev: TimelineEvent): void {
    this.dispatchEvent(
      new CustomEvent("select-event", {
        detail: { event: ev },
        bubbles: true,
        composed: true,
      })
    );
  }

  private emitToggleMode(): void {
    this.dispatchEvent(
      new CustomEvent("toggle-drawer", {
        bubbles: true,
        composed: true,
      })
    );
  }

  private formatShortClock(ms: number): string {
    const d = new Date(ms);
    return d.toLocaleTimeString(undefined, {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
  }

  private getDisplayTypes(ev: DrawerEvent): DetectionType[] {
    if ("merged_types" in ev && ev.merged_types.length > 0) {
      return ev.merged_types;
    }
    return getEventTokens(ev);
  }

  private isEventActive(ev: DrawerEvent): boolean {
    if (!this.activeEventId) return false;
    if (ev.id === this.activeEventId) return true;
    return (
      "member_event_ids" in ev &&
      ev.member_event_ids.includes(this.activeEventId)
    );
  }

  private renderStripChips(types: DetectionType[]) {
    // Strip thumbnails are compact: show up to 2 full chips (wrapping horizontally
    // or vertically as space permits), or the smartest chip + "+N" when 3+ types overlap.
    const visible = types.length <= 2 ? types : types.slice(0, 1);
    const overflow = types.length - visible.length;
    const allLabels = types
      .map((t) => DETECTION_META[t]?.label ?? t)
      .join(", ");

    return html`
      <div class="strip-tags-stack" title=${allLabels}>
        ${visible.map((t) => {
          const meta = DETECTION_META[t] ?? DETECTION_META.motion;
          return html`
            <span class="strip-tag" style="background:${meta.color}">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d=${meta.iconPath}></path>
              </svg>
              <span>${meta.label}</span>
            </span>
          `;
        })}
        ${overflow > 0
          ? html`<span class="strip-tag overflow">+${overflow}</span>`
          : nothing}
      </div>
    `;
  }

  private renderListChips(types: DetectionType[]) {
    const visible = types.length <= 3 ? types : types.slice(0, 2);
    const overflow = types.length - visible.length;
    const allLabels = types
      .map((t) => DETECTION_META[t]?.label ?? t)
      .join(", ");

    return html`
      <div class="list-chips" title=${allLabels}>
        ${visible.map((t) => {
          const meta = DETECTION_META[t] ?? DETECTION_META.motion;
          return html`
            <span class="list-chip" style="background:${meta.color}">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d=${meta.iconPath}></path>
              </svg>
              <span>${meta.label}</span>
            </span>
          `;
        })}
        ${overflow > 0
          ? html`<span class="list-chip overflow">+${overflow}</span>`
          : nothing}
      </div>
    `;
  }

  protected render() {
    if (!this.visible) return nothing;

    const camMap = new Map(this.cameras.map((c) => [c.camera_id, c.name]));
    const reversed = [...this.events].reverse();
    const ordered =
      this.maxEvents > 0 ? reversed.slice(0, this.maxEvents) : reversed;
    const listHeightStyle =
      this.maxHeightPx > 0
        ? `max-height: ${this.maxHeightPx}px;`
        : "max-height: none;";

    return html`
      <div class="detections-section ${this.standalone ? "standalone" : ""}">
        ${this.showHeader
          ? html`
              <div class="section-header">
                <div class="header-title">
                  <span>${this.headerTitle}</span>
                  <span class="count-badge">${ordered.length}</span>
                </div>

                <button
                  type="button"
                  class="mode-toggle-btn"
                  @click=${this.emitToggleMode}
                  aria-label=${this.listExpanded
                    ? "Switch to filmstrip view"
                    : "Switch to list view"}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      d=${this.listExpanded
                        ? UI_ICONS.viewCarousel
                        : UI_ICONS.formatList}
                    ></path>
                  </svg>
                  <span>${this.listExpanded ? "Strip" : "List"}</span>
                </button>
              </div>
            `
          : nothing}

        ${ordered.length === 0
          ? html`
              <div class="empty">
                No detections match the active filters in this window.
              </div>
            `
          : this.listExpanded
            ? html`
                <div class="list-drawer" style=${listHeightStyle}>
                  ${ordered.map((ev) => {
                    const types = this.getDisplayTypes(ev);
                    const primary = types[0] ?? getEventPrimaryType(ev);
                    const meta = DETECTION_META[primary] ?? DETECTION_META.motion;
                    const labels = types
                      .map((t) => DETECTION_META[t]?.label ?? t)
                      .join(", ");
                    const camName = camMap.get(ev.camera_id) ?? ev.camera_id;
                    const isActive = this.isEventActive(ev);

                    return html`
                      <button
                        type="button"
                        class="event-row ${isActive ? "active" : ""}"
                        @click=${() => this.emitSelect(ev)}
                      >
                        ${ev.thumbnail_url
                          ? html`
                              <img
                                class="thumb"
                                src=${ev.thumbnail_url}
                                alt=${labels}
                                loading="lazy"
                                @error=${(e: Event) => {
                                  (e.target as HTMLImageElement).style.display = "none";
                                }}
                              />
                            `
                          : html`
                              <div
                                class="thumb-placeholder"
                                style="background:${meta.color}"
                              >
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                  <path d=${meta.iconPath}></path>
                                </svg>
                              </div>
                            `}

                        <div class="meta">
                          ${this.renderListChips(types)}
                          <div class="sub-line">
                            ${formatTimeShort(ev.start)} •
                            ${formatDuration(ev.end - ev.start)}${this.showCameraName
                              ? ` • ${camName}`
                              : ""}
                          </div>
                        </div>

                        ${ev.score !== null
                          ? html`<span class="score">${ev.score}%</span>`
                          : nothing}
                      </button>
                    `;
                  })}
                </div>
              `
            : html`
                <div class="filmstrip-wrap">
                  ${this.canScrollLeft
                    ? html`
                        <button
                          type="button"
                          class="strip-nav-btn prev"
                          aria-label="Scroll detections left"
                          @click=${() => this.scrollStripBy(-1)}
                        >
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d=${UI_ICONS.chevronLeft}></path>
                          </svg>
                        </button>
                      `
                    : nothing}

                  <div
                    class="filmstrip ${this.isDraggingStrip ? "dragging" : ""}"
                    role="list"
                    aria-label="Recent detections"
                    @scroll=${this.updateStripScrollButtons}
                    @wheel=${this.handleStripWheel}
                    @pointerdown=${this.handleStripPointerDown}
                    @pointermove=${this.handleStripPointerMove}
                    @pointerup=${this.endStripDrag}
                    @pointercancel=${this.endStripDrag}
                    @lostpointercapture=${this.handleStripLostPointerCapture}
                  >
                    ${ordered.map((ev) => {
                      const types = this.getDisplayTypes(ev);
                      const primary = types[0] ?? getEventPrimaryType(ev);
                      const meta = DETECTION_META[primary] ?? DETECTION_META.motion;
                      const camName = camMap.get(ev.camera_id) ?? ev.camera_id;
                      const isActive = this.isEventActive(ev);

                      return html`
                        <button
                          type="button"
                          role="listitem"
                          class="strip-card ${isActive ? "active" : ""}"
                          @click=${() => this.handleStripCardClick(ev)}
                        >
                          <div class="strip-media">
                            ${ev.thumbnail_url
                              ? html`
                                  <img
                                    src=${ev.thumbnail_url}
                                    alt=${meta.label}
                                    loading="lazy"
                                    draggable="false"
                                    @error=${(e: Event) => {
                                      (e.target as HTMLImageElement).style.display = "none";
                                    }}
                                  />
                                `
                              : html`
                                  <div
                                    class="strip-fallback"
                                    style="background:${meta.color}"
                                  >
                                    <svg viewBox="0 0 24 24" aria-hidden="true">
                                      <path d=${meta.iconPath}></path>
                                    </svg>
                                  </div>
                                `}
                            ${this.renderStripChips(types)}
                          </div>

                          <div class="strip-info">
                            <div class="strip-time-row">
                              <span class="strip-time"
                                >${this.formatShortClock(ev.start)}</span
                              >
                              <span class="strip-dur"
                                >${formatDuration(ev.end - ev.start)}</span
                              >
                            </div>
                            ${this.showCameraName
                              ? html`<div class="strip-cam">${camName}</div>`
                              : nothing}
                          </div>
                        </button>
                      `;
                    })}
                  </div>

                  ${this.canScrollRight
                    ? html`
                        <button
                          type="button"
                          class="strip-nav-btn next"
                          aria-label="Scroll detections right"
                          @click=${() => this.scrollStripBy(1)}
                        >
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d=${UI_ICONS.chevronRight}></path>
                          </svg>
                        </button>
                      `
                    : nothing}
                </div>
              `}
      </div>
    `;
  }
}
