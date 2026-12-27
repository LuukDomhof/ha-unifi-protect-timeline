import { LitElement, css, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import "../components/event-drawer";
import { acquireSession, type TimelineSession } from "../state/timeline-store";
import { cardThemeStyles } from "../styles/theme";
import type {
  EventsCardConfig,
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
      ha-card.events-shell {
        overflow: hidden;
      }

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
    const showCameraName =
      (this.config.mode ?? s?.mode ?? "single") === "multi" ||
      (s?.cameras?.length ?? 0) > 1;

    return html`
      <ha-card class="card-shell events-shell">
        ${this.config.title
          ? html`
              <div class="card-header">
                <h2 class="card-title">${this.config.title}</h2>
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
      "Standalone Recent Detections filmstrip and list with overlapping event grouping, tap actions, and sync_group support.",
    preview: true,
  });
}
