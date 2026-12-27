import { LitElement, css, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import {
  OVERLAY_ZONES,
  OVERLAY_ZONE_LABELS,
  UI_ICONS,
} from "../constants";
import type { HomeAssistant, OverlayZone, OverlayZoneMap } from "../types";
import { removeOverlayZone, setZoneControls } from "../utils/ha-actions";
import {
  VIEWER_CONTROL_OPTIONS,
  type HaFormSelectorOption,
} from "./ha-form-helper";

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
    }

    .zone-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }

    .zone-title {
      font-size: 13px;
      font-weight: 600;
      color: var(--primary-text-color, inherit);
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

    ha-form {
      display: block;
    }

    .check-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(145px, 1fr));
      gap: 6px;
    }

    .check-item {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 12px;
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

  private handleZoneControlsChange(zone: OverlayZone, controls: string[]): void {
    const next = setZoneControls(
      this.value ?? {},
      zone,
      controls,
      this.allowedSet
    );
    this.emitZones(next);
  }

  private computeLabel = (): string => "Controls";

  protected render() {
    const visibleZones = this.addedZones;
    const remainingZones = OVERLAY_ZONES.filter(
      (z) => !visibleZones.includes(z)
    );

    const schema = [
      {
        name: "controls",
        selector: {
          select: {
            multiple: true,
            mode: "dropdown",
            options: this.controlOptions,
          },
        },
      },
    ];

    return html`
      <div class="zones-wrap">
        ${this.hint ? html`<div class="panel-hint">${this.hint}</div>` : nothing}
        ${visibleZones.length === 0
          ? html`<div class="empty-hint">${this.emptyHint}</div>`
          : visibleZones.map((zone) => {
              const current = this.value?.[zone] ?? [];
              return html`
                <div class="zone-card">
                  <div class="zone-header">
                    <span class="zone-title">${OVERLAY_ZONE_LABELS[zone]}</span>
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
                  ${this.haFormReady
                    ? html`
                        <ha-form
                          .hass=${this.hass}
                          .data=${{ controls: current }}
                          .schema=${schema}
                          .computeLabel=${this.computeLabel}
                          @value-changed=${(
                            e: CustomEvent<{ value?: { controls?: string[] } }>
                          ) => {
                            e.stopPropagation();
                            const next = Array.isArray(e.detail?.value?.controls)
                              ? e.detail.value.controls
                              : [];
                            this.handleZoneControlsChange(zone, next);
                          }}
                        ></ha-form>
                      `
                    : html`
                        <div class="check-grid">
                          ${this.controlOptions.map((opt) => {
                            const checked = current.includes(opt.value);
                            return html`
                              <label class="check-item">
                                <input
                                  type="checkbox"
                                  .checked=${checked}
                                  @change=${(e: Event) => {
                                    const set = new Set<string>(current);
                                    if ((e.target as HTMLInputElement).checked) {
                                      set.add(opt.value);
                                    } else {
                                      set.delete(opt.value);
                                    }
                                    this.handleZoneControlsChange(
                                      zone,
                                      Array.from(set)
                                    );
                                  }}
                                />
                                <span>${opt.label}</span>
                              </label>
                            `;
                          })}
                        </div>
                      `}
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
