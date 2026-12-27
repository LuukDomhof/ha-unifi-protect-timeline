import { LitElement, css, html } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { DEFAULT_CARD_SECTIONS, UI_ICONS } from "../constants";
import type { CardSection } from "../types";

interface SectionMeta {
  label: string;
  description: string;
  iconPath: string;
}

const SECTION_META: Record<CardSection, SectionMeta> = {
  video: {
    label: "Viewer",
    description: "Live stream & recorded clip playback",
    iconPath: UI_ICONS.cctv,
  },
  timeline: {
    label: "Timeline Scrubber",
    description: "Center-locked multi-track scrub bar",
    iconPath: UI_ICONS.timeline,
  },
  controls: {
    label: "Playback Controls",
    description: "5-button transport dock (Prev, -10s, Live/Play, +10s, Next)",
    iconPath: UI_ICONS.play,
  },
  filters: {
    label: "Detection Filters",
    description: "Scrollable filter chips shared by timeline & detections",
    iconPath: UI_ICONS.filter,
  },
  events: {
    label: "Recent Detections",
    description: "Filmstrip or vertical list of detections",
    iconPath: UI_ICONS.viewCarousel,
  },
};

@customElement("upt-sections-order-editor")
export class UptSectionsOrderEditor extends LitElement {
  @property({ attribute: false }) value: CardSection[] = [
    ...DEFAULT_CARD_SECTIONS,
  ];

  @state() private orderedAll: CardSection[] = [...DEFAULT_CARD_SECTIONS];
  @state() private draggedSection: CardSection | null = null;
  @state() private dragOverSection: CardSection | null = null;

  static styles = css`
    :host {
      display: block;
    }

    .list {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .hint {
      font-size: 11px;
      color: var(--secondary-text-color, #6b7280);
      margin-bottom: 6px;
    }

    .row {
      display: grid;
      grid-template-columns: auto auto 1fr auto auto;
      align-items: center;
      gap: 8px;
      padding: 8px 10px;
      border-radius: 10px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.22));
      background: var(--card-background-color, rgba(127, 127, 127, 0.04));
      transition: border-color 0.15s ease, background 0.15s ease, opacity 0.15s ease;
    }

    .row.disabled {
      opacity: 0.6;
    }

    .row.dragging {
      opacity: 0.4;
    }

    .row.drag-over {
      border-color: var(--primary-color, #03a9f4);
      background: color-mix(in srgb, var(--primary-color, #03a9f4) 10%, transparent);
    }

    .drag-handle {
      width: 24px;
      height: 28px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: var(--secondary-text-color, #6b7280);
      cursor: grab;
      touch-action: none;
    }

    .drag-handle:active {
      cursor: grabbing;
    }

    .drag-handle svg,
    .sec-icon svg,
    .move-btn svg {
      width: 18px;
      height: 18px;
      fill: currentColor;
    }

    .sec-icon {
      width: 28px;
      height: 28px;
      border-radius: 8px;
      background: rgba(127, 127, 127, 0.12);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: var(--primary-color, #03a9f4);
    }

    .text {
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 1px;
    }

    .label {
      font-size: 13px;
      font-weight: 600;
      color: var(--primary-text-color, inherit);
    }

    .desc {
      font-size: 11px;
      color: var(--secondary-text-color, #6b7280);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .move-group {
      display: inline-flex;
      align-items: center;
      gap: 2px;
    }

    .move-btn {
      width: 28px;
      height: 28px;
      border-radius: 8px;
      border: none;
      background: transparent;
      color: var(--secondary-text-color, #6b7280);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0;
      cursor: pointer;
    }

    .move-btn:hover:not(:disabled) {
      background: rgba(127, 127, 127, 0.14);
      color: var(--primary-text-color, inherit);
    }

    .move-btn:disabled {
      opacity: 0.25;
      cursor: not-allowed;
    }

    .switch {
      position: relative;
      display: inline-flex;
      align-items: center;
      width: 38px;
      height: 22px;
      flex-shrink: 0;
      cursor: pointer;
    }

    .switch input {
      position: absolute;
      opacity: 0;
      width: 0;
      height: 0;
    }

    .track {
      position: absolute;
      inset: 0;
      border-radius: 999px;
      background: var(--disabled-color, rgba(127, 127, 127, 0.35));
      transition: background 0.15s ease;
    }

    .thumb {
      position: absolute;
      top: 3px;
      left: 3px;
      width: 16px;
      height: 16px;
      border-radius: 50%;
      background: #ffffff;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);
      transition: transform 0.15s ease;
    }

    .switch input:checked + .track {
      background: var(--primary-color, #03a9f4);
    }

    .switch input:checked ~ .thumb {
      transform: translateX(16px);
    }
  `;

  protected willUpdate(changed: Map<string, unknown>): void {
    if (changed.has("value")) {
      const enabled = Array.isArray(this.value) ? this.value : [];
      const merged: CardSection[] = [];
      for (const sec of enabled) {
        if (DEFAULT_CARD_SECTIONS.includes(sec) && !merged.includes(sec)) {
          merged.push(sec);
        }
      }
      for (const sec of this.orderedAll) {
        if (!merged.includes(sec)) merged.push(sec);
      }
      for (const sec of DEFAULT_CARD_SECTIONS) {
        if (!merged.includes(sec)) merged.push(sec);
      }
      this.orderedAll = merged;
    }
  }

  private emitFromOrder(nextOrder: CardSection[], enabledSet: Set<CardSection>): void {
    this.orderedAll = nextOrder;
    const enabled = nextOrder.filter((s) => enabledSet.has(s));
    this.dispatchEvent(
      new CustomEvent("sections-changed", {
        detail: { sections: enabled },
        bubbles: true,
        composed: true,
      })
    );
  }

  private toggleSection(section: CardSection, checked: boolean): void {
    const enabled = new Set(Array.isArray(this.value) ? this.value : []);
    if (checked) {
      enabled.add(section);
    } else {
      enabled.delete(section);
    }
    this.emitFromOrder(this.orderedAll, enabled);
  }

  private moveSection(section: CardSection, delta: -1 | 1): void {
    const idx = this.orderedAll.indexOf(section);
    const targetIdx = idx + delta;
    if (idx < 0 || targetIdx < 0 || targetIdx >= this.orderedAll.length) return;
    const nextOrder = [...this.orderedAll];
    [nextOrder[idx], nextOrder[targetIdx]] = [
      nextOrder[targetIdx],
      nextOrder[idx],
    ];
    this.emitFromOrder(
      nextOrder,
      new Set(Array.isArray(this.value) ? this.value : [])
    );
  }

  private handleDragStart(section: CardSection, e: DragEvent): void {
    this.draggedSection = section;
    if (e.dataTransfer) {
      e.dataTransfer.effectAllowed = "move";
      e.dataTransfer.setData("text/plain", section);
    }
  }

  private handleDragOver(section: CardSection, e: DragEvent): void {
    if (!this.draggedSection || this.draggedSection === section) return;
    e.preventDefault();
    this.dragOverSection = section;
  }

  private handleDrop(targetSection: CardSection, e: DragEvent): void {
    e.preventDefault();
    const dragged = this.draggedSection;
    this.draggedSection = null;
    this.dragOverSection = null;
    if (!dragged || dragged === targetSection) return;

    const nextOrder = this.orderedAll.filter((s) => s !== dragged);
    const targetIdx = nextOrder.indexOf(targetSection);
    nextOrder.splice(targetIdx, 0, dragged);
    this.emitFromOrder(
      nextOrder,
      new Set(Array.isArray(this.value) ? this.value : [])
    );
  }

  private handleDragEnd(): void {
    this.draggedSection = null;
    this.dragOverSection = null;
  }

  protected render() {
    const enabledSet = new Set(Array.isArray(this.value) ? this.value : []);

    return html`
      <div class="hint">
        Drag rows or use arrows to reorder card sections. Toggle switches to show or hide each section independently.
      </div>
      <div class="list" role="list">
        ${this.orderedAll.map((section, idx) => {
          const meta = SECTION_META[section];
          const enabled = enabledSet.has(section);
          return html`
            <div
              class="row ${enabled ? "" : "disabled"} ${this.draggedSection ===
              section
                ? "dragging"
                : ""} ${this.dragOverSection === section ? "drag-over" : ""}"
              role="listitem"
              draggable="true"
              @dragstart=${(e: DragEvent) => this.handleDragStart(section, e)}
              @dragover=${(e: DragEvent) => this.handleDragOver(section, e)}
              @drop=${(e: DragEvent) => this.handleDrop(section, e)}
              @dragend=${this.handleDragEnd}
            >
              <span class="drag-handle" title="Drag to reorder" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d=${UI_ICONS.drag}></path></svg>
              </span>
              <span class="sec-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d=${meta.iconPath}></path></svg>
              </span>
              <div class="text">
                <span class="label">${meta.label}</span>
                <span class="desc">${meta.description}</span>
              </div>
              <div class="move-group">
                <button
                  type="button"
                  class="move-btn"
                  ?disabled=${idx === 0}
                  aria-label=${`Move ${meta.label} up`}
                  title="Move up"
                  @click=${() => this.moveSection(section, -1)}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d=${UI_ICONS.arrowUp}></path>
                  </svg>
                </button>
                <button
                  type="button"
                  class="move-btn"
                  ?disabled=${idx === this.orderedAll.length - 1}
                  aria-label=${`Move ${meta.label} down`}
                  title="Move down"
                  @click=${() => this.moveSection(section, 1)}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d=${UI_ICONS.arrowDown}></path>
                  </svg>
                </button>
              </div>
              <label class="switch" title=${enabled ? "Hide section" : "Show section"}>
                <input
                  type="checkbox"
                  .checked=${enabled}
                  aria-label=${`Toggle ${meta.label}`}
                  @change=${(e: Event) =>
                    this.toggleSection(
                      section,
                      (e.target as HTMLInputElement).checked
                    )}
                />
                <span class="track"></span>
                <span class="thumb"></span>
              </label>
            </div>
          `;
        })}
      </div>
    `;
  }
}
