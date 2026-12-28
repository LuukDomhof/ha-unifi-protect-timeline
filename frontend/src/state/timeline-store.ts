import {
  MAX_WINDOW_MS,
  MIN_WINDOW_MS,
  ZOOM_ORDER,
  ZOOM_PRESETS,
} from "../constants";
import { createDataSource, type TimelineDataSource } from "../data/data-source";
import type {
  DataMode,
  DetectionType,
  FilterValue,
  GroupedTimelineEvent,
  HomeAssistant,
  PlaybackQuality,
  ProtectCamera,
  TimelineEvent,
  VideoUrlResult,
  ViewMode,
  ZoomPreset,
} from "../types";
import {
  DEFAULT_CHUNK_DURATION_MS,
  INITIAL_CHUNK_DURATION_MS,
  isNearLiveEdge,
  isTimestampInLoadedChunk,
  planScrubTrack,
  planVideoChunk,
  selectChannelForIntent,
  shouldPrefetchNextChunk,
} from "../utils/chunk-planner";
import {
  dedupeAndSortEvents,
  filterEvents,
  findAdjacentEvent,
  groupOverlappingEvents,
} from "../utils/events";
import { centerWindowAround } from "../utils/time";

export interface SubscriberOptions {
  hass?: HomeAssistant;
  entityIds: string[];
  mode?: ViewMode;
  defaultZoom?: ZoomPreset;
  defaultFilters?: DetectionType[];
  playbackQuality?: PlaybackQuality;
  drawerOpen?: boolean;
  timelineCollapsed?: boolean;
  needsEvents: boolean;
  needsDataSource: boolean;
  needsScrubTrack?: boolean;
}

export interface TimelineSessionState {
  dataMode: DataMode;
  cameras: ProtectCamera[];
  activeCameraId: string;
  events: TimelineEvent[];
  activeFilters: FilterValue[];
  drawerOpen: boolean;
  timelineCollapsed: boolean;
  isLive: boolean;
  playing: boolean;
  activeEventId: string | null;
  nowMs: number;
  spanMs: number;
  viewStart: number;
  viewEnd: number;
  playheadMs: number;
  activeZoom: ZoomPreset | null;
  playbackUrl: string | null;
  downloadUrl: string | null;
  chunkStartMs: number;
  chunkEndMs: number;
  activeChannel: number;
  loadingChunk: boolean;
  footageGap: boolean;
  initializing: boolean;
  isScrubbing: boolean;
  seekSeq: number;
  scrubTrackUrl: string | null;
  scrubTrackStartMs: number;
  scrubTrackEndMs: number;
  mode: ViewMode;
  playbackQuality: PlaybackQuality;
}

interface SubscriberEntry {
  opts: SubscriberOptions;
  listener: () => void;
}

type TimerHandle = ReturnType<typeof globalThis.setTimeout>;
type IntervalHandle = ReturnType<typeof globalThis.setInterval>;

const sharedSessions = new Map<string, TimelineSession>();

export function acquireSession(syncGroup?: string): TimelineSession {
  const key = syncGroup?.trim();
  if (!key) {
    return new TimelineSession();
  }
  const existing = sharedSessions.get(key);
  if (existing) {
    return existing;
  }
  const created = new TimelineSession(key);
  sharedSessions.set(key, created);
  return created;
}

export function getActiveSyncGroups(): string[] {
  return Array.from(sharedSessions.keys()).sort((a, b) => a.localeCompare(b));
}

export function clearSharedSessions(): void {
  for (const session of sharedSessions.values()) {
    session.dispose();
  }
  sharedSessions.clear();
}

export class TimelineSession {
  readonly syncGroup?: string;

  private _state: TimelineSessionState;
  private subscribers = new Map<string, SubscriberEntry>();
  private hass?: HomeAssistant;
  private dataSource: TimelineDataSource | null = null;
  private mergedEntityIds: string[] = [];
  private initializedEntityKey: string | null = null;
  private needsReinit = false;
  private prefetchedChunk: VideoUrlResult | null = null;
  private prefetchingStartMs: number | null = null;
  private tickTimer: IntervalHandle | null = null;
  private eventFetchTimer: TimerHandle | null = null;
  private scrubTrackTimer: TimerHandle | null = null;
  private lastEventFetchKey = "";
  private lastScrubTrackKey = "";
  private loadPlaybackSeq = 0;
  private scrubTrackSeq = 0;
  private userAdjustedWindow = false;
  private userAdjustedFilters = false;
  private hasExplicitZoom = false;
  private drawerInitialized = false;
  private collapsedInitialized = false;

  constructor(syncGroup?: string) {
    this.syncGroup = syncGroup;
    const now = Date.now();
    const spanMs = ZOOM_PRESETS["1h"];
    const win = centerWindowAround(now, spanMs);
    this._state = {
      dataMode: "enhanced",
      cameras: [],
      activeCameraId: "",
      events: [],
      activeFilters: ["all"],
      drawerOpen: false,
      timelineCollapsed: false,
      isLive: true,
      playing: true,
      activeEventId: null,
      nowMs: now,
      spanMs,
      viewStart: win.start,
      viewEnd: win.end,
      playheadMs: now,
      activeZoom: "1h",
      playbackUrl: null,
      downloadUrl: null,
      chunkStartMs: 0,
      chunkEndMs: 0,
      activeChannel: 0,
      loadingChunk: false,
      footageGap: false,
      initializing: false,
      isScrubbing: false,
      seekSeq: 0,
      scrubTrackUrl: null,
      scrubTrackStartMs: 0,
      scrubTrackEndMs: 0,
      mode: "single",
      playbackQuality: "auto",
    };
  }

  get state(): Readonly<TimelineSessionState> {
    return this._state;
  }

  get subscriberCount(): number {
    return this.subscribers.size;
  }

  get hasTickTimer(): boolean {
    return this.tickTimer !== null;
  }

  attachSubscriber(
    subscriberId: string,
    opts: SubscriberOptions,
    listener: () => void
  ): () => void {
    this.subscribers.set(subscriberId, { opts: { ...opts }, listener });
    this.reconcileConfig();
    this.syncTimers();
    this.maybeEnsureDataSource();
    this.maybeFetchEventsIfNeeded();
    this.maybeFetchScrubTrackIfNeeded();

    return () => {
      this.subscribers.delete(subscriberId);
      if (this.subscribers.size === 0) {
        this.clearAllTimers();
      } else {
        this.reconcileConfig();
        this.syncTimers();
      }
    };
  }

  updateSubscriber(subscriberId: string, opts: SubscriberOptions): void {
    const entry = this.subscribers.get(subscriberId);
    if (!entry) return;
    entry.opts = { ...opts };
    this.reconcileConfig();
    this.syncTimers();
    this.maybeEnsureDataSource();
    this.maybeFetchEventsIfNeeded();
    this.maybeFetchScrubTrackIfNeeded();
  }

  dispose(): void {
    this.clearAllTimers();
    this.subscribers.clear();
  }

  private clearAllTimers(): void {
    if (this.tickTimer !== null) {
      globalThis.clearInterval(this.tickTimer);
      this.tickTimer = null;
    }
    if (this.eventFetchTimer !== null) {
      globalThis.clearTimeout(this.eventFetchTimer);
      this.eventFetchTimer = null;
    }
    if (this.scrubTrackTimer !== null) {
      globalThis.clearTimeout(this.scrubTrackTimer);
      this.scrubTrackTimer = null;
    }
  }

  private anySubscriberNeedsDataSource(): boolean {
    for (const { opts } of this.subscribers.values()) {
      if (opts.needsDataSource || opts.needsEvents || opts.needsScrubTrack) {
        return true;
      }
    }
    return false;
  }

  private anySubscriberNeedsEvents(): boolean {
    for (const { opts } of this.subscribers.values()) {
      if (opts.needsEvents) return true;
    }
    return false;
  }

  private anySubscriberNeedsScrubTrack(): boolean {
    for (const { opts } of this.subscribers.values()) {
      if (opts.needsScrubTrack) return true;
    }
    return false;
  }

  private syncTimers(): void {
    const needsTick =
      this.subscribers.size > 0 &&
      (this.anySubscriberNeedsEvents() ||
        this.anySubscriberNeedsScrubTrack() ||
        !this._state.isLive ||
        this.anySubscriberNeedsDataSource());

    if (needsTick && this.tickTimer === null) {
      this.tickTimer = globalThis.setInterval(() => this.handleClockTick(), 2000);
    } else if (!needsTick && this.tickTimer !== null) {
      globalThis.clearInterval(this.tickTimer);
      this.tickTimer = null;
    }
  }

  private reconcileConfig(): void {
    const merged: string[] = [];
    let nextMode: ViewMode = "single";
    let nextQuality: PlaybackQuality = "auto";
    let nextHass: HomeAssistant | undefined;
    let configuredDefaultFilters: FilterValue[] | null = null;
    let statePatched = false;
    let nextState = this._state;

    for (const { opts } of this.subscribers.values()) {
      if (opts.hass) nextHass = opts.hass;
      for (const rawId of opts.entityIds) {
        const id = rawId?.trim();
        if (id && !merged.includes(id)) {
          merged.push(id);
        }
      }
      if (opts.mode === "multi") {
        nextMode = "multi";
      }
      if (
        opts.playbackQuality &&
        opts.playbackQuality !== "auto" &&
        nextQuality === "auto"
      ) {
        nextQuality = opts.playbackQuality;
      }
      if (
        !this.userAdjustedFilters &&
        configuredDefaultFilters === null &&
        Array.isArray(opts.defaultFilters) &&
        opts.defaultFilters.length > 0
      ) {
        const sanitized: FilterValue[] = [];
        let includesAll = false;
        for (const raw of opts.defaultFilters) {
          const token = String(raw ?? "").trim() as FilterValue;
          if (!token) continue;
          if (token === "all") {
            includesAll = true;
            break;
          }
          if (!sanitized.includes(token)) {
            sanitized.push(token);
          }
        }
        configuredDefaultFilters =
          includesAll || sanitized.length === 0 ? ["all"] : sanitized;
      }
      if (!this.userAdjustedWindow && opts.defaultZoom && !this.hasExplicitZoom) {
        const spanMs = ZOOM_PRESETS[opts.defaultZoom] ?? ZOOM_PRESETS["1h"];
        const now = Date.now();
        const center = nextState.isLive ? now : nextState.playheadMs;
        const win = centerWindowAround(center, spanMs);
        this.hasExplicitZoom = true;
        nextState = {
          ...nextState,
          activeZoom: opts.defaultZoom,
          spanMs,
          nowMs: now,
          viewStart: win.start,
          viewEnd: win.end,
          playheadMs: center,
        };
        statePatched = true;
      }
      if (!this.drawerInitialized && typeof opts.drawerOpen === "boolean") {
        this.drawerInitialized = true;
        nextState = { ...nextState, drawerOpen: opts.drawerOpen };
        statePatched = true;
      }
      if (
        !this.collapsedInitialized &&
        typeof opts.timelineCollapsed === "boolean"
      ) {
        this.collapsedInitialized = true;
        nextState = {
          ...nextState,
          timelineCollapsed: opts.timelineCollapsed,
        };
        statePatched = true;
      }
    }

    if (!this.userAdjustedFilters) {
      const targetFilters: FilterValue[] = configuredDefaultFilters ?? ["all"];
      const sameFilters =
        targetFilters.length === nextState.activeFilters.length &&
        targetFilters.every((val, idx) => val === nextState.activeFilters[idx]);
      if (!sameFilters) {
        nextState = { ...nextState, activeFilters: targetFilters };
        statePatched = true;
      }
    }

    if (nextHass) {
      this.hass = nextHass;
    }

    const modeChanged = nextMode !== nextState.mode;
    const qualityChanged = nextQuality !== nextState.playbackQuality;
    this.mergedEntityIds = merged;

    if (modeChanged || qualityChanged) {
      nextState = {
        ...nextState,
        mode: nextMode,
        playbackQuality: nextQuality,
      };
      if (modeChanged) {
        this.lastEventFetchKey = "";
      }
      statePatched = true;
    }

    if (statePatched) {
      this._state = nextState;
      this.notify();
    }
  }

  private getEntityKey(): string {
    return this.mergedEntityIds.join(",");
  }

  private maybeEnsureDataSource(): void {
    if (!this.hass || !this.anySubscriberNeedsDataSource()) return;
    const entityKey = this.getEntityKey();
    if (this.dataSource && this.initializedEntityKey === entityKey) {
      return;
    }
    if (this._state.initializing) {
      this.needsReinit = true;
      return;
    }
    void this.initDataSource();
  }

  private maybeFetchEventsIfNeeded(): void {
    if (!this.dataSource || !this.anySubscriberNeedsEvents()) return;
    if (this._state.cameras.length === 0) return;
    if (this.lastEventFetchKey === "") {
      void this.fetchEventsImmediate();
    }
  }

  private maybeFetchScrubTrackIfNeeded(): void {
    if (
      !this.dataSource ||
      this._state.dataMode !== "enhanced" ||
      !this.anySubscriberNeedsScrubTrack()
    ) {
      return;
    }
    if (this._state.cameras.length === 0) return;
    if (this.lastScrubTrackKey === "" && this.scrubTrackTimer === null) {
      this.scheduleScrubTrackFetch(250);
    }
  }

  private async initDataSource(): Promise<void> {
    if (!this.hass || this._state.initializing) return;
    const targetHass = this.hass;
    const entityIds = [...this.mergedEntityIds];
    const entityKey = entityIds.join(",");

    this.needsReinit = false;
    this.initializedEntityKey = entityKey;
    this.setState({ initializing: true });

    try {
      const { source, cameras } = await createDataSource(targetHass, entityIds);
      this.dataSource = source;
      const nextActiveCam =
        cameras.length > 0 &&
        !cameras.some((c) => c.camera_id === this._state.activeCameraId)
          ? cameras[0].camera_id
          : this._state.activeCameraId;

      this.lastEventFetchKey = "";
      this.lastScrubTrackKey = "";
      this.setState({
        dataMode: source.mode,
        cameras,
        activeCameraId: nextActiveCam,
        initializing: false,
      });

      if (this.anySubscriberNeedsEvents()) {
        await this.fetchEventsImmediate();
      }
      if (this.anySubscriberNeedsScrubTrack()) {
        this.scheduleScrubTrackFetch(250);
      }
    } catch {
      this.setState({ initializing: false });
    } finally {
      if (this.needsReinit && this.subscribers.size > 0) {
        this.needsReinit = false;
        this.maybeEnsureDataSource();
      }
    }
  }

  private setState(patch: Partial<TimelineSessionState>): void {
    this._state = { ...this._state, ...patch };
    this.notify();
  }

  private notify(): void {
    for (const { listener } of this.subscribers.values()) {
      listener();
    }
  }

  getActiveCamera(): ProtectCamera | undefined {
    return (
      this._state.cameras.find((c) => c.camera_id === this._state.activeCameraId) ??
      this._state.cameras[0]
    );
  }

  getFilteredEvents(): TimelineEvent[] {
    return filterEvents(this._state.events, this._state.activeFilters);
  }

  getWindowEvents(): TimelineEvent[] {
    const visibleEnd = Math.min(this._state.viewEnd, this._state.nowMs);
    return this.getFilteredEvents().filter(
      (ev) => ev.end >= this._state.viewStart && ev.start <= visibleEnd
    );
  }

  getDisplayEvents(
    groupOverlapping = true
  ): (TimelineEvent | GroupedTimelineEvent)[] {
    const filteredPool = this.getFilteredEvents();
    const visibleEnd = Math.min(this._state.viewEnd, this._state.nowMs);
    const windowEvents = filteredPool.filter(
      (ev) => ev.end >= this._state.viewStart && ev.start <= visibleEnd
    );
    const rawDrawerEvents = windowEvents.length > 0 ? windowEvents : filteredPool;
    return groupOverlapping
      ? groupOverlappingEvents(rawDrawerEvents)
      : rawDrawerEvents;
  }

  getLatestEvent(cameraId?: string): TimelineEvent | null {
    const pool = cameraId
      ? this._state.events.filter(
          (ev) => ev.camera_id === cameraId || ev.entity_id === cameraId
        )
      : this._state.events;
    if (pool.length === 0) return null;
    return pool.reduce((latest, cur) => (cur.start > latest.start ? cur : latest));
  }

  getActiveEventThumb(
    hass?: HomeAssistant,
    displayEvents: (TimelineEvent | GroupedTimelineEvent)[] = []
  ): string | null {
    const activeCam = this.getActiveCamera();
    const activeId = this._state.activeEventId;
    const activeThumb = activeId
      ? this._state.events.find((e) => e.id === activeId)?.thumbnail_url ??
        displayEvents.find((e) => e.id === activeId)?.thumbnail_url
      : null;
    if (activeThumb) return activeThumb;

    const entityPic = activeCam?.entity_id
      ? (hass?.states?.[activeCam.entity_id]?.attributes?.entity_picture as
          | string
          | undefined)
      : undefined;
    return entityPic ?? null;
  }

  private handleClockTick(): void {
    const nextNow = Date.now();
    if (this._state.isLive) {
      const win = centerWindowAround(nextNow, this._state.spanMs);
      this.setState({
        nowMs: nextNow,
        playheadMs: nextNow,
        viewStart: win.start,
        viewEnd: win.end,
      });
      if (
        this._state.dataMode === "enhanced" &&
        this.anySubscriberNeedsScrubTrack() &&
        this._state.scrubTrackEndMs > 0 &&
        nextNow - this._state.scrubTrackEndMs > 90_000
      ) {
        this.scheduleScrubTrackFetch(0);
      }
    } else {
      this.setState({ nowMs: nextNow });
    }
  }

  private resetScrubTrack(): {
    scrubTrackUrl: null;
    scrubTrackStartMs: number;
    scrubTrackEndMs: number;
  } {
    if (this.scrubTrackTimer !== null) {
      globalThis.clearTimeout(this.scrubTrackTimer);
      this.scrubTrackTimer = null;
    }
    this.scrubTrackSeq += 1;
    this.lastScrubTrackKey = "";
    return {
      scrubTrackUrl: null,
      scrubTrackStartMs: 0,
      scrubTrackEndMs: 0,
    };
  }

  private scheduleScrubTrackFetch(delayMs = 500): void {
    if (
      this._state.dataMode !== "enhanced" ||
      !this.anySubscriberNeedsScrubTrack()
    ) {
      return;
    }
    if (this.scrubTrackTimer !== null) {
      globalThis.clearTimeout(this.scrubTrackTimer);
    }
    this.scrubTrackTimer = globalThis.setTimeout(() => {
      this.scrubTrackTimer = null;
      void this.fetchScrubTrackImmediate();
    }, delayMs);
  }

  async fetchScrubTrackImmediate(): Promise<void> {
    if (
      this._state.dataMode !== "enhanced" ||
      !this.dataSource ||
      !this.anySubscriberNeedsScrubTrack()
    ) {
      return;
    }
    const cam = this.getActiveCamera();
    if (!cam) return;

    const now = Date.now();
    const plan = planScrubTrack(this._state.viewStart, this._state.viewEnd, now);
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
      if (
        reqSeq !== this.scrubTrackSeq ||
        cam.camera_id !== this._state.activeCameraId
      ) {
        return;
      }
      if (res && res.url) {
        this.setState({
          scrubTrackUrl: res.url,
          scrubTrackStartMs: res.start,
          scrubTrackEndMs: res.end,
        });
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
    if (!this.anySubscriberNeedsEvents()) return;
    if (this.eventFetchTimer !== null) {
      globalThis.clearTimeout(this.eventFetchTimer);
    }
    this.eventFetchTimer = globalThis.setTimeout(() => {
      this.eventFetchTimer = null;
      void this.fetchEventsImmediate();
    }, 220);
  }

  async fetchEventsImmediate(): Promise<void> {
    if (
      !this.dataSource ||
      this._state.cameras.length === 0 ||
      !this.anySubscriberNeedsEvents()
    ) {
      return;
    }
    const camIds =
      this._state.mode === "multi"
        ? this._state.cameras.map((c) => c.camera_id)
        : [this.getActiveCamera()?.camera_id ?? this._state.cameras[0].camera_id];

    const span = this._state.viewEnd - this._state.viewStart;
    const buffer = Math.min(
      2 * 60 * 60 * 1000,
      Math.max(30 * 60 * 1000, Math.round(span * 0.5))
    );
    const fetchStart = Math.max(0, Math.round(this._state.viewStart - buffer));
    const fetchEnd = Math.round(
      Math.min(this._state.nowMs, this._state.viewEnd + buffer)
    );
    const key = `${camIds.join(",")}:${Math.floor(fetchStart / 30_000)}:${Math.floor(
      fetchEnd / 30_000
    )}`;
    if (key === this.lastEventFetchKey) return;
    this.lastEventFetchKey = key;

    const fetched = await this.dataSource.getEvents(camIds, fetchStart, fetchEnd);
    this.setState({ events: dedupeAndSortEvents(fetched) });
  }

  async loadPlaybackAt(
    targetMs: number,
    intent: "scrub" | "play",
    explicitEvent?: TimelineEvent
  ): Promise<void> {
    const cam = this.getActiveCamera();
    if (!this.dataSource || !cam) return;

    const now = Date.now();
    if (isNearLiveEdge(targetMs, now)) {
      this.returnToLive();
      return;
    }

    const channel = selectChannelForIntent(
      intent,
      this._state.playbackQuality,
      cam
    );

    // Instant in-buffer seek when target lands inside the already-loaded chunk.
    if (
      this._state.dataMode === "enhanced" &&
      !this._state.isLive &&
      this._state.playbackUrl &&
      this._state.activeChannel === channel &&
      isTimestampInLoadedChunk(
        targetMs,
        this._state.chunkStartMs,
        this._state.chunkEndMs
      )
    ) {
      const win = centerWindowAround(targetMs, this._state.spanMs);
      this.setState({
        nowMs: now,
        playing: true,
        playheadMs: targetMs,
        activeEventId: explicitEvent?.id ?? null,
        viewStart: win.start,
        viewEnd: win.end,
        footageGap: false,
        loadingChunk: false,
        seekSeq: this._state.seekSeq + 1,
      });
      void this.maybePrefetchNext(targetMs);
      return;
    }

    // Reuse an already-prefetched continuation chunk if it covers targetMs.
    if (
      this._state.dataMode === "enhanced" &&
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
      const win = centerWindowAround(targetMs, this._state.spanMs);
      this.setState({
        nowMs: now,
        isLive: false,
        playing: true,
        playheadMs: targetMs,
        activeEventId: explicitEvent?.id ?? null,
        viewStart: win.start,
        viewEnd: win.end,
        playbackUrl: next.url,
        downloadUrl: next.download_url,
        chunkStartMs: next.start,
        chunkEndMs: next.end,
        activeChannel: next.channel,
        footageGap: false,
        loadingChunk: false,
      });
      this.syncTimers();
      void this.maybePrefetchNext(targetMs);
      return;
    }

    const chunk = planVideoChunk(targetMs, now, INITIAL_CHUNK_DURATION_MS);
    if (!chunk) {
      this.returnToLive();
      return;
    }

    const requestSeq = ++this.loadPlaybackSeq;
    const win = centerWindowAround(targetMs, this._state.spanMs);
    this.prefetchedChunk = null;
    this.prefetchingStartMs = null;
    this.setState({
      nowMs: now,
      isLive: false,
      playing: true,
      playheadMs: targetMs,
      activeEventId: explicitEvent?.id ?? null,
      viewStart: win.start,
      viewEnd: win.end,
      activeChannel: channel,
      loadingChunk: true,
      footageGap: false,
    });
    this.syncTimers();

    try {
      const res = await this.dataSource.getVideoUrl(
        cam,
        chunk.start,
        chunk.end,
        channel,
        explicitEvent
      );
      if (requestSeq !== this.loadPlaybackSeq || this._state.isLive) {
        return;
      }
      if (!res || !res.url) {
        this.setState({
          playbackUrl: null,
          downloadUrl: null,
          chunkStartMs: 0,
          chunkEndMs: 0,
          footageGap: true,
        });
        return;
      }
      this.setState({
        playbackUrl: res.url,
        downloadUrl: res.download_url,
        chunkStartMs: res.start,
        chunkEndMs: res.end,
        activeChannel: res.channel,
        footageGap: false,
      });
    } catch {
      if (requestSeq !== this.loadPlaybackSeq || this._state.isLive) {
        return;
      }
      this.setState({
        playbackUrl: null,
        downloadUrl: null,
        chunkStartMs: 0,
        chunkEndMs: 0,
        footageGap: true,
      });
    } finally {
      if (requestSeq === this.loadPlaybackSeq) {
        this.setState({ loadingChunk: false });
      }
    }
  }

  private async maybePrefetchNext(currentMs: number): Promise<void> {
    const cam = this.getActiveCamera();
    if (!this.dataSource || !cam || !this._state.chunkEndMs) return;
    if (!shouldPrefetchNextChunk(currentMs, this._state.chunkEndMs, Date.now())) {
      return;
    }
    if (
      this.prefetchedChunk &&
      this.prefetchedChunk.start === this._state.chunkEndMs
    ) {
      return;
    }
    if (this.prefetchingStartMs === this._state.chunkEndMs) return;

    const nextChunk = planVideoChunk(
      this._state.chunkEndMs,
      Date.now(),
      DEFAULT_CHUNK_DURATION_MS
    );
    if (!nextChunk) return;

    this.prefetchingStartMs = nextChunk.start;
    const channel = selectChannelForIntent(
      "play",
      this._state.playbackQuality,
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

  returnToLive(): void {
    const now = Date.now();
    this.loadPlaybackSeq += 1;
    this.prefetchedChunk = null;
    this.prefetchingStartMs = null;
    const win = centerWindowAround(now, this._state.spanMs);
    this.setState({
      nowMs: now,
      isLive: true,
      isScrubbing: false,
      playing: true,
      activeEventId: null,
      playheadMs: now,
      playbackUrl: null,
      downloadUrl: null,
      chunkStartMs: 0,
      chunkEndMs: 0,
      footageGap: false,
      loadingChunk: false,
      viewStart: win.start,
      viewEnd: win.end,
    });
    this.syncTimers();
    this.scheduleEventFetch();
    this.scheduleScrubTrackFetch(300);
  }

  selectCamera(cameraId: string): void {
    if (!cameraId || cameraId === this._state.activeCameraId) return;
    this.lastEventFetchKey = "";
    this.prefetchedChunk = null;
    this.prefetchingStartMs = null;
    const scrubReset = this.resetScrubTrack();
    this.setState({
      activeCameraId: cameraId,
      activeEventId: null,
      isScrubbing: false,
      playbackUrl: null,
      downloadUrl: null,
      chunkStartMs: 0,
      chunkEndMs: 0,
      ...scrubReset,
    });
    void this.fetchEventsImmediate();
    this.scheduleScrubTrackFetch(200);
    if (!this._state.isLive) {
      void this.loadPlaybackAt(this._state.playheadMs, "play");
    }
  }

  zoom(targetSpanMs: number): void {
    this.userAdjustedWindow = true;
    const clampedSpan = Math.max(
      MIN_WINDOW_MS,
      Math.min(MAX_WINDOW_MS, targetSpanMs)
    );
    const center = this._state.isLive ? this._state.nowMs : this._state.playheadMs;
    const win = centerWindowAround(center, clampedSpan);
    const activeZoom =
      ZOOM_ORDER.find(
        (preset) => Math.abs(ZOOM_PRESETS[preset] - clampedSpan) < 2000
      ) ?? null;
    this.setState({
      spanMs: clampedSpan,
      viewStart: win.start,
      viewEnd: win.end,
      activeZoom,
    });
    this.scheduleEventFetch();
    this.scheduleScrubTrackFetch(550);
  }

  selectZoomPreset(preset: ZoomPreset): void {
    this.zoom(ZOOM_PRESETS[preset]);
  }

  stepZoom(direction: "in" | "out"): void {
    const curSpan = this._state.spanMs;
    if (direction === "in") {
      const target = ZOOM_ORDER.find(
        (preset) => ZOOM_PRESETS[preset] < curSpan - 2000
      );
      const nextPreset = target ?? ZOOM_ORDER[ZOOM_ORDER.length - 1];
      this.zoom(ZOOM_PRESETS[nextPreset]);
      return;
    }

    const target = [...ZOOM_ORDER]
      .reverse()
      .find((preset) => ZOOM_PRESETS[preset] > curSpan + 2000);
    const nextPreset = target ?? ZOOM_ORDER[0];
    this.zoom(ZOOM_PRESETS[nextPreset]);
  }

  scrubMove(playheadMs: number): void {
    this.userAdjustedWindow = true;
    const clamped = Math.min(this._state.nowMs, Math.max(0, playheadMs));
    const win = centerWindowAround(clamped, this._state.spanMs);
    const inLoadedMainChunk =
      this._state.dataMode === "enhanced" &&
      Boolean(this._state.playbackUrl) &&
      isTimestampInLoadedChunk(
        clamped,
        this._state.chunkStartMs,
        this._state.chunkEndMs
      );

    this.setState({
      isScrubbing: true,
      isLive: false,
      activeEventId: null,
      footageGap: false,
      playheadMs: clamped,
      viewStart: win.start,
      viewEnd: win.end,
      seekSeq: inLoadedMainChunk ? this._state.seekSeq + 1 : this._state.seekSeq,
    });
    this.syncTimers();
    this.scheduleEventFetch();

    if (
      this._state.dataMode === "enhanced" &&
      !inLoadedMainChunk &&
      (!this._state.scrubTrackUrl ||
        clamped < this._state.scrubTrackStartMs ||
        clamped > this._state.scrubTrackEndMs)
    ) {
      this.scheduleScrubTrackFetch(450);
    }
  }

  scrubEnd(playheadMs: number): void {
    const now = Date.now();
    const clamped = Math.min(now, Math.max(0, playheadMs));
    this.setState({ isScrubbing: false, nowMs: now });
    if (isNearLiveEdge(clamped, now)) {
      this.returnToLive();
      return;
    }
    this.scheduleScrubTrackFetch(300);
    void this.loadPlaybackAt(clamped, "play");
  }

  seekTime(playheadMs: number, cameraId?: string): void {
    const patch: Partial<TimelineSessionState> = { isScrubbing: false };
    if (cameraId && cameraId !== this._state.activeCameraId) {
      this.lastEventFetchKey = "";
      this.prefetchedChunk = null;
      this.prefetchingStartMs = null;
      Object.assign(patch, {
        activeCameraId: cameraId,
        playbackUrl: null,
        downloadUrl: null,
        chunkStartMs: 0,
        chunkEndMs: 0,
        ...this.resetScrubTrack(),
      });
    }
    const now = Date.now();
    const clamped = Math.min(now, Math.max(0, playheadMs));
    if (isNearLiveEdge(clamped, now)) {
      if (Object.keys(patch).length > 1) this.setState(patch);
      this.returnToLive();
      return;
    }
    const win = centerWindowAround(clamped, this._state.spanMs);
    this.setState({
      ...patch,
      nowMs: now,
      playheadMs: clamped,
      viewStart: win.start,
      viewEnd: win.end,
    });
    this.scheduleEventFetch();
    this.scheduleScrubTrackFetch(450);
    void this.loadPlaybackAt(clamped, "play");
  }

  selectEvent(ev: TimelineEvent): void {
    const patch: Partial<TimelineSessionState> = { isScrubbing: false };
    if (ev.camera_id && ev.camera_id !== this._state.activeCameraId) {
      this.lastEventFetchKey = "";
      this.prefetchedChunk = null;
      this.prefetchingStartMs = null;
      Object.assign(patch, {
        activeCameraId: ev.camera_id,
        playbackUrl: null,
        downloadUrl: null,
        chunkStartMs: 0,
        chunkEndMs: 0,
        ...this.resetScrubTrack(),
      });
    }
    const win = centerWindowAround(ev.start, this._state.spanMs);
    this.setState({
      ...patch,
      activeEventId: ev.id,
      playheadMs: ev.start,
      viewStart: win.start,
      viewEnd: win.end,
    });
    this.scheduleEventFetch();
    this.scheduleScrubTrackFetch(450);
    void this.loadPlaybackAt(ev.start, "play", ev);
  }

  stepEvent(direction: "prev" | "next"): void {
    const cam = this.getActiveCamera();
    const pool =
      this._state.mode === "multi" || !cam
        ? this._state.events
        : this._state.events.filter((e) => e.camera_id === cam.camera_id);

    const target = findAdjacentEvent(
      pool,
      this._state.isLive ? this._state.nowMs : this._state.playheadMs,
      direction,
      this._state.activeFilters
    );
    if (target) {
      this.selectEvent(target);
    }
  }

  skipSeconds(deltaSeconds: number): void {
    const now = Date.now();
    const base = this._state.isLive ? this._state.nowMs : this._state.playheadMs;
    const target = Math.min(now, Math.max(0, base + deltaSeconds * 1000));
    if (isNearLiveEdge(target, now)) {
      this.returnToLive();
      return;
    }
    const win = centerWindowAround(target, this._state.spanMs);
    this.setState({
      isScrubbing: false,
      nowMs: now,
      playheadMs: target,
      viewStart: win.start,
      viewEnd: win.end,
    });
    this.scheduleEventFetch();
    void this.loadPlaybackAt(target, "play");
  }

  togglePlayPause(): void {
    if (this._state.isLive) {
      this.skipSeconds(-10);
      return;
    }
    this.setState({ playing: !this._state.playing });
  }

  setFilters(filters: FilterValue[]): void {
    this.userAdjustedFilters = true;
    this.setState({ activeFilters: filters });
  }

  toggleDrawer(): void {
    this.drawerInitialized = true;
    this.setState({ drawerOpen: !this._state.drawerOpen });
  }

  setDrawerOpen(open: boolean): void {
    this.drawerInitialized = true;
    this.setState({ drawerOpen: open });
  }

  toggleTimelineCollapsed(): void {
    this.collapsedInitialized = true;
    this.setState({ timelineCollapsed: !this._state.timelineCollapsed });
  }

  setTimelineCollapsed(collapsed: boolean): void {
    this.collapsedInitialized = true;
    this.setState({ timelineCollapsed: collapsed });
  }

  reportPlaybackProgress(playheadMs: number): void {
    if (this._state.isScrubbing) return;
    if (isNearLiveEdge(playheadMs, Date.now())) {
      this.returnToLive();
      return;
    }
    const win = centerWindowAround(playheadMs, this._state.spanMs);
    this.setState({
      playheadMs,
      viewStart: win.start,
      viewEnd: win.end,
    });
    void this.maybePrefetchNext(playheadMs);
  }

  reportChunkEnded(chunkEndMs: number): void {
    const now = Date.now();
    if (isNearLiveEdge(chunkEndMs, now)) {
      this.returnToLive();
      return;
    }
    if (this.prefetchedChunk && this.prefetchedChunk.start === chunkEndMs) {
      const next = this.prefetchedChunk;
      this.prefetchedChunk = null;
      const win = centerWindowAround(next.start, this._state.spanMs);
      this.setState({
        playbackUrl: next.url,
        downloadUrl: next.download_url,
        chunkStartMs: next.start,
        chunkEndMs: next.end,
        playheadMs: next.start,
        viewStart: win.start,
        viewEnd: win.end,
        activeChannel: next.channel,
      });
      return;
    }
    void this.loadPlaybackAt(chunkEndMs, "play");
  }

  reportVideoError(): void {
    this.setState({ footageGap: true });
  }
}
