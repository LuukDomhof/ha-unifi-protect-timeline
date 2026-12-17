import { LitElement, css, html, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import {
  DEFAULT_VISIBLE_FILTERS,
  DETECTION_META,
  ZOOM_ORDER,
} from "../constants";
import type {
  DetectionType,
  FilterValue,
  ProtectCamera,
  ViewMode,
  ZoomPreset,
} from "../types";
import {
  parseLocalDateTimeInputs,
  toLocalDateInputValue,
  toLocalTimeInputValue,
} from "../utils/time";

@customElement("upt-controls-bar")
export class UptControlsBar extends LitElement {
  @property({ attribute: false }) cameras: ProtectCamera[] = [];
  @property({ type: String }) activeCameraId = "";
  @property({ type: String }) mode: ViewMode = "single";
  @property({ type: String }) activeZoom: ZoomPreset | null = "1h";
  @property({ type: Number }) focusTimeMs = Date.now();
  @property({ attribute: false }) visibleFilters: DetectionType[] =
    DEFAULT_VISIBLE_FILTERS;
  @property({ attribute: false }) activeFilters: FilterValue[] = ["all"];
  @property({ type: Number }) filteredEventCount = 0;
  @property({ type: Boolean }) drawerOpen = false;

  static styles = css`
    :host {
      display: block;
    }

    .controls-root {
      padding: 10px 12px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      background: var(--upt-bg, #ffffff);
    }

    .row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }

    .group {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px;
    }

    .btn,
    select,
    input[type="date"],
    input[type="time"] {
      background: var(--upt-surface, rgba(127, 127, 127, 0.08));
      border: 1px solid var(--upt-divider, rgba(127, 127, 127, 0.25));
      color: var(--upt-text, inherit);
      border-radius: 8px;
      padding: 4px 8px;
      font-size: 12px;
      font-family: inherit;
      height: 28px;
      box-sizing: border-box;
    }

    .btn {
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }

    .btn:hover {
      background: var(--upt-surface-strong, rgba(127, 127, 127, 0.16));
    }

    .btn.active {
      background: var(--upt-primary, #03a9f4);
      border-color: var(--upt-primary, #03a9f4);
      color: #ffffff;
    }

    .chip {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 3px 9px;
      border-radius: 999px;
      border: 1px solid var(--upt-divider, rgba(127, 127, 127, 0.25));
      background: var(--upt-surface, rgba(127, 127, 127, 0.08));
      font-size: 11px;
      font-weight: 600;
      height: 26px;
      box-sizing: border-box;
    }

    .chip.active {
      border-color: var(--chip-color, var(--upt-primary, #03a9f4));
      background: color-mix(
        in srgb,
        var(--chip-color, var(--upt-primary, #03a9f4)) 18%,
        transparent
      );
    }

    .chip svg {
      width: 13px;
      height: 13px;
      fill: var(--chip-color, currentColor);
    }

    .count-pill {
      padding: 1px 6px;
      border-radius: 999px;
      background: rgba(127, 127, 127, 0.2);
      font-size: 11px;
    }
  `;

  private emit(name: string, detail?: unknown): void {
    this.dispatchEvent(
      new CustomEvent(name, { detail, bubbles: true, composed: true })
    );
  }

  private handleDateOrTimeChange(): void {
    const dateInput = this.renderRoot.querySelector<HTMLInputElement>("#upt-date");
    const timeInput = this.renderRoot.querySelector<HTMLInputElement>("#upt-time");
    const ts = parseLocalDateTimeInputs(
      dateInput?.value ?? "",
      timeInput?.value ?? "12:00"
    );
    if (ts !== null) {
      this.emit("jump-to-time", { timeMs: ts });
    }
  }

  private shiftDay(deltaDays: number): void {
    this.emit("jump-to-time", {
      timeMs: this.focusTimeMs + deltaDays * 24 * 60 * 60 * 1000,
    });
  }

  private jumpQuickDay(which: "today" | "yesterday"): void {
    const now = new Date();
    if (which === "today") {
      this.emit("return-to-live");
      return;
    }
    const yest = new Date(now);
    yest.setDate(now.getDate() - 1);
    this.emit("jump-to-time", { timeMs: yest.getTime() });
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

  protected render() {
    const dateVal = toLocalDateInputValue(this.focusTimeMs);
    const timeVal = toLocalTimeInputValue(this.focusTimeMs);
    const isAllActive =
      this.activeFilters.length === 0 || this.activeFilters.includes("all");

    return html`
      <div class="controls-root">
        <div class="row">
          <div class="group">
            ${this.cameras.length > 1
              ? html`
                  <select
                    aria-label="Camera switcher"
                    .value=${this.activeCameraId}
                    @change=${(e: Event) =>
                      this.emit("select-camera", {
                        cameraId: (e.target as HTMLSelectElement).value,
                      })}
                  >
                    ${this.cameras.map(
                      (cam) => html`
                        <option
                          value=${cam.camera_id}
                          ?selected=${cam.camera_id === this.activeCameraId}
                        >
                          ${cam.name}
                        </option>
                      `
                    )}
                  </select>
                `
              : nothing}

            <button
              class="btn"
              @click=${() => this.shiftDay(-1)}
              title="Previous day"
            >
              &lt;
            </button>
            <input
              id="upt-date"
              type="date"
              .value=${dateVal}
              @change=${this.handleDateOrTimeChange}
              aria-label="Date picker"
            />
            <input
              id="upt-time"
              type="time"
              .value=${timeVal}
              @change=${this.handleDateOrTimeChange}
              aria-label="Time picker"
            />
            <button class="btn" @click=${() => this.shiftDay(1)} title="Next day">
              &gt;
            </button>
            <button class="btn" @click=${() => this.jumpQuickDay("today")}>
              Today
            </button>
            <button class="btn" @click=${() => this.jumpQuickDay("yesterday")}>
              Yesterday
            </button>
          </div>

          <div class="group">
            <button
              class="btn"
              @click=${() => this.emit("step-zoom", { direction: "out" })}
              title="Zoom out"
            >
              -
            </button>
            ${ZOOM_ORDER.map(
              (preset) => html`
                <button
                  class="btn ${this.activeZoom === preset ? "active" : ""}"
                  @click=${() => this.emit("select-zoom", { preset })}
                >
                  ${preset}
                </button>
              `
            )}
            <button
              class="btn"
              @click=${() => this.emit("step-zoom", { direction: "in" })}
              title="Zoom in"
            >
              +
            </button>
          </div>
        </div>

        <div class="row">
          <div class="group">
            <button
              class="chip ${isAllActive ? "active" : ""}"
              @click=${() => this.toggleFilter("all")}
            >
              All
            </button>
            ${this.visibleFilters.map((type) => {
              const meta = DETECTION_META[type];
              const active = !isAllActive && this.activeFilters.includes(type);
              return html`
                <button
                  class="chip ${active ? "active" : ""}"
                  style="--chip-color: ${meta.color}"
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

          <div class="group">
            <button
              class="btn"
              @click=${() => this.emit("step-event", { direction: "prev" })}
              title="Jump to previous filtered event"
            >
              &larr; Prev Event
            </button>
            <button
              class="btn"
              @click=${() => this.emit("step-event", { direction: "next" })}
              title="Jump to next filtered event"
            >
              Next Event &rarr;
            </button>
            <button
              class="btn ${this.drawerOpen ? "active" : ""}"
              @click=${() => this.emit("toggle-drawer")}
            >
              Events
              <span class="count-pill">${this.filteredEventCount}</span>
            </button>
          </div>
        </div>
      </div>
    `;
  }
}
