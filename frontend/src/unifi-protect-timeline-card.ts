import { LitElement, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import "./components/controls-bar";
import "./components/event-drawer";
import "./components/timeline-canvas";
import "./components/video-player";
import {
  DEFAULT_VISIBLE_FILTERS,
  ZOOM_ORDER,
  ZOOM_PRESETS,
} from "./constants";
import { createDataSource, type TimelineDataSource } from "./data/data-source";
import "./editor";
import { cardThemeStyles } from "./styles/theme";
import type {
  CardConfig,
  DataMode,
  FilterValue,
  HomeAssistant,
  ProtectCamera,
  TimelineEvent,
  VideoUrlResult,
  ZoomPreset,
} from "./types";
import {
  DEFAULT_CHUNK_DURATION_MS,
  isNearLiveEdge,
  planVideoChunk,
  selectChannelForIntent,
  shouldPrefetchNextChunk,
} from "./utils/chunk-planner";
import {
  dedupeAndSortEvents,
  filterEvents,
  findAdjacentEvent,
} from "./utils/events";
import { clampWindow, panWindow, zoomWindowAround } from "./utils/time";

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
  @state() private dataMode: DataMode = "enhanced";
  @state() private cameras: ProtectCamera[] = [];
  @state() private activeCameraId = "";
  @state() private events: TimelineEvent[] = [];
  @state() private activeFilters: FilterValue[] = ["all"];
  @state() private drawerOpen = false;
  @state() private isLive = true;
  @state() private nowMs = Date.now();
  @state() private viewStart = Date.now() - ZOOM_PRESETS["1h"];
  @state() private viewEnd = Date.now();
  @state() private playheadMs = Date.now();
  @state() private activeZoom: ZoomPreset | null = "1h";

  @state() private playbackUrl: string | null = null;
  @state() private downloadUrl: string | null = null;
  @state() private chunkStartMs = 0;
  @state() private chunkEndMs = 0;
  @state() private activeChannel = 0;
  @state() private loadingChunk = false;
  @state() private footageGap = false;
  @state() private initializing = false;

  private dataSource: TimelineDataSource | null = null;
  private initializedHassRef: HomeAssistant | null = null;
  private prefetchedChunk: VideoUrlResult | null = null;
  private prefetchingStartMs: number | null = null;
  private tickTimer?: number;
  private eventFetchTimer?: number;
  private scrubFetchTimer?: number;
  private lastEventFetchKey = "";

  static styles = cardThemeStyles;

  static getConfigElement(): HTMLElement {
    return document.createElement("unifi-protect-timeline-card-editor");
  }

  static getStubConfig(hass?: HomeAssistant): CardConfig {
    const firstCam = Object.keys(hass?.states ?? {}).find((id) =>
      id.startsWith("camera.")
    );
    return {
      type: "custom:unifi-protect-timeline-card",
      camera: firstCam ?? "",
      mode: "single",
      default_zoom: "1h",
      playback_quality: "auto",
      show_event_drawer: false,
      timeline_height: 150,
    };
  }

  setConfig(config: CardConfig): void {
    const zoom: ZoomPreset = config.default_zoom ?? "1h";
    const span = ZOOM_PRESETS[zoom] ?? ZOOM_PRESETS["1h"];
    const now = Date.now();
    this.config = {
      mode: "single",
      default_zoom: "1h",
      playback_quality: "auto",
      timeline_height: 150,
      ...config,
    };
    this.activeZoom = zoom;
    this.drawerOpen = Boolean(config.show_event_drawer);
    this.nowMs = now;
    this.viewEnd = now;
    this.viewStart = now - span;
    this.playheadMs = now;
    this.initializedHassRef = null;
    if (this.hass) {
      void this.initDataSource();
    }
  }

  getCardSize(): number {
    return this.drawerOpen ? 8 : 6;
  }

  connectedCallback(): void {
    super.connectedCallback();
    this.tickTimer = window.setInterval(() => this.handleClockTick(), 2000);
    if (this.hass && !this.dataSource) {
      void this.initDataSource();
    }
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    if (this.tickTimer) window.clearInterval(this.tickTimer);
    if (this.eventFetchTimer) window.clearTimeout(this.eventFetchTimer);
    if (this.scrubFetchTimer) window.clearTimeout(this.scrubFetchTimer);
  }

  protected updated(changed: Map<string, unknown>): void {
    if (changed.has("hass") && this.hass && this.hass !== this.initializedHassRef) {
      if (!this.dataSource || this.initializedHassRef === null) {
        void this.initDataSource();
      }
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

  private async initDataSource(): Promise<void> {
    if (!this.hass || this.initializing) return;
    this.initializing = true;
    this.initializedHassRef = this.hass;
    try {
      const { source, cameras } = await createDataSource(
        this.hass,
        this.getConfiguredEntityIds()
      );
      this.dataSource = source;
      this.dataMode = source.mode;
      this.cameras = cameras;
      if (
        cameras.length > 0 &&
        !cameras.some((c) => c.camera_id === this.activeCameraId)
      ) {
        this.activeCameraId = cameras[0].camera_id;
      }
      await this.fetchEventsImmediate();
    } finally {
      this.initializing = false;
    }
  }

  private getActiveCamera(): ProtectCamera | undefined {
    return (
      this.cameras.find((c) => c.camera_id === this.activeCameraId) ??
      this.cameras[0]
    );
  }

  private handleClockTick(): void {
    const prevNow = this.nowMs;
    const nextNow = Date.now();
    const delta = nextNow - prevNow;
    this.nowMs = nextNow;

    if (this.isLive) {
      this.playheadMs = nextNow;
      if (Math.abs(this.viewEnd - prevNow) < 10_000) {
        this.viewStart += delta;
        this.viewEnd += delta;
      }
    }
  }

  private scheduleEventFetch(): void {
    if (this.eventFetchTimer) window.clearTimeout(this.eventFetchTimer);
    this.eventFetchTimer = window.setTimeout(() => {
      void this.fetchEventsImmediate();
    }, 220);
  }

  private async fetchEventsImmediate(): Promise<void> {
    if (!this.dataSource || this.cameras.length === 0) return;
    const camIds =
      this.config.mode === "multi"
        ? this.cameras.map((c) => c.camera_id)
        : [this.getActiveCamera()?.camera_id ?? this.cameras[0].camera_id];

    const span = this.viewEnd - this.viewStart;
    const buffer = Math.min(2 * 60 * 60 * 1000, Math.round(span * 0.25));
    const fetchStart = Math.max(0, Math.round(this.viewStart - buffer));
    const fetchEnd = Math.round(Math.min(this.nowMs, this.viewEnd + buffer));
    const key = `${camIds.join(",")}:${Math.floor(fetchStart / 30_000)}:${Math.floor(
      fetchEnd / 30_000
    )}`;
    if (key === this.lastEventFetchKey) return;
    this.lastEventFetchKey = key;

    const fetched = await this.dataSource.getEvents(camIds, fetchStart, fetchEnd);
    this.events = dedupeAndSortEvents(fetched);
  }

  private async loadPlaybackAt(
    targetMs: number,
    intent: "scrub" | "play",
    explicitEvent?: TimelineEvent
  ): Promise<void> {
    const cam = this.getActiveCamera();
    if (!this.dataSource || !cam) return;

    const now = Date.now();
    this.nowMs = now;
    if (isNearLiveEdge(targetMs, now)) {
      this.returnToLive();
      return;
    }

    const chunk = planVideoChunk(targetMs, now, DEFAULT_CHUNK_DURATION_MS);
    if (!chunk) {
      this.returnToLive();
      return;
    }

    const quality = this.config.playback_quality ?? "auto";
    const channel = selectChannelForIntent(intent, quality, cam);

    this.isLive = false;
    this.playheadMs = targetMs;
    this.activeChannel = channel;
    this.loadingChunk = true;
    this.footageGap = false;
    this.prefetchedChunk = null;
    this.prefetchingStartMs = null;

    try {
      const res = await this.dataSource.getVideoUrl(
        cam,
        chunk.start,
        chunk.end,
        channel,
        explicitEvent
      );
      if (!res || !res.url) {
        this.playbackUrl = null;
        this.downloadUrl = null;
        this.footageGap = true;
        return;
      }
      this.playbackUrl = res.url;
      this.downloadUrl = res.download_url;
      this.chunkStartMs = res.start;
      this.chunkEndMs = res.end;
      this.activeChannel = res.channel;
      this.footageGap = false;
    } catch {
      this.playbackUrl = null;
      this.downloadUrl = null;
      this.footageGap = true;
    } finally {
      this.loadingChunk = false;
    }
  }

  private async maybePrefetchNext(currentMs: number): Promise<void> {
    const cam = this.getActiveCamera();
    if (!this.dataSource || !cam || !this.chunkEndMs) return;
    if (!shouldPrefetchNextChunk(currentMs, this.chunkEndMs, Date.now())) return;
    if (
      this.prefetchedChunk &&
      this.prefetchedChunk.start === this.chunkEndMs
    ) {
      return;
    }
    if (this.prefetchingStartMs === this.chunkEndMs) return;

    const nextChunk = planVideoChunk(
      this.chunkEndMs,
      Date.now(),
      DEFAULT_CHUNK_DURATION_MS
    );
    if (!nextChunk) return;

    this.prefetchingStartMs = nextChunk.start;
    const channel = selectChannelForIntent(
      "play",
      this.config.playback_quality ?? "auto",
      cam
    );
    try {
      const res = await this.dataSource.getVideoUrl(
        cam,
        nextChunk.start,
        nextChunk.end,
        channel
      );
      if (res && res.url) {
        this.prefetchedChunk = res;
      }
    } catch {
      // Non-fatal prefetch error
    } finally {
      this.prefetchingStartMs = null;
    }
  }

  private returnToLive(): void {
    const now = Date.now();
    this.nowMs = now;
    this.isLive = true;
    this.playheadMs = now;
    this.playbackUrl = null;
    this.downloadUrl = null;
    this.chunkStartMs = 0;
    this.chunkEndMs = 0;
    this.footageGap = false;
    this.loadingChunk = false;
    this.prefetchedChunk = null;
    const span = this.viewEnd - this.viewStart;
    this.viewEnd = now;
    this.viewStart = now - span;
    this.scheduleEventFetch();
  }

  private ensurePlayheadVisible(targetMs: number): void {
    const span = this.viewEnd - this.viewStart;
    if (targetMs >= this.viewStart && targetMs <= this.viewEnd) return;
    const centered = clampWindow(
      targetMs - span / 2,
      targetMs + span / 2,
      this.nowMs
    );
    this.viewStart = centered.start;
    this.viewEnd = centered.end;
    this.scheduleEventFetch();
  }

  private handleSelectCamera(cameraId: string): void {
    if (!cameraId || cameraId === this.activeCameraId) return;
    this.activeCameraId = cameraId;
    this.lastEventFetchKey = "";
    void this.fetchEventsImmediate();
    if (!this.isLive) {
      void this.loadPlaybackAt(this.playheadMs, "play");
    }
  }

  private handleZoomChange(targetSpanMs: number, anchorRatio: number): void {
    const next = zoomWindowAround(
      this.viewStart,
      this.viewEnd,
      targetSpanMs,
      anchorRatio,
      this.nowMs
    );
    this.viewStart = next.start;
    this.viewEnd = next.end;
    this.activeZoom =
      ZOOM_ORDER.find(
        (preset) => Math.abs(ZOOM_PRESETS[preset] - (next.end - next.start)) < 2000
      ) ?? null;
    this.scheduleEventFetch();
  }

  private handleScrubMove(playheadMs: number): void {
    this.isLive = false;
    this.playheadMs = playheadMs;
    if (playheadMs < this.viewStart || playheadMs > this.viewEnd) {
      const next = panWindow(
        this.viewStart,
        this.viewEnd,
        playheadMs < this.viewStart
          ? playheadMs - this.viewStart
          : playheadMs - this.viewEnd,
        this.nowMs
      );
      this.viewStart = next.start;
      this.viewEnd = next.end;
    }

    if (this.dataMode === "enhanced") {
      if (this.scrubFetchTimer) window.clearTimeout(this.scrubFetchTimer);
      this.scrubFetchTimer = window.setTimeout(() => {
        void this.loadPlaybackAt(playheadMs, "scrub");
      }, 180);
    }
  }

  private handleScrubEnd(playheadMs: number): void {
    if (this.scrubFetchTimer) window.clearTimeout(this.scrubFetchTimer);
    if (isNearLiveEdge(playheadMs, Date.now())) {
      this.returnToLive();
      return;
    }
    void this.loadPlaybackAt(playheadMs, "play");
  }

  private handleSeekTime(playheadMs: number, cameraId?: string): void {
    if (cameraId && cameraId !== this.activeCameraId) {
      this.activeCameraId = cameraId;
    }
    if (isNearLiveEdge(playheadMs, Date.now())) {
      this.returnToLive();
      return;
    }
    this.ensurePlayheadVisible(playheadMs);
    void this.loadPlaybackAt(playheadMs, "play");
  }

  private handleSelectEvent(ev: TimelineEvent): void {
    if (ev.camera_id && ev.camera_id !== this.activeCameraId) {
      this.activeCameraId = ev.camera_id;
    }
    this.ensurePlayheadVisible(ev.start);
    void this.loadPlaybackAt(ev.start, "play", ev);
  }

  private handleStepEvent(direction: "prev" | "next"): void {
    const cam = this.getActiveCamera();
    const pool =
      this.config.mode === "multi" || !cam
        ? this.events
        : this.events.filter((e) => e.camera_id === cam.camera_id);

    const target = findAdjacentEvent(
      pool,
      this.isLive ? this.nowMs : this.playheadMs,
      direction,
      this.activeFilters
    );
    if (target) {
      this.handleSelectEvent(target);
    }
  }

  private handleSkipSeconds(deltaSeconds: number): void {
    const base = this.isLive ? this.nowMs : this.playheadMs;
    const target = Math.min(Date.now(), Math.max(0, base + deltaSeconds * 1000));
    if (isNearLiveEdge(target, Date.now())) {
      this.returnToLive();
      return;
    }
    this.ensurePlayheadVisible(target);
    void this.loadPlaybackAt(target, "play");
  }

  private handleChunkEnded(chunkEndMs: number): void {
    const now = Date.now();
    if (isNearLiveEdge(chunkEndMs, now)) {
      this.returnToLive();
      return;
    }
    if (this.prefetchedChunk && this.prefetchedChunk.start === chunkEndMs) {
      const next = this.prefetchedChunk;
      this.prefetchedChunk = null;
      this.playbackUrl = next.url;
      this.downloadUrl = next.download_url;
      this.chunkStartMs = next.start;
      this.chunkEndMs = next.end;
      this.playheadMs = next.start;
      this.activeChannel = next.channel;
      return;
    }
    void this.loadPlaybackAt(chunkEndMs, "play");
  }

  protected render() {
    const activeCam = this.getActiveCamera();
    const visibleFilters =
      this.config.visible_filters && this.config.visible_filters.length > 0
        ? this.config.visible_filters
        : DEFAULT_VISIBLE_FILTERS;

    const windowEvents = filterEvents(this.events, this.activeFilters).filter(
      (ev) => ev.end >= this.viewStart && ev.start <= this.viewEnd
    );

    return html`
      <ha-card class="card-shell">
        ${this.config.title || this.dataMode === "basic"
          ? html`
              <div class="card-header">
                <h2 class="card-title">
                  ${this.config.title || activeCam?.name || "UniFi Protect Timeline"}
                </h2>
                <span class="mode-badge ${this.dataMode}">
                  ${this.dataMode === "basic"
                    ? "Basic Mode (Event Clips Only)"
                    : "Enhanced Mode"}
                </span>
              </div>
            `
          : nothing}

        <upt-video-player
          .hass=${this.hass}
          .camera=${activeCam}
          .cameras=${this.cameras}
          .isLive=${this.isLive}
          .showLiveGrid=${Boolean(
            this.config.mode === "multi" && this.config.show_live_grid
          )}
          .playheadMs=${this.playheadMs}
          .playbackUrl=${this.playbackUrl}
          .downloadUrl=${this.downloadUrl}
          .chunkStartMs=${this.chunkStartMs}
          .chunkEndMs=${this.chunkEndMs}
          .loadingChunk=${this.loadingChunk}
          .footageGap=${this.footageGap}
          .dataMode=${this.dataMode}
          .activeChannel=${this.activeChannel}
          @return-to-live=${this.returnToLive}
          @skip-seconds=${(e: CustomEvent<{ deltaSeconds: number }>) =>
            this.handleSkipSeconds(e.detail.deltaSeconds)}
          @select-camera=${(e: CustomEvent<{ cameraId: string }>) =>
            this.handleSelectCamera(e.detail.cameraId)}
          @playback-progress=${(e: CustomEvent<{ playheadMs: number }>) => {
            this.playheadMs = e.detail.playheadMs;
            if (isNearLiveEdge(this.playheadMs, Date.now())) {
              this.returnToLive();
            } else {
              void this.maybePrefetchNext(this.playheadMs);
            }
          }}
          @chunk-ended=${(e: CustomEvent<{ chunkEndMs: number }>) =>
            this.handleChunkEnded(e.detail.chunkEndMs)}
          @video-error=${() => {
            this.footageGap = true;
          }}
        ></upt-video-player>

        <upt-timeline-canvas
          .cameras=${this.cameras}
          .activeCameraId=${activeCam?.camera_id ?? ""}
          .mode=${this.config.mode ?? "single"}
          .events=${this.events}
          .activeFilters=${this.activeFilters}
          .viewStart=${this.viewStart}
          .viewEnd=${this.viewEnd}
          .playheadMs=${this.playheadMs}
          .nowMs=${this.nowMs}
          .isLive=${this.isLive}
          .heightPx=${this.config.timeline_height ?? 150}
          .dataMode=${this.dataMode}
          @zoom-change=${(
            e: CustomEvent<{ targetSpanMs: number; anchorRatio: number }>
          ) => this.handleZoomChange(e.detail.targetSpanMs, e.detail.anchorRatio)}
          @scrub-move=${(e: CustomEvent<{ playheadMs: number }>) =>
            this.handleScrubMove(e.detail.playheadMs)}
          @scrub-end=${(e: CustomEvent<{ playheadMs: number }>) =>
            this.handleScrubEnd(e.detail.playheadMs)}
          @seek-time=${(
            e: CustomEvent<{ playheadMs: number; cameraId?: string }>
          ) => this.handleSeekTime(e.detail.playheadMs, e.detail.cameraId)}
          @select-event=${(e: CustomEvent<{ event: TimelineEvent }>) =>
            this.handleSelectEvent(e.detail.event)}
        ></upt-timeline-canvas>

        <upt-controls-bar
          .cameras=${this.cameras}
          .activeCameraId=${activeCam?.camera_id ?? ""}
          .mode=${this.config.mode ?? "single"}
          .activeZoom=${this.activeZoom}
          .focusTimeMs=${this.isLive ? this.nowMs : this.playheadMs}
          .visibleFilters=${visibleFilters}
          .activeFilters=${this.activeFilters}
          .filteredEventCount=${windowEvents.length}
          .drawerOpen=${this.drawerOpen}
          @select-camera=${(e: CustomEvent<{ cameraId: string }>) =>
            this.handleSelectCamera(e.detail.cameraId)}
          @jump-to-time=${(e: CustomEvent<{ timeMs: number }>) =>
            this.handleSeekTime(e.detail.timeMs)}
          @return-to-live=${this.returnToLive}
          @select-zoom=${(e: CustomEvent<{ preset: ZoomPreset }>) =>
            this.handleZoomChange(ZOOM_PRESETS[e.detail.preset], 0.5)}
          @step-zoom=${(e: CustomEvent<{ direction: "in" | "out" }>) => {
            const curSpan = this.viewEnd - this.viewStart;
            const factor = e.detail.direction === "in" ? 0.5 : 2;
            this.handleZoomChange(curSpan * factor, 0.5);
          }}
          @filters-change=${(e: CustomEvent<{ filters: FilterValue[] }>) => {
            this.activeFilters = e.detail.filters;
          }}
          @step-event=${(e: CustomEvent<{ direction: "prev" | "next" }>) =>
            this.handleStepEvent(e.detail.direction)}
          @toggle-drawer=${() => {
            this.drawerOpen = !this.drawerOpen;
          }}
        ></upt-controls-bar>

        <upt-event-drawer
          .open=${this.drawerOpen}
          .events=${windowEvents}
          .cameras=${this.cameras}
          .showCameraName=${this.config.mode === "multi"}
          @select-event=${(e: CustomEvent<{ event: TimelineEvent }>) =>
            this.handleSelectEvent(e.detail.event)}
        ></upt-event-drawer>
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
      "UniFi Protect-style live view and interactive 24/7 timeline with smart-detection filters.",
    preview: true,
  });
}
