import { LitElement, css, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import { DEFAULT_VISIBLE_FILTERS, DETECTION_META } from "../constants";
import type { DetectionType, FilterValue } from "../types";

@customElement("upt-filter-bar")
export class UptFilterBar extends LitElement {
  @property({ attribute: false }) visibleFilters: DetectionType[] =
    DEFAULT_VISIBLE_FILTERS;
  @property({ attribute: false }) activeFilters: FilterValue[] = ["all"];

  static styles = css`
    :host {
      display: block;
    }

    .filters-root {
      padding: 8px 12px;
      background: var(--upt-bg, #ffffff);
    }

    .filter-strip {
      display: flex;
      align-items: center;
      flex-wrap: nowrap;
      gap: 8px;
      overflow-x: auto;
      -webkit-overflow-scrolling: touch;
      scrollbar-width: none;
    }

    .filter-strip::-webkit-scrollbar {
      display: none;
    }

    .chip {
      min-height: 36px;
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
      cursor: pointer;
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

  private handleFilterWheel(e: WheelEvent): void {
    const el = e.currentTarget as HTMLElement | null;
    if (!el || el.scrollWidth <= el.clientWidth + 1) return;
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && e.deltaY !== 0) {
      e.preventDefault();
      el.scrollLeft += e.deltaY;
    }
  }

  protected render() {
    const isAllActive =
      this.activeFilters.length === 0 || this.activeFilters.includes("all");
    const list =
      this.visibleFilters && this.visibleFilters.length > 0
        ? this.visibleFilters
        : DEFAULT_VISIBLE_FILTERS;

    return html`
      <div class="filters-root">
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
          ${list.map((type) => {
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
      </div>
    `;
  }
}
