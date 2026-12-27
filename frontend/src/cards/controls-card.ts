import { LitElement, css, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import "../components/controls-bar";
import { acquireSession, type TimelineSession } from "../state/timeline-store";
import { cardThemeStyles } from "../styles/theme";
import type {
  ControlsCardConfig,
  HomeAssistant,
  LovelaceGridOptions,
} from "../types";

@customElement("unifi-protect-controls-card")
export class UnifiProtectControlsCard extends LitElement {
  @property({ attribute: false }) hass?: HomeAssistant;
  @state() private config: ControlsCardConfig = {
    type: "custom:unifi-protect-controls-card",
  };

  private readonly subscriberId = `upt_controls_${Math.random().toString(36).slice(2)}`;
  private session: TimelineSession | null = null;
  private unsubscribe: (() => void) | null = null;

  static styles = [
    cardThemeStyles,
    css`
      ha-card.controls-shell {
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
    return document.createElement("unifi-protect-controls-card-editor");
  }

  static getStubConfig(): ControlsCardConfig {
    return {
      type: "custom:unifi-protect-controls-card",
    };
  }

  setConfig(config: ControlsCardConfig): void {
    const prevSync = this.config.sync_group?.trim() ?? "";
    const nextSync = config.sync_group?.trim() ?? "";
    this.config = { ...config };
    if (this.session && prevSync !== nextSync) {
      this.detachSession();
    }
    this.syncSessionAttachment();
  }

  getCardSize(): number {
    return 1;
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
      mode: this.config.mode,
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

  protected render() {
    const s = this.session?.state;

    return html`
      <ha-card class="card-shell controls-shell">
        ${this.config.title
          ? html`
              <div class="card-header">
                <h2 class="card-title">${this.config.title}</h2>
              </div>
            `
          : nothing}
        <upt-controls-bar
          .isLive=${s?.isLive ?? true}
          .playing=${s?.playing ?? true}
          @skip-seconds=${(e: CustomEvent<{ deltaSeconds: number }>) =>
            this.session?.skipSeconds(e.detail.deltaSeconds)}
          @toggle-play-pause=${() => this.session?.togglePlayPause()}
          @step-event=${(e: CustomEvent<{ direction: "prev" | "next" }>) =>
            this.session?.stepEvent(e.detail.direction)}
        ></upt-controls-bar>
      </ha-card>
    `;
  }
}

window.customCards = window.customCards || [];
if (
  !window.customCards.some((card) => card.type === "unifi-protect-controls-card")
) {
  window.customCards.push({
    type: "unifi-protect-controls-card",
    name: "UniFi Protect Controls",
    description:
      "Standalone 5-button playback transport dock synced via sync_group.",
    preview: true,
  });
}
