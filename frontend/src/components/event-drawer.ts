import { LitElement, css, html, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import { DETECTION_META } from "../constants";
import type { ProtectCamera, TimelineEvent } from "../types";
import { getEventPrimaryType, getEventTokens } from "../utils/events";
import { formatDuration, formatTimeShort } from "../utils/time";

@customElement("upt-event-drawer")
export class UptEventDrawer extends LitElement {
  @property({ type: Boolean }) open = false;
  @property({ attribute: false }) events: TimelineEvent[] = [];
  @property({ attribute: false }) cameras: ProtectCamera[] = [];
  @property({ type: Boolean }) showCameraName = false;

  static styles = css`
    :host {
      display: block;
    }

    .drawer {
      border-top: 1px solid var(--upt-divider, rgba(127, 127, 127, 0.2));
      max-height: 240px;
      overflow-y: auto;
      background: var(--upt-surface, rgba(127, 127, 127, 0.05));
    }

    .empty {
      padding: 16px;
      text-align: center;
      color: var(--upt-text-muted, #6b7280);
      font-size: 12px;
    }

    .event-row {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 8px 12px;
      border-bottom: 1px solid var(--upt-divider, rgba(127, 127, 127, 0.14));
      cursor: pointer;
      width: 100%;
      background: transparent;
      border-left: none;
      border-right: none;
      border-top: none;
      text-align: left;
    }

    .event-row:hover {
      background: var(--upt-surface-strong, rgba(127, 127, 127, 0.12));
    }

    .thumb {
      width: 64px;
      height: 36px;
      border-radius: 6px;
      object-fit: cover;
      background: #0f172a;
      flex-shrink: 0;
    }

    .thumb-placeholder {
      width: 64px;
      height: 36px;
      border-radius: 6px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #fff;
      flex-shrink: 0;
    }

    .thumb-placeholder svg {
      width: 18px;
      height: 18px;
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
    }

    .sub-line {
      font-size: 11px;
      color: var(--upt-text-muted, #6b7280);
      font-variant-numeric: tabular-nums;
    }

    .score {
      font-size: 11px;
      font-weight: 600;
      color: var(--upt-text-muted, #6b7280);
    }
  `;

  protected render() {
    if (!this.open) return nothing;
    if (this.events.length === 0) {
      return html`
        <div class="drawer">
          <div class="empty">No events match the active filters in this window.</div>
        </div>
      `;
    }

    const camMap = new Map(this.cameras.map((c) => [c.camera_id, c.name]));
    const ordered = [...this.events].reverse();

    return html`
      <div class="drawer">
        ${ordered.map((ev) => {
          const primary = getEventPrimaryType(ev);
          const meta = DETECTION_META[primary] ?? DETECTION_META.motion;
          const labels = getEventTokens(ev)
            .map((t) => DETECTION_META[t]?.label ?? t)
            .join(", ");
          const camName = camMap.get(ev.camera_id) ?? ev.camera_id;

          return html`
            <button
              class="event-row"
              @click=${() =>
                this.dispatchEvent(
                  new CustomEvent("select-event", {
                    detail: { event: ev },
                    bubbles: true,
                    composed: true,
                  })
                )}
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
                      <svg viewBox="0 0 24 24">
                        <path d=${meta.iconPath}></path>
                      </svg>
                    </div>
                  `}

              <div class="meta">
                <div class="title-line">
                  <span>${labels}</span>
                  ${this.showCameraName
                    ? html`<span class="sub-line">• ${camName}</span>`
                    : nothing}
                </div>
                <div class="sub-line">
                  ${formatTimeShort(ev.start)} (${formatDuration(ev.end - ev.start)})
                </div>
              </div>

              ${ev.score !== null
                ? html`<span class="score">${ev.score}%</span>`
                : nothing}
            </button>
          `;
        })}
      </div>
    `;
  }
}
