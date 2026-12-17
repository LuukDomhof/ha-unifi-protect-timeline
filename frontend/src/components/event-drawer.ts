import { LitElement, css, html, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import { DETECTION_META, UI_ICONS } from "../constants";
import type { ProtectCamera, TimelineEvent } from "../types";
import { getEventPrimaryType, getEventTokens } from "../utils/events";
import { formatDuration, formatTimeShort } from "../utils/time";

@customElement("upt-event-drawer")
export class UptEventDrawer extends LitElement {
  @property({ type: Boolean }) visible = true;
  @property({ type: Boolean }) listExpanded = false;
  @property({ attribute: false }) events: TimelineEvent[] = [];
  @property({ attribute: false }) cameras: ProtectCamera[] = [];
  @property({ type: Boolean }) showCameraName = false;
  @property({ type: String }) activeEventId: string | null = null;

  static styles = css`
    :host {
      display: block;
    }

    button {
      font-family: inherit;
      color: var(--upt-text, inherit);
    }

    .detections-section {
      border-top: 1px solid var(--upt-divider, rgba(127, 127, 127, 0.14));
      background: var(--upt-bg, #ffffff);
      display: flex;
      flex-direction: column;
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

    /* Horizontal swipeable filmstrip */
    .filmstrip {
      display: flex;
      gap: 10px;
      overflow-x: auto;
      padding: 4px 12px 12px;
      scroll-snap-type: x proximity;
      -webkit-overflow-scrolling: touch;
      scrollbar-width: none;
    }

    .filmstrip::-webkit-scrollbar {
      display: none;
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

    .strip-tag {
      position: absolute;
      top: 6px;
      left: 6px;
      padding: 2px 7px;
      border-radius: 999px;
      font-size: 10px;
      font-weight: 600;
      color: #ffffff;
      display: inline-flex;
      align-items: center;
      gap: 3px;
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);
      max-width: calc(100% - 12px);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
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
      gap: 2px;
    }

    .title-line {
      font-size: 13px;
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 6px;
      overflow: hidden;
    }

    .title-text {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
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

  protected render() {
    if (!this.visible) return nothing;

    const camMap = new Map(this.cameras.map((c) => [c.camera_id, c.name]));
    const ordered = [...this.events].reverse();

    return html`
      <div class="detections-section">
        <div class="section-header">
          <div class="header-title">
            <span>Detections</span>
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

        ${ordered.length === 0
          ? html`
              <div class="empty">
                No detections match the active filters in this window.
              </div>
            `
          : this.listExpanded
            ? html`
                <div class="list-drawer">
                  ${ordered.map((ev) => {
                    const primary = getEventPrimaryType(ev);
                    const meta = DETECTION_META[primary] ?? DETECTION_META.motion;
                    const labels = getEventTokens(ev)
                      .map((t) => DETECTION_META[t]?.label ?? t)
                      .join(", ");
                    const camName = camMap.get(ev.camera_id) ?? ev.camera_id;
                    const isActive = ev.id === this.activeEventId;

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
                          <div class="title-line">
                            <span class="title-text">${labels}</span>
                            ${this.showCameraName
                              ? html`<span class="sub-line">• ${camName}</span>`
                              : nothing}
                          </div>
                          <div class="sub-line">
                            ${formatTimeShort(ev.start)} •
                            ${formatDuration(ev.end - ev.start)}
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
                <div class="filmstrip" role="list" aria-label="Recent detections">
                  ${ordered.map((ev) => {
                    const primary = getEventPrimaryType(ev);
                    const meta = DETECTION_META[primary] ?? DETECTION_META.motion;
                    const camName = camMap.get(ev.camera_id) ?? ev.camera_id;
                    const isActive = ev.id === this.activeEventId;

                    return html`
                      <button
                        type="button"
                        role="listitem"
                        class="strip-card ${isActive ? "active" : ""}"
                        @click=${() => this.emitSelect(ev)}
                      >
                        <div class="strip-media">
                          ${ev.thumbnail_url
                            ? html`
                                <img
                                  src=${ev.thumbnail_url}
                                  alt=${meta.label}
                                  loading="lazy"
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
                          <span
                            class="strip-tag"
                            style="background:${meta.color}"
                          >
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                              <path d=${meta.iconPath}></path>
                            </svg>
                            <span>${meta.label}</span>
                          </span>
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
              `}
      </div>
    `;
  }
}
