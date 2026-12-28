import { LitElement, css, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import "../components/filter-bar";
import { DEFAULT_VISIBLE_FILTERS } from "../constants";
import { acquireSession, type TimelineSession } from "../state/timeline-store";
import { cardThemeStyles } from "../styles/theme";
import type {
  FiltersCardConfig,
  FilterValue,
  HomeAssistant,
  LovelaceGridOptions,
} from "../types";

@customElement("unifi-protect-filters-card")
export class UnifiProtectFiltersCard extends LitElement {
  @property({ attribute: false }) hass?: HomeAssistant;
  @state() private config: FiltersCardConfig = {
    type: "custom:unifi-protect-filters-card",
  };

  private readonly subscriberId = `upt_filters_${Math.random().toString(36).slice(2)}`;
  private session: TimelineSession | null = null;
  private unsubscribe: (() => void) | null = null;

  static styles = [
    cardThemeStyles,
    css`
      ha-card.filters-shell {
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
    return document.createElement("unifi-protect-filters-card-editor");
  }

  static getStubConfig(): FiltersCardConfig {
    return {
      type: "custom:unifi-protect-filters-card",
    };
  }

  setConfig(config: FiltersCardConfig): void {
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

  private getSessionOptions() {
    return {
      hass: this.hass,
      entityIds: [],
      defaultFilters: this.config.default_filters,
      needsEvents: false,
      needsDataSource: false,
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
    const visibleFilters =
      this.config.visible_filters && this.config.visible_filters.length > 0
        ? this.config.visible_filters
        : DEFAULT_VISIBLE_FILTERS;

    return html`
      <ha-card class="card-shell filters-shell">
        ${this.config.title
          ? html`
              <div class="card-header">
                <h2 class="card-title">${this.config.title}</h2>
              </div>
            `
          : nothing}
        <upt-filter-bar
          .visibleFilters=${visibleFilters}
          .activeFilters=${s?.activeFilters ?? ["all"]}
          @filters-change=${(e: CustomEvent<{ filters: FilterValue[] }>) =>
            this.session?.setFilters(e.detail.filters)}
        ></upt-filter-bar>
      </ha-card>
    `;
  }
}

window.customCards = window.customCards || [];
if (
  !window.customCards.some((card) => card.type === "unifi-protect-filters-card")
) {
  window.customCards.push({
    type: "unifi-protect-filters-card",
    name: "UniFi Protect Filters",
    description:
      "Standalone detection filter chip strip synced via sync_group to filter Timeline Scrubber and Events cards together.",
    preview: true,
  });
}
