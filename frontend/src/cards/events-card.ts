import { LitElement, css, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import "../components/event-drawer";
import { DEFAULT_VISIBLE_FILTERS, DETECTION_META } from "../constants";
import { acquireSession, type TimelineSession } from "../state/timeline-store";
import { cardThemeStyles } from "../styles/theme";
import type {
  EventsCardConfig,
  FilterValue,
  HomeAssistant,
  LovelaceGridOptions,
  TimelineEvent,
} from "../types";
import {
  executeHaAction,
  findDefaultProtectCamera,
  hasAction,
} from "../utils/ha-actions";

@customElement("unifi-protect-events-card")
export class UnifiProtectEventsCard extends LitElement {
  @property({ attribute: false }) hass?: HomeAssistant;
  @state() private config: EventsCardConfig = {
    type: "custom:unifi-protect-events-card",
  };

  private readonly subscriberId = `upt_events_${Math.random().toString(36).slice(2)}`;
  private session: TimelineSession | null = null;
  private unsubscribe: (() => void) | null = null;

  static styles = [
    cardThemeStyles,
    css`
      .card-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 10px 14px;
        border-bottom: 1px solid var(--upt-divider);
      }

      .card-title {
        font-size: 14px;
        font-weight: 600;
        margin: 0;
      }

      .filter-strip {
        display: flex;
        align-items: center;
        flex-wrap: nowrap;
        gap: 6px;
        overflow-x: auto;
        -webkit-overflow-scrolling: touch;
        scrollbar-width: none;
        padding: 8px 12px;
        border-bottom: 1px solid var(--upt-divider);
      }

      .filter-strip::-webkit-scrollbar {
        display: none;
      }

      .chip {
        min-height: 32px;
        padding: 0 11px;
        border-radius: 999px;
        border: 1px solid transparent;
        background: var(--upt-surface, rgba(127, 127, 127, 0.08));
        color: var(--upt-text, inherit);
        font-size: 12px;
        font-weight: 500;
        display: inline-flex;
        align-items: center;
        gap: 5px;
        white-space: nowrap;
        flex-shrink: 0;
        box-sizing: border-box;
      }

      .chip.active {
        border-color: var(--chip-color, var(--upt-primary, #03a9f4));
        background: color-mix(
          in srgb,
          var(--chip-color, var(--upt-primary, #03a9f4)) 16%,
          transparent
        );
        font-weight: 600;
      }

      .chip.all-active {
        border-color: var(--upt-primary, #03a9f4);
        background: var(--upt-primary-soft, rgba(3, 169, 244, 0.16));
        color: var(--upt-primary, #03a9f4);
        font-weight: 600;
      }

      .chip svg {
        width: 14px;
        height: 14px;
        fill: var(--chip-color, currentColor);
        flex-shrink: 0;
      }
    `,
  ];

  static getConfigElement(): HTMLElement {
    return document.createElement("unifi-protect-events-card-editor");
  }

  static getStubConfig(hass?: HomeAssistant): EventsCardConfig {
    return {
      type: "custom:unifi-protect-events-card",
      camera: findDefaultProtectCamera(hass),
      mode: "single",
      default_zoom: "6h",
      detections_view: "strip",
      group_overlapping_events: true,
      show_filters: true,
      max_height: 360,
      max_events: 0,
    };
  }

  setConfig(config: EventsCardConfig): void {
    const prevSync = this.config.sync_group?.trim() ?? "";
    const nextSync = config.sync_group?.trim() ?? "";
    this.config = {
      mode: "single",
      default_zoom: "6h",
      detections_view: "strip",
      group_overlapping_events: true,
      show_filters: true,
      max_height: 360,
      max_events: 0,
      ...config,
    };
    if (this.session && prevSync !== nextSync) {
      this.detachSession();
    }
    this.syncSessionAttachment();
  }

  getCardSize(): number {
    return 5;
  }

  getGridOptions(): LovelaceGridOptions {
    return {
      columns: 6,
      rows: "auto",
      min_columns: 4,
    };
  }

  connectedCallback(): void {
    super.connectedCallback();
    this.syncSessionAttachment();
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.detachSession();
  }

  protected updated(changed: Map<string, unknown>): void {
    if (changed.has("hass") && this.hass) {
      this.syncSessionAttachment();
    }
  }

  private getConfiguredEntityIds(): string[] {
    const list: string[] = [];
    if (this.config.camera) list.push(this.config.camera);
    for (const cam of this.config.cameras ?? []) {
      if (cam && !list.includes(cam)) list.push(cam);
    }
    return list;
  }

  private getSessionOptions() {
    return {
      hass: this.hass,
      entityIds: this.getConfiguredEntityIds(),
      mode: this.config.mode ?? "single",
      defaultZoom: this.config.default_zoom ?? "6h",
      drawerOpen: this.config.detections_view === "list",
      needsEvents: true,
      needsDataSource: true,
      needsScrubTrack: false,
    };
  }

  private syncSessionAttachment(): void {
    if (!this.isConnected) return;
    if (!this.session) {
      this.session = acquireSession(this.config.sync_group);
      this.unsubscribe = this.session.attachSubscriber(
        this.subscriberId,
        this.getSessionOptions(),
        () => this.requestUpdate()
      );
    } else {
      this.session.updateSubscriber(this.subscriberId, this.getSessionOptions());
    }
  }

  private detachSession(): void {
    this.unsubscribe?.();
    this.unsubscribe = null;
    this.session = null;
  }

  private toggleFilter(val: FilterValue): void {
    if (!this.session) return;
    if (val === "all") {
      this.session.setFilters(["all"]);
      return;
    }
    const current = new Set(
      this.session.state.activeFilters.filter((f) => f !== "all")
    );
    if (current.has(val)) {
      current.delete(val);
    } else {
      current.add(val);
    }
    const next: FilterValue[] =
      current.size === 0 ? ["all"] : (Array.from(current) as FilterValue[]);
    this.session.setFilters(next);
  }

  private handleSelectEvent(ev: TimelineEvent): void {
    this.session?.selectEvent(ev);
    if (hasAction(this.config.tap_action)) {
      const entityId =
        ev.entity_id ??
        this.session?.getActiveCamera()?.entity_id ??
        this.config.camera;
      executeHaAction(this, entityId ?? undefined, "tap", {
        tap_action: this.config.tap_action,
      });
    }
  }

  protected render() {
    const s = this.session?.state;
    const displayEvents = this.session
      ? this.session.getDisplayEvents(this.config.group_overlapping_events !== false)
      : [];
    const activeFilters = s?.activeFilters ?? ["all"];
    const isAllActive =
      activeFilters.length === 0 || activeFilters.includes("all");
    const visibleFilters =
      this.config.visible_filters && this.config.visible_filters.length > 0
        ? this.config.visible_filters
        : DEFAULT_VISIBLE_FILTERS;
    const showCameraName =
      (this.config.mode ?? s?.mode ?? "single") === "multi" ||
      (s?.cameras?.length ?? 0) > 1;

    return html`
      <ha-card class="card-shell">
        ${this.config.title
          ? html`
              <div class="card-header">
                <h2 class="card-title">${this.config.title}</h2>
              </div>
            `
          : nothing}
        ${this.config.show_filters !== false
          ? html`
              <div
                class="filter-strip"
                role="group"
                aria-label="Detection filters"
              >
                <button
                  type="button"
                  class="chip ${isAllActive ? "all-active" : ""}"
                  aria-pressed=${String(isAllActive)}
                  @click=${() => this.toggleFilter("all")}
                >
                  All
                </button>
                ${visibleFilters.map((type) => {
                  const meta = DETECTION_META[type];
                  const active = !isAllActive && activeFilters.includes(type);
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
        <upt-event-drawer
          .visible=${true}
          .standalone=${true}
          .showHeader=${true}
          .headerTitle=${"Detections"}
          .listExpanded=${s?.drawerOpen ?? this.config.detections_view === "list"}
          .maxHeightPx=${this.config.max_height ?? 360}
          .maxEvents=${this.config.max_events ?? 0}
          .events=${displayEvents}
          .cameras=${s?.cameras ?? []}
          .showCameraName=${showCameraName}
          .activeEventId=${s?.activeEventId ?? null}
          @select-event=${(e: CustomEvent<{ event: TimelineEvent }>) =>
            this.handleSelectEvent(e.detail.event)}
          @toggle-drawer=${() => this.session?.toggleDrawer()}
        ></upt-event-drawer>
      </ha-card>
    `;
  }
}

window.customCards = window.customCards || [];
if (
  !window.customCards.some((card) => card.type === "unifi-protect-events-card")
) {
  window.customCards.push({
    type: "unifi-protect-events-card",
    name: "UniFi Protect Events",
    description:
      "Standalone Recent Detections filmstrip and list with overlapping event grouping, inline filters, tap actions, and sync_group support.",
    preview: true,
  });
}
