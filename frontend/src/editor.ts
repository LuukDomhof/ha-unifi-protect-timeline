import { LitElement, css, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import {
  DEFAULT_VISIBLE_FILTERS,
  DETECTION_META,
  ZOOM_ORDER,
} from "./constants";
import type {
  CardConfig,
  DetectionType,
  HomeAssistant,
  PlaybackQuality,
  ViewMode,
  ZoomPreset,
} from "./types";

@customElement("unifi-protect-timeline-card-editor")
export class UnifiProtectTimelineCardEditor extends LitElement {
  @property({ attribute: false }) hass?: HomeAssistant;
  @state() private _config: CardConfig = {
    type: "custom:unifi-protect-timeline-card",
  };

  static styles = css`
    .editor-form {
      display: flex;
      flex-direction: column;
      gap: 12px;
      padding: 8px 0;
      color: var(--primary-text-color, inherit);
      font-family: inherit;
    }

    .field {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .field-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }

    label {
      font-size: 12px;
      font-weight: 600;
    }

    input[type="text"],
    input[type="number"],
    select {
      padding: 6px 8px;
      border-radius: 6px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.35));
      background: var(--card-background-color, transparent);
      color: inherit;
      font-size: 13px;
    }

    .checkbox-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
      gap: 6px;
    }

    .check-item {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 12px;
      font-weight: 500;
    }
  `;

  setConfig(config: CardConfig): void {
    this._config = { ...config };
  }

  private getCameraEntities(): { entityId: string; name: string }[] {
    const states = this.hass?.states ?? {};
    return Object.keys(states)
      .filter((id) => id.startsWith("camera."))
      .sort()
      .map((entityId) => ({
        entityId,
        name: String(states[entityId]?.attributes?.friendly_name ?? entityId),
      }));
  }

  private updateConfig(patch: Partial<CardConfig>): void {
    this._config = { ...this._config, ...patch };
    this.dispatchEvent(
      new CustomEvent("config-changed", {
        detail: { config: this._config },
        bubbles: true,
        composed: true,
      })
    );
  }

  private toggleMultiCamera(entityId: string, checked: boolean): void {
    const current = new Set(
      this._config.cameras ?? (this._config.camera ? [this._config.camera] : [])
    );
    if (checked) {
      current.add(entityId);
    } else {
      current.delete(entityId);
    }
    this.updateConfig({ cameras: Array.from(current) });
  }

  private toggleVisibleFilter(filter: DetectionType, checked: boolean): void {
    const current = new Set(
      this._config.visible_filters ?? DEFAULT_VISIBLE_FILTERS
    );
    if (checked) {
      current.add(filter);
    } else {
      current.delete(filter);
    }
    this.updateConfig({
      visible_filters: DEFAULT_VISIBLE_FILTERS.filter((f) => current.has(f)),
    });
  }

  protected render() {
    const cameras = this.getCameraEntities();
    const mode: ViewMode = this._config.mode ?? "single";
    const selectedMulti = new Set(
      this._config.cameras ?? (this._config.camera ? [this._config.camera] : [])
    );
    const visibleFilters = new Set(
      this._config.visible_filters ?? DEFAULT_VISIBLE_FILTERS
    );

    return html`
      <div class="editor-form">
        <div class="field">
          <label>Title (optional)</label>
          <input
            type="text"
            .value=${this._config.title ?? ""}
            placeholder="UniFi Protect Timeline"
            @input=${(e: Event) =>
              this.updateConfig({
                title: (e.target as HTMLInputElement).value,
              })}
          />
        </div>

        <div class="field">
          <label>View Mode</label>
          <select
            .value=${mode}
            @change=${(e: Event) =>
              this.updateConfig({
                mode: (e.target as HTMLSelectElement).value as ViewMode,
              })}
          >
            <option value="single">Single-Camera Timeline</option>
            <option value="multi">Multi-Camera Stacked Lanes</option>
          </select>
        </div>

        ${mode === "single"
          ? html`
              <div class="field">
                <label>Primary Camera</label>
                <select
                  .value=${this._config.camera ?? ""}
                  @change=${(e: Event) =>
                    this.updateConfig({
                      camera: (e.target as HTMLSelectElement).value,
                    })}
                >
                  <option value="">Auto-select first camera</option>
                  ${cameras.map(
                    (cam) => html`
                      <option value=${cam.entityId}>
                        ${cam.name} (${cam.entityId})
                      </option>
                    `
                  )}
                </select>
              </div>
            `
          : html`
              <div class="field">
                <label>Cameras (Multi-Lane)</label>
                <div class="checkbox-grid">
                  ${cameras.map(
                    (cam) => html`
                      <label class="check-item">
                        <input
                          type="checkbox"
                          .checked=${selectedMulti.has(cam.entityId)}
                          @change=${(e: Event) =>
                            this.toggleMultiCamera(
                              cam.entityId,
                              (e.target as HTMLInputElement).checked
                            )}
                        />
                        <span>${cam.name}</span>
                      </label>
                    `
                  )}
                </div>
              </div>

              <label class="check-item">
                <input
                  type="checkbox"
                  .checked=${Boolean(this._config.show_live_grid)}
                  @change=${(e: Event) =>
                    this.updateConfig({
                      show_live_grid: (e.target as HTMLInputElement).checked,
                    })}
                />
                <span>Show compact multi-camera live grid</span>
              </label>
            `}

        <div class="field-row">
          <div class="field" style="flex:1">
            <label>Default Zoom</label>
            <select
              .value=${this._config.default_zoom ?? "1h"}
              @change=${(e: Event) =>
                this.updateConfig({
                  default_zoom: (e.target as HTMLSelectElement)
                    .value as ZoomPreset,
                })}
            >
              ${ZOOM_ORDER.map(
                (z) => html`<option value=${z}>${z}</option>`
              )}
            </select>
          </div>

          <div class="field" style="flex:1">
            <label>Playback Quality</label>
            <select
              .value=${this._config.playback_quality ?? "auto"}
              @change=${(e: Event) =>
                this.updateConfig({
                  playback_quality: (e.target as HTMLSelectElement)
                    .value as PlaybackQuality,
                })}
            >
              <option value="auto">Auto (Low/Med scrub, High play)</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
        </div>

        <div class="field-row">
          <div class="field" style="flex:1">
            <label>Timeline Height (px)</label>
            <input
              type="number"
              min="80"
              max="500"
              .value=${String(this._config.timeline_height ?? 150)}
              @change=${(e: Event) =>
                this.updateConfig({
                  timeline_height: Number(
                    (e.target as HTMLInputElement).value || 150
                  ),
                })}
            />
          </div>

          <div class="field" style="flex:1">
            <label>Default Detections Layout</label>
            <select
              .value=${this._config.detections_view ??
              (this._config.show_event_drawer ? "list" : "strip")}
              @change=${(e: Event) => {
                const view = (e.target as HTMLSelectElement).value as
                  | "strip"
                  | "list";
                this.updateConfig({
                  detections_view: view,
                  show_event_drawer: view === "list",
                });
              }}
            >
              <option value="strip">Strip (Horizontal Filmstrip)</option>
              <option value="list">List (Vertical Drawer)</option>
            </select>
          </div>
        </div>

        <div class="field">
          <label class="check-item">
            <input
              type="checkbox"
              .checked=${Boolean(this._config.timeline_collapsed)}
              @change=${(e: Event) =>
                this.updateConfig({
                  timeline_collapsed: (e.target as HTMLInputElement).checked,
                })}
            />
            <span>Collapse timeline scrub bar by default</span>
          </label>
          <label class="check-item">
            <input
              type="checkbox"
              .checked=${this._config.show_filmstrip !== false}
              @change=${(e: Event) =>
                this.updateConfig({
                  show_filmstrip: (e.target as HTMLInputElement).checked,
                })}
            />
            <span>Show recent detections section</span>
          </label>
          <label class="check-item">
            <input
              type="checkbox"
              .checked=${this._config.group_overlapping_events !== false}
              @change=${(e: Event) =>
                this.updateConfig({
                  group_overlapping_events: (e.target as HTMLInputElement).checked,
                })}
            />
            <span>Group overlapping detections in strip &amp; list</span>
          </label>
        </div>

        ${cameras.length === 0
          ? html`<small>No camera.* entities found in Home Assistant state.</small>`
          : nothing}

        <div class="field">
          <label>Visible Filter Chips</label>
          <div class="checkbox-grid">
            ${DEFAULT_VISIBLE_FILTERS.map(
              (filter) => html`
                <label class="check-item">
                  <input
                    type="checkbox"
                    .checked=${visibleFilters.has(filter)}
                    @change=${(e: Event) =>
                      this.toggleVisibleFilter(
                        filter,
                        (e.target as HTMLInputElement).checked
                      )}
                  />
                  <span>${DETECTION_META[filter].label}</span>
                </label>
              `
            )}
          </div>
        </div>
      </div>
    `;
  }
}
