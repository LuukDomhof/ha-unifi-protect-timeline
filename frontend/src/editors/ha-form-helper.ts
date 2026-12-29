import { LitElement, css, html, nothing, type TemplateResult } from "lit";
import { property, state } from "lit/decorators.js";
import { UI_ICONS } from "../constants";
import type {
  ActionConfig,
  HomeAssistant,
  IntegrationStatus,
  ProtectCamera,
} from "../types";
import {
  discoverDashboardSyncGroups,
  rememberSyncGroup,
} from "../utils/sync-groups";

export interface HaFormSelectorOption {
  value: string;
  label: string;
}

export type HaFormSchema =
  | {
      name: string;
      selector: Record<string, unknown>;
      default?: unknown;
    }
  | {
      type: "grid";
      name: string;
      column_min_width?: string;
      schema: HaFormSchema[];
    }
  | {
      type: "expandable";
      title: string;
      icon?: string;
      expanded?: boolean;
      schema: HaFormSchema[];
    };

export type CameraPickerStrategy =
  | {
      kind: "entity_integration";
      filter: { domain: "camera"; integration: "unifiprotect" };
    }
  | {
      kind: "entity_include";
      includeEntities: string[];
    }
  | {
      kind: "select_camera_id";
      options: HaFormSelectorOption[];
    }
  | {
      kind: "entity_domain";
      filter: { domain: "camera" };
    };

declare global {
  interface Window {
    loadCardHelpers?: () => Promise<{
      createCardElement: (config: Record<string, unknown>) => {
        constructor: {
          getConfigElement?: () => HTMLElement | Promise<HTMLElement>;
        };
      };
    }>;
  }
}

export function detectProtectCameraPicker(
  hass?: HomeAssistant,
  protectCameras?: ProtectCamera[]
): CameraPickerStrategy {
  const entities = hass?.entities ?? {};
  const hasProtectEntities = Object.keys(entities).some(
    (id) => id.startsWith("camera.") && entities[id]?.platform === "unifiprotect"
  );
  if (hasProtectEntities) {
    return {
      kind: "entity_integration",
      filter: { domain: "camera", integration: "unifiprotect" },
    };
  }

  if (protectCameras && protectCameras.length > 0) {
    const states = hass?.states ?? {};
    const includeEntities: string[] = [];
    for (const cam of protectCameras) {
      const candidates = [
        ...(cam.entity_id ? [cam.entity_id] : []),
        ...(cam.entity_ids ?? []),
      ];
      for (const eid of candidates) {
        if (eid && eid in states && !includeEntities.includes(eid)) {
          includeEntities.push(eid);
        }
      }
    }
    if (includeEntities.length > 0) {
      return {
        kind: "entity_include",
        includeEntities,
      };
    }

    return {
      kind: "select_camera_id",
      options: protectCameras.map((cam) => ({
        value: cam.camera_id,
        label: cam.name || cam.camera_id,
      })),
    };
  }

  return {
    kind: "entity_domain",
    filter: { domain: "camera" },
  };
}

export function buildCameraSelector(
  strategy: CameraPickerStrategy,
  multiple: boolean
): Record<string, unknown> {
  if (strategy.kind === "entity_integration") {
    return {
      entity: {
        multiple,
        filter: strategy.filter,
      },
    };
  }
  if (strategy.kind === "entity_include") {
    return {
      entity: {
        multiple,
        include_entities: strategy.includeEntities,
        filter: { domain: "camera" },
      },
    };
  }
  if (strategy.kind === "select_camera_id") {
    return {
      select: {
        multiple,
        mode: "dropdown",
        options: strategy.options,
      },
    };
  }
  return {
    entity: {
      multiple,
      filter: strategy.filter,
    },
  };
}

let haFormLoadPromise: Promise<boolean> | null = null;

export async function ensureHaFormLoaded(): Promise<boolean> {
  if (typeof customElements === "undefined") return false;
  if (customElements.get("ha-form")) return true;
  if (haFormLoadPromise) return haFormLoadPromise;

  haFormLoadPromise = (async () => {
    try {
      const helpers = await window.loadCardHelpers?.();
      if (helpers) {
        const el = helpers.createCardElement({ type: "entities", entities: [] });
        await el?.constructor?.getConfigElement?.();
      }
    } catch {
      // Ignore outside full HA frontend.
    }
    const ready = Boolean(customElements.get("ha-form"));
    if (!ready) {
      haFormLoadPromise = null;
    }
    return ready;
  })();

  return haFormLoadPromise;
}

export const SHARED_FILTER_OPTIONS: HaFormSelectorOption[] = [
  { value: "person", label: "Person" },
  { value: "vehicle", label: "Vehicle" },
  { value: "animal", label: "Animal" },
  { value: "package", label: "Package" },
  { value: "face", label: "Face" },
  { value: "license_plate", label: "License Plate" },
  { value: "ring", label: "Ring" },
  { value: "motion", label: "Motion" },
  { value: "audio", label: "Audio" },
];

export const ZOOM_OPTIONS: HaFormSelectorOption[] = [
  { value: "24h", label: "24h" },
  { value: "6h", label: "6h" },
  { value: "3h", label: "3h" },
  { value: "1h", label: "1h" },
  { value: "15m", label: "15m" },
  { value: "5m", label: "5m" },
];

export const ASPECT_RATIO_OPTIONS: HaFormSelectorOption[] = [
  { value: "16:9", label: "16:9 (Widescreen)" },
  { value: "4:3", label: "4:3 (Standard)" },
  { value: "1:1", label: "1:1 (Square)" },
  { value: "21:9", label: "21:9 (Ultrawide)" },
  { value: "auto", label: "Auto (Fill container)" },
];

export const QUALITY_OPTIONS: HaFormSelectorOption[] = [
  { value: "auto", label: "Auto (Low/Med scrub, High play)" },
  { value: "high", label: "High" },
  { value: "medium", label: "Medium" },
  { value: "low", label: "Low" },
];

export const VIEW_MODE_OPTIONS: HaFormSelectorOption[] = [
  { value: "single", label: "Single Camera" },
  { value: "multi", label: "Multi-Camera Stacked Lanes" },
];

export const VIEWER_CONTROL_OPTIONS: HaFormSelectorOption[] = [
  { value: "camera_name", label: "Camera name / switcher" },
  { value: "live_badge", label: "Status badge (LIVE / PLAYBACK)" },
  { value: "last_event", label: "Last event pill" },
  { value: "audio", label: "Audio (Mute / Unmute)" },
  { value: "fullscreen", label: "Fullscreen" },
  { value: "zoom", label: "Zoom button" },
  { value: "speed", label: "Playback speed" },
  { value: "download", label: "Download clip" },
];

export const FULLSCREEN_CONTROL_OPTIONS: HaFormSelectorOption[] = [
  ...VIEWER_CONTROL_OPTIONS,
  { value: "transport", label: "Playback transport dock" },
  { value: "timeline_toggle", label: "Timeline toggle button" },
];

export const DOUBLE_TAP_ZOOM_WARNING =
  "Double-tap action is configured and will override inline double-tap zoom. Pinch-to-zoom still works on the card, and double-tap zoom remains available in fullscreen.";

export const UI_ACTION_TYPES: HaFormSelectorOption[] = [
  { value: "none", label: "No action" },
  { value: "navigate", label: "Navigate (supports Bubble Card #popup)" },
  { value: "more-info", label: "More info" },
  { value: "url", label: "Open URL" },
  { value: "perform-action", label: "Perform action / Service" },
  { value: "toggle", label: "Toggle" },
  { value: "assist", label: "Assist" },
];

export abstract class UptBaseEditor<
  TConfig extends { type: string }
> extends LitElement {
  @property({ attribute: false }) hass?: HomeAssistant;
  @state() protected _config: TConfig;
  @state() private _haFormReady = false;
  @state() private _protectCameras: ProtectCamera[] = [];
  @state() protected _syncGroups: string[] = [];

  private _probedStatus = false;
  private _loadedSyncGroups = false;

  static styles = css`
    :host {
      display: block;
      color: var(--primary-text-color, inherit);
      font-family: inherit;
    }

    ha-form {
      display: block;
    }

    .fallback-form {
      display: flex;
      flex-direction: column;
      gap: 12px;
      padding: 4px 0;
    }

    .fallback-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
      gap: 10px;
    }

    details.fallback-expand {
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
      border-radius: 10px;
      padding: 8px 12px;
      background: var(--secondary-background-color, rgba(127, 127, 127, 0.05));
    }

    details.fallback-expand > summary {
      cursor: pointer;
      font-weight: 600;
      font-size: 13px;
      padding: 2px 0;
      user-select: none;
    }

    .fallback-expand-body {
      display: flex;
      flex-direction: column;
      gap: 10px;
      padding-top: 10px;
    }

    .field {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .field label {
      font-size: 12px;
      font-weight: 600;
    }

    .helper {
      font-size: 11px;
      color: var(--secondary-text-color, #6b7280);
    }

    input[type="text"],
    input[type="number"],
    select {
      padding: 7px 9px;
      border-radius: 8px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.35));
      background: var(--card-background-color, transparent);
      color: inherit;
      font-size: 13px;
      font-family: inherit;
    }

    .bool-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 2px 0;
      font-size: 13px;
    }

    .bool-row label {
      font-weight: 500;
      font-size: 13px;
      cursor: pointer;
    }

    .check-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
      gap: 6px;
    }

    .check-item {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 12px;
    }

    .action-box {
      display: flex;
      flex-direction: column;
      gap: 6px;
      padding: 8px;
      border-radius: 8px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.2));
    }

    .preview-note {
      font-size: 11px;
      color: var(--secondary-text-color, #6b7280);
      padding-bottom: 4px;
    }

    .editor-warning {
      display: flex;
      align-items: flex-start;
      gap: 8px;
      padding: 10px 12px;
      margin-bottom: 12px;
      border-radius: 10px;
      border: 1px solid rgba(245, 158, 11, 0.45);
      background: rgba(245, 158, 11, 0.12);
      color: var(--primary-text-color, #78350f);
      font-size: 12px;
      line-height: 1.4;
    }

    .editor-warning svg {
      width: 18px;
      height: 18px;
      flex-shrink: 0;
      fill: #d97706;
      margin-top: 1px;
    }

    .editor-warning-inline {
      margin-top: 12px;
      margin-bottom: 0;
    }

    .editor-warning-body {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 8px;
      flex: 1;
      min-width: 0;
    }

    .editor-warning-btn {
      min-height: 30px;
      padding: 0 12px;
      border-radius: 999px;
      border: 1px solid rgba(217, 119, 6, 0.55);
      background: rgba(245, 158, 11, 0.18);
      color: var(--primary-text-color, inherit);
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      transition: background 0.15s ease;
    }

    .editor-warning-btn:hover {
      background: rgba(245, 158, 11, 0.3);
    }

    .upt-panels {
      display: flex;
      flex-direction: column;
      gap: 12px;
      margin-top: 16px;
    }

    details.upt-expand {
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
      border-radius: 10px;
      background: var(--card-background-color, transparent);
      overflow: visible;
    }

    details.upt-expand > summary {
      list-style: none;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 12px 14px;
      border-radius: 10px;
      font-size: 14px;
      font-weight: 500;
      user-select: none;
      color: var(--primary-text-color, inherit);
    }

    details.upt-expand[open] > summary {
      border-radius: 10px 10px 0 0;
    }

    details.upt-expand > summary::-webkit-details-marker {
      display: none;
    }

    details.upt-expand > summary:hover {
      background: var(--secondary-background-color, rgba(127, 127, 127, 0.06));
    }

    .upt-expand-title {
      display: inline-flex;
      align-items: center;
      gap: 10px;
    }

    .upt-expand-title svg {
      width: 20px;
      height: 20px;
      fill: var(--secondary-text-color, #6b7280);
      flex-shrink: 0;
    }

    .upt-expand-chevron {
      width: 20px;
      height: 20px;
      fill: var(--secondary-text-color, #6b7280);
      transition: transform 0.15s ease;
      flex-shrink: 0;
    }

    details.upt-expand[open] .upt-expand-chevron {
      transform: rotate(180deg);
    }

    .upt-expand-body {
      padding: 4px 14px 14px;
    }
  `;

  constructor(defaultType: string) {
    super();
    this._config = { type: defaultType } as TConfig;
  }

  private mergeSyncGroup(group?: string): void {
    const trimmed = group?.trim();
    if (!trimmed || this._syncGroups.includes(trimmed)) return;
    this._syncGroups = [...this._syncGroups, trimmed].sort((a, b) =>
      a.localeCompare(b)
    );
  }

  setConfig(config: TConfig): void {
    this._config = { ...config };
    const sg = (config as { sync_group?: string }).sync_group;
    if (typeof sg === "string" && sg.trim()) {
      this.mergeSyncGroup(sg);
    }
  }

  connectedCallback(): void {
    super.connectedCallback();
    void this.initEditor();
  }

  protected updated(changed: Map<string, unknown>): void {
    if (changed.has("hass") && this.hass) {
      if (!this._probedStatus) {
        void this.probeProtectStatus();
      }
      if (!this._loadedSyncGroups) {
        void this.refreshSyncGroups();
      }
    }
  }

  private async initEditor(): Promise<void> {
    this._haFormReady = await ensureHaFormLoaded();
    void this.refreshSyncGroups();
    if (this.hass && !this._probedStatus) {
      await this.probeProtectStatus();
    }
  }

  private async refreshSyncGroups(): Promise<void> {
    if (this.hass) {
      this._loadedSyncGroups = true;
    }
    const currentGroup = (this._config as { sync_group?: string }).sync_group;
    const discovered = await discoverDashboardSyncGroups(this.hass, currentGroup);
    if (discovered.length > 0) {
      const merged = new Set([...this._syncGroups, ...discovered]);
      this._syncGroups = Array.from(merged).sort((a, b) => a.localeCompare(b));
    }
  }

  private async probeProtectStatus(): Promise<void> {
    if (!this.hass || this._probedStatus) return;
    this._probedStatus = true;
    try {
      const status = await this.hass.callWS<IntegrationStatus>({
        type: "unifi_protect_timeline/status",
      });
      if (status?.connected && Array.isArray(status.cameras)) {
        this._protectCameras = status.cameras;
      }
    } catch {
      // Basic mode or integration unavailable.
    }
  }

  protected abstract getSchema(
    config: TConfig,
    cameraStrategy: CameraPickerStrategy,
    syncGroups: string[]
  ): HaFormSchema[];
  protected abstract getFormData(config: TConfig): Record<string, unknown>;
  protected abstract getLabel(name: string): string;
  protected getHelper(_name: string): string | undefined {
    return undefined;
  }
  protected getWarnings(_config: TConfig): string[] {
    return [];
  }
  protected get haFormReady(): boolean {
    return this._haFormReady;
  }
  protected renderAfterForm(): TemplateResult | typeof nothing {
    return nothing;
  }

  protected renderSubForm(
    schema: HaFormSchema[],
    data: Record<string, unknown>,
    cameraStrategy?: CameraPickerStrategy
  ): TemplateResult {
    if (this._haFormReady) {
      return html`
        <ha-form
          .hass=${this.hass}
          .data=${data}
          .schema=${schema}
          .computeLabel=${this.computeLabel}
          .computeHelper=${this.computeHelper}
          @value-changed=${this.handleHaFormValueChanged}
        ></ha-form>
      `;
    }
    const strategy =
      cameraStrategy ??
      detectProtectCameraPicker(this.hass, this._protectCameras);
    return html`
      <div class="fallback-form">
        ${schema.map((node) => this.renderFallbackField(node, data, strategy))}
      </div>
    `;
  }

  protected computeLabel = (schema: { name?: string }): string => {
    return schema.name ? this.getLabel(schema.name) : "";
  };

  protected computeHelper = (schema: { name?: string }): string | undefined => {
    return schema.name ? this.getHelper(schema.name) : undefined;
  };

  protected emitConfigValues(nextValues: Record<string, unknown>): void {
    const merged: Record<string, unknown> = {
      ...this._config,
      ...nextValues,
      type: this._config.type,
    };

    if (typeof merged.sync_group === "string") {
      const trimmed = merged.sync_group.trim();
      if (trimmed) {
        merged.sync_group = trimmed;
        rememberSyncGroup(trimmed);
        this.mergeSyncGroup(trimmed);
      } else {
        delete merged.sync_group;
      }
    }

    if (
      Array.isArray(merged.default_filters) &&
      merged.default_filters.length === 0
    ) {
      delete merged.default_filters;
    }

    for (const [key, val] of Object.entries(merged)) {
      if (key === "type") continue;
      if (val === undefined || val === "") {
        delete merged[key];
      }
    }

    if (JSON.stringify(merged) === JSON.stringify(this._config)) {
      return;
    }

    this._config = merged as TConfig;
    this.dispatchEvent(
      new CustomEvent("config-changed", {
        detail: { config: this._config },
        bubbles: true,
        composed: true,
      })
    );
  }

  private handleHaFormValueChanged = (e: CustomEvent<{ value: Record<string, unknown> }>): void => {
    e.stopPropagation();
    if (!e.detail || typeof e.detail.value !== "object") return;
    this.emitConfigValues(e.detail.value);
  };

  private getFallbackCameraOptions(
    strategy: CameraPickerStrategy
  ): HaFormSelectorOption[] {
    const states = this.hass?.states ?? {};
    const entities = this.hass?.entities ?? {};

    if (strategy.kind === "select_camera_id") {
      return strategy.options;
    }
    if (strategy.kind === "entity_include") {
      return strategy.includeEntities.map((id) => ({
        value: id,
        label: String(states[id]?.attributes?.friendly_name ?? id),
      }));
    }

    const ids = Object.keys(states)
      .filter((id) => {
        if (!id.startsWith("camera.")) return false;
        if (strategy.kind === "entity_integration") {
          return entities[id]?.platform === "unifiprotect";
        }
        return true;
      })
      .sort();

    return ids.map((id) => ({
      value: id,
      label: String(states[id]?.attributes?.friendly_name ?? id),
    }));
  }

  private renderFallbackField(
    node: HaFormSchema,
    data: Record<string, unknown>,
    cameraStrategy: CameraPickerStrategy
  ): TemplateResult | typeof nothing {
    if ("type" in node && node.type === "grid") {
      return html`
        <div class="fallback-grid">
          ${node.schema.map((child) =>
            this.renderFallbackField(child, data, cameraStrategy)
          )}
        </div>
      `;
    }

    if ("type" in node && node.type === "expandable") {
      return html`
        <details class="fallback-expand" ?open=${Boolean(node.expanded)}>
          <summary>${node.title}</summary>
          <div class="fallback-expand-body">
            ${node.schema.map((child) =>
              this.renderFallbackField(child, data, cameraStrategy)
            )}
          </div>
        </details>
      `;
    }

    const field = node as { name: string; selector: Record<string, unknown> };
    const name = field.name;
    const selector = field.selector;
    const label = this.getLabel(name);
    const helper = this.getHelper(name);
    const value = data[name];

    const updateField = (nextVal: unknown) => {
      this.emitConfigValues({ ...data, [name]: nextVal });
    };

    if ("boolean" in selector) {
      return html`
        <div class="field">
          <div class="bool-row">
            <label for="f-${name}">${label}</label>
            <input
              id="f-${name}"
              type="checkbox"
              .checked=${Boolean(value)}
              @change=${(e: Event) =>
                updateField((e.target as HTMLInputElement).checked)}
            />
          </div>
          ${helper ? html`<span class="helper">${helper}</span>` : nothing}
        </div>
      `;
    }

    if ("entity" in selector) {
      const entitySel = selector.entity as { multiple?: boolean };
      const options = this.getFallbackCameraOptions(cameraStrategy);
      if (entitySel.multiple) {
        const selected = new Set(Array.isArray(value) ? (value as string[]) : []);
        return html`
          <div class="field">
            <label>${label}</label>
            <div class="check-grid">
              ${options.map(
                (opt) => html`
                  <label class="check-item">
                    <input
                      type="checkbox"
                      .checked=${selected.has(opt.value)}
                      @change=${(e: Event) => {
                        const next = new Set(selected);
                        if ((e.target as HTMLInputElement).checked) {
                          next.add(opt.value);
                        } else {
                          next.delete(opt.value);
                        }
                        updateField(Array.from(next));
                      }}
                    />
                    <span>${opt.label}</span>
                  </label>
                `
              )}
            </div>
            ${helper ? html`<span class="helper">${helper}</span>` : nothing}
          </div>
        `;
      }

      return html`
        <div class="field">
          <label for="f-${name}">${label}</label>
          <select
            id="f-${name}"
            .value=${String(value ?? "")}
            @change=${(e: Event) =>
              updateField((e.target as HTMLSelectElement).value)}
          >
            <option value="">Auto-select UniFi camera</option>
            ${options.map(
              (opt) => html`
                <option value=${opt.value} ?selected=${value === opt.value}>
                  ${opt.label} (${opt.value})
                </option>
              `
            )}
          </select>
          ${helper ? html`<span class="helper">${helper}</span>` : nothing}
        </div>
      `;
    }

    if ("select" in selector) {
      const selectSel = selector.select as {
        multiple?: boolean;
        custom_value?: boolean;
        options?: HaFormSelectorOption[];
      };
      const options = selectSel.options ?? [];
      if (selectSel.multiple) {
        const selected = new Set(Array.isArray(value) ? (value as string[]) : []);
        return html`
          <div class="field">
            <label>${label}</label>
            <div class="check-grid">
              ${options.map(
                (opt) => html`
                  <label class="check-item">
                    <input
                      type="checkbox"
                      .checked=${selected.has(opt.value)}
                      @change=${(e: Event) => {
                        const next = new Set(selected);
                        if ((e.target as HTMLInputElement).checked) {
                          next.add(opt.value);
                        } else {
                          next.delete(opt.value);
                        }
                        updateField(Array.from(next));
                      }}
                    />
                    <span>${opt.label}</span>
                  </label>
                `
              )}
            </div>
            ${helper ? html`<span class="helper">${helper}</span>` : nothing}
          </div>
        `;
      }

      if (selectSel.custom_value) {
        return html`
          <div class="field">
            <label for="f-${name}">${label}</label>
            <input
              id="f-${name}"
              type="text"
              list="dl-${name}"
              placeholder="Select existing or type a new group"
              .value=${String(value ?? "")}
              @change=${(e: Event) =>
                updateField((e.target as HTMLInputElement).value)}
            />
            <datalist id="dl-${name}">
              ${options.map(
                (opt) => html`<option value=${opt.value}>${opt.label}</option>`
              )}
            </datalist>
            ${helper ? html`<span class="helper">${helper}</span>` : nothing}
          </div>
        `;
      }

      return html`
        <div class="field">
          <label for="f-${name}">${label}</label>
          <select
            id="f-${name}"
            .value=${String(value ?? "")}
            @change=${(e: Event) =>
              updateField((e.target as HTMLSelectElement).value)}
          >
            ${options.map(
              (opt) => html`
                <option value=${opt.value} ?selected=${value === opt.value}>
                  ${opt.label}
                </option>
              `
            )}
          </select>
          ${helper ? html`<span class="helper">${helper}</span>` : nothing}
        </div>
      `;
    }

    if ("number" in selector) {
      const numSel = selector.number as {
        min?: number;
        max?: number;
        step?: number;
      };
      return html`
        <div class="field">
          <label for="f-${name}">${label}</label>
          <input
            id="f-${name}"
            type="number"
            min=${numSel.min ?? nothing}
            max=${numSel.max ?? nothing}
            step=${numSel.step ?? 1}
            .value=${value !== undefined ? String(value) : ""}
            @change=${(e: Event) => {
              const raw = (e.target as HTMLInputElement).value;
              updateField(raw === "" ? undefined : Number(raw));
            }}
          />
          ${helper ? html`<span class="helper">${helper}</span>` : nothing}
        </div>
      `;
    }

    if ("ui_action" in selector) {
      const curAction = (value as ActionConfig | undefined) ?? { action: "none" };
      const actType = curAction.action ?? "none";
      return html`
        <div class="field">
          <label>${label}</label>
          <div class="action-box">
            <select
              .value=${actType}
              @change=${(e: Event) => {
                const nextType = (e.target as HTMLSelectElement)
                  .value as ActionConfig["action"];
                updateField(
                  nextType === "none" ? undefined : { action: nextType }
                );
              }}
            >
              ${UI_ACTION_TYPES.map(
                (opt) => html`
                  <option value=${opt.value} ?selected=${actType === opt.value}>
                    ${opt.label}
                  </option>
                `
              )}
            </select>
            ${actType === "navigate"
              ? html`
                  <input
                    type="text"
                    placeholder="#popup-hash or /lovelace/cameras"
                    .value=${curAction.navigation_path ?? ""}
                    @change=${(e: Event) =>
                      updateField({
                        ...curAction,
                        action: "navigate",
                        navigation_path: (e.target as HTMLInputElement).value,
                      })}
                  />
                `
              : nothing}
            ${actType === "url"
              ? html`
                  <input
                    type="text"
                    placeholder="https://..."
                    .value=${curAction.url_path ?? ""}
                    @change=${(e: Event) =>
                      updateField({
                        ...curAction,
                        action: "url",
                        url_path: (e.target as HTMLInputElement).value,
                      })}
                  />
                `
              : nothing}
            ${actType === "perform-action" || actType === "call-service"
              ? html`
                  <input
                    type="text"
                    placeholder="light.toggle"
                    .value=${curAction.perform_action ?? curAction.service ?? ""}
                    @change=${(e: Event) =>
                      updateField({
                        ...curAction,
                        action: "perform-action",
                        perform_action: (e.target as HTMLInputElement).value,
                      })}
                  />
                `
              : nothing}
          </div>
          ${helper ? html`<span class="helper">${helper}</span>` : nothing}
        </div>
      `;
    }

    return html`
      <div class="field">
        <label for="f-${name}">${label}</label>
        <input
          id="f-${name}"
          type="text"
          .value=${String(value ?? "")}
          @change=${(e: Event) =>
            updateField((e.target as HTMLInputElement).value)}
        />
        ${helper ? html`<span class="helper">${helper}</span>` : nothing}
      </div>
    `;
  }

  protected render() {
    const cameraStrategy = detectProtectCameraPicker(
      this.hass,
      this._protectCameras
    );
    const schema = this.getSchema(this._config, cameraStrategy, this._syncGroups);
    const data = this.getFormData(this._config);
    const warnings = this.getWarnings(this._config);

    const warningBanner = warnings.map(
      (msg) => html`
        <div class="editor-warning" role="alert">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d=${UI_ICONS.alertCircle}></path>
          </svg>
          <span>${msg}</span>
        </div>
      `
    );

    if (this._haFormReady) {
      return html`
        ${warningBanner}
        <ha-form
          .hass=${this.hass}
          .data=${data}
          .schema=${schema}
          .computeLabel=${this.computeLabel}
          .computeHelper=${this.computeHelper}
          @value-changed=${this.handleHaFormValueChanged}
        ></ha-form>
        ${this.renderAfterForm()}
      `;
    }

    return html`
      <div class="fallback-form">
        <div class="preview-note">
          Native Home Assistant &lt;ha-form&gt; preview fallback (uses HA form automatically inside Home Assistant).
        </div>
        ${warningBanner}
        ${schema.map((node) =>
          this.renderFallbackField(node, data, cameraStrategy)
        )}
      </div>
      ${this.renderAfterForm()}
    `;
  }
}
