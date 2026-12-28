import { LitElement, css, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import "./cards/camera-card";
import "./cards/controls-card";
import "./cards/events-card";
import "./cards/filters-card";
import "./cards/scrubber-card";
import "./components/controls-bar";
import "./components/event-drawer";
import "./components/filter-bar";
import "./components/timeline-canvas";
import "./components/video-player";
import {
  DEFAULT_CARD_SECTIONS,
  DEFAULT_TIMELINE_ACTIVE_CONTROLS,
  DEFAULT_TIMELINE_INACTIVE_CONTROLS,
  DEFAULT_VISIBLE_FILTERS,
  UI_ICONS,
  ZOOM_PRESETS,
} from "./constants";
import "./editor";
import "./editors/card-editors";
import { acquireSession, type TimelineSession } from "./state/timeline-store";
import { cardThemeStyles } from "./styles/theme";
import type {
  CardConfig,
  CardSection,
  FilterValue,
  HomeAssistant,
  LovelaceGridOptions,
  TimelineEvent,
  ZoomPreset,
} from "./types";
import {
  GestureHandler,
  executeHaAction,
  findDefaultProtectCamera,
  hasAction,
  overlayZonesHasControl,
  resolveCardSections,
  resolveFullscreenControlZones,
  resolveOverlayControlZones,
} from "./utils/ha-actions";

declare global {
  interface Window {
    customCards?: Array<Record<string, unknown>>;
  }
}

@customElement("unifi-protect-timeline-card")
export class UnifiProtectTimelineCard extends LitElement {
  @property({ attribute: false }) hass?: HomeAssistant;

  @state() private config: CardConfig = {
    type: "custom:unifi-protect-timeline-card",
  };
  @state() private isFullscreen = false;

  private readonly subscriberId = `upt_main_${Math.random().toString(36).slice(2)}`;
  private session: TimelineSession | null = null;
  private unsubscribe: (() => void) | null = null;
  private gestureHandler: GestureHandler;

  static styles = [
    cardThemeStyles,
    css`
      .video-tap-surface {
        width: 100%;
        overflow: hidden;
      }

      .section-first {
        border-top-left-radius: var(--upt-radius, 12px);
        border-top-right-radius: var(--upt-radius, 12px);
        overflow: hidden;
      }

      .section-last {
        border-bottom-left-radius: var(--upt-radius, 12px);
        border-bottom-right-radius: var(--upt-radius, 12px);
      }

      .section-last:not(upt-timeline-canvas) {
        overflow: hidden;
      }

      upt-timeline-canvas.section-first {
        overflow: visible;
        --upt-scrubber-radius: var(--upt-radius, 12px) var(--upt-radius, 12px) 0 0;
      }

      upt-timeline-canvas.section-last {
        --upt-scrubber-radius: 0 0 var(--upt-radius, 12px) var(--upt-radius, 12px);
      }

      upt-timeline-canvas.section-first.section-last {
        --upt-scrubber-radius: var(--upt-radius, 12px);
      }

      .video-tap-surface.clickable {
        cursor: pointer;
      }
    `,
  ];

  constructor() {
    super();
    this.gestureHandler = new GestureHandler(
      (action) => {
        const entityId =
          this.session?.getActiveCamera()?.entity_id ?? this.config.camera;
        executeHaAction(this, entityId ?? undefined, action, {
          tap_action: this.config.tap_action,
          hold_action: this.config.hold_action,
          double_tap_action: this.config.double_tap_action,
        });
      },
      () => ({
        tap_action: this.config.tap_action,
        hold_action: this.config.hold_action,
        double_tap_action: this.config.double_tap_action,
      }),
      () => this.isFullscreen
    );
  }

  static getConfigElement(): HTMLElement {
    return document.createElement("unifi-protect-timeline-card-editor");
  }

  static getStubConfig(hass?: HomeAssistant): CardConfig {
    return {
      type: "custom:unifi-protect-timeline-card",
      camera: findDefaultProtectCamera(hass),
      mode: "single",
      sections: [...DEFAULT_CARD_SECTIONS],
      default_zoom: "1h",
      playback_quality: "auto",
      detections_view: "strip",
      group_overlapping_events: true,
      timeline_collapsed: false,
      timeline_height: 150,
      inactive_controls: { ...DEFAULT_TIMELINE_INACTIVE_CONTROLS },
      active_controls: {
        bottom_left: [...(DEFAULT_TIMELINE_ACTIVE_CONTROLS.bottom_left ?? [])],
        bottom_right: [...(DEFAULT_TIMELINE_ACTIVE_CONTROLS.bottom_right ?? [])],
      },
      enable_zoom: true,
      aspect_ratio: "16:9",
    };
  }

  setConfig(config: CardConfig): void {
    const prevSync = this.config.sync_group?.trim() ?? "";
    const nextSync = config.sync_group?.trim() ?? "";
    this.config = {
      mode: "single",
      default_zoom: "1h",
      playback_quality: "auto",
      detections_view: "strip",
      group_overlapping_events: true,
      timeline_collapsed: false,
      timeline_height: 150,
      enable_zoom: true,
      aspect_ratio: "16:9",
      ...config,
    };
    if (this.session && prevSync !== nextSync) {
      this.detachSession();
    }
    this.syncSessionAttachment();
  }

  getCardSize(): number {
    const sections = resolveCardSections(this.config);
    let size = 0;
    if (sections.includes("video")) size += 3;
    if (sections.includes("timeline")) {
      size += this.session?.state.timelineCollapsed ? 1 : 2;
    }
    if (sections.includes("controls")) size += 1;
    if (sections.includes("filters")) size += 1;
    if (sections.includes("events")) {
      size += this.session?.state.drawerOpen ? 3 : 2;
    }
    return Math.max(2, size);
  }

  getGridOptions(): LovelaceGridOptions {
    return {
      columns: 12,
      min_columns: 6,
      rows: "auto",
    };
  }

  connectedCallback(): void {
    super.connectedCallback();
    this.syncSessionAttachment();
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.detachSession();
    this.gestureHandler.destroy();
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

  private getResolvedControls() {
    return resolveOverlayControlZones(this.config, {
      inactive: DEFAULT_TIMELINE_INACTIVE_CONTROLS,
      active: DEFAULT_TIMELINE_ACTIVE_CONTROLS,
    });
  }

  private getSessionOptions() {
    const sections = resolveCardSections(this.config);
    const controls = this.getResolvedControls();
    const wantsLastEvent =
      overlayZonesHasControl(controls.inactive, "last_event") ||
      overlayZonesHasControl(controls.active, "last_event");
    const needsEvents =
      sections.includes("timeline") ||
      sections.includes("events") ||
      sections.includes("controls") ||
      sections.includes("filters") ||
      wantsLastEvent;
    const needsScrubTrack =
      sections.includes("timeline") || sections.includes("video");
    const initialList = this.config.detections_view
      ? this.config.detections_view === "list"
      : Boolean(this.config.show_event_drawer);

    return {
      hass: this.hass,
      entityIds: this.getConfiguredEntityIds(),
      mode: this.config.mode ?? "single",
      defaultZoom: this.config.default_zoom,
      defaultFilters: this.config.default_filters,
      playbackQuality: this.config.playback_quality ?? "auto",
      drawerOpen: initialList,
      timelineCollapsed: Boolean(this.config.timeline_collapsed),
      needsEvents,
      needsDataSource: true,
      needsScrubTrack,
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

  private renderSection(section: CardSection, isFirst: boolean, isLast: boolean) {
    const s = this.session?.state;
    const activeCam = this.session?.getActiveCamera();
    const visibleFilters =
      this.config.visible_filters && this.config.visible_filters.length > 0
        ? this.config.visible_filters
        : DEFAULT_VISIBLE_FILTERS;
    const filmstripEvents = this.session
      ? this.session.getDisplayEvents(this.config.group_overlapping_events !== false)
      : [];
    const edgeClasses = `${isFirst ? "section-first" : ""} ${
      isLast ? "section-last" : ""
    }`.trim();

    if (section === "video") {
      const controls = this.getResolvedControls();
      const fullscreenControls = resolveFullscreenControlZones(this.config);
      const wantsLastEvent =
        overlayZonesHasControl(controls.inactive, "last_event") ||
        overlayZonesHasControl(controls.active, "last_event") ||
        (this.isFullscreen &&
          overlayZonesHasControl(fullscreenControls, "last_event"));
      const hasTap = hasAction(this.config.tap_action);
      const hasDoubleTap = hasAction(this.config.double_tap_action);
      const interactive =
        hasTap || hasAction(this.config.hold_action) || hasDoubleTap;
      const lastEvent = wantsLastEvent
        ? this.session?.getLatestEvent(activeCam?.camera_id) ?? null
        : null;
      const activeEventThumb = this.session
        ? this.session.getActiveEventThumb(this.hass, filmstripEvents)
        : null;

      return html`
        <div
          class="video-tap-surface ${edgeClasses} ${interactive && !this.isFullscreen
            ? "clickable"
            : ""}"
          @pointerdown=${this.gestureHandler.handlePointerDown}
          @pointermove=${this.gestureHandler.handlePointerMove}
          @pointerup=${this.gestureHandler.handlePointerUp}
          @pointercancel=${this.gestureHandler.handlePointerCancel}
        >
          <upt-video-player
            .hass=${this.hass}
            .camera=${activeCam}
            .cameras=${s?.cameras ?? []}
            .cardTitle=${this.config.title ?? ""}
            .isLive=${s?.isLive ?? true}
            .playing=${s?.playing ?? true}
            .showLiveGrid=${Boolean(
              (this.config.mode ?? s?.mode) === "multi" && this.config.show_live_grid
            )}
            .playheadMs=${s?.playheadMs ?? Date.now()}
            .playbackUrl=${s?.playbackUrl ?? null}
            .downloadUrl=${s?.downloadUrl ?? null}
            .previewThumbnailUrl=${activeEventThumb}
            .chunkStartMs=${s?.chunkStartMs ?? 0}
            .chunkEndMs=${s?.chunkEndMs ?? 0}
            .loadingChunk=${s?.loadingChunk ?? false}
            .footageGap=${s?.footageGap ?? false}
            .isScrubbing=${s?.isScrubbing ?? false}
            .seekSeq=${s?.seekSeq ?? 0}
            .scrubTrackUrl=${s?.scrubTrackUrl ?? null}
            .scrubTrackStartMs=${s?.scrubTrackStartMs ?? 0}
            .scrubTrackEndMs=${s?.scrubTrackEndMs ?? 0}
            .dataMode=${s?.dataMode ?? "enhanced"}
            .activeChannel=${s?.activeChannel ?? 0}
            .activeCameraId=${activeCam?.camera_id ?? ""}
            .mode=${this.config.mode ?? s?.mode ?? "single"}
            .events=${s?.events ?? []}
            .activeFilters=${s?.activeFilters ?? ["all"]}
            .activeEventId=${s?.activeEventId ?? null}
            .viewStart=${s?.viewStart ?? Date.now() - 1800_000}
            .viewEnd=${s?.viewEnd ?? Date.now() + 1800_000}
            .nowMs=${s?.nowMs ?? Date.now()}
            .activeZoom=${s ? s.activeZoom : "1h"}
            .inactiveControls=${controls.inactive}
            .activeControls=${controls.active}
            .fullscreenControls=${fullscreenControls}
            .enableZoom=${this.config.enable_zoom !== false}
            .lastEvent=${lastEvent}
            .aspectRatio=${this.config.aspect_ratio ?? "16:9"}
            .hasTapAction=${hasTap}
            .hasDoubleTapAction=${hasDoubleTap}
            @fullscreen-change=${(e: CustomEvent<{ fullscreen: boolean }>) => {
              this.isFullscreen = e.detail.fullscreen;
            }}
            @return-to-live=${() => this.session?.returnToLive()}
            @toggle-play-pause=${() => this.session?.togglePlayPause()}
            @skip-seconds=${(e: CustomEvent<{ deltaSeconds: number }>) =>
              this.session?.skipSeconds(e.detail.deltaSeconds)}
            @step-event=${(e: CustomEvent<{ direction: "prev" | "next" }>) =>
              this.session?.stepEvent(e.detail.direction)}
            @zoom-change=${(e: CustomEvent<{ targetSpanMs: number }>) =>
              this.session?.zoom(e.detail.targetSpanMs)}
            @select-zoom=${(e: CustomEvent<{ preset: ZoomPreset }>) =>
              this.session?.zoom(ZOOM_PRESETS[e.detail.preset])}
            @step-zoom=${(e: CustomEvent<{ direction: "in" | "out" }>) =>
              this.session?.stepZoom(e.detail.direction)}
            @scrub-move=${(e: CustomEvent<{ playheadMs: number }>) =>
              this.session?.scrubMove(e.detail.playheadMs)}
            @scrub-end=${(e: CustomEvent<{ playheadMs: number }>) =>
              this.session?.scrubEnd(e.detail.playheadMs)}
            @seek-time=${(
              e: CustomEvent<{ playheadMs: number; cameraId?: string }>
            ) => this.session?.seekTime(e.detail.playheadMs, e.detail.cameraId)}
            @select-event=${(e: CustomEvent<{ event: TimelineEvent }>) =>
              this.session?.selectEvent(e.detail.event)}
            @select-camera=${(e: CustomEvent<{ cameraId: string }>) =>
              this.session?.selectCamera(e.detail.cameraId)}
            @playback-progress=${(e: CustomEvent<{ playheadMs: number }>) =>
              this.session?.reportPlaybackProgress(e.detail.playheadMs)}
            @chunk-ended=${(e: CustomEvent<{ chunkEndMs: number }>) =>
              this.session?.reportChunkEnded(e.detail.chunkEndMs)}
            @video-error=${() => this.session?.reportVideoError()}
          ></upt-video-player>
        </div>
      `;
    }

    if (section === "timeline") {
      return html`
        <upt-timeline-canvas
          class=${edgeClasses}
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
      `;
    }

    if (section === "controls") {
      return html`
        <upt-controls-bar
          class=${edgeClasses}
          .isLive=${s?.isLive ?? true}
          .playing=${s?.playing ?? true}
          @skip-seconds=${(e: CustomEvent<{ deltaSeconds: number }>) =>
            this.session?.skipSeconds(e.detail.deltaSeconds)}
          @toggle-play-pause=${() => this.session?.togglePlayPause()}
          @step-event=${(e: CustomEvent<{ direction: "prev" | "next" }>) =>
            this.session?.stepEvent(e.detail.direction)}
        ></upt-controls-bar>
      `;
    }

    if (section === "filters") {
      return html`
        <upt-filter-bar
          class=${edgeClasses}
          .visibleFilters=${visibleFilters}
          .activeFilters=${s?.activeFilters ?? ["all"]}
          @filters-change=${(e: CustomEvent<{ filters: FilterValue[] }>) =>
            this.session?.setFilters(e.detail.filters)}
        ></upt-filter-bar>
      `;
    }

    if (section === "events") {
      return html`
        <upt-event-drawer
          class=${edgeClasses}
          .visible=${true}
          .listExpanded=${s?.drawerOpen ?? false}
          .events=${filmstripEvents}
          .cameras=${s?.cameras ?? []}
          .showCameraName=${(this.config.mode ?? s?.mode) === "multi"}
          .activeEventId=${s?.activeEventId ?? null}
          @select-event=${(e: CustomEvent<{ event: TimelineEvent }>) =>
            this.session?.selectEvent(e.detail.event)}
          @toggle-drawer=${() => this.session?.toggleDrawer()}
        ></upt-event-drawer>
      `;
    }

    return nothing;
  }

  protected render() {
    const s = this.session?.state;
    const sections = resolveCardSections(this.config);
    const hasNotice = s?.dataMode === "basic";

    return html`
      <ha-card class="card-shell">
        ${hasNotice
          ? html`
              <div class="basic-notice">
                <span class="basic-notice-left">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d=${UI_ICONS.alertCircle}></path>
                  </svg>
                  <span>Basic Mode — event clips only</span>
                </span>
              </div>
            `
          : nothing}
        ${sections.map((section, idx) =>
          this.renderSection(
            section,
            !hasNotice && idx === 0,
            idx === sections.length - 1
          )
        )}
      </ha-card>
    `;
  }
}

window.customCards = window.customCards || [];
if (
  !window.customCards.some(
    (card) => card.type === "unifi-protect-timeline-card"
  )
) {
  window.customCards.push({
    type: "unifi-protect-timeline-card",
    name: "UniFi Protect Timeline Card",
    description:
      "Home Assistant-native UniFi Protect live view with reorderable sections, 8-zone modular overlays, floating zoom dropdown, filters, and sync_group support.",
    preview: true,
  });
}
