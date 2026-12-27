import { LitElement, css, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import {
  OVERLAY_ZONES,
  OVERLAY_ZONE_LABELS,
  UI_ICONS,
} from "../constants";
import type { HomeAssistant, OverlayZone, OverlayZoneMap } from "../types";
import {
  moveOverlayControl,
  removeOverlayZone,
  setZoneControls,
} from "../utils/ha-actions";
import {
  VIEWER_CONTROL_OPTIONS,
  type HaFormSelectorOption,
} from "./ha-form-helper";

const SHORT_CONTROL_LABELS: Record<string, string> = {
  camera_name: "Camera name",
  live_badge: "Status badge",
  last_event: "Last event",
  audio: "Audio",
  fullscreen: "Fullscreen",
  zoom: "Zoom",
  speed: "Speed",
  download: "Download",
  transport: "Transport dock",
  timeline_toggle: "Timeline toggle",
};

@customElement("upt-overlay-zones-editor")
export class UptOverlayZonesEditor extends LitElement {
  @property({ attribute: false }) hass?: HomeAssistant;
  @property({ type: Boolean }) haFormReady = false;
  @property({ attribute: false }) value: OverlayZoneMap<string> = {};
  @property({ attribute: false }) controlOptions: HaFormSelectorOption[] =
    VIEWER_CONTROL_OPTIONS;
  @property({ type: String }) emptyHint =
    "No controls configured — viewer stays clean.";
  @property({ type: String }) hint = "";

  @state() private addedZones: OverlayZone[] = [];
  @state() private dragged: { zone: OverlayZone; control: string } | null = null;
  @state() private dropTarget: {
    zone: OverlayZone;
    control?: string;
    position: "before" | "after" | "end";
  } | null = null;

  static styles = css`
    :host {
      display: block;
    }

    .zones-wrap {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .panel-hint {
      font-size: 11px;
      color: var(--secondary-text-color, #6b7280);
      line-height: 1.4;
    }

    .empty-hint {
      font-size: 12px;
      color: var(--secondary-text-color, #6b7280);
      padding: 6px 2px;
    }

    .zone-card {
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
      border-radius: 10px;
      padding: 10px 12px;
      background: var(--card-background-color, rgba(127, 127, 127, 0.03));
      display: flex;
      flex-direction: column;
      gap: 8px;
      transition: border-color 0.15s ease, background 0.15s ease;
    }

    .zone-card.drop-zone-end {
      border-color: var(--primary-color, #03a9f4);
      background: color-mix(in srgb, var(--primary-color, #03a9f4) 8%, transparent);
    }

    .zone-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }

    .zone-header-left {
      display: inline-flex;
      align-items: baseline;
      gap: 8px;
      min-width: 0;
      flex-wrap: wrap;
    }

    .zone-title {
      font-size: 13px;
      font-weight: 600;
      color: var(--primary-text-color, inherit);
    }

    .zone-order-hint {
      font-size: 11px;
      color: var(--secondary-text-color, #6b7280);
      white-space: nowrap;
    }

    .remove-btn {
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
      flex-shrink: 0;
    }

    .remove-btn:hover {
      background: rgba(239, 68, 68, 0.14);
      color: var(--error-color, #ef4444);
    }

    .remove-btn svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }

    .chip-list {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px;
      min-height: 34px;
    }

    .zone-empty {
      font-size: 11px;
      color: var(--secondary-text-color, #6b7280);
      padding: 6px 2px;
    }

    .control-chip {
      position: relative;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      min-height: 32px;
      padding: 2px 4px 2px 6px;
      border-radius: 999px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
      background: var(--secondary-background-color, rgba(127, 127, 127, 0.1));
      color: var(--primary-text-color, inherit);
      font-size: 12px;
      font-weight: 500;
      cursor: grab;
      user-select: none;
      transition: opacity 0.12s ease, border-color 0.12s ease, background 0.12s ease;
    }

    .control-chip:active {
      cursor: grabbing;
    }

    .control-chip.dragging {
      opacity: 0.4;
    }

    .control-chip.drop-before::before,
    .control-chip.drop-after::after {
      content: "";
      position: absolute;
      top: 2px;
      bottom: 2px;
      width: 3px;
      border-radius: 999px;
      background: var(--primary-color, #03a9f4);
      pointer-events: none;
    }

    .control-chip.drop-before::before {
      left: -5px;
    }

    .control-chip.drop-after::after {
      right: -5px;
    }

    .chip-grip {
      width: 14px;
      height: 14px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: var(--secondary-text-color, #6b7280);
      flex-shrink: 0;
    }

    .chip-grip svg {
      width: 14px;
      height: 14px;
      fill: currentColor;
    }

    .chip-label {
      padding: 0 2px;
      white-space: nowrap;
    }

    .chip-actions {
      display: inline-flex;
      align-items: center;
      gap: 1px;
      margin-left: 2px;
    }

    .chip-btn {
      width: 22px;
      height: 22px;
      border-radius: 50%;
      border: none;
      background: transparent;
      color: var(--secondary-text-color, #6b7280);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0;
      cursor: pointer;
    }

    .chip-btn:hover:not(:disabled) {
      background: rgba(127, 127, 127, 0.2);
      color: var(--primary-text-color, inherit);
    }

    .chip-btn.remove:hover {
      background: rgba(239, 68, 68, 0.16);
      color: var(--error-color, #ef4444);
    }

    .chip-btn:disabled {
      opacity: 0.28;
      cursor: not-allowed;
    }

    .chip-btn svg {
      width: 14px;
      height: 14px;
      fill: currentColor;
    }

    .add-control-select {
      width: 100%;
      padding: 6px 10px;
      border-radius: 8px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
      background: var(--card-background-color, transparent);
      color: var(--primary-text-color, inherit);
      font-size: 12px;
      font-family: inherit;
      cursor: pointer;
    }

    .add-control-select:hover {
      border-color: var(--primary-color, #03a9f4);
    }

    .add-zone-row {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .add-zone-select {
      width: 100%;
      padding: 8px 10px;
      border-radius: 10px;
      border: 1px dashed var(--divider-color, rgba(127, 127, 127, 0.45));
      background: var(--card-background-color, transparent);
      color: var(--primary-text-color, inherit);
      font-size: 13px;
      font-family: inherit;
      cursor: pointer;
    }

    .add-zone-select:hover {
      border-color: var(--primary-color, #03a9f4);
    }
  `;

  private get allowedSet(): ReadonlySet<string> {
    return new Set(this.controlOptions.map((o) => o.value));
  }

  private getOptionLabel(control: string): string {
    return (
      this.controlOptions.find((o) => o.value === control)?.label ?? control
    );
  }

  private getChipLabel(control: string): string {
    return SHORT_CONTROL_LABELS[control] ?? this.getOptionLabel(control);
  }

  private findControlZone(control: string): OverlayZone | null {
    for (const z of OVERLAY_ZONES) {
      if (this.value?.[z]?.includes(control)) return z;
    }
    return null;
  }

  protected willUpdate(changed: Map<string, unknown>): void {
    if (changed.has("value")) {
      const valueKeys = OVERLAY_ZONES.filter(
        (z) => Array.isArray(this.value?.[z]) && (this.value[z]?.length ?? 0) > 0
      );
      const merged = new Set<OverlayZone>([...this.addedZones, ...valueKeys]);
      this.addedZones = OVERLAY_ZONES.filter((z) => merged.has(z));
    }
  }

  private emitZones(next: OverlayZoneMap<string>): void {
    this.dispatchEvent(
      new CustomEvent("zones-changed", {
        detail: { zones: next },
        bubbles: true,
        composed: true,
      })
    );
  }

  private handleAddZone(e: Event): void {
    const select = e.target as HTMLSelectElement;
    const zone = select.value as OverlayZone;
    select.value = "";
    if (!zone || !OVERLAY_ZONES.includes(zone)) return;
    if (!this.addedZones.includes(zone)) {
      this.addedZones = OVERLAY_ZONES.filter(
        (z) => z === zone || this.addedZones.includes(z)
      );
    }
  }

  private handleRemoveZone(zone: OverlayZone): void {
    this.addedZones = this.addedZones.filter((z) => z !== zone);
    this.emitZones(removeOverlayZone(this.value ?? {}, zone, this.allowedSet));
  }

  private handleAddControl(zone: OverlayZone, e: Event): void {
    const select = e.target as HTMLSelectElement;
    const control = select.value;
    select.value = "";
    if (!control || !this.allowedSet.has(control)) return;
    const next = moveOverlayControl(
      this.value ?? {},
      control,
      zone,
      undefined,
      this.allowedSet
    );
    this.emitZones(next);
  }

  private handleRemoveControl(zone: OverlayZone, control: string): void {
    const current = this.value?.[zone] ?? [];
    const next = setZoneControls(
      this.value ?? {},
      zone,
      current.filter((c) => c !== control),
      this.allowedSet
    );
    this.emitZones(next);
  }

  private handleStepControl(
    zone: OverlayZone,
    control: string,
    delta: -1 | 1
  ): void {
    const current = this.value?.[zone] ?? [];
    const idx = current.indexOf(control);
    const targetIdx = idx + delta;
    if (idx < 0 || targetIdx < 0 || targetIdx >= current.length) return;
    const next = moveOverlayControl(
      this.value ?? {},
      control,
      zone,
      targetIdx,
      this.allowedSet
    );
    this.emitZones(next);
  }

  private handleChipDragStart(
    zone: OverlayZone,
    control: string,
    e: DragEvent
  ): void {
    const target = e.target as HTMLElement | null;
    if (target?.closest("button")) {
      e.preventDefault();
      return;
    }
    this.dragged = { zone, control };
    if (e.dataTransfer) {
      e.dataTransfer.effectAllowed = "move";
      e.dataTransfer.setData("text/plain", control);
    }
  }

  private handleChipDragOver(
    zone: OverlayZone,
    control: string,
    e: DragEvent
  ): void {
    if (!this.dragged) return;
    e.preventDefault();
    e.stopPropagation();
    if (this.dragged.zone === zone && this.dragged.control === control) {
      this.dropTarget = null;
      return;
    }
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const position: "before" | "after" =
      e.clientX >= rect.left + rect.width / 2 ? "after" : "before";
    this.dropTarget = { zone, control, position };
  }

  private handleChipDrop(
    targetZone: OverlayZone,
    targetControl: string,
    e: DragEvent
  ): void {
    e.preventDefault();
    e.stopPropagation();
    const dragged = this.dragged;
    const drop = this.dropTarget;
    this.dragged = null;
    this.dropTarget = null;
    if (!dragged) return;
    if (dragged.zone === targetZone && dragged.control === targetControl) return;

    const list = this.value?.[targetZone] ?? [];
    const targetPos = list.indexOf(targetControl);
    if (targetPos < 0) return;
    const position =
      drop && drop.zone === targetZone && drop.control === targetControl
        ? drop.position
        : "before";
    let rawIdx = targetPos + (position === "after" ? 1 : 0);
    if (dragged.zone === targetZone) {
      const oldIdx = list.indexOf(dragged.control);
      if (oldIdx >= 0 && oldIdx < rawIdx) {
        rawIdx -= 1;
      }
    }
    const next = moveOverlayControl(
      this.value ?? {},
      dragged.control,
      targetZone,
      rawIdx,
      this.allowedSet
    );
    this.emitZones(next);
  }

  private handleZoneDragOver(zone: OverlayZone, e: DragEvent): void {
    if (!this.dragged) return;
    e.preventDefault();
    this.dropTarget = { zone, position: "end" };
  }

  private handleZoneDrop(zone: OverlayZone, e: DragEvent): void {
    e.preventDefault();
    const dragged = this.dragged;
    this.dragged = null;
    this.dropTarget = null;
    if (!dragged) return;
    const next = moveOverlayControl(
      this.value ?? {},
      dragged.control,
      zone,
      undefined,
      this.allowedSet
    );
    this.emitZones(next);
  }

  private handleDragEnd = (): void => {
    this.dragged = null;
    this.dropTarget = null;
  };

  protected render() {
    const visibleZones = this.addedZones;
    const remainingZones = OVERLAY_ZONES.filter(
      (z) => !visibleZones.includes(z)
    );

    return html`
      <div class="zones-wrap">
        ${this.hint ? html`<div class="panel-hint">${this.hint}</div>` : nothing}
        ${visibleZones.length === 0
          ? html`<div class="empty-hint">${this.emptyHint}</div>`
          : visibleZones.map((zone) => {
              const current = this.value?.[zone] ?? [];
              const addableOptions = this.controlOptions.filter(
                (opt) => !current.includes(opt.value)
              );
              const isDropZoneEnd =
                this.dropTarget?.zone === zone &&
                this.dropTarget?.position === "end";
              const orderHint =
                zone === "middle_left" || zone === "middle_right"
                  ? "Top → Bottom"
                  : "Left → Right";

              return html`
                <div
                  class="zone-card ${isDropZoneEnd ? "drop-zone-end" : ""}"
                  @dragover=${(e: DragEvent) => this.handleZoneDragOver(zone, e)}
                  @drop=${(e: DragEvent) => this.handleZoneDrop(zone, e)}
                >
                  <div class="zone-header">
                    <div class="zone-header-left">
                      <span class="zone-title">${OVERLAY_ZONE_LABELS[zone]}</span>
                      ${current.length > 1
                        ? html`<span class="zone-order-hint">${orderHint}</span>`
                        : nothing}
                    </div>
                    <button
                      type="button"
                      class="remove-btn"
                      aria-label=${`Remove ${OVERLAY_ZONE_LABELS[zone]} zone`}
                      title="Remove zone"
                      @click=${() => this.handleRemoveZone(zone)}
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d=${UI_ICONS.close}></path>
                      </svg>
                    </button>
                  </div>

                  <div class="chip-list" role="list">
                    ${current.length === 0
                      ? html`
                          <div class="zone-empty">
                            No controls in this zone yet — add one below or drag one here.
                          </div>
                        `
                      : current.map((control, idx) => {
                          const isDragging =
                            this.dragged?.zone === zone &&
                            this.dragged?.control === control;
                          const isDropBefore =
                            this.dropTarget?.zone === zone &&
                            this.dropTarget?.control === control &&
                            this.dropTarget?.position === "before";
                          const isDropAfter =
                            this.dropTarget?.zone === zone &&
                            this.dropTarget?.control === control &&
                            this.dropTarget?.position === "after";
                          const fullLabel = this.getOptionLabel(control);
                          const chipLabel = this.getChipLabel(control);

                          return html`
                            <div
                              class="control-chip ${isDragging
                                ? "dragging"
                                : ""} ${isDropBefore
                                ? "drop-before"
                                : ""} ${isDropAfter ? "drop-after" : ""}"
                              role="listitem"
                              draggable="true"
                              title=${`${fullLabel} — drag to reorder or move to another zone`}
                              @dragstart=${(e: DragEvent) =>
                                this.handleChipDragStart(zone, control, e)}
                              @dragover=${(e: DragEvent) =>
                                this.handleChipDragOver(zone, control, e)}
                              @drop=${(e: DragEvent) =>
                                this.handleChipDrop(zone, control, e)}
                              @dragend=${this.handleDragEnd}
                            >
                              <span class="chip-grip" aria-hidden="true">
                                <svg viewBox="0 0 24 24">
                                  <path d=${UI_ICONS.drag}></path>
                                </svg>
                              </span>
                              <span class="chip-label">${chipLabel}</span>
                              <span class="chip-actions">
                                ${current.length > 1
                                  ? html`
                                      <button
                                        type="button"
                                        class="chip-btn"
                                        ?disabled=${idx === 0}
                                        aria-label=${`Move ${chipLabel} earlier`}
                                        title="Move earlier"
                                        @click=${() =>
                                          this.handleStepControl(
                                            zone,
                                            control,
                                            -1
                                          )}
                                      >
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                          <path d=${UI_ICONS.chevronLeft}></path>
                                        </svg>
                                      </button>
                                      <button
                                        type="button"
                                        class="chip-btn"
                                        ?disabled=${idx === current.length - 1}
                                        aria-label=${`Move ${chipLabel} later`}
                                        title="Move later"
                                        @click=${() =>
                                          this.handleStepControl(
                                            zone,
                                            control,
                                            1
                                          )}
                                      >
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                          <path d=${UI_ICONS.chevronRight}></path>
                                        </svg>
                                      </button>
                                    `
                                  : nothing}
                                <button
                                  type="button"
                                  class="chip-btn remove"
                                  aria-label=${`Remove ${chipLabel}`}
                                  title=${`Remove ${chipLabel}`}
                                  @click=${() =>
                                    this.handleRemoveControl(zone, control)}
                                >
                                  <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d=${UI_ICONS.close}></path>
                                  </svg>
                                </button>
                              </span>
                            </div>
                          `;
                        })}
                  </div>

                  ${addableOptions.length > 0
                    ? html`
                        <select
                          class="add-control-select"
                          aria-label=${`Add control to ${OVERLAY_ZONE_LABELS[zone]}`}
                          @change=${(e: Event) => this.handleAddControl(zone, e)}
                        >
                          <option value="">+ Add control…</option>
                          ${addableOptions.map((opt) => {
                            const otherZone = this.findControlZone(opt.value);
                            const optionText =
                              otherZone && otherZone !== zone
                                ? `${opt.label} (move from ${OVERLAY_ZONE_LABELS[otherZone]})`
                                : opt.label;
                            return html`
                              <option value=${opt.value}>${optionText}</option>
                            `;
                          })}
                        </select>
                      `
                    : nothing}
                </div>
              `;
            })}
        ${remainingZones.length > 0
          ? html`
              <div class="add-zone-row">
                <select
                  class="add-zone-select"
                  aria-label="Add overlay zone"
                  @change=${this.handleAddZone}
                >
                  <option value="">+ Add zone…</option>
                  ${remainingZones.map(
                    (zone) => html`
                      <option value=${zone}>${OVERLAY_ZONE_LABELS[zone]}</option>
                    `
                  )}
                </select>
              </div>
            `
          : nothing}
      </div>
    `;
  }
}
