import { LitElement, css, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import "../components/timeline-canvas";
import { ZOOM_PRESETS } from "../constants";
import { acquireSession, type TimelineSession } from "../state/timeline-store";
import { cardThemeStyles } from "../styles/theme";
import type {
  HomeAssistant,
  LovelaceGridOptions,
  ScrubberCardConfig,
  TimelineEvent,
  ZoomPreset,
} from "../types";
import { findDefaultProtectCamera } from "../utils/ha-actions";

@customElement("unifi-protect-scrubber-card")
export class UnifiProtectScrubberCard extends LitElement {
  @property({ attribute: false }) hass?: HomeAssistant;
  @state() private config: ScrubberCardConfig = {
    type: "custom:unifi-protect-scrubber-card",
  };

  private readonly subscriberId = `upt_scrubber_${Math.random().toString(36).slice(2)}`;
  private session: TimelineSession | null = null;
  private unsubscribe: (() => void) | null = null;

  static styles = [
    cardThemeStyles,
    css`
      upt-timeline-canvas {
        --upt-scrubber-radius: var(--upt-radius, 12px);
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
    return document.createElement("unifi-protect-scrubber-card-editor");
  }

  static getStubConfig(hass?: HomeAssistant): ScrubberCardConfig {
    return {
      type: "custom:unifi-protect-scrubber-card",
      camera: findDefaultProtectCamera(hass),
      mode: "single",
      default_zoom: "1h",
      timeline_height: 150,
      timeline_collapsed: false,
    };
  }

  setConfig(config: ScrubberCardConfig): void {
    const prevSync = this.config.sync_group?.trim() ?? "";
    const nextSync = config.sync_group?.trim() ?? "";
    this.config = {
      mode: "single",
      default_zoom: "1h",
      timeline_height: 150,
      timeline_collapsed: false,
      ...config,
    };
    if (this.session && prevSync !== nextSync) {
      this.detachSession();
    }
    this.syncSessionAttachment();
  }

  getCardSize(): number {
    return this.session?.state.timelineCollapsed ? 1 : 3;
  }

  getGridOptions(): LovelaceGridOptions {
    return {
      columns: 12,
      rows: "auto",
      min_columns: 6,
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
      defaultZoom: this.config.default_zoom,
      playbackQuality: this.config.playback_quality ?? "auto",
      timelineCollapsed:
        typeof this.config.timeline_collapsed === "boolean"
          ? this.config.timeline_collapsed
          : undefined,
      needsEvents: true,
      needsDataSource: true,
      needsScrubTrack: true,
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

  protected render() {
    const s = this.session?.state;
    const activeCam = this.session?.getActiveCamera();

    return html`
      <ha-card class="card-shell">
        ${this.config.title
          ? html`
              <div class="card-header">
                <h2 class="card-title">${this.config.title}</h2>
              </div>
            `
          : nothing}
        <upt-timeline-canvas
          .cameras=${s?.cameras ?? []}
          .activeCameraId=${activeCam?.camera_id ?? ""}
          .mode=${this.config.mode ?? s?.mode ?? "single"}
          .events=${s?.events ?? []}
          .activeFilters=${s?.activeFilters ?? ["all"]}
          .activeEventId=${s?.activeEventId ?? null}
          .viewStart=${s?.viewStart ?? Date.now() - 1800_000}
          .viewEnd=${s?.viewEnd ?? Date.now() + 1800_000}
          .playheadMs=${s?.playheadMs ?? Date.now()}
          .nowMs=${s?.nowMs ?? Date.now()}
          .isLive=${s?.isLive ?? true}
          .activeZoom=${s ? s.activeZoom : "1h"}
          .heightPx=${this.config.timeline_height ?? 150}
          .dataMode=${s?.dataMode ?? "enhanced"}
          .collapsed=${s?.timelineCollapsed ?? false}
          @toggle-collapse=${() => this.session?.toggleTimelineCollapsed()}
          @zoom-change=${(e: CustomEvent<{ targetSpanMs: number }>) =>
            this.session?.zoom(e.detail.targetSpanMs)}
          @select-zoom=${(e: CustomEvent<{ preset: ZoomPreset }>) =>
            this.session?.zoom(ZOOM_PRESETS[e.detail.preset])}
          @step-zoom=${(e: CustomEvent<{ direction: "in" | "out" }>) =>
            this.session?.stepZoom(e.detail.direction)}
          @jump-to-time=${(e: CustomEvent<{ timeMs: number }>) =>
            this.session?.seekTime(e.detail.timeMs)}
          @return-to-live=${() => this.session?.returnToLive()}
          @scrub-move=${(e: CustomEvent<{ playheadMs: number }>) =>
            this.session?.scrubMove(e.detail.playheadMs)}
          @scrub-end=${(e: CustomEvent<{ playheadMs: number }>) =>
            this.session?.scrubEnd(e.detail.playheadMs)}
          @seek-time=${(
            e: CustomEvent<{ playheadMs: number; cameraId?: string }>
          ) => this.session?.seekTime(e.detail.playheadMs, e.detail.cameraId)}
          @select-event=${(e: CustomEvent<{ event: TimelineEvent }>) =>
            this.session?.selectEvent(e.detail.event)}
        ></upt-timeline-canvas>
      </ha-card>
    `;
  }
}

window.customCards = window.customCards || [];
if (
  !window.customCards.some((card) => card.type === "unifi-protect-scrubber-card")
) {
  window.customCards.push({
    type: "unifi-protect-scrubber-card",
    name: "UniFi Protect Timeline Scrubber",
    description:
      "Standalone center-locked timeline scrubber with multi-track detections, zoom/jump sheets, and sync_group support.",
    preview: true,
  });
}
