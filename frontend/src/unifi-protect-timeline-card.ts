import { LitElement, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import "./components/controls-bar";
import "./components/event-drawer";
import "./components/timeline-canvas";
import "./components/video-player";
import {
  DEFAULT_VISIBLE_FILTERS,
  MAX_WINDOW_MS,
  MIN_WINDOW_MS,
  UI_ICONS,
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
  INITIAL_CHUNK_DURATION_MS,
  isNearLiveEdge,
  isTimestampInLoadedChunk,
  planScrubTrack,
  planVideoChunk,
  selectChannelForIntent,
  shouldPrefetchNextChunk,
} from "./utils/chunk-planner";
import {
  dedupeAndSortEvents,
  filterEvents,
  findAdjacentEvent,
  groupOverlappingEvents,
} from "./utils/events";
import { centerWindowAround } from "./utils/time";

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
  @state() private timelineCollapsed = false;
  @state() private isLive = true;
  @state() private playing = true;
  @state() private activeEventId: string | null = null;
  @state() private nowMs = Date.now();
  @state() private spanMs = ZOOM_PRESETS["1h"];
  @state() private viewStart = Date.now() - ZOOM_PRESETS["1h"] / 2;
  @state() private viewEnd = Date.now() + ZOOM_PRESETS["1h"] / 2;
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
  @state() private isScrubbing = false;
  @state() private seekSeq = 0;
  @state() private scrubTrackUrl: string | null = null;
  @state() private scrubTrackStartMs = 0;
  @state() private scrubTrackEndMs = 0;

  private dataSource: TimelineDataSource | null = null;
  private initializedHassRef: HomeAssistant | null = null;
  private prefetchedChunk: VideoUrlResult | null = null;
  private prefetchingStartMs: number | null = null;
  private tickTimer?: number;
  private eventFetchTimer?: number;
  private scrubTrackTimer?: number;
  private lastEventFetchKey = "";
  private lastScrubTrackKey = "";
  private loadPlaybackSeq = 0;
  private scrubTrackSeq = 0;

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
      show_filmstrip: true,
      detections_view: "strip",
      show_event_drawer: false,
      group_overlapping_events: true,
      timeline_collapsed: false,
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
      show_filmstrip: true,
      detections_view: "strip",
      group_overlapping_events: true,
      timeline_collapsed: false,
      timeline_height: 150,
      ...config,
    };
    this.activeZoom = zoom;
    this.spanMs = span;
    this.drawerOpen = config.detections_view
      ? config.detections_view === "list"
      : Boolean(config.show_event_drawer);
    this.timelineCollapsed = Boolean(config.timeline_collapsed);
    this.nowMs = now;
    this.playheadMs = now;
    this.playing = true;
    this.syncCenteredWindow(now);
    this.initializedHassRef = null;
    if (this.hass) {
      void this.initDataSource();
    }
  }

  getCardSize(): number {
    let size = this.drawerOpen ? 9 : this.config.show_filmstrip === false ? 6 : 8;
    if (this.timelineCollapsed) size -= 2;
    return Math.max(4, size);
  }

  getGridOptions() {
    return {
      columns: 12,
      min_columns: 6,
      rows: "auto" as const,
    };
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
    if (this.scrubTrackTimer) window.clearTimeout(this.scrubTrackTimer);
  }

  protected updated(changed: Map<string, unknown>): void {
    if (changed.has("hass") && this.hass && this.hass !== this.initializedHassRef) {
      if (!this.dataSource || this.initializedHassRef === null) {
        void this.initDataSource();
      }
    }
  }

  private syncCenteredWindow(centerMs: number): void {
    const next = centerWindowAround(centerMs, this.spanMs);
    this.viewStart = next.start;
    this.viewEnd = next.end;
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
      this.scheduleScrubTrackFetch(250);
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
    const nextNow = Date.now();
    this.nowMs = nextNow;

    if (this.isLive) {
      this.playheadMs = nextNow;
      this.syncCenteredWindow(nextNow);
      if (
        this.dataMode === "enhanced" &&
        this.scrubTrackEndMs > 0 &&
        nextNow - this.scrubTrackEndMs > 90_000
      ) {
        this.scheduleScrubTrackFetch(0);
      }
    }
  }

  private resetScrubTrack(): void {
    if (this.scrubTrackTimer) {
      window.clearTimeout(this.scrubTrackTimer);
      this.scrubTrackTimer = undefined;
    }
    this.scrubTrackSeq += 1;
    this.lastScrubTrackKey = "";
    this.scrubTrackUrl = null;
    this.scrubTrackStartMs = 0;
    this.scrubTrackEndMs = 0;
  }

  private scheduleScrubTrackFetch(delayMs = 500): void {
    if (this.dataMode !== "enhanced") return;
    if (this.scrubTrackTimer) window.clearTimeout(this.scrubTrackTimer);
    this.scrubTrackTimer = window.setTimeout(() => {
      this.scrubTrackTimer = undefined;
      void this.fetchScrubTrackImmediate();
    }, delayMs);
  }

  private async fetchScrubTrackImmediate(): Promise<void> {
    if (this.dataMode !== "enhanced" || !this.dataSource) return;
    const cam = this.getActiveCamera();
    if (!cam) return;

    const now = Date.now();
    const plan = planScrubTrack(this.viewStart, this.viewEnd, now);
    if (!plan) return;

    const scrubCh = cam.scrub_channel ?? cam.high_channel ?? 0;
    const key = `${cam.camera_id}:${plan.start}:${plan.end}:${scrubCh}:${plan.fps}`;
    if (key === this.lastScrubTrackKey) return;
    this.lastScrubTrackKey = key;
    const reqSeq = ++this.scrubTrackSeq;

    try {
      const res = await this.dataSource.getVideoUrl(
        cam,
        plan.start,
        plan.end,
        scrubCh,
        undefined,
        plan.fps
      );
      if (reqSeq !== this.scrubTrackSeq || cam.camera_id !== this.activeCameraId) {
        return;
      }
      if (res && res.url) {
        this.scrubTrackUrl = res.url;
        this.scrubTrackStartMs = res.start;
        this.scrubTrackEndMs = res.end;
      } else {
        this.lastScrubTrackKey = "";
      }
    } catch {
      if (reqSeq === this.scrubTrackSeq) {
        this.lastScrubTrackKey = "";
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
    const buffer = Math.min(
      2 * 60 * 60 * 1000,
      Math.max(30 * 60 * 1000, Math.round(span * 0.5))
    );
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

    const quality = this.config.playback_quality ?? "auto";
    const channel = selectChannelForIntent(intent, quality, cam);

    // Instant in-buffer seek when target lands inside the already-loaded chunk.
    if (
      this.dataMode === "enhanced" &&
      !this.isLive &&
      this.playbackUrl &&
      this.activeChannel === channel &&
      isTimestampInLoadedChunk(targetMs, this.chunkStartMs, this.chunkEndMs)
    ) {
      this.playing = true;
      this.playheadMs = targetMs;
      this.activeEventId = explicitEvent?.id ?? null;
      this.syncCenteredWindow(targetMs);
      this.footageGap = false;
      this.loadingChunk = false;
      this.seekSeq += 1;
      void this.maybePrefetchNext(targetMs);
      return;
    }

    // Reuse an already-prefetched continuation chunk if it covers targetMs.
    if (
      this.dataMode === "enhanced" &&
      this.prefetchedChunk &&
      this.prefetchedChunk.channel === channel &&
      isTimestampInLoadedChunk(
        targetMs,
        this.prefetchedChunk.start,
        this.prefetchedChunk.end
      )
    ) {
      const next = this.prefetchedChunk;
      this.prefetchedChunk = null;
      this.isLive = false;
      this.playing = true;
      this.playheadMs = targetMs;
      this.activeEventId = explicitEvent?.id ?? null;
      this.syncCenteredWindow(targetMs);
      this.playbackUrl = next.url;
      this.downloadUrl = next.download_url;
      this.chunkStartMs = next.start;
      this.chunkEndMs = next.end;
      this.activeChannel = next.channel;
      this.footageGap = false;
      this.loadingChunk = false;
      void this.maybePrefetchNext(targetMs);
      return;
    }

    const chunk = planVideoChunk(targetMs, now, INITIAL_CHUNK_DURATION_MS);
    if (!chunk) {
      this.returnToLive();
      return;
    }

    const requestSeq = ++this.loadPlaybackSeq;
    this.isLive = false;
    this.playing = true;
    this.playheadMs = targetMs;
    this.activeEventId = explicitEvent?.id ?? null;
    this.syncCenteredWindow(targetMs);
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
      if (requestSeq !== this.loadPlaybackSeq || this.isLive) {
        return;
      }
      if (!res || !res.url) {
        this.playbackUrl = null;
        this.downloadUrl = null;
        this.chunkStartMs = 0;
        this.chunkEndMs = 0;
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
      if (requestSeq !== this.loadPlaybackSeq || this.isLive) {
        return;
      }
      this.playbackUrl = null;
      this.downloadUrl = null;
      this.chunkStartMs = 0;
      this.chunkEndMs = 0;
      this.footageGap = true;
    } finally {
      if (requestSeq === this.loadPlaybackSeq) {
        this.loadingChunk = false;
      }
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
    this.loadPlaybackSeq += 1;
    this.nowMs = now;
    this.isLive = true;
    this.isScrubbing = false;
    this.playing = true;
    this.activeEventId = null;
    this.playheadMs = now;
    this.playbackUrl = null;
    this.downloadUrl = null;
    this.chunkStartMs = 0;
    this.chunkEndMs = 0;
    this.footageGap = false;
    this.loadingChunk = false;
    this.prefetchedChunk = null;
    this.syncCenteredWindow(now);
    this.scheduleEventFetch();
    this.scheduleScrubTrackFetch(300);
  }

  private handleSelectCamera(cameraId: string): void {
    if (!cameraId || cameraId === this.activeCameraId) return;
    this.activeCameraId = cameraId;
    this.activeEventId = null;
    this.isScrubbing = false;
    this.lastEventFetchKey = "";
    this.playbackUrl = null;
    this.downloadUrl = null;
    this.chunkStartMs = 0;
    this.chunkEndMs = 0;
    this.prefetchedChunk = null;
    this.resetScrubTrack();
    void this.fetchEventsImmediate();
    this.scheduleScrubTrackFetch(200);
    if (!this.isLive) {
      void this.loadPlaybackAt(this.playheadMs, "play");
    }
  }

  private handleZoomChange(targetSpanMs: number): void {
    const clampedSpan = Math.max(
      MIN_WINDOW_MS,
      Math.min(MAX_WINDOW_MS, targetSpanMs)
    );
    this.spanMs = clampedSpan;
    this.syncCenteredWindow(this.isLive ? this.nowMs : this.playheadMs);
    this.activeZoom =
      ZOOM_ORDER.find(
        (preset) => Math.abs(ZOOM_PRESETS[preset] - clampedSpan) < 2000
      ) ?? null;
    this.scheduleEventFetch();
    this.scheduleScrubTrackFetch(550);
  }

  private handleScrubMove(playheadMs: number): void {
    const clamped = Math.min(this.nowMs, Math.max(0, playheadMs));
    this.isScrubbing = true;
    this.isLive = false;
    this.activeEventId = null;
    this.footageGap = false;
    this.playheadMs = clamped;
    this.syncCenteredWindow(clamped);
    this.scheduleEventFetch();

    if (this.dataMode === "enhanced") {
      if (
        this.playbackUrl &&
        isTimestampInLoadedChunk(clamped, this.chunkStartMs, this.chunkEndMs)
      ) {
        this.seekSeq += 1;
      } else if (
        !this.scrubTrackUrl ||
        clamped < this.scrubTrackStartMs ||
        clamped > this.scrubTrackEndMs
      ) {
        this.scheduleScrubTrackFetch(450);
      }
    }
  }

  private handleScrubEnd(playheadMs: number): void {
    this.isScrubbing = false;
    const now = Date.now();
    this.nowMs = now;
    const clamped = Math.min(now, Math.max(0, playheadMs));
    if (isNearLiveEdge(clamped, now)) {
      this.returnToLive();
      return;
    }
    this.scheduleScrubTrackFetch(300);
    void this.loadPlaybackAt(clamped, "play");
  }

  private handleSeekTime(playheadMs: number, cameraId?: string): void {
    this.isScrubbing = false;
    if (cameraId && cameraId !== this.activeCameraId) {
      this.activeCameraId = cameraId;
      this.lastEventFetchKey = "";
      this.playbackUrl = null;
      this.downloadUrl = null;
      this.chunkStartMs = 0;
      this.chunkEndMs = 0;
      this.prefetchedChunk = null;
      this.resetScrubTrack();
    }
    const clamped = Math.min(Date.now(), Math.max(0, playheadMs));
    if (isNearLiveEdge(clamped, Date.now())) {
      this.returnToLive();
      return;
    }
    this.playheadMs = clamped;
    this.syncCenteredWindow(clamped);
    this.scheduleEventFetch();
    this.scheduleScrubTrackFetch(450);
    void this.loadPlaybackAt(clamped, "play");
  }

  private handleSelectEvent(ev: TimelineEvent): void {
    this.isScrubbing = false;
    if (ev.camera_id && ev.camera_id !== this.activeCameraId) {
      this.activeCameraId = ev.camera_id;
      this.lastEventFetchKey = "";
      this.playbackUrl = null;
      this.downloadUrl = null;
      this.chunkStartMs = 0;
      this.chunkEndMs = 0;
      this.prefetchedChunk = null;
      this.resetScrubTrack();
    }
    this.activeEventId = ev.id;
    this.playheadMs = ev.start;
    this.syncCenteredWindow(ev.start);
    this.scheduleEventFetch();
    this.scheduleScrubTrackFetch(450);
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
    this.isScrubbing = false;
    const base = this.isLive ? this.nowMs : this.playheadMs;
    const target = Math.min(Date.now(), Math.max(0, base + deltaSeconds * 1000));
    if (isNearLiveEdge(target, Date.now())) {
      this.returnToLive();
      return;
    }
    this.playheadMs = target;
    this.syncCenteredWindow(target);
    this.scheduleEventFetch();
    void this.loadPlaybackAt(target, "play");
  }

  private handleTogglePlayPause(): void {
    if (this.isLive) {
      this.handleSkipSeconds(-10);
      return;
    }
    this.playing = !this.playing;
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
      this.syncCenteredWindow(next.start);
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

    const filteredPool = filterEvents(this.events, this.activeFilters);
    const visibleEnd = Math.min(this.viewEnd, this.nowMs);
    const windowEvents = filteredPool.filter(
      (ev) => ev.end >= this.viewStart && ev.start <= visibleEnd
    );
    const rawDrawerEvents = windowEvents.length > 0 ? windowEvents : filteredPool;
    const filmstripEvents =
      this.config.group_overlapping_events !== false
        ? groupOverlappingEvents(rawDrawerEvents)
        : rawDrawerEvents;
    const showDetectionsSection =
      this.config.show_filmstrip !== false || this.drawerOpen;
    const activeEventThumb =
      (this.activeEventId
        ? this.events.find((e) => e.id === this.activeEventId)?.thumbnail_url ??
          filmstripEvents.find((e) => e.id === this.activeEventId)
            ?.thumbnail_url
        : null) ??
      ((activeCam?.entity_id
        ? (this.hass?.states?.[activeCam.entity_id]?.attributes
            ?.entity_picture as string | undefined)
        : undefined) ?? null);

    return html`
      <ha-card class="card-shell">
        ${this.dataMode === "basic"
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

        <upt-video-player
          .hass=${this.hass}
          .camera=${activeCam}
          .cameras=${this.cameras}
          .cardTitle=${this.config.title ?? ""}
          .isLive=${this.isLive}
          .playing=${this.playing}
          .showLiveGrid=${Boolean(
            this.config.mode === "multi" && this.config.show_live_grid
          )}
          .playheadMs=${this.playheadMs}
          .playbackUrl=${this.playbackUrl}
          .downloadUrl=${this.downloadUrl}
          .previewThumbnailUrl=${activeEventThumb}
          .chunkStartMs=${this.chunkStartMs}
          .chunkEndMs=${this.chunkEndMs}
          .loadingChunk=${this.loadingChunk}
          .footageGap=${this.footageGap}
          .isScrubbing=${this.isScrubbing}
          .seekSeq=${this.seekSeq}
          .scrubTrackUrl=${this.scrubTrackUrl}
          .scrubTrackStartMs=${this.scrubTrackStartMs}
          .scrubTrackEndMs=${this.scrubTrackEndMs}
          .dataMode=${this.dataMode}
          .activeChannel=${this.activeChannel}
          .activeCameraId=${activeCam?.camera_id ?? ""}
          .mode=${this.config.mode ?? "single"}
          .events=${this.events}
          .activeFilters=${this.activeFilters}
          .activeEventId=${this.activeEventId}
          .viewStart=${this.viewStart}
          .viewEnd=${this.viewEnd}
          .nowMs=${this.nowMs}
          .activeZoom=${this.activeZoom}
          @return-to-live=${this.returnToLive}
          @toggle-play-pause=${this.handleTogglePlayPause}
          @skip-seconds=${(e: CustomEvent<{ deltaSeconds: number }>) =>
            this.handleSkipSeconds(e.detail.deltaSeconds)}
          @step-event=${(e: CustomEvent<{ direction: "prev" | "next" }>) =>
            this.handleStepEvent(e.detail.direction)}
          @zoom-change=${(e: CustomEvent<{ targetSpanMs: number }>) =>
            this.handleZoomChange(e.detail.targetSpanMs)}
          @select-zoom=${(e: CustomEvent<{ preset: ZoomPreset }>) =>
            this.handleZoomChange(ZOOM_PRESETS[e.detail.preset])}
          @step-zoom=${(e: CustomEvent<{ direction: "in" | "out" }>) => {
            const factor = e.detail.direction === "in" ? 0.5 : 2;
            this.handleZoomChange(this.spanMs * factor);
          }}
          @scrub-move=${(e: CustomEvent<{ playheadMs: number }>) =>
            this.handleScrubMove(e.detail.playheadMs)}
          @scrub-end=${(e: CustomEvent<{ playheadMs: number }>) =>
            this.handleScrubEnd(e.detail.playheadMs)}
          @seek-time=${(
            e: CustomEvent<{ playheadMs: number; cameraId?: string }>
          ) => this.handleSeekTime(e.detail.playheadMs, e.detail.cameraId)}
          @select-event=${(e: CustomEvent<{ event: TimelineEvent }>) =>
            this.handleSelectEvent(e.detail.event)}
          @select-camera=${(e: CustomEvent<{ cameraId: string }>) =>
            this.handleSelectCamera(e.detail.cameraId)}
          @playback-progress=${(e: CustomEvent<{ playheadMs: number }>) => {
            if (this.isScrubbing) return;
            this.playheadMs = e.detail.playheadMs;
            this.syncCenteredWindow(this.playheadMs);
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
          .activeEventId=${this.activeEventId}
          .viewStart=${this.viewStart}
          .viewEnd=${this.viewEnd}
          .playheadMs=${this.playheadMs}
          .nowMs=${this.nowMs}
          .isLive=${this.isLive}
          .activeZoom=${this.activeZoom}
          .heightPx=${this.config.timeline_height ?? 150}
          .dataMode=${this.dataMode}
          .collapsed=${this.timelineCollapsed}
          @toggle-collapse=${() => {
            this.timelineCollapsed = !this.timelineCollapsed;
          }}
          @zoom-change=${(e: CustomEvent<{ targetSpanMs: number }>) =>
            this.handleZoomChange(e.detail.targetSpanMs)}
          @select-zoom=${(e: CustomEvent<{ preset: ZoomPreset }>) =>
            this.handleZoomChange(ZOOM_PRESETS[e.detail.preset])}
          @step-zoom=${(e: CustomEvent<{ direction: "in" | "out" }>) => {
            const factor = e.detail.direction === "in" ? 0.5 : 2;
            this.handleZoomChange(this.spanMs * factor);
          }}
          @jump-to-time=${(e: CustomEvent<{ timeMs: number }>) =>
            this.handleSeekTime(e.detail.timeMs)}
          @return-to-live=${this.returnToLive}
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
          .isLive=${this.isLive}
          .playing=${this.playing}
          .visibleFilters=${visibleFilters}
          .activeFilters=${this.activeFilters}
          @skip-seconds=${(e: CustomEvent<{ deltaSeconds: number }>) =>
            this.handleSkipSeconds(e.detail.deltaSeconds)}
          @toggle-play-pause=${this.handleTogglePlayPause}
          @filters-change=${(e: CustomEvent<{ filters: FilterValue[] }>) => {
            this.activeFilters = e.detail.filters;
          }}
          @step-event=${(e: CustomEvent<{ direction: "prev" | "next" }>) =>
            this.handleStepEvent(e.detail.direction)}
        ></upt-controls-bar>

        <upt-event-drawer
          .visible=${showDetectionsSection}
          .listExpanded=${this.drawerOpen}
          .events=${filmstripEvents}
          .cameras=${this.cameras}
          .showCameraName=${this.config.mode === "multi"}
          .activeEventId=${this.activeEventId}
          @select-event=${(e: CustomEvent<{ event: TimelineEvent }>) =>
            this.handleSelectEvent(e.detail.event)}
          @toggle-drawer=${() => {
            this.drawerOpen = !this.drawerOpen;
          }}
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
      "Home Assistant-native UniFi Protect live view with a center-locked mobile scrubber, smart-detection filters, and detections filmstrip.",
    preview: true,
  });
}
