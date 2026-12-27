import { LitElement, css, html } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import "../components/video-player";
import { acquireSession, type TimelineSession } from "../state/timeline-store";
import { cardThemeStyles } from "../styles/theme";
import type {
  CameraCardConfig,
  HomeAssistant,
  LovelaceGridOptions,
  ProtectCamera,
  TimelineEvent,
  ZoomPreset,
} from "../types";
import {
  DEFAULT_CAMERA_ACTIVE_CONTROLS,
  DEFAULT_CAMERA_INACTIVE_CONTROLS,
  ZOOM_PRESETS,
} from "../constants";
import {
  GestureHandler,
  executeHaAction,
  findDefaultProtectCamera,
  hasAction,
  overlayZonesHasControl,
  resolveFullscreenControlZones,
  resolveOverlayControlZones,
} from "../utils/ha-actions";

@customElement("unifi-protect-camera-card")
export class UnifiProtectCameraCard extends LitElement {
  @property({ attribute: false }) hass?: HomeAssistant;
  @state() private config: CameraCardConfig = {
    type: "custom:unifi-protect-camera-card",
  };
  @state() private isFullscreen = false;

  private readonly subscriberId = `upt_cam_${Math.random().toString(36).slice(2)}`;
  private session: TimelineSession | null = null;
  private unsubscribe: (() => void) | null = null;
  private gestureHandler: GestureHandler;

  static styles = [
    cardThemeStyles,
    css`
      ha-card.camera-shell {
        height: 100%;
        padding: 0;
        background: #0a0c10;
        overflow: hidden;
      }

      .camera-tap-surface {
        width: 100%;
        height: 100%;
      }

      .camera-tap-surface.clickable {
        cursor: pointer;
      }
    `,
  ];

  constructor() {
    super();
    this.gestureHandler = new GestureHandler(
      (action) => {
        const entityId = this.getActiveEntityId();
        executeHaAction(this, entityId, action, {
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
    return document.createElement("unifi-protect-camera-card-editor");
  }

  static getStubConfig(hass?: HomeAssistant): CameraCardConfig {
    return {
      type: "custom:unifi-protect-camera-card",
      camera: findDefaultProtectCamera(hass),
      aspect_ratio: "16:9",
      inactive_controls: {},
      active_controls: {},
      enable_zoom: true,
    };
  }

  setConfig(config: CameraCardConfig): void {
    const prevSync = this.config.sync_group?.trim() ?? "";
    const nextSync = config.sync_group?.trim() ?? "";
    this.config = {
      aspect_ratio: "16:9",
      enable_zoom: true,
      ...config,
    };

    if (this.session && prevSync !== nextSync) {
      this.detachSession();
    }
    this.syncSessionAttachment();
  }

  getCardSize(): number {
    return 3;
  }

  getGridOptions(): LovelaceGridOptions {
    return {
      columns: 6,
      rows: 3,
      min_columns: 3,
      min_rows: 2,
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

  private getResolvedControls() {
    return resolveOverlayControlZones(this.config, {
      inactive: DEFAULT_CAMERA_INACTIVE_CONTROLS,
      active: DEFAULT_CAMERA_ACTIVE_CONTROLS,
    });
  }

  private wantsLastEvent(): boolean {
    const { inactive, active } = this.getResolvedControls();
    return (
      overlayZonesHasControl(inactive, "last_event") ||
      overlayZonesHasControl(active, "last_event")
    );
  }

  private getConfiguredEntityIds(): string[] {
    const list: string[] = [];
    if (this.config.show_live_grid) {
      for (const cam of this.config.cameras ?? []) {
        if (cam && !list.includes(cam)) list.push(cam);
      }
      if (list.length === 0 && this.config.camera) {
        list.push(this.config.camera);
      }
      return list;
    }
    const primary = this.config.camera ?? this.config.cameras?.[0];
    if (primary) list.push(primary);
    return list;
  }

  private needsSession(): boolean {
    const hasSync = Boolean(this.config.sync_group?.trim());
    const wantsMultiGrid = Boolean(
      this.config.show_live_grid && (this.config.cameras?.length ?? 0) > 1
    );
    return hasSync || this.wantsLastEvent() || wantsMultiGrid || this.isFullscreen;
  }

  private getSessionOptions() {
    return {
      hass: this.hass,
      entityIds: this.getConfiguredEntityIds(),
      mode:
        this.config.show_live_grid && (this.config.cameras?.length ?? 0) > 1
          ? ("multi" as const)
          : ("single" as const),
      playbackQuality: this.config.playback_quality ?? "auto",
      needsEvents: this.wantsLastEvent() || this.isFullscreen,
      needsDataSource: this.needsSession(),
      needsScrubTrack: this.isFullscreen,
    };
  }

  private handleFullscreenChange(fullscreen: boolean): void {
    this.isFullscreen = fullscreen;
    const stayAttached =
      Boolean(this.config.sync_group?.trim()) ||
      this.wantsLastEvent() ||
      Boolean(this.config.show_live_grid && (this.config.cameras?.length ?? 0) > 1);
    if (!fullscreen && !stayAttached) {
      this.session?.returnToLive();
    }
    this.syncSessionAttachment();
  }

  private syncSessionAttachment(): void {
    if (!this.isConnected) return;
    if (!this.needsSession()) {
      this.detachSession();
      return;
    }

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

  private buildDirectCamera(): ProtectCamera | undefined {
    const entityId = this.config.camera ?? this.config.cameras?.[0] ?? "";
    if (!entityId) return undefined;
    const stateObj = this.hass?.states?.[entityId];
    return {
      camera_id: entityId,
      entity_id: entityId,
      entity_ids: [entityId],
      name: String(stateObj?.attributes?.friendly_name ?? entityId),
      model: "UniFi Protect Camera",
      is_connected: stateObj?.state !== "unavailable",
      is_recording: stateObj?.state === "recording",
      smart_detect_types: [],
      channels: [
        {
          id: 0,
          name: "Primary",
          width: 1920,
          height: 1080,
          fps: 24,
          enabled: true,
        },
      ],
      high_channel: 0,
      scrub_channel: 0,
      earliest_recording: null,
    };
  }

  private getActiveCamera(): ProtectCamera | undefined {
    if (this.session) {
      return this.session.getActiveCamera() ?? this.buildDirectCamera();
    }
    return this.buildDirectCamera();
  }

  private getActiveEntityId(): string | undefined {
    return this.getActiveCamera()?.entity_id ?? this.config.camera;
  }

  protected render() {
    const s = this.session?.state;
    const activeCam = this.getActiveCamera();
    const cameras = s?.cameras?.length
      ? s.cameras
      : activeCam
        ? [activeCam]
        : [];
    const controls = this.getResolvedControls();
    const fullscreenControls = resolveFullscreenControlZones(this.config);
    const wantsLast =
      this.wantsLastEvent() ||
      (this.isFullscreen &&
        overlayZonesHasControl(fullscreenControls, "last_event"));
    const hasTap = hasAction(this.config.tap_action);
    const hasDoubleTap = hasAction(this.config.double_tap_action);
    const interactive =
      hasTap || hasAction(this.config.hold_action) || hasDoubleTap;
    const lastEvent =
      wantsLast && this.session
        ? this.session.getLatestEvent(activeCam?.camera_id)
        : null;
    const activeEventThumb = this.session
      ? this.session.getActiveEventThumb(this.hass)
      : null;

    return html`
      <ha-card class="card-shell camera-shell">
        <div
          class="camera-tap-surface ${interactive && !this.isFullscreen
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
            .cameras=${cameras}
            .isLive=${s?.isLive ?? true}
            .playing=${s?.playing ?? true}
            .showLiveGrid=${Boolean(
              this.config.show_live_grid && cameras.length > 1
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
            .mode=${s?.mode ?? "single"}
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
            @fullscreen-change=${(e: CustomEvent<{ fullscreen: boolean }>) =>
              this.handleFullscreenChange(e.detail.fullscreen)}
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
      </ha-card>
    `;
  }
}

window.customCards = window.customCards || [];
if (
  !window.customCards.some((card) => card.type === "unifi-protect-camera-card")
) {
  window.customCards.push({
    type: "unifi-protect-camera-card",
    name: "UniFi Protect Camera",
    description:
      "Minimal blank-by-default UniFi Protect live viewer with optional badges, controls, Bubble Card-ready actions, and sync_group support.",
    preview: true,
  });
}
