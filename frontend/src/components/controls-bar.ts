import { LitElement, css, html, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import {
  DEFAULT_VISIBLE_FILTERS,
  DETECTION_META,
  UI_ICONS,
} from "../constants";
import type { DetectionType, FilterValue } from "../types";

@customElement("upt-controls-bar")
export class UptControlsBar extends LitElement {
  @property({ type: Boolean }) isLive = true;
  @property({ type: Boolean }) playing = true;
  @property({ attribute: false }) visibleFilters: DetectionType[] =
    DEFAULT_VISIBLE_FILTERS;
  @property({ attribute: false }) activeFilters: FilterValue[] = ["all"];
  @property({ type: Boolean }) showTransportDock = true;
  @property({ type: Boolean }) showFilterChips = true;

  static styles = css`
    :host {
      display: block;
    }

    .controls-root {
      padding: 6px 12px 10px;
      display: flex;
      flex-direction: column;
      gap: 10px;
      background: var(--upt-bg, #ffffff);
    }

    .transport-dock {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }

    .dock-btn {
      min-width: 44px;
      min-height: 44px;
      border-radius: var(--upt-control-radius, 12px);
      border: none;
      background: var(--upt-surface, rgba(127, 127, 127, 0.08));
      color: var(--upt-text, inherit);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      padding: 0 10px;
      font-size: 13px;
      font-weight: 600;
      box-sizing: border-box;
      transition: background 0.15s ease, transform 0.1s ease, opacity 0.15s ease;
    }

    .dock-btn:hover:not(:disabled) {
      background: var(--upt-surface-hover, rgba(127, 127, 127, 0.14));
    }

    .dock-btn:active:not(:disabled) {
      transform: scale(0.96);
    }

    .dock-btn:disabled {
      opacity: 0.38;
      cursor: not-allowed;
    }

    .dock-btn svg {
      width: 22px;
      height: 22px;
      fill: currentColor;
      flex-shrink: 0;
    }

    .dock-primary {
      flex: 1 1 auto;
      min-height: 44px;
      border-radius: 999px;
      background: var(--upt-primary, #03a9f4);
      color: var(--upt-primary-text, #ffffff);
      padding: 0 16px;
    }

    .dock-primary:hover:not(:disabled) {
      background: color-mix(in srgb, var(--upt-primary, #03a9f4) 88%, #000000);
    }

    .dock-primary.is-live {
      background: var(--upt-primary-soft, rgba(3, 169, 244, 0.16));
      color: var(--upt-primary, #03a9f4);
    }

    .dock-primary.is-live:hover:not(:disabled) {
      background: color-mix(in srgb, var(--upt-primary, #03a9f4) 24%, transparent);
    }

    .live-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--upt-live-red, #ef4444);
      animation: pulse 1.6s infinite;
    }

    @keyframes pulse {
      0%,
      100% {
        opacity: 1;
      }
      50% {
        opacity: 0.35;
      }
    }

    .filter-strip {
      display: flex;
      align-items: center;
      flex-wrap: nowrap;
      gap: 8px;
      overflow-x: auto;
      -webkit-overflow-scrolling: touch;
      scrollbar-width: none;
      padding-bottom: 2px;
    }

    .filter-strip::-webkit-scrollbar {
      display: none;
    }

    .chip {
      min-height: 38px;
      padding: 0 13px;
      border-radius: 999px;
      border: 1px solid transparent;
      background: var(--upt-surface, rgba(127, 127, 127, 0.08));
      color: var(--upt-text, inherit);
      font-size: 13px;
      font-weight: 500;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      white-space: nowrap;
      flex-shrink: 0;
      box-sizing: border-box;
      transition: background 0.15s ease, border-color 0.15s ease;
    }

    .chip:hover {
      background: var(--upt-surface-hover, rgba(127, 127, 127, 0.14));
    }

    .chip.active {
      border-color: var(--chip-color, var(--upt-primary, #03a9f4));
      background: color-mix(
        in srgb,
        var(--chip-color, var(--upt-primary, #03a9f4)) 16%,
        transparent
      );
      color: var(--upt-text, inherit);
      font-weight: 600;
    }

    .chip.all-active {
      border-color: var(--upt-primary, #03a9f4);
      background: var(--upt-primary-soft, rgba(3, 169, 244, 0.16));
      color: var(--upt-primary, #03a9f4);
      font-weight: 600;
    }

    .chip svg {
      width: 16px;
      height: 16px;
      fill: var(--chip-color, currentColor);
      flex-shrink: 0;
    }
  `;

  private emit(name: string, detail?: unknown): void {
    this.dispatchEvent(
      new CustomEvent(name, { detail, bubbles: true, composed: true })
    );
  }

  private toggleFilter(val: FilterValue): void {
    if (val === "all") {
      this.emit("filters-change", { filters: ["all"] });
      return;
    }

    const current = new Set(this.activeFilters.filter((f) => f !== "all"));
    if (current.has(val)) {
      current.delete(val);
    } else {
      current.add(val);
    }
    const next: FilterValue[] =
      current.size === 0 ? ["all"] : (Array.from(current) as FilterValue[]);
    this.emit("filters-change", { filters: next });
  }

  private handlePrimaryCenterClick(): void {
    if (this.isLive) {
      this.emit("skip-seconds", { deltaSeconds: -10 });
    } else {
      this.emit("toggle-play-pause");
    }
  }

  private handleFilterWheel(e: WheelEvent): void {
    const el = e.currentTarget as HTMLElement | null;
    if (!el || el.scrollWidth <= el.clientWidth + 1) return;
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && e.deltaY !== 0) {
      e.preventDefault();
      el.scrollLeft += e.deltaY;
    }
  }

  protected render() {
    if (!this.showTransportDock && !this.showFilterChips) {
      return nothing;
    }

    const isAllActive =
      this.activeFilters.length === 0 || this.activeFilters.includes("all");

    return html`
      <div class="controls-root">
        ${this.showTransportDock
          ? html`
              <div class="transport-dock" role="toolbar" aria-label="Playback controls">
                <button
                  type="button"
                  class="dock-btn"
                  @click=${() => this.emit("step-event", { direction: "prev" })}
                  title="Previous detection"
                  aria-label="Previous detection"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d=${UI_ICONS.skipPrevious}></path>
                  </svg>
                </button>

                <button
                  type="button"
                  class="dock-btn"
                  @click=${() => this.emit("skip-seconds", { deltaSeconds: -10 })}
                  title="Rewind 10 seconds"
                  aria-label="Rewind 10 seconds"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d=${UI_ICONS.rewind10}></path>
                  </svg>
                </button>

                <button
                  type="button"
                  class="dock-btn dock-primary ${this.isLive ? "is-live" : ""}"
                  @click=${this.handlePrimaryCenterClick}
                  title=${this.isLive
                    ? "Streaming Live (tap to instant-replay -10s)"
                    : this.playing
                      ? "Pause playback"
                      : "Resume playback"}
                  aria-label=${this.isLive
                    ? "Live streaming, tap to replay 10 seconds"
                    : this.playing
                      ? "Pause"
                      : "Play"}
                >
                  ${this.isLive
                    ? html`
                        <span class="live-dot"></span>
                        <span>LIVE</span>
                      `
                    : html`
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <path
                            d=${this.playing ? UI_ICONS.pause : UI_ICONS.play}
                          ></path>
                        </svg>
                        <span>${this.playing ? "Pause" : "Play"}</span>
                      `}
                </button>

                <button
                  type="button"
                  class="dock-btn"
                  ?disabled=${this.isLive}
                  @click=${() => this.emit("skip-seconds", { deltaSeconds: 10 })}
                  title="Forward 10 seconds"
                  aria-label="Forward 10 seconds"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d=${UI_ICONS.forward10}></path>
                  </svg>
                </button>

                <button
                  type="button"
                  class="dock-btn"
                  ?disabled=${this.isLive}
                  @click=${() => this.emit("step-event", { direction: "next" })}
                  title="Next detection"
                  aria-label="Next detection"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d=${UI_ICONS.skipNext}></path>
                  </svg>
                </button>
              </div>
            `
          : nothing}

        ${this.showFilterChips
          ? html`
              <div
                class="filter-strip"
                role="group"
                aria-label="Detection filters"
                @wheel=${this.handleFilterWheel}
              >
                <button
                  type="button"
                  class="chip ${isAllActive ? "all-active" : ""}"
                  aria-pressed=${String(isAllActive)}
                  @click=${() => this.toggleFilter("all")}
                >
                  All
                </button>
                ${this.visibleFilters.map((type) => {
                  const meta = DETECTION_META[type];
                  const active = !isAllActive && this.activeFilters.includes(type);
                  return html`
                    <button
                      type="button"
                      class="chip ${active ? "active" : ""}"
                      style="--chip-color: ${meta.color}"
                      aria-pressed=${String(active)}
                      @click=${() => this.toggleFilter(type)}
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d=${meta.iconPath}></path>
                      </svg>
                      <span>${meta.label}</span>
                    </button>
                  `;
                })}
              </div>
            `
          : nothing}
      </div>
    `;
  }
}
