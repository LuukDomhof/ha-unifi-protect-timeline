import { LitElement, css, html, nothing } from "lit";
import { customElement, property, query, state } from "lit/decorators.js";
import {
  DEFAULT_FULLSCREEN_CONTROLS,
  DEFAULT_TIMELINE_ACTIVE_CONTROLS,
  DETECTION_META,
  PLAYBACK_SPEEDS,
  UI_ICONS,
} from "../constants";
import type {
  AspectRatio,
  DataMode,
  FilterValue,
  FullscreenControl,
  FullscreenZoneMap,
  HomeAssistant,
  OverlayZone,
  OverlayZoneMap,
  ProtectCamera,
  TimelineEvent,
  ViewMode,
  ZoomPreset,
} from "../types";
import { isTimestampInLoadedChunk } from "../utils/chunk-planner";
import { getEventPrimaryType } from "../utils/events";
import {
  formatRelativeAge,
  getDisplayedOverlayZones,
  hasInteractiveZoneSwap,
  overlayZonesHasControl,
  sanitizeFullscreenOverlayZones,
} from "../utils/ha-actions";
import { computeFloatingPopoverPosition } from "../utils/popover";
import { formatTimeFull } from "../utils/time";

const MIN_VIDEO_ZOOM = 1;
const MAX_VIDEO_ZOOM = 5;
const DOUBLE_TAP_ZOOM = 2.5;
const FS_HUD_HIDE_MS = 3500;
const CARD_HUD_HIDE_MS = 2500;
const CARD_HUD_LEAVE_MS = 300;
const ASPECT_RATIO_MAP: Record<Exclude<AspectRatio, "auto">, string> = {
  "16:9": "16 / 9",
  "4:3": "4 / 3",
  "1:1": "1 / 1",
  "21:9": "21 / 9",
};
const BLANK_VIDEO_POSTER =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 9'%3E%3Crect width='16' height='9' fill='%230a0c10'/%3E%3C/svg%3E";

@customElement("upt-video-player")
export class UptVideoPlayer extends LitElement {
  @property({ attribute: false }) hass?: HomeAssistant;
  @property({ attribute: false }) camera?: ProtectCamera;
  @property({ attribute: false }) cameras: ProtectCamera[] = [];
  @property({ type: String }) cardTitle = "";
  @property({ type: Boolean }) isLive = true;
  @property({ type: Boolean }) playing = true;
  @property({ type: Boolean }) showLiveGrid = false;
  @property({ type: Number }) playheadMs = Date.now();
  @property({ type: String }) playbackUrl: string | null = null;
  @property({ type: String }) downloadUrl: string | null = null;
  @property({ type: String }) previewThumbnailUrl: string | null = null;
  @property({ type: Number }) chunkStartMs = 0;
  @property({ type: Number }) chunkEndMs = 0;
  @property({ type: Boolean }) loadingChunk = false;
  @property({ type: Boolean }) footageGap = false;
  @property({ type: Boolean }) isScrubbing = false;
  @property({ type: Number }) seekSeq = 0;
  @property({ type: String }) scrubTrackUrl: string | null = null;
  @property({ type: Number }) scrubTrackStartMs = 0;
  @property({ type: Number }) scrubTrackEndMs = 0;
  @property({ type: String }) dataMode: DataMode = "enhanced";
  @property({ type: Number }) activeChannel = 0;

  // Viewer overlay zone maps (8 edge zones)
  @property({ attribute: false }) inactiveControls: OverlayZoneMap = {};
  @property({ attribute: false }) activeControls: OverlayZoneMap = {
    ...DEFAULT_TIMELINE_ACTIVE_CONTROLS,
  };
  @property({ attribute: false }) fullscreenControls: FullscreenZoneMap = {
    ...DEFAULT_FULLSCREEN_CONTROLS,
  };
  @property({ attribute: false }) lastEvent: TimelineEvent | null = null;
  @property({ type: Boolean }) enableZoom = true;
  @property({ type: String }) aspectRatio: AspectRatio = "16:9";
  @property({ type: Boolean }) hasTapAction = false;
  @property({ type: Boolean }) hasDoubleTapAction = false;

  // Timeline state passed through for the optional fullscreen simplified timeline
  @property({ type: String }) activeCameraId = "";
  @property({ type: String }) mode: ViewMode = "single";
  @property({ attribute: false }) events: TimelineEvent[] = [];
  @property({ attribute: false }) activeFilters: FilterValue[] = ["all"];
  @property({ type: String }) activeEventId: string | null = null;
  @property({ type: Number }) viewStart = Date.now() - 1800_000;
  @property({ type: Number }) viewEnd = Date.now() + 1800_000;
  @property({ type: Number }) nowMs = Date.now();
  @property({ type: String }) activeZoom: ZoomPreset | null = "1h";

  @state() private muted = true;
  @state() private speedIndex = 1; // 1x
  @state() private cameraMenuOpen = false;
  @state() private cameraMenuZone: OverlayZone = "top_left";
  @state() private speedMenuOpen = false;
  @state() private zoomMenuOpen = false;
  @state() private isFullscreen = false;
  @state() private pseudoFullscreen = false;
  @state() private fsTimelineOpen = false;
  @state() private fsControlsVisible = true;
  @state() private cardControlsVisible = false;
  @state() private zoomScale = 1;
  @state() private panX = 0;
  @state() private panY = 0;
  @state() private isPanningVideo = false;
  @state() private videoBuffering = false;
  @state() private hasVideoFrame = false;
  @state() private scrubTrackReady = false;
  @state() private holdScrubFrame = false;

  @query(".main-video") private videoEl?: HTMLVideoElement;
  @query(".scrub-preview-video") private scrubVideoEl?: HTMLVideoElement;
  @query(".player-root") private rootEl?: HTMLElement;
  @query(".media-viewport") private viewportEl?: HTMLElement;
  @query(".camera-popover") private cameraPopoverEl?: HTMLElement;

  private cameraTriggerEl: HTMLElement | null = null;
  private cameraListenersAttached = false;
  private pendingMainSeekSec: number | null = null;
  private pendingScrubSeekSec: number | null = null;

  private videoPointers = new Map<number, { x: number; y: number }>();
  private videoPinchStartDist = 0;
  private videoPinchStartScale = 1;
  private videoPinchStartPanX = 0;
  private videoPinchStartPanY = 0;
  private videoPinchStartMidX = 0;
  private videoPinchStartMidY = 0;
  private videoGestureMode: "none" | "pan" | "pinch" = "none";
  private videoPanPointerId: number | null = null;
  private videoPanStartX = 0;
  private videoPanStartY = 0;
  private videoPanOriginX = 0;
  private videoPanOriginY = 0;
  private videoDidMove = false;
  private lastVideoTapTime = 0;
  private lastVideoTapX = 0;
  private lastVideoTapY = 0;
  private singleTapTimer?: number;
  private fsHideTimer?: number;
  private fsHudHovered = false;
  private cardHideTimer?: number;
  private cardLeaveTimer?: number;
  private cardHudHovered = false;

  private lastNotifiedFullscreen = false;

  private get fullscreenActive(): boolean {
    return this.isFullscreen || this.pseudoFullscreen;
  }

  private get isMultiLiveGrid(): boolean {
    return this.showLiveGrid && this.isLive && this.cameras.length > 1;
  }

  private get canZoomNow(): boolean {
    return !this.isMultiLiveGrid && (this.fullscreenActive || this.enableZoom);
  }

  private get canDoubleTapZoomNow(): boolean {
    return this.canZoomNow && (this.fullscreenActive || !this.hasDoubleTapAction);
  }

  private get hasActiveControlsSwap(): boolean {
    return hasInteractiveZoneSwap(this.inactiveControls, this.activeControls);
  }

  private notifyFullscreenChange(): void {
    const active = this.fullscreenActive;
    if (active !== this.lastNotifiedFullscreen) {
      this.lastNotifiedFullscreen = active;
      this.emit("fullscreen-change", { fullscreen: active });
    }
  }

  private get isNativeFullscreenOnRoot(): boolean {
    if (!this.rootEl) return false;
    const rootFs =
      this.renderRoot instanceof ShadowRoot
        ? this.renderRoot.fullscreenElement
        : document.fullscreenElement;
    return rootFs === this.rootEl || document.fullscreenElement === this.rootEl;
  }

  private boundFullscreenChange = () => {
    const active = this.isNativeFullscreenOnRoot;
    this.isFullscreen = active;
    this.cameraMenuOpen = false;
    if (!active) {
      if (
        this.nativeFsRequestedAt > 0 &&
        Date.now() - this.nativeFsRequestedAt < 400
      ) {
        this.nativeFsRequestedAt = 0;
        this.enterPseudoFullscreen();
        return;
      }
      this.fsTimelineOpen = false;
      this.fsControlsVisible = true;
      this.clearFsHideTimer();
    } else {
      this.pseudoFullscreen = false;
      this.fsTimelineOpen = false;
      this.revealFsControls();
    }
    this.notifyFullscreenChange();
  };

  private boundKeyDown = (e: KeyboardEvent) => {
    const target = e.target as HTMLElement | null;
    if (
      target &&
      (target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.tagName === "SELECT")
    ) {
      if (
        e.key === "Escape" &&
        (this.cameraMenuOpen || this.speedMenuOpen || this.zoomMenuOpen)
      ) {
        this.cameraMenuOpen = false;
        this.speedMenuOpen = false;
        this.zoomMenuOpen = false;
      }
      return;
    }

    if (e.key === "Escape") {
      if (this.cameraMenuOpen || this.speedMenuOpen || this.zoomMenuOpen) {
        this.cameraMenuOpen = false;
        this.speedMenuOpen = false;
        this.zoomMenuOpen = false;
        return;
      }
      if (this.pseudoFullscreen) {
        this.exitPseudoFullscreen();
        return;
      }
    }

    if (!this.fullscreenActive) return;

    switch (e.key) {
      case " ":
        e.preventDefault();
        this.emitTogglePlayPause();
        this.revealFsControls();
        break;
      case "ArrowLeft":
        e.preventDefault();
        if (e.shiftKey) {
          this.emit("step-event", { direction: "prev" });
        } else {
          this.emit("skip-seconds", { deltaSeconds: -10 });
        }
        this.revealFsControls();
        break;
      case "ArrowRight":
        e.preventDefault();
        if (e.shiftKey) {
          if (!this.isLive) this.emit("step-event", { direction: "next" });
        } else if (!this.isLive) {
          this.emit("skip-seconds", { deltaSeconds: 10 });
        }
        this.revealFsControls();
        break;
      case "t":
      case "T":
        e.preventDefault();
        this.toggleFsTimeline();
        break;
      case "m":
      case "M":
        e.preventDefault();
        this.toggleMute();
        this.revealFsControls();
        break;
      case "f":
      case "F":
        e.preventDefault();
        this.toggleFullscreen();
        break;
      case "+":
      case "=":
        e.preventDefault();
        this.stepZoom(0.5);
        this.revealFsControls();
        break;
      case "-":
        e.preventDefault();
        this.stepZoom(-0.5);
        this.revealFsControls();
        break;
      case "0":
        e.preventDefault();
        this.resetZoom();
        this.revealFsControls();
        break;
    }
  };

  static styles = css`
    :host {
      display: block;
      width: 100%;
      height: 100%;
    }

    .player-root {
      --upt-ctrl-size: 36px;
      --upt-ctrl-icon: 18px;
      --upt-ctrl-font: 12px;
      position: relative;
      background: #0a0c10;
      aspect-ratio: 16 / 9;
      width: 100%;
      overflow: hidden;
      user-select: none;
      container-type: inline-size;
    }

    .player-root.ratio-auto {
      aspect-ratio: auto;
      height: 100%;
      min-height: 120px;
    }

    .player-root.is-fullscreen {
      --upt-ctrl-size: 40px;
      --upt-ctrl-icon: 20px;
      --upt-ctrl-font: 13px;
      aspect-ratio: auto;
      width: 100%;
      height: 100%;
    }

    .player-root.pseudo-fullscreen {
      position: fixed;
      inset: 0;
      z-index: 9999;
      width: 100vw;
      height: 100dvh;
      aspect-ratio: auto;
    }

    .media-viewport {
      position: relative;
      width: 100%;
      height: 100%;
      overflow: hidden;
      touch-action: pan-y;
    }

    .media-viewport.zoomed,
    .media-viewport.zoomed * {
      touch-action: none;
    }

    .media-viewport.zoomed {
      cursor: grab;
    }

    .media-viewport.panning {
      cursor: grabbing;
    }

    .media-zoom-stage {
      position: relative;
      width: 100%;
      height: 100%;
      transform-origin: center center;
      transition: transform 0.16s ease-out;
      will-change: transform;
    }

    .media-zoom-stage.interacting {
      transition: none;
    }

    ha-camera-stream,
    video,
    .mock-live-stage {
      width: 100%;
      height: 100%;
      display: block;
      object-fit: contain;
      background: #0a0c10;
    }

    video {
      cursor: pointer;
    }

    .scrub-preview-video {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: contain;
      background: #0a0c10;
      pointer-events: none;
      opacity: 0;
      z-index: 2;
    }

    .scrub-preview-video.visible {
      opacity: 1;
    }

    .media-viewport.zoomed video {
      cursor: inherit;
    }

    .mock-live-stage {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      background: radial-gradient(circle at 30% 25%, #1e293b 0%, #090b10 75%);
      color: #e2e8f0;
      gap: 6px;
      text-align: center;
      padding: 16px;
      box-sizing: border-box;
    }

    .mock-live-stage img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      pointer-events: none;
    }

    .mock-live-stage .cam-label {
      position: relative;
      z-index: 1;
      font-size: 15px;
      font-weight: 600;
      text-shadow: 0 1px 6px rgba(0, 0, 0, 0.7);
    }

    .mock-live-stage .cam-sub {
      position: relative;
      z-index: 1;
      font-size: 12px;
      color: rgba(255, 255, 255, 0.78);
      text-shadow: 0 1px 6px rgba(0, 0, 0, 0.7);
    }

    .live-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
      gap: 2px;
      width: 100%;
      height: 100%;
      background: #05070a;
    }

    .grid-tile {
      position: relative;
      background: #0f172a;
      overflow: hidden;
      cursor: pointer;
      border: 2px solid transparent;
      box-sizing: border-box;
    }

    .grid-tile.active {
      border-color: var(--upt-primary, #03a9f4);
    }

    .grid-tile-label {
      position: absolute;
      left: 8px;
      bottom: 8px;
      padding: 3px 8px;
      border-radius: 999px;
      background: rgba(0, 0, 0, 0.62);
      backdrop-filter: blur(8px);
      color: #ffffff;
      font-size: 11px;
      font-weight: 600;
    }

    .player-root.is-fullscreen.hud-hidden .overlay-row,
    .player-root.is-fullscreen.hud-hidden .slot-middle_left,
    .player-root.is-fullscreen.hud-hidden .slot-middle_right,
    .player-root.is-fullscreen.hud-hidden .fs-bottom-stack {
      opacity: 0;
      pointer-events: none;
    }

    .cam-selector-wrap {
      position: relative;
      pointer-events: auto;
      min-width: 0;
      max-width: 62%;
    }

    .glass-pill {
      height: var(--upt-ctrl-size);
      min-height: var(--upt-ctrl-size);
      padding: 0 11px;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.16);
      background: rgba(15, 18, 24, 0.62);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      color: #ffffff;
      font-size: var(--upt-ctrl-font);
      font-weight: 500;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      max-width: 100%;
      box-sizing: border-box;
      transition: background 0.15s ease;
    }

    button.glass-pill {
      cursor: pointer;
    }

    button.glass-pill:hover {
      background: rgba(15, 18, 24, 0.8);
    }

    .cam-name-text {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .cam-status-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: #4caf50;
      flex-shrink: 0;
    }

    .cam-status-dot.offline {
      background: #ef4444;
    }

    .glass-pill svg {
      width: var(--upt-ctrl-icon);
      height: var(--upt-ctrl-icon);
      fill: currentColor;
      flex-shrink: 0;
      opacity: 0.88;
    }

    .camera-popover {
      position: fixed;
      inset: auto;
      margin: 0;
      min-width: 210px;
      max-width: min(280px, calc(100vw - 16px));
      max-height: min(45vh, 320px);
      overflow-y: auto;
      overflow-x: hidden;
      overscroll-behavior: contain;
      -webkit-overflow-scrolling: touch;
      scrollbar-width: thin;
      background: var(--upt-bg, #1c1c1c);
      color: var(--upt-text, #e1e1e1);
      border: 1px solid var(--upt-card-border, rgba(127, 127, 127, 0.2));
      border-radius: 14px;
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.36);
      padding: 6px;
      box-sizing: border-box;
      z-index: 10000;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .camera-option {
      flex-shrink: 0;
      min-height: 44px;
      padding: 0 12px;
      border-radius: 10px;
      border: none;
      background: transparent;
      color: inherit;
      font-size: 13px;
      font-weight: 500;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      text-align: left;
      width: 100%;
      box-sizing: border-box;
      cursor: pointer;
    }

    .camera-option:hover {
      background: var(--upt-surface, rgba(127, 127, 127, 0.1));
    }

    .camera-option.active {
      background: var(--upt-primary-soft, rgba(3, 169, 244, 0.16));
      color: var(--upt-primary, #03a9f4);
      font-weight: 600;
    }

    .camera-option-left {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      min-width: 0;
    }

    .camera-option-name {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .action-cluster {
      position: relative;
      pointer-events: auto;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      flex-shrink: 0;
    }

    .icon-btn {
      width: var(--upt-ctrl-size);
      height: var(--upt-ctrl-size);
      border-radius: 50%;
      border: 1px solid rgba(255, 255, 255, 0.16);
      background: rgba(15, 18, 24, 0.62);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      color: #ffffff;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0;
      box-sizing: border-box;
      text-decoration: none;
      cursor: pointer;
      transition: background 0.15s ease, transform 0.1s ease, border-color 0.15s ease;
    }

    .icon-btn:hover {
      background: rgba(15, 18, 24, 0.82);
    }

    .icon-btn.active {
      border-color: var(--upt-primary, #41bdf5);
      background: color-mix(in srgb, var(--upt-primary, #41bdf5) 26%, rgba(15, 18, 24, 0.82));
      color: #ffffff;
    }

    .icon-btn:active {
      transform: scale(0.95);
    }

    .icon-btn svg {
      width: var(--upt-ctrl-icon);
      height: var(--upt-ctrl-icon);
      fill: currentColor;
    }

    .speed-btn {
      min-width: var(--upt-ctrl-size);
      height: var(--upt-ctrl-size);
      padding: 0 10px;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.16);
      background: rgba(15, 18, 24, 0.62);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      color: #ffffff;
      font-size: var(--upt-ctrl-font);
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      cursor: pointer;
      transition: background 0.15s ease, border-color 0.15s ease;
    }

    .speed-btn:hover {
      background: rgba(15, 18, 24, 0.82);
    }

    .speed-btn.active,
    .speed-btn.modified {
      border-color: var(--upt-primary, #41bdf5);
      background: rgba(15, 18, 24, 0.84);
    }

    .speed-popover {
      position: absolute;
      top: calc(100% + 8px);
      right: 0;
      width: 212px;
      max-width: calc(100vw - 32px);
      background: rgba(18, 22, 30, 0.92);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      color: #f8fafc;
      border: 1px solid rgba(255, 255, 255, 0.16);
      border-radius: 14px;
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45);
      padding: 10px 12px;
      box-sizing: border-box;
      z-index: 12;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .speed-popover-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 11px;
      font-weight: 600;
      color: rgba(248, 250, 252, 0.78);
    }

    .speed-current-badge {
      padding: 2px 8px;
      border-radius: 999px;
      background: color-mix(in srgb, var(--upt-primary, #41bdf5) 26%, transparent);
      color: var(--upt-primary, #41bdf5);
      font-size: 11px;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
    }

    .speed-slider-shell {
      position: relative;
      height: 28px;
      margin: 0 9px;
      display: flex;
      align-items: center;
    }

    .speed-track-bg {
      position: absolute;
      left: 0;
      right: 0;
      height: 4px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.22);
      pointer-events: none;
    }

    .speed-track-fill {
      position: absolute;
      left: 0;
      height: 4px;
      border-radius: 999px;
      background: var(--upt-primary, #41bdf5);
      pointer-events: none;
    }

    .speed-notch-dot {
      position: absolute;
      top: 50%;
      width: 8px;
      height: 8px;
      border-radius: 50%;
      transform: translate(-50%, -50%);
      background: rgba(255, 255, 255, 0.42);
      pointer-events: none;
      transition: background 0.12s ease, transform 0.12s ease;
    }

    .speed-notch-dot.passed {
      background: var(--upt-primary, #41bdf5);
    }

    .speed-notch-dot.selected {
      transform: translate(-50%, -50%) scale(1.25);
    }

    .speed-range {
      position: relative;
      z-index: 2;
      width: calc(100% + 18px);
      margin: 0 -9px;
      height: 28px;
      appearance: none;
      -webkit-appearance: none;
      background: transparent;
      cursor: pointer;
    }

    .speed-range::-webkit-slider-runnable-track {
      height: 4px;
      background: transparent;
    }

    .speed-range::-webkit-slider-thumb {
      -webkit-appearance: none;
      appearance: none;
      width: 18px;
      height: 18px;
      margin-top: -7px;
      border-radius: 50%;
      background: var(--upt-primary, #41bdf5);
      border: 2px solid #ffffff;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.45);
      cursor: pointer;
    }

    .speed-range::-moz-range-track {
      height: 4px;
      background: transparent;
    }

    .speed-range::-moz-range-thumb {
      width: 18px;
      height: 18px;
      border-radius: 50%;
      background: var(--upt-primary, #41bdf5);
      border: 2px solid #ffffff;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.45);
      cursor: pointer;
    }

    .status-pill {
      pointer-events: auto;
      height: var(--upt-ctrl-size);
      min-height: var(--upt-ctrl-size);
      padding: 0 11px;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.15);
      background: rgba(15, 18, 24, 0.64);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      color: #ffffff;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.04em;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      box-sizing: border-box;
    }

    button.status-pill {
      cursor: pointer;
    }

    .status-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--upt-primary, #41bdf5);
    }

    .status-pill.is-live .status-dot {
      background: #ef4444;
      animation: livePulse 1.6s infinite;
    }

    @keyframes livePulse {
      0%,
      100% {
        opacity: 1;
      }
      50% {
        opacity: 0.35;
      }
    }

    /* Digital Zoom Popover */
    .zoom-popover {
      position: absolute;
      width: 224px;
      max-width: calc(100vw - 32px);
      background: rgba(18, 22, 30, 0.92);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      color: #f8fafc;
      border: 1px solid rgba(255, 255, 255, 0.16);
      border-radius: 14px;
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45);
      padding: 10px 12px;
      box-sizing: border-box;
      z-index: 12;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .zoom-popover-right {
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }

    .zoom-reset-btn {
      padding: 2px 8px;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.2);
      background: transparent;
      color: rgba(248, 250, 252, 0.88);
      font-size: 11px;
      font-weight: 600;
      cursor: pointer;
      transition: background 0.12s ease, opacity 0.12s ease;
    }

    .zoom-reset-btn:hover:not(:disabled) {
      background: rgba(255, 255, 255, 0.14);
    }

    .zoom-reset-btn:disabled {
      opacity: 0.35;
      cursor: not-allowed;
    }

    .zoom-slider-row {
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .zoom-step-btn {
      width: 28px;
      height: 28px;
      border-radius: 50%;
      border: 1px solid rgba(255, 255, 255, 0.16);
      background: rgba(255, 255, 255, 0.08);
      color: #ffffff;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0;
      flex-shrink: 0;
      cursor: pointer;
      transition: background 0.12s ease, opacity 0.12s ease;
    }

    .zoom-step-btn:hover:not(:disabled) {
      background: rgba(255, 255, 255, 0.18);
    }

    .zoom-step-btn:disabled {
      opacity: 0.35;
      cursor: not-allowed;
    }

    .zoom-step-btn svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }

    .zoom-slider-shell {
      flex: 1 1 auto;
      min-width: 0;
    }

    /* Fullscreen Bottom Stack */
    .fs-bottom-stack {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      z-index: 6;
      padding: 28px max(12px, env(safe-area-inset-right))
        max(14px, env(safe-area-inset-bottom))
        max(12px, env(safe-area-inset-left));
      background: linear-gradient(
        to top,
        rgba(6, 9, 14, 0.88) 0%,
        rgba(6, 9, 14, 0.52) 65%,
        transparent 100%
      );
      display: flex;
      flex-direction: column;
      gap: 10px;
      box-sizing: border-box;
      pointer-events: none;
      transition: opacity 0.2s ease;
    }

    .fs-timeline-wrap {
      width: 100%;
      max-width: 960px;
      margin: 0 auto;
      pointer-events: auto;
    }

    .fs-transport {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      justify-content: center;
    }

    .fs-transport.vertical {
      flex-direction: column;
    }

    .fs-btn {
      min-width: var(--upt-ctrl-size);
      height: var(--upt-ctrl-size);
      padding: 0 10px;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.16);
      background: rgba(15, 18, 24, 0.72);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      color: #ffffff;
      font-size: var(--upt-ctrl-font);
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      box-sizing: border-box;
      cursor: pointer;
      transition: background 0.15s ease, border-color 0.15s ease, transform 0.1s ease;
    }

    .fs-btn:hover:not(:disabled) {
      background: rgba(28, 34, 46, 0.9);
    }

    .fs-btn:active:not(:disabled) {
      transform: scale(0.95);
    }

    .fs-btn:disabled {
      opacity: 0.35;
      cursor: not-allowed;
    }

    .fs-btn.primary {
      min-width: 96px;
      background: var(--upt-primary, #03a9f4);
      border-color: var(--upt-primary, #03a9f4);
      color: var(--upt-primary-text, #ffffff);
      padding: 0 14px;
    }

    .fs-transport.vertical .fs-btn.primary {
      min-width: var(--upt-ctrl-size);
      padding: 0 10px;
    }

    .fs-btn.primary.is-live {
      background: rgba(3, 169, 244, 0.24);
      border-color: rgba(65, 189, 245, 0.45);
      color: #7dd3fc;
    }

    .fs-btn.active {
      border-color: var(--upt-primary, #41bdf5);
      background: color-mix(in srgb, var(--upt-primary, #41bdf5) 26%, rgba(15, 18, 24, 0.82));
      color: #ffffff;
    }

    .fs-btn svg {
      width: var(--upt-ctrl-icon);
      height: var(--upt-ctrl-icon);
      fill: currentColor;
      flex-shrink: 0;
    }

    .status-banner {
      position: absolute;
      inset: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      background: rgba(9, 11, 16, 0.72);
      backdrop-filter: blur(4px);
      color: #f1f5f9;
      font-size: 13px;
      gap: 8px;
      padding: 16px;
      text-align: center;
      z-index: 3;
    }

    .status-banner svg {
      width: 24px;
      height: 24px;
      fill: var(--upt-primary, #41bdf5);
    }

    .status-banner-sub {
      font-size: 12px;
      color: rgba(241, 245, 249, 0.75);
      max-width: 300px;
    }

    .banner-btn {
      margin-top: 4px;
      min-height: 40px;
      padding: 0 16px;
      border-radius: 999px;
      border: none;
      background: var(--upt-primary, #03a9f4);
      color: var(--upt-primary-text, #ffffff);
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
    }

    .loading-overlay {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 3;
      pointer-events: none;
      overflow: hidden;
    }

    .loading-overlay.opaque {
      background: #0a0c10;
    }

    .loading-backdrop-img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      filter: blur(10px) brightness(0.45);
      transform: scale(1.08);
      pointer-events: none;
    }

    .loading-pill {
      position: relative;
      z-index: 1;
      display: inline-flex;
      align-items: center;
      gap: 10px;
      padding: 9px 16px;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.16);
      background: rgba(15, 18, 24, 0.74);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      color: #f8fafc;
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 0.01em;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.38);
    }

    .spinner {
      width: 16px;
      height: 16px;
      border: 2px solid rgba(255, 255, 255, 0.24);
      border-top-color: var(--upt-primary, #41bdf5);
      border-radius: 50%;
      animation: spin 0.75s linear infinite;
      flex-shrink: 0;
    }

    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }

    .popover-backdrop {
      position: absolute;
      inset: 0;
      z-index: 4;
    }

    .overlay-row {
      position: absolute;
      left: 10px;
      right: 10px;
      display: grid;
      grid-template-columns: 1fr auto 1fr;
      gap: 6px;
      pointer-events: none;
      z-index: 5;
      transition: opacity 0.2s ease;
    }

    .overlay-row.no-center {
      display: flex;
      justify-content: space-between;
    }

    .overlay-row.no-center .slot-top_right,
    .overlay-row.no-center .slot-bottom_right {
      margin-left: auto;
    }

    .overlay-top {
      top: 10px;
      align-items: flex-start;
    }

    .player-root.is-fullscreen .fs-top-row {
      top: max(12px, env(safe-area-inset-top));
      left: max(12px, env(safe-area-inset-left));
      right: max(12px, env(safe-area-inset-right));
    }

    .overlay-bottom {
      bottom: 10px;
      align-items: flex-end;
    }

    .fs-bottom-row {
      position: relative;
      left: auto;
      right: auto;
      bottom: auto;
      align-items: center;
      pointer-events: none;
    }

    .overlay-slot {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
      pointer-events: auto;
      min-width: 0;
      max-width: 100%;
    }

    .slot-top_left,
    .slot-bottom_left {
      grid-column: 1;
      justify-self: start;
      justify-content: flex-start;
    }

    .slot-top_center,
    .slot-bottom_center {
      grid-column: 2;
      justify-self: center;
      justify-content: center;
    }

    .slot-top_right,
    .slot-bottom_right {
      grid-column: 3;
      justify-self: end;
      justify-content: flex-end;
    }

    .slot-middle_left {
      position: absolute;
      left: 10px;
      top: 50%;
      transform: translateY(-50%);
      flex-direction: column;
      align-items: flex-start;
      z-index: 5;
      transition: opacity 0.2s ease;
    }

    .player-root.is-fullscreen .slot-middle_left {
      left: max(12px, env(safe-area-inset-left));
    }

    .slot-middle_right {
      position: absolute;
      right: 10px;
      top: 50%;
      transform: translateY(-50%);
      flex-direction: column;
      align-items: flex-end;
      z-index: 5;
      transition: opacity 0.2s ease;
    }

    .player-root.is-fullscreen .slot-middle_right {
      right: max(12px, env(safe-area-inset-right));
    }

    .control-anchor {
      position: relative;
      display: inline-flex;
      align-items: center;
      max-width: 100%;
    }

    .speed-popover.pop-down,
    .zoom-popover.pop-down {
      top: calc(100% + 6px);
      bottom: auto;
    }

    .speed-popover.pop-up,
    .zoom-popover.pop-up {
      bottom: calc(100% + 6px);
      top: auto;
    }

    .speed-popover.align-left,
    .zoom-popover.align-left {
      left: 0;
      right: auto;
    }

    .speed-popover.align-center,
    .zoom-popover.align-center {
      left: 50%;
      right: auto;
      transform: translateX(-50%);
    }

    .speed-popover.align-right,
    .zoom-popover.align-right {
      right: 0;
      left: auto;
    }

    .speed-popover.pop-right,
    .zoom-popover.pop-right {
      left: calc(100% + 8px);
      right: auto;
      top: 50%;
      bottom: auto;
      transform: translateY(-50%);
    }

    .speed-popover.pop-left,
    .zoom-popover.pop-left {
      right: calc(100% + 8px);
      left: auto;
      top: 50%;
      bottom: auto;
      transform: translateY(-50%);
    }

    .last-event-pill {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      height: var(--upt-ctrl-size);
      min-height: var(--upt-ctrl-size);
      padding: 0 10px;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.16);
      background: rgba(15, 18, 24, 0.68);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      color: #f8fafc;
      font-size: 11px;
      font-weight: 600;
      pointer-events: none;
      box-sizing: border-box;
      white-space: nowrap;
    }

    .last-event-pill svg {
      width: 14px;
      height: 14px;
      fill: var(--ev-color, #41bdf5);
      flex-shrink: 0;
    }

    @container (max-width: 640px) {
      .player-root.is-fullscreen .fs-bottom-row {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }

      .player-root.is-fullscreen .fs-bottom-row .slot-bottom_center {
        order: -1;
        flex: 1 0 100%;
        justify-content: center;
      }
    }

    @container (max-width: 380px) {
      .player-root {
        --upt-ctrl-size: 30px;
        --upt-ctrl-icon: 16px;
        --upt-ctrl-font: 11px;
      }

      .overlay-row {
        left: 6px;
        right: 6px;
        gap: 4px;
      }

      .overlay-top {
        top: 6px;
      }

      .overlay-bottom {
        bottom: 6px;
      }

      .slot-middle_left {
        left: 6px;
      }

      .slot-middle_right {
        right: 6px;
      }

      .overlay-slot {
        gap: 4px;
      }

      .glass-pill {
        padding: 0 9px;
      }

      .speed-btn {
        padding: 0 8px;
      }

      .status-pill {
        padding: 0 9px;
        font-size: 10px;
      }

      .last-event-pill {
        padding: 0 8px;
        font-size: 10px;
      }
    }
  `;

  connectedCallback(): void {
    super.connectedCallback();
    document.addEventListener("fullscreenchange", this.boundFullscreenChange);
    document.addEventListener("keydown", this.boundKeyDown);
  }

  firstUpdated(): void {
    this.renderRoot.addEventListener(
      "fullscreenchange",
      this.boundFullscreenChange
    );
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    document.removeEventListener("fullscreenchange", this.boundFullscreenChange);
    this.renderRoot.removeEventListener(
      "fullscreenchange",
      this.boundFullscreenChange
    );
    document.removeEventListener("keydown", this.boundKeyDown);
    this.detachCameraMenuListeners();
    this.clearFsHideTimer();
    this.clearCardTimers();
    if (this.singleTapTimer) window.clearTimeout(this.singleTapTimer);
    if (this.lastNotifiedFullscreen) {
      this.isFullscreen = false;
      this.pseudoFullscreen = false;
      this.notifyFullscreenChange();
    }
  }

  private attachCameraMenuListeners(): void {
    if (this.cameraListenersAttached) return;
    this.cameraListenersAttached = true;
    window.addEventListener("pointerdown", this.boundWindowPointerDown, true);
    window.addEventListener("resize", this.boundWindowViewportChange);
    window.addEventListener("scroll", this.boundWindowViewportChange, true);
  }

  private detachCameraMenuListeners(): void {
    if (!this.cameraListenersAttached) return;
    this.cameraListenersAttached = false;
    window.removeEventListener("pointerdown", this.boundWindowPointerDown, true);
    window.removeEventListener("resize", this.boundWindowViewportChange);
    window.removeEventListener("scroll", this.boundWindowViewportChange, true);
  }

  private boundWindowPointerDown = (e: PointerEvent): void => {
    if (!this.cameraMenuOpen) return;
    const path = typeof e.composedPath === "function" ? e.composedPath() : [];
    if (this.cameraPopoverEl && path.includes(this.cameraPopoverEl)) return;
    if (this.cameraTriggerEl && path.includes(this.cameraTriggerEl)) return;
    this.cameraMenuOpen = false;
    this.scheduleFsHide();
    this.scheduleCardHide();
  };

  private boundWindowViewportChange = (e: Event): void => {
    if (!this.cameraMenuOpen) return;
    if (e.type === "scroll" && this.cameraPopoverEl) {
      const path = typeof e.composedPath === "function" ? e.composedPath() : [];
      if (path.includes(this.cameraPopoverEl)) return;
    }
    this.positionCameraPopover();
  };

  private openAndPositionCameraPopover(scrollActiveIntoView = false): void {
    const pop = this.cameraPopoverEl;
    if (!pop) return;

    this.attachCameraMenuListeners();

    // Promote to browser Top Layer when supported so ancestor overflow:hidden,
    // transforms (e.g. middle overlay slots / Bubble Card popups), and native
    // fullscreen never clip the camera list.
    const topLayerPop = pop as HTMLElement & {
      showPopover?: () => void;
    };
    if (typeof topLayerPop.showPopover === "function") {
      try {
        if (!pop.matches(":popover-open")) {
          topLayerPop.showPopover();
        }
      } catch {
        // Fallback to position: fixed inside .player-root when Top Layer is unavailable.
      }
    }

    this.positionCameraPopover();

    if (scrollActiveIntoView) {
      const activeOpt = pop.querySelector(".camera-option.active") as
        | HTMLElement
        | null;
      activeOpt?.scrollIntoView({ block: "nearest" });
    }
  }

  private positionCameraPopover(): void {
    const pop = this.cameraPopoverEl;
    if (!pop) return;
    const trigger =
      this.cameraTriggerEl && this.cameraTriggerEl.isConnected
        ? this.cameraTriggerEl
        : (this.renderRoot.querySelector(
            "[data-camera-trigger]"
          ) as HTMLElement | null);
    if (!trigger) {
      this.cameraMenuOpen = false;
      return;
    }

    const rect = trigger.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    if (
      rect.width === 0 &&
      rect.height === 0 &&
      rect.top === 0 &&
      rect.left === 0
    ) {
      return;
    }
    if (rect.bottom < 0 || rect.top > vh || rect.right < 0 || rect.left > vw) {
      this.cameraMenuOpen = false;
      return;
    }

    const layout = computeFloatingPopoverPosition(
      rect,
      this.cameraMenuZone,
      { width: vw, height: vh },
      {
        popoverWidth: pop.offsetWidth || 240,
        popoverHeight: pop.scrollHeight || pop.offsetHeight || 0,
      }
    );

    pop.style.left = `${layout.left}px`;
    pop.style.right = "auto";
    pop.style.maxWidth = `${layout.maxWidth}px`;
    pop.style.maxHeight = `${layout.maxHeight}px`;
    if (layout.top !== undefined) {
      pop.style.top = `${layout.top}px`;
      pop.style.bottom = "auto";
    } else if (layout.bottom !== undefined) {
      pop.style.bottom = `${layout.bottom}px`;
      pop.style.top = "auto";
    }
  }

  private clearCardTimers(): void {
    if (this.cardHideTimer !== undefined) {
      window.clearTimeout(this.cardHideTimer);
      this.cardHideTimer = undefined;
    }
    if (this.cardLeaveTimer !== undefined) {
      window.clearTimeout(this.cardLeaveTimer);
      this.cardLeaveTimer = undefined;
    }
  }

  private scheduleCardHide(delayMs = CARD_HUD_HIDE_MS): void {
    if (this.cardHideTimer !== undefined) {
      window.clearTimeout(this.cardHideTimer);
      this.cardHideTimer = undefined;
    }
    if (
      !this.hasActiveControlsSwap ||
      this.fullscreenActive ||
      this.cameraMenuOpen ||
      this.speedMenuOpen ||
      this.zoomMenuOpen ||
      this.cardHudHovered
    ) {
      return;
    }
    this.cardHideTimer = window.setTimeout(() => {
      this.cardHideTimer = undefined;
      if (
        !this.cameraMenuOpen &&
        !this.speedMenuOpen &&
        !this.zoomMenuOpen &&
        !this.cardHudHovered
      ) {
        this.cardControlsVisible = false;
      }
    }, delayMs);
  }

  private revealCardControls(delayMs = CARD_HUD_HIDE_MS): void {
    if (!this.hasActiveControlsSwap || this.fullscreenActive) return;
    if (this.cardLeaveTimer !== undefined) {
      window.clearTimeout(this.cardLeaveTimer);
      this.cardLeaveTimer = undefined;
    }
    this.cardControlsVisible = true;
    this.scheduleCardHide(delayMs);
  }

  private handleRootPointerEnter = (e: PointerEvent): void => {
    if (
      this.fullscreenActive ||
      !this.hasActiveControlsSwap ||
      e.pointerType === "touch"
    ) {
      return;
    }
    this.revealCardControls();
  };

  private handleRootPointerMove = (e: PointerEvent): void => {
    if (
      this.fullscreenActive ||
      !this.hasActiveControlsSwap ||
      e.pointerType === "touch"
    ) {
      return;
    }
    this.revealCardControls();
  };

  private handleRootPointerLeave = (e: PointerEvent): void => {
    if (
      this.fullscreenActive ||
      !this.hasActiveControlsSwap ||
      e.pointerType === "touch"
    ) {
      return;
    }
    if (this.cardHideTimer !== undefined) {
      window.clearTimeout(this.cardHideTimer);
      this.cardHideTimer = undefined;
    }
    if (this.cameraMenuOpen || this.speedMenuOpen || this.zoomMenuOpen) return;
    if (this.cardLeaveTimer !== undefined) {
      window.clearTimeout(this.cardLeaveTimer);
    }
    this.cardLeaveTimer = window.setTimeout(() => {
      this.cardLeaveTimer = undefined;
      if (
        !this.cameraMenuOpen &&
        !this.speedMenuOpen &&
        !this.zoomMenuOpen &&
        !this.cardHudHovered
      ) {
        this.cardControlsVisible = false;
      }
    }, CARD_HUD_LEAVE_MS);
  };

  private stopOverlayPointer = (e: Event): void => {
    e.stopPropagation();
    if (!this.fullscreenActive && this.hasActiveControlsSwap) {
      this.revealCardControls();
    }
  };

  protected updated(changed: Map<string, unknown>): void {
    if (changed.has("cameraMenuOpen")) {
      if (this.cameraMenuOpen) {
        this.openAndPositionCameraPopover(true);
      } else {
        this.detachCameraMenuListeners();
        this.cameraTriggerEl = null;
      }
    } else if (
      this.cameraMenuOpen &&
      (changed.has("cameras") ||
        changed.has("isFullscreen") ||
        changed.has("pseudoFullscreen"))
    ) {
      this.openAndPositionCameraPopover(false);
    }

    if (
      (changed.has("showLiveGrid") ||
        changed.has("isLive") ||
        changed.has("cameras")) &&
      this.isMultiLiveGrid
    ) {
      this.zoomMenuOpen = false;
    }

    if (
      (changed.has("inactiveControls") || changed.has("activeControls")) &&
      !this.hasActiveControlsSwap
    ) {
      this.clearCardTimers();
      this.cardControlsVisible = false;
    }

    if (changed.has("scrubTrackUrl")) {
      this.scrubTrackReady = false;
      this.holdScrubFrame = false;
      this.pendingScrubSeekSec = null;
      if (this.scrubTrackUrl && this.scrubVideoEl) {
        this.scrubVideoEl.load();
      }
    }

    if (changed.has("playbackUrl")) {
      this.pendingMainSeekSec = null;
      if (!this.isLive && this.playbackUrl) {
        this.videoBuffering = true;
        this.hasVideoFrame = false;
        if (this.videoEl) {
          this.syncVideoOffsetAndPlay();
        }
      } else {
        this.videoBuffering = false;
        this.hasVideoFrame = false;
      }
    }

    if (changed.has("isLive") && this.isLive) {
      this.speedMenuOpen = false;
      this.videoBuffering = false;
      this.hasVideoFrame = false;
      this.holdScrubFrame = false;
      this.pendingMainSeekSec = null;
      if (this.videoEl) {
        this.videoEl.pause();
      }
    }

    if (changed.has("footageGap") && this.footageGap) {
      this.holdScrubFrame = false;
    }

    if (changed.has("camera")) {
      const prevCam = changed.get("camera") as ProtectCamera | undefined;
      if (prevCam?.camera_id && prevCam.camera_id !== this.camera?.camera_id) {
        this.resetZoom();
      }
    }

    if (changed.has("isScrubbing")) {
      if (this.isScrubbing) {
        this.holdScrubFrame = false;
        if (this.videoEl) {
          this.videoEl.pause();
        }
      } else if (!this.isLive) {
        if (!this.isPlayheadInMainChunk() && this.scrubTrackReady) {
          this.holdScrubFrame = true;
        } else if (this.videoEl && this.playbackUrl && this.playing) {
          void this.videoEl.play().catch(() => undefined);
        }
      }
    }

    if (
      changed.has("seekSeq") &&
      !changed.has("playbackUrl") &&
      !this.isLive &&
      this.playbackUrl &&
      this.videoEl
    ) {
      const targetOffsetSec = Math.max(
        0,
        (this.playheadMs - this.chunkStartMs) / 1000
      );
      this.seekVideoElement(this.videoEl, targetOffsetSec, "main");
      if (!this.isScrubbing && this.playing && this.videoEl.paused) {
        void this.videoEl.play().catch(() => undefined);
      }
    }

    if (
      this.isScrubbing &&
      !this.isLive &&
      !this.isPlayheadInMainChunk() &&
      (changed.has("playheadMs") ||
        changed.has("isScrubbing") ||
        changed.has("scrubTrackReady") ||
        changed.has("scrubTrackStartMs") ||
        changed.has("scrubTrackEndMs"))
    ) {
      this.syncScrubVideoToPlayhead();
    }

    if (
      changed.has("playing") &&
      !this.isLive &&
      !this.isScrubbing &&
      this.videoEl &&
      this.playbackUrl
    ) {
      if (this.playing) {
        void this.videoEl.play().catch(() => undefined);
      } else {
        this.videoEl.pause();
      }
    }
  }

  private isPlayheadInMainChunk(): boolean {
    return (
      Boolean(this.playbackUrl) &&
      this.hasVideoFrame &&
      isTimestampInLoadedChunk(this.playheadMs, this.chunkStartMs, this.chunkEndMs)
    );
  }

  private isPlayheadInScrubTrack(): boolean {
    return (
      Boolean(this.scrubTrackUrl) &&
      this.scrubTrackReady &&
      this.scrubTrackEndMs > this.scrubTrackStartMs &&
      this.playheadMs >= this.scrubTrackStartMs &&
      this.playheadMs <= this.scrubTrackEndMs
    );
  }

  private shouldShowScrubPreview(): boolean {
    if (this.isLive || !this.scrubTrackReady) return false;
    if (this.isScrubbing) {
      return !this.isPlayheadInMainChunk() && this.isPlayheadInScrubTrack();
    }
    return this.holdScrubFrame;
  }

  private seekVideoElement(
    video: HTMLVideoElement | undefined,
    targetSec: number,
    kind: "main" | "scrub"
  ): void {
    if (
      !video ||
      video.readyState < 1 ||
      !Number.isFinite(video.duration) ||
      video.duration <= 0
    ) {
      return;
    }
    const clamped = Math.max(0, Math.min(video.duration, targetSec));
    if (Math.abs(video.currentTime - clamped) < 0.04) {
      return;
    }
    if (video.seeking) {
      if (kind === "main") {
        this.pendingMainSeekSec = clamped;
      } else {
        this.pendingScrubSeekSec = clamped;
      }
      return;
    }
    if (kind === "main") {
      this.pendingMainSeekSec = null;
    } else {
      this.pendingScrubSeekSec = null;
    }
    try {
      const fastSeekable = video as HTMLVideoElement & {
        fastSeek?: (time: number) => void;
      };
      if (kind === "scrub" && typeof fastSeekable.fastSeek === "function") {
        fastSeekable.fastSeek(clamped);
      } else {
        video.currentTime = clamped;
      }
    } catch {
      // Ignore transient seek errors while media initializes.
    }
  }

  private syncScrubVideoToPlayhead(): void {
    const video = this.scrubVideoEl;
    if (
      !video ||
      !this.scrubTrackReady ||
      this.scrubTrackEndMs <= this.scrubTrackStartMs ||
      !Number.isFinite(video.duration) ||
      video.duration <= 0
    ) {
      return;
    }
    const ratio = Math.max(
      0,
      Math.min(
        1,
        (this.playheadMs - this.scrubTrackStartMs) /
          (this.scrubTrackEndMs - this.scrubTrackStartMs)
      )
    );
    this.seekVideoElement(video, ratio * video.duration, "scrub");
  }

  private handleMainSeeked(): void {
    if (this.pendingMainSeekSec !== null && this.videoEl) {
      const next = this.pendingMainSeekSec;
      this.pendingMainSeekSec = null;
      this.seekVideoElement(this.videoEl, next, "main");
    }
  }

  private handleScrubSeeked(): void {
    if (this.pendingScrubSeekSec !== null && this.scrubVideoEl) {
      const next = this.pendingScrubSeekSec;
      this.pendingScrubSeekSec = null;
      this.seekVideoElement(this.scrubVideoEl, next, "scrub");
    }
  }

  private emit(name: string, detail?: unknown): void {
    this.dispatchEvent(
      new CustomEvent(name, { detail, bubbles: true, composed: true })
    );
  }

  private clearFsHideTimer(): void {
    if (this.fsHideTimer) {
      window.clearTimeout(this.fsHideTimer);
      this.fsHideTimer = undefined;
    }
  }

  private revealFsControls(): void {
    if (!this.fullscreenActive) return;
    this.fsControlsVisible = true;
    this.scheduleFsHide();
  }

  private scheduleFsHide(): void {
    this.clearFsHideTimer();
    if (
      !this.fullscreenActive ||
      this.fsHudHovered ||
      this.fsTimelineOpen ||
      this.cameraMenuOpen ||
      this.speedMenuOpen ||
      this.zoomMenuOpen
    ) {
      return;
    }
    this.fsHideTimer = window.setTimeout(() => {
      if (
        this.fullscreenActive &&
        !this.fsHudHovered &&
        !this.fsTimelineOpen &&
        !this.cameraMenuOpen &&
        !this.speedMenuOpen &&
        !this.zoomMenuOpen
      ) {
        this.fsControlsVisible = false;
      }
    }, FS_HUD_HIDE_MS);
  }

  private toggleFsTimeline(): void {
    this.fsTimelineOpen = !this.fsTimelineOpen;
    this.fsControlsVisible = true;
    if (this.fsTimelineOpen) {
      this.clearFsHideTimer();
    } else {
      this.scheduleFsHide();
    }
  }

  private exitPseudoFullscreen(): void {
    this.pseudoFullscreen = false;
    this.fsTimelineOpen = false;
    this.fsControlsVisible = true;
    this.clearFsHideTimer();
    this.notifyFullscreenChange();
  }

  private syncVideoOffsetAndPlay(): void {
    const video = this.videoEl;
    if (!video) return;
    video.playbackRate = PLAYBACK_SPEEDS[this.speedIndex];
    video.muted = this.muted;
    const targetOffsetSec = Math.max(0, (this.playheadMs - this.chunkStartMs) / 1000);
    const applySeek = () => {
      if (
        Number.isFinite(video.duration) &&
        targetOffsetSec > 0.25 &&
        targetOffsetSec < video.duration
      ) {
        video.currentTime = targetOffsetSec;
      }
      if (this.playing && !this.isScrubbing) {
        void video.play().catch(() => {
          // Ignore autoplay restriction errors in headless/muted checks.
        });
      }
    };
    if (video.readyState >= 1) {
      applySeek();
    } else {
      video.addEventListener("loadedmetadata", applySeek, { once: true });
    }
  }

  private handleTimeUpdate(): void {
    const video = this.videoEl;
    if (!video || this.isLive || this.isScrubbing || !this.chunkStartMs) return;
    const currentMs = this.chunkStartMs + video.currentTime * 1000;
    this.emit("playback-progress", { playheadMs: Math.round(currentMs) });
  }

  private handleEnded(): void {
    if (this.isLive) return;
    this.emit("chunk-ended", { chunkEndMs: this.chunkEndMs });
  }

  private setSpeedIndex(nextIndex: number): void {
    const clamped = Math.max(
      0,
      Math.min(PLAYBACK_SPEEDS.length - 1, Math.round(nextIndex))
    );
    this.speedIndex = clamped;
    if (this.videoEl) {
      this.videoEl.playbackRate = PLAYBACK_SPEEDS[this.speedIndex];
    }
  }

  private toggleSpeedMenu(): void {
    this.speedMenuOpen = !this.speedMenuOpen;
    if (this.speedMenuOpen) {
      this.cameraMenuOpen = false;
      this.zoomMenuOpen = false;
      this.clearFsHideTimer();
      this.clearCardTimers();
    } else {
      this.scheduleFsHide();
      this.scheduleCardHide();
    }
  }

  private toggleZoomMenu(): void {
    if (!this.zoomMenuOpen && this.zoomScale <= 1.02) {
      this.setZoomAtPoint(2);
      this.zoomMenuOpen = true;
    } else {
      this.zoomMenuOpen = !this.zoomMenuOpen;
    }
    if (this.zoomMenuOpen) {
      this.cameraMenuOpen = false;
      this.speedMenuOpen = false;
      this.clearFsHideTimer();
      this.clearCardTimers();
    } else {
      this.scheduleFsHide();
      this.scheduleCardHide();
    }
  }

  private toggleMute(): void {
    this.muted = !this.muted;
    if (this.videoEl) {
      this.videoEl.muted = this.muted;
    }
  }

  private nativeFsRequestedAt = 0;

  private enterPseudoFullscreen(): void {
    this.pseudoFullscreen = true;
    this.fsTimelineOpen = false;
    this.revealFsControls();
    this.notifyFullscreenChange();
  }

  private toggleFullscreen(): void {
    const el = this.rootEl;
    if (!el) return;

    if (this.pseudoFullscreen) {
      this.exitPseudoFullscreen();
      return;
    }

    if (this.isNativeFullscreenOnRoot || document.fullscreenElement) {
      void document.exitFullscreen().catch(() => undefined);
      return;
    }

    if (
      document.fullscreenEnabled !== false &&
      typeof el.requestFullscreen === "function"
    ) {
      this.nativeFsRequestedAt = Date.now();
      let settled = false;
      const fallbackTimer = window.setTimeout(() => {
        if (!settled && !this.isNativeFullscreenOnRoot) {
          settled = true;
          this.enterPseudoFullscreen();
        }
      }, 300);

      void el
        .requestFullscreen()
        .then(() => {
          window.clearTimeout(fallbackTimer);
          if (settled) return;
          settled = true;
          if (this.isNativeFullscreenOnRoot) {
            this.isFullscreen = true;
            this.pseudoFullscreen = false;
            this.fsTimelineOpen = false;
            this.revealFsControls();
            this.notifyFullscreenChange();
          } else {
            this.enterPseudoFullscreen();
          }
        })
        .catch(() => {
          window.clearTimeout(fallbackTimer);
          if (settled) return;
          settled = true;
          this.enterPseudoFullscreen();
        });
    } else {
      this.enterPseudoFullscreen();
    }
  }

  // ---- Digital Zoom & Pan ----

  private clampPan(
    x: number,
    y: number,
    scale: number
  ): { x: number; y: number } {
    const vp = this.viewportEl;
    if (!vp || scale <= 1) return { x: 0, y: 0 };
    const maxX = Math.max(0, ((scale - 1) * vp.clientWidth) / 2);
    const maxY = Math.max(0, ((scale - 1) * vp.clientHeight) / 2);
    return {
      x: Math.max(-maxX, Math.min(maxX, x)),
      y: Math.max(-maxY, Math.min(maxY, y)),
    };
  }

  private setZoomAtPoint(
    nextScale: number,
    clientX?: number,
    clientY?: number
  ): void {
    const clampedScale = Math.max(
      MIN_VIDEO_ZOOM,
      Math.min(MAX_VIDEO_ZOOM, Math.round(nextScale * 100) / 100)
    );

    if (clampedScale <= 1.02) {
      this.zoomScale = 1;
      this.panX = 0;
      this.panY = 0;
      return;
    }

    const vp = this.viewportEl;
    const prevScale = this.zoomScale || 1;
    const ratio = clampedScale / prevScale;

    let rawX = this.panX * ratio;
    let rawY = this.panY * ratio;

    if (vp && clientX !== undefined && clientY !== undefined) {
      const rect = vp.getBoundingClientRect();
      const fx = clientX - (rect.left + rect.width / 2);
      const fy = clientY - (rect.top + rect.height / 2);
      rawX = fx - (fx - this.panX) * ratio;
      rawY = fy - (fy - this.panY) * ratio;
    }

    const clamped = this.clampPan(rawX, rawY, clampedScale);
    this.zoomScale = clampedScale;
    this.panX = clamped.x;
    this.panY = clamped.y;
  }

  private stepZoom(delta: number): void {
    const next = Math.round((this.zoomScale + delta) * 2) / 2;
    this.setZoomAtPoint(next);
  }

  private resetZoom(): void {
    this.zoomScale = 1;
    this.panX = 0;
    this.panY = 0;
    this.zoomMenuOpen = false;
    this.scheduleFsHide();
    this.scheduleCardHide();
  }

  private resetVideoGestureState(): void {
    this.videoPointers.clear();
    this.videoGestureMode = "none";
    this.videoPanPointerId = null;
    this.videoDidMove = false;
    this.isPanningVideo = false;
  }

  private releaseVideoCaptureSafe(pointerId: number): void {
    try {
      if (this.viewportEl?.hasPointerCapture(pointerId)) {
        this.viewportEl.releasePointerCapture(pointerId);
      }
    } catch {
      // Ignore if pointer capture already ended.
    }
  }

  private handleViewportPointerDown(e: PointerEvent): void {
    if (this.isMultiLiveGrid) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;

    if (e.pointerType === "mouse") {
      this.videoPointers.clear();
    }

    this.videoPointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (this.videoPointers.size >= 2) {
      this.lastVideoTapTime = 0;
      if (this.singleTapTimer) window.clearTimeout(this.singleTapTimer);
      this.videoDidMove = true;
      if (!this.canZoomNow) {
        return;
      }
      const pts = Array.from(this.videoPointers.values());
      this.videoPinchStartDist = Math.max(
        12,
        Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y)
      );
      this.videoPinchStartScale = this.zoomScale;
      this.videoPinchStartPanX = this.panX;
      this.videoPinchStartPanY = this.panY;
      this.videoPinchStartMidX = (pts[0].x + pts[1].x) / 2;
      this.videoPinchStartMidY = (pts[0].y + pts[1].y) / 2;
      this.videoGestureMode = "pinch";
      this.videoPanPointerId = null;
      this.isPanningVideo = true;
      try {
        this.viewportEl?.setPointerCapture(e.pointerId);
      } catch {
        // Ignore unsupported capture.
      }
      return;
    }

    this.videoGestureMode = "pan";
    this.videoPanPointerId = e.pointerId;
    this.videoPanStartX = e.clientX;
    this.videoPanStartY = e.clientY;
    this.videoPanOriginX = this.panX;
    this.videoPanOriginY = this.panY;
    this.videoDidMove = false;

    if (this.canZoomNow && this.zoomScale > 1.02) {
      try {
        this.viewportEl?.setPointerCapture(e.pointerId);
      } catch {
        // Ignore unsupported capture.
      }
    }
  }

  private handleViewportPointerMove(e: PointerEvent): void {
    if (this.fullscreenActive && e.pointerType === "mouse") {
      this.revealFsControls();
    }

    if (
      e.pointerType === "mouse" &&
      e.buttons === 0 &&
      this.videoGestureMode !== "none"
    ) {
      this.handleViewportPointerCancel(e);
      return;
    }

    if (this.videoPointers.has(e.pointerId)) {
      this.videoPointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    }

    if (this.videoGestureMode === "pinch" && this.videoPointers.size >= 2) {
      const pts = Array.from(this.videoPointers.values());
      const dist = Math.max(
        12,
        Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y)
      );
      const midX = (pts[0].x + pts[1].x) / 2;
      const midY = (pts[0].y + pts[1].y) / 2;
      const nextScale = Math.max(
        MIN_VIDEO_ZOOM,
        Math.min(
          MAX_VIDEO_ZOOM,
          this.videoPinchStartScale * (dist / this.videoPinchStartDist)
        )
      );

      if (nextScale <= 1.02) {
        this.zoomScale = 1;
        this.panX = 0;
        this.panY = 0;
        return;
      }

      const vp = this.viewportEl;
      if (vp) {
        const rect = vp.getBoundingClientRect();
        const fx = this.videoPinchStartMidX - (rect.left + rect.width / 2);
        const fy = this.videoPinchStartMidY - (rect.top + rect.height / 2);
        const ratio = nextScale / this.videoPinchStartScale;
        const rawX =
          fx - (fx - this.videoPinchStartPanX) * ratio + (midX - this.videoPinchStartMidX);
        const rawY =
          fy - (fy - this.videoPinchStartPanY) * ratio + (midY - this.videoPinchStartMidY);
        const clamped = this.clampPan(rawX, rawY, nextScale);
        this.zoomScale = Math.round(nextScale * 100) / 100;
        this.panX = clamped.x;
        this.panY = clamped.y;
      }
      return;
    }

    if (
      this.videoGestureMode !== "pan" ||
      e.pointerId !== this.videoPanPointerId
    ) {
      return;
    }

    const dx = e.clientX - this.videoPanStartX;
    const dy = e.clientY - this.videoPanStartY;
    if (!this.canZoomNow || this.zoomScale <= 1.02) {
      if (!this.videoDidMove && Math.hypot(dx, dy) > 8) {
        this.videoDidMove = true;
      }
      return;
    }

    if (!this.videoDidMove && Math.hypot(dx, dy) > 5) {
      this.videoDidMove = true;
      this.isPanningVideo = true;
      try {
        this.viewportEl?.setPointerCapture(e.pointerId);
      } catch {
        // Ignore unsupported capture.
      }
    }

    if (this.videoDidMove) {
      const clamped = this.clampPan(
        this.videoPanOriginX + dx,
        this.videoPanOriginY + dy,
        this.zoomScale
      );
      this.panX = clamped.x;
      this.panY = clamped.y;
    }
  }

  private handleViewportPointerUp(e: PointerEvent): void {
    this.releaseVideoCaptureSafe(e.pointerId);
    this.videoPointers.delete(e.pointerId);

    if (this.videoGestureMode === "pinch") {
      if (this.videoPointers.size === 0) {
        this.resetVideoGestureState();
      }
      return;
    }

    if (this.videoGestureMode !== "pan" || e.pointerId !== this.videoPanPointerId) {
      if (this.videoPointers.size === 0) {
        this.resetVideoGestureState();
      }
      return;
    }

    const moved = this.videoDidMove;
    this.resetVideoGestureState();
    if (moved) return;

    if (!this.fullscreenActive && this.hasTapAction) {
      return;
    }

    const now = Date.now();
    const withinDoubleTap =
      now - this.lastVideoTapTime < 280 &&
      Math.hypot(e.clientX - this.lastVideoTapX, e.clientY - this.lastVideoTapY) < 40;

    if (withinDoubleTap) {
      if (this.singleTapTimer) {
        window.clearTimeout(this.singleTapTimer);
        this.singleTapTimer = undefined;
      }
      this.lastVideoTapTime = 0;
      if (this.canDoubleTapZoomNow) {
        if (this.zoomScale > 1.05) {
          this.resetZoom();
        } else {
          this.setZoomAtPoint(DOUBLE_TAP_ZOOM, e.clientX, e.clientY);
        }
        if (this.fullscreenActive) {
          this.revealFsControls();
        }
      }
      return;
    }

    this.lastVideoTapTime = now;
    this.lastVideoTapX = e.clientX;
    this.lastVideoTapY = e.clientY;

    const tapDelay =
      this.canDoubleTapZoomNow ||
      (!this.fullscreenActive && this.hasDoubleTapAction)
        ? 240
        : 0;

    if (this.singleTapTimer) window.clearTimeout(this.singleTapTimer);
    this.singleTapTimer = window.setTimeout(() => {
      this.singleTapTimer = undefined;
      if (this.fullscreenActive) {
        this.fsControlsVisible = !this.fsControlsVisible;
        if (this.fsControlsVisible) {
          this.scheduleFsHide();
        } else {
          this.clearFsHideTimer();
        }
      } else if (this.hasActiveControlsSwap) {
        if (this.cardControlsVisible && !this.isLive) {
          this.emitTogglePlayPause();
          this.revealCardControls();
        } else if (this.cardControlsVisible) {
          this.clearCardTimers();
          this.cardControlsVisible = false;
        } else {
          this.revealCardControls(3000);
        }
      } else if (!this.isLive) {
        this.emitTogglePlayPause();
      }
    }, tapDelay);
  }

  private handleViewportPointerCancel(e: PointerEvent): void {
    this.releaseVideoCaptureSafe(e.pointerId);
    this.videoPointers.delete(e.pointerId);
    if (this.videoPointers.size === 0 || e.pointerId === this.videoPanPointerId) {
      this.resetVideoGestureState();
    }
  }

  private handleViewportLostPointerCapture(e: PointerEvent): void {
    // Ignore bubbled lostpointercapture emitted when implicit touch capture
    // transfers from a child (<video> / <ha-camera-stream>) to .media-viewport.
    if (e.target !== e.currentTarget) return;
    this.handleViewportPointerCancel(e);
  }

  private emitReturnToLive(): void {
    this.emit("return-to-live");
  }

  private emitTogglePlayPause(): void {
    this.emit("toggle-play-pause");
  }

  private emitSelectCamera(cameraId: string): void {
    this.cameraMenuOpen = false;
    this.emit("select-camera", { cameraId });
  }

  private renderHaStream(cam?: ProtectCamera) {
    const entityId = cam?.entity_id ?? "";
    const stateObj = entityId ? this.hass?.states?.[entityId] : undefined;
    const hasCustomStream =
      typeof customElements !== "undefined" &&
      Boolean(customElements.get("ha-camera-stream"));

    if (hasCustomStream && this.hass && stateObj) {
      return html`
        <ha-camera-stream
          .hass=${this.hass}
          .stateObj=${stateObj}
          .muted=${this.muted}
          allow-exoplayer
        ></ha-camera-stream>
      `;
    }

    const poster = (stateObj?.attributes?.entity_picture as string) ?? "";
    return html`
      <div class="mock-live-stage">
        ${poster
          ? html`<img src=${poster} alt=${cam?.name ?? "Camera"} draggable="false" />`
          : nothing}
        ${!poster
          ? html`
              <div class="cam-label">${cam?.name ?? "No Camera Selected"}</div>
              <div class="cam-sub">
                ${cam
                  ? `${cam.model || "UniFi Protect"} • ${
                      cam.is_connected ? "Live Stream Ready" : "Camera Offline"
                    }`
                  : "Configure a camera entity in card settings"}
              </div>
            `
          : nothing}
      </div>
    `;
  }

  private renderZoomControls(zone: OverlayZone) {
    if (this.showLiveGrid && this.isLive && this.cameras.length > 1) {
      return nothing;
    }

    const zoomed = this.zoomScale > 1.02;
    const formattedZoom = `${Number(this.zoomScale.toFixed(1))}x`;
    const dirClass = this.popoverDirClass(zone);
    const fillPct =
      ((this.zoomScale - MIN_VIDEO_ZOOM) / (MAX_VIDEO_ZOOM - MIN_VIDEO_ZOOM)) *
      100;

    return html`
      <div class="control-anchor">
        ${zoomed
          ? html`
              <button
                type="button"
                class="speed-btn ${this.zoomMenuOpen ? "active" : "modified"}"
                aria-haspopup="dialog"
                aria-expanded=${String(this.zoomMenuOpen)}
                aria-label=${`Video zoom ${formattedZoom}`}
                title="Adjust video zoom"
                @pointerdown=${this.stopOverlayPointer}
                @click=${(e: Event) => {
                  e.stopPropagation();
                  this.toggleZoomMenu();
                }}
              >
                ${formattedZoom}
              </button>
            `
          : html`
              <button
                type="button"
                class="icon-btn ${this.zoomMenuOpen ? "active" : ""}"
                aria-haspopup="dialog"
                aria-expanded=${String(this.zoomMenuOpen)}
                aria-label="Zoom in video"
                title="Zoom in (or double-tap / pinch)"
                @pointerdown=${this.stopOverlayPointer}
                @click=${(e: Event) => {
                  e.stopPropagation();
                  this.toggleZoomMenu();
                }}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d=${UI_ICONS.magnifyPlus}></path>
                </svg>
              </button>
            `}
        ${this.zoomMenuOpen
          ? html`
              <div
                class="zoom-popover ${dirClass}"
                role="dialog"
                aria-label="Video zoom controls"
                @pointerdown=${(e: Event) => e.stopPropagation()}
                @click=${(e: Event) => e.stopPropagation()}
              >
                <div class="speed-popover-header">
                  <span>Zoom</span>
                  <div class="zoom-popover-right">
                    <span class="speed-current-badge">${formattedZoom}</span>
                    <button
                      type="button"
                      class="zoom-reset-btn"
                      ?disabled=${!zoomed}
                      @click=${this.resetZoom}
                    >
                      Reset
                    </button>
                  </div>
                </div>
                <div class="zoom-slider-row">
                  <button
                    type="button"
                    class="zoom-step-btn"
                    ?disabled=${this.zoomScale <= MIN_VIDEO_ZOOM}
                    aria-label="Zoom out video"
                    title="Zoom out"
                    @click=${() => this.stepZoom(-0.5)}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d=${UI_ICONS.zoomOut}></path>
                    </svg>
                  </button>
                  <div class="speed-slider-shell zoom-slider-shell">
                    <div class="speed-track-bg"></div>
                    <div
                      class="speed-track-fill"
                      style="width: ${Math.max(0, Math.min(100, fillPct)).toFixed(2)}%"
                    ></div>
                    <input
                      class="speed-range"
                      type="range"
                      min=${String(MIN_VIDEO_ZOOM)}
                      max=${String(MAX_VIDEO_ZOOM)}
                      step="0.1"
                      .value=${String(this.zoomScale)}
                      aria-label="Video zoom level"
                      aria-valuetext=${formattedZoom}
                      @input=${(e: Event) =>
                        this.setZoomAtPoint(
                          Number((e.target as HTMLInputElement).value)
                        )}
                    />
                  </div>
                  <button
                    type="button"
                    class="zoom-step-btn"
                    ?disabled=${this.zoomScale >= MAX_VIDEO_ZOOM}
                    aria-label="Zoom in video"
                    title="Zoom in"
                    @click=${() => this.stepZoom(0.5)}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d=${UI_ICONS.zoomIn}></path>
                    </svg>
                  </button>
                </div>
              </div>
            `
          : nothing}
      </div>
    `;
  }

  private popoverDirClass(zone: OverlayZone): string {
    if (zone === "middle_left") return "pop-right";
    if (zone === "middle_right") return "pop-left";
    const vertical = zone.startsWith("bottom_") ? "pop-up" : "pop-down";
    const horizontal = zone.endsWith("_left")
      ? "align-left"
      : zone.endsWith("_right")
        ? "align-right"
        : "align-center";
    return `${vertical} ${horizontal}`;
  }

  private renderLastEventPill() {
    if (!this.lastEvent) return null;
    const primary = getEventPrimaryType(this.lastEvent);
    const meta = DETECTION_META[primary] ?? DETECTION_META.motion;
    const age = formatRelativeAge(this.lastEvent.start);
    return html`
      <div
        class="last-event-pill"
        style="--ev-color: ${meta.color}"
        title=${`${meta.label} at ${formatTimeFull(this.lastEvent.start)}`}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d=${meta.iconPath}></path>
        </svg>
        <span>${meta.label} • ${age}</span>
      </div>
    `;
  }

  private renderCameraControl(zone: OverlayZone) {
    const activeCam = this.camera;
    const displayName = activeCam?.name || this.cardTitle || "UniFi Protect";
    const hasMultipleCams = this.cameras.length > 1;

    if (!hasMultipleCams) {
      return html`
        <div class="glass-pill">
          <span
            class="cam-status-dot ${activeCam?.is_connected === false
              ? "offline"
              : ""}"
          ></span>
          <span class="cam-name-text">${displayName}</span>
        </div>
      `;
    }

    return html`
      <div class="control-anchor">
        <button
          class="glass-pill"
          type="button"
          data-camera-trigger="true"
          aria-haspopup="listbox"
          aria-expanded=${String(this.cameraMenuOpen)}
          aria-label="Switch camera"
          @pointerdown=${this.stopOverlayPointer}
          @click=${(e: Event) => {
            e.stopPropagation();
            const trigger = e.currentTarget as HTMLElement | null;
            this.cameraMenuOpen = !this.cameraMenuOpen;
            if (this.cameraMenuOpen) {
              this.cameraTriggerEl = trigger;
              this.cameraMenuZone = zone;
              this.speedMenuOpen = false;
              this.zoomMenuOpen = false;
              this.clearFsHideTimer();
              this.clearCardTimers();
            } else {
              this.scheduleFsHide();
              this.scheduleCardHide();
            }
          }}
        >
          <span
            class="cam-status-dot ${activeCam?.is_connected === false
              ? "offline"
              : ""}"
          ></span>
          <span class="cam-name-text">${displayName}</span>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d=${UI_ICONS.chevronDown}></path>
          </svg>
        </button>
      </div>
    `;
  }

  private renderCameraPopover(activeCam?: ProtectCamera) {
    if (!this.cameraMenuOpen || this.cameras.length <= 1) return nothing;
    return html`
      <div
        class="camera-popover"
        popover="manual"
        role="listbox"
        aria-label="Select camera"
        @pointerdown=${(e: Event) => e.stopPropagation()}
        @click=${(e: Event) => e.stopPropagation()}
        @wheel=${(e: Event) => e.stopPropagation()}
        @touchmove=${(e: Event) => e.stopPropagation()}
      >
        ${this.cameras.map(
          (cam) => html`
            <button
              type="button"
              role="option"
              aria-selected=${String(cam.camera_id === activeCam?.camera_id)}
              class="camera-option ${cam.camera_id === activeCam?.camera_id
                ? "active"
                : ""}"
              @click=${() => this.emitSelectCamera(cam.camera_id)}
            >
              <span class="camera-option-left">
                <span
                  class="cam-status-dot ${cam.is_connected ? "" : "offline"}"
                ></span>
                <span class="camera-option-name">${cam.name}</span>
              </span>
            </button>
          `
        )}
      </div>
    `;
  }

  private renderSpeedControl(zone: OverlayZone) {
    if (this.isLive) return null;
    const currentSpeed = PLAYBACK_SPEEDS[this.speedIndex];
    const dirClass = this.popoverDirClass(zone);
    return html`
      <div class="control-anchor">
        <button
          type="button"
          class="speed-btn ${this.speedMenuOpen
            ? "active"
            : currentSpeed !== 1
              ? "modified"
              : ""}"
          aria-haspopup="dialog"
          aria-expanded=${String(this.speedMenuOpen)}
          @pointerdown=${this.stopOverlayPointer}
          @click=${(e: Event) => {
            e.stopPropagation();
            this.toggleSpeedMenu();
          }}
          title="Adjust playback speed"
          aria-label="Playback speed ${currentSpeed}x"
        >
          ${currentSpeed}x
        </button>
        ${this.speedMenuOpen
          ? html`
              <div
                class="speed-popover ${dirClass}"
                role="dialog"
                aria-label="Playback speed selector"
                @pointerdown=${(e: Event) => e.stopPropagation()}
                @click=${(e: Event) => e.stopPropagation()}
              >
                <div class="speed-popover-header">
                  <span>Playback speed</span>
                  <span class="speed-current-badge">${currentSpeed}x</span>
                </div>

                <div class="speed-slider-shell">
                  <div class="speed-track-bg"></div>
                  <div
                    class="speed-track-fill"
                    style="width: ${(
                      (this.speedIndex / (PLAYBACK_SPEEDS.length - 1)) *
                      100
                    ).toFixed(2)}%"
                  ></div>
                  ${PLAYBACK_SPEEDS.map(
                    (_spd, idx) => html`
                      <span
                        class="speed-notch-dot ${idx <= this.speedIndex
                          ? "passed"
                          : ""} ${idx === this.speedIndex ? "selected" : ""}"
                        style="left: ${(
                          (idx / (PLAYBACK_SPEEDS.length - 1)) *
                          100
                        ).toFixed(2)}%"
                      ></span>
                    `
                  )}
                  <input
                    class="speed-range"
                    type="range"
                    min="0"
                    max=${String(PLAYBACK_SPEEDS.length - 1)}
                    step="1"
                    .value=${String(this.speedIndex)}
                    aria-label="Playback speed"
                    aria-valuetext="${currentSpeed}x"
                    @input=${(e: Event) =>
                      this.setSpeedIndex(
                        Number((e.target as HTMLInputElement).value)
                      )}
                  />
                </div>
              </div>
            `
          : nothing}
      </div>
    `;
  }

  private renderStatusBadge() {
    const playbackBadgeText = this.isScrubbing
      ? "SCRUBBING"
      : this.playing
        ? "PLAYBACK"
        : "PAUSED";
    if (this.isLive) {
      return html`
        <div class="status-pill is-live">
          <span class="status-dot"></span>
          <span>LIVE</span>
        </div>
      `;
    }
    return html`
      <button
        type="button"
        class="status-pill"
        @pointerdown=${this.stopOverlayPointer}
        @click=${(e: Event) => {
          e.stopPropagation();
          this.emitReturnToLive();
        }}
        title="Jump back to Live"
      >
        <span class="status-dot"></span>
        <span>${playbackBadgeText}</span>
      </button>
    `;
  }

  private renderDownloadButton() {
    if (this.isLive || !this.downloadUrl || this.dataMode !== "enhanced") {
      return null;
    }
    return html`
      <a
        class="icon-btn"
        href=${this.downloadUrl}
        download
        title="Download MP4 clip"
        aria-label="Download clip"
        @pointerdown=${this.stopOverlayPointer}
        @click=${(e: Event) => e.stopPropagation()}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d=${UI_ICONS.download}></path>
        </svg>
      </a>
    `;
  }

  private renderAudioButton() {
    return html`
      <button
        type="button"
        class="icon-btn"
        @pointerdown=${this.stopOverlayPointer}
        @click=${(e: Event) => {
          e.stopPropagation();
          this.toggleMute();
        }}
        title=${this.muted ? "Unmute" : "Mute"}
        aria-label=${this.muted ? "Unmute" : "Mute"}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            d=${this.muted ? UI_ICONS.volumeOff : UI_ICONS.volumeHigh}
          ></path>
        </svg>
      </button>
    `;
  }

  private renderFullscreenButton(fsActive: boolean) {
    return html`
      <button
        type="button"
        class="icon-btn"
        @pointerdown=${this.stopOverlayPointer}
        @click=${(e: Event) => {
          e.stopPropagation();
          this.toggleFullscreen();
        }}
        title=${fsActive ? "Exit fullscreen" : "Fullscreen"}
        aria-label=${fsActive ? "Exit fullscreen" : "Fullscreen"}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            d=${fsActive ? UI_ICONS.fullscreenExit : UI_ICONS.fullscreen}
          ></path>
        </svg>
      </button>
    `;
  }

  private renderTransportDock(zone: OverlayZone) {
    const isVertical = zone === "middle_left" || zone === "middle_right";
    return html`
      <div
        class="fs-transport ${isVertical ? "vertical" : ""}"
        role="toolbar"
        aria-label="Fullscreen playback controls"
        @pointerdown=${this.stopOverlayPointer}
        @click=${(e: Event) => e.stopPropagation()}
      >
        <button
          type="button"
          class="fs-btn"
          @click=${() => {
            this.emit("step-event", { direction: "prev" });
            this.revealFsControls();
          }}
          title="Previous detection (Shift+←)"
          aria-label="Previous detection"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d=${UI_ICONS.skipPrevious}></path>
          </svg>
        </button>

        <button
          type="button"
          class="fs-btn"
          @click=${() => {
            this.emit("skip-seconds", { deltaSeconds: -10 });
            this.revealFsControls();
          }}
          title="Rewind 10 seconds (←)"
          aria-label="Rewind 10 seconds"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d=${UI_ICONS.rewind10}></path>
          </svg>
        </button>

        <button
          type="button"
          class="fs-btn primary ${this.isLive ? "is-live" : ""}"
          @click=${() => {
            this.emitTogglePlayPause();
            this.revealFsControls();
          }}
          title=${this.isLive
            ? "Tap to instant-replay -10s (Space)"
            : this.playing
              ? "Pause (Space)"
              : "Play (Space)"}
          aria-label=${this.isLive
            ? "Live streaming, tap to replay 10 seconds"
            : this.playing
              ? "Pause"
              : "Play"}
        >
          ${this.isLive
            ? html`
                <span class="status-dot"></span>
                ${isVertical ? nothing : html`<span>LIVE</span>`}
              `
            : html`
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    d=${this.playing ? UI_ICONS.pause : UI_ICONS.play}
                  ></path>
                </svg>
                ${isVertical
                  ? nothing
                  : html`<span>${this.playing ? "Pause" : "Play"}</span>`}
              `}
        </button>

        <button
          type="button"
          class="fs-btn"
          ?disabled=${this.isLive}
          @click=${() => {
            this.emit("skip-seconds", { deltaSeconds: 10 });
            this.revealFsControls();
          }}
          title="Forward 10 seconds (→)"
          aria-label="Forward 10 seconds"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d=${UI_ICONS.forward10}></path>
          </svg>
        </button>

        <button
          type="button"
          class="fs-btn"
          ?disabled=${this.isLive}
          @click=${() => {
            this.emit("step-event", { direction: "next" });
            this.revealFsControls();
          }}
          title="Next detection (Shift+→)"
          aria-label="Next detection"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d=${UI_ICONS.skipNext}></path>
          </svg>
        </button>
      </div>
    `;
  }

  private renderTimelineToggleButton() {
    return html`
      <button
        type="button"
        class="icon-btn ${this.fsTimelineOpen ? "active" : ""}"
        aria-pressed=${String(this.fsTimelineOpen)}
        aria-label="Toggle fullscreen timeline"
        title="Toggle timeline (T)"
        @pointerdown=${this.stopOverlayPointer}
        @click=${(e: Event) => {
          e.stopPropagation();
          this.toggleFsTimeline();
        }}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d=${UI_ICONS.timeline}></path>
        </svg>
      </button>
    `;
  }

  private renderControlItem(
    control: FullscreenControl,
    zone: OverlayZone,
    fsActive: boolean
  ) {
    switch (control) {
      case "camera_name":
        return this.renderCameraControl(zone);
      case "live_badge":
        return this.renderStatusBadge();
      case "last_event":
        return this.renderLastEventPill();
      case "audio":
        return this.renderAudioButton();
      case "fullscreen":
        return this.renderFullscreenButton(fsActive);
      case "zoom":
        if (this.isMultiLiveGrid || (!this.canZoomNow && this.zoomScale <= 1.02)) {
          return null;
        }
        return this.renderZoomControls(zone);
      case "speed":
        return this.renderSpeedControl(zone);
      case "download":
        return this.renderDownloadButton();
      case "transport":
        return fsActive ? this.renderTransportDock(zone) : null;
      case "timeline_toggle":
        return fsActive ? this.renderTimelineToggleButton() : null;
      default:
        return null;
    }
  }

  private onOverlayPointerEnter = (): void => {
    if (this.fullscreenActive) {
      this.fsHudHovered = true;
      this.clearFsHideTimer();
      return;
    }
    this.cardHudHovered = true;
    if (this.cardHideTimer !== undefined) {
      window.clearTimeout(this.cardHideTimer);
      this.cardHideTimer = undefined;
    }
  };

  private onOverlayPointerLeave = (): void => {
    if (this.fullscreenActive) {
      this.fsHudHovered = false;
      this.scheduleFsHide();
      return;
    }
    this.cardHudHovered = false;
    this.scheduleCardHide();
  };

  private collectZoneTemplates(
    zones: OverlayZoneMap<FullscreenControl>,
    zone: OverlayZone,
    fsActive: boolean
  ) {
    const list = zones[zone] ?? [];
    return list
      .map((ctrl) => this.renderControlItem(ctrl, zone, fsActive))
      .filter((tpl): tpl is NonNullable<typeof tpl> => tpl !== null);
  }

  private renderZoneSlot(
    zones: OverlayZoneMap<FullscreenControl>,
    zone: OverlayZone,
    fsActive: boolean
  ) {
    const items = this.collectZoneTemplates(zones, zone, fsActive);
    if (items.length === 0) return nothing;
    return html`
      <div
        class="overlay-slot slot-${zone}"
        @pointerenter=${this.onOverlayPointerEnter}
        @pointerleave=${this.onOverlayPointerLeave}
      >
        ${items}
      </div>
    `;
  }

  protected render() {
    const activeCam = this.camera;
    const showGrid = this.isMultiLiveGrid;
    const fsActive = this.fullscreenActive;
    const zoomed = this.zoomScale > 1.02;
    const showScrubPreview = !showGrid && this.shouldShowScrubPreview();
    const suppressLoadingForScrub =
      this.isScrubbing &&
      (this.isPlayheadInMainChunk() || this.isPlayheadInScrubTrack());

    const isCardActive =
      this.cardControlsVisible ||
      this.cameraMenuOpen ||
      this.speedMenuOpen ||
      this.zoomMenuOpen;

    let displayedZones: OverlayZoneMap<FullscreenControl> = {};
    if (fsActive) {
      const baseFs = sanitizeFullscreenOverlayZones(this.fullscreenControls);
      displayedZones = { ...baseFs };
      if (!overlayZonesHasControl(displayedZones, "fullscreen")) {
        displayedZones.top_right = [
          ...(displayedZones.top_right ?? []),
          "fullscreen",
        ];
      }
      if (zoomed && !showGrid && !overlayZonesHasControl(displayedZones, "zoom")) {
        displayedZones.bottom_right = [
          ...(displayedZones.bottom_right ?? []),
          "zoom",
        ];
      }
    } else {
      const base = getDisplayedOverlayZones(
        this.inactiveControls,
        this.activeControls,
        isCardActive
      );
      if (zoomed && !showGrid && !overlayZonesHasControl(base, "zoom")) {
        displayedZones = {
          ...base,
          bottom_right: [...(base.bottom_right ?? []), "zoom"],
        };
      } else {
        displayedZones = base;
      }
    }

    const topHasCenter =
      this.collectZoneTemplates(displayedZones, "top_center", fsActive).length >
      0;
    const bottomHasCenter =
      this.collectZoneTemplates(displayedZones, "bottom_center", fsActive)
        .length > 0;
    const topHasItems =
      this.collectZoneTemplates(displayedZones, "top_left", fsActive).length >
        0 ||
      topHasCenter ||
      this.collectZoneTemplates(displayedZones, "top_right", fsActive).length >
        0;
    const bottomHasItems =
      this.collectZoneTemplates(displayedZones, "bottom_left", fsActive)
        .length > 0 ||
      bottomHasCenter ||
      this.collectZoneTemplates(displayedZones, "bottom_right", fsActive)
        .length > 0;

    const ratioStyle =
      !fsActive && this.aspectRatio !== "auto" && ASPECT_RATIO_MAP[this.aspectRatio]
        ? `aspect-ratio: ${ASPECT_RATIO_MAP[this.aspectRatio]};`
        : "";

    return html`
      <div
        class="player-root ${!fsActive && this.aspectRatio === "auto"
          ? "ratio-auto"
          : ""} ${fsActive ? "is-fullscreen" : ""} ${this.pseudoFullscreen
          ? "pseudo-fullscreen"
          : ""} ${fsActive && !this.fsControlsVisible ? "hud-hidden" : ""}"
        style=${ratioStyle}
        @pointerenter=${this.handleRootPointerEnter}
        @pointermove=${this.handleRootPointerMove}
        @pointerleave=${this.handleRootPointerLeave}
      >
        ${this.cameraMenuOpen || this.speedMenuOpen || this.zoomMenuOpen
          ? html`<div
              class="popover-backdrop"
              @pointerdown=${(e: Event) => e.stopPropagation()}
              @click=${(e: Event) => {
                e.stopPropagation();
                this.cameraMenuOpen = false;
                this.speedMenuOpen = false;
                this.zoomMenuOpen = false;
                this.scheduleFsHide();
                this.scheduleCardHide();
              }}
            ></div>`
          : nothing}
        ${this.renderCameraPopover(activeCam)}

        ${topHasItems
          ? html`
              <div
                class="overlay-row overlay-top ${fsActive
                  ? "fs-top-row"
                  : ""} ${!topHasCenter ? "no-center" : ""}"
              >
                ${this.renderZoneSlot(displayedZones, "top_left", fsActive)}
                ${this.renderZoneSlot(displayedZones, "top_center", fsActive)}
                ${this.renderZoneSlot(displayedZones, "top_right", fsActive)}
              </div>
            `
          : nothing}
        ${this.renderZoneSlot(displayedZones, "middle_left", fsActive)}
        ${this.renderZoneSlot(displayedZones, "middle_right", fsActive)}
        ${!fsActive && bottomHasItems
          ? html`
              <div
                class="overlay-row overlay-bottom ${!bottomHasCenter
                  ? "no-center"
                  : ""}"
              >
                ${this.renderZoneSlot(displayedZones, "bottom_left", false)}
                ${this.renderZoneSlot(displayedZones, "bottom_center", false)}
                ${this.renderZoneSlot(displayedZones, "bottom_right", false)}
              </div>
            `
          : nothing}

        <div
          class="media-viewport ${zoomed ? "zoomed" : ""} ${this.isPanningVideo
            ? "panning"
            : ""}"
          @pointerdown=${this.handleViewportPointerDown}
          @pointermove=${this.handleViewportPointerMove}
          @pointerup=${this.handleViewportPointerUp}
          @pointercancel=${this.handleViewportPointerCancel}
          @lostpointercapture=${this.handleViewportLostPointerCapture}
        >
          <div
            class="media-zoom-stage ${this.isPanningVideo ? "interacting" : ""}"
            style="transform: translate3d(${this.panX.toFixed(1)}px, ${this.panY.toFixed(
              1
            )}px, 0) scale(${this.zoomScale});"
          >
            ${showGrid
              ? html`
                  <div class="live-grid">
                    ${this.cameras.map(
                      (cam) => html`
                        <div
                          class="grid-tile ${cam.camera_id === activeCam?.camera_id
                            ? "active"
                            : ""}"
                          @click=${() => this.emitSelectCamera(cam.camera_id)}
                        >
                          ${this.renderHaStream(cam)}
                          <span class="grid-tile-label">${cam.name}</span>
                        </div>
                      `
                    )}
                  </div>
                `
              : this.isLive
                ? this.renderHaStream(activeCam)
                : html`
                    <video
                      class="main-video"
                      .src=${this.playbackUrl ?? ""}
                      poster=${BLANK_VIDEO_POSTER}
                      ?muted=${this.muted}
                      playsinline
                      preload="auto"
                      @loadstart=${() => {
                        if (this.playbackUrl) this.videoBuffering = true;
                      }}
                      @waiting=${() => {
                        if (this.playbackUrl && !this.isScrubbing) {
                          this.videoBuffering = true;
                        }
                      }}
                      @loadeddata=${() => {
                        this.hasVideoFrame = true;
                        this.holdScrubFrame = false;
                        this.videoBuffering = false;
                      }}
                      @canplay=${() => {
                        this.hasVideoFrame = true;
                        this.holdScrubFrame = false;
                        this.videoBuffering = false;
                      }}
                      @playing=${() => {
                        this.hasVideoFrame = true;
                        this.holdScrubFrame = false;
                        this.videoBuffering = false;
                      }}
                      @seeked=${this.handleMainSeeked}
                      @timeupdate=${this.handleTimeUpdate}
                      @ended=${this.handleEnded}
                      @error=${() => {
                        this.videoBuffering = false;
                        this.holdScrubFrame = false;
                        this.emit("video-error");
                      }}
                    ></video>
                  `}
            ${!showGrid && this.scrubTrackUrl
              ? html`
                  <video
                    class="scrub-preview-video ${showScrubPreview
                      ? "visible"
                      : ""}"
                    .src=${this.scrubTrackUrl}
                    poster=${BLANK_VIDEO_POSTER}
                    muted
                    playsinline
                    preload="auto"
                    aria-hidden="true"
                    @loadeddata=${() => {
                      this.scrubTrackReady = true;
                      if (this.isScrubbing && !this.isPlayheadInMainChunk()) {
                        this.syncScrubVideoToPlayhead();
                      }
                    }}
                    @seeked=${this.handleScrubSeeked}
                    @error=${() => {
                      this.scrubTrackReady = false;
                      this.holdScrubFrame = false;
                    }}
                  ></video>
                `
              : nothing}
          </div>
        </div>

        ${!this.isLive &&
        !this.footageGap &&
        !suppressLoadingForScrub &&
        (this.loadingChunk || this.videoBuffering)
          ? html`
              <div
                class="loading-overlay ${!this.hasVideoFrame && !showScrubPreview
                  ? "opaque"
                  : ""}"
                role="status"
                aria-live="polite"
              >
                ${!this.hasVideoFrame &&
                !showScrubPreview &&
                this.previewThumbnailUrl
                  ? html`<img
                      class="loading-backdrop-img"
                      src=${this.previewThumbnailUrl}
                      alt=""
                      aria-hidden="true"
                    />`
                  : nothing}
                <div class="loading-pill">
                  <div class="spinner" aria-hidden="true"></div>
                  <span>Loading clip…</span>
                </div>
              </div>
            `
          : nothing}
        ${!this.isLive && !this.loadingChunk && this.footageGap
          ? html`
              <div class="status-banner">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d=${UI_ICONS.alertCircle}></path>
                </svg>
                <strong>No footage at this timestamp</strong>
                <span class="status-banner-sub">
                  ${this.dataMode === "basic"
                    ? "Basic Mode plays event clips only. Tap a detection marker or card below."
                    : "There is a recording gap here. Glide the timeline or tap a detection."}
                </span>
                <button
                  type="button"
                  class="banner-btn"
                  @click=${this.emitReturnToLive}
                >
                  Return to Live
                </button>
              </div>
            `
          : nothing}

        ${fsActive && (bottomHasItems || this.fsTimelineOpen)
          ? html`
              <div class="fs-bottom-stack">
                ${this.fsTimelineOpen
                  ? html`
                      <div
                        class="fs-timeline-wrap"
                        @pointerenter=${this.onOverlayPointerEnter}
                        @pointerleave=${this.onOverlayPointerLeave}
                      >
                        <upt-timeline-canvas
                          .compact=${true}
                          .cameras=${this.cameras}
                          .activeCameraId=${this.activeCameraId ||
                          activeCam?.camera_id ||
                          ""}
                          .mode=${this.mode}
                          .events=${this.events}
                          .activeFilters=${this.activeFilters}
                          .activeEventId=${this.activeEventId}
                          .viewStart=${this.viewStart}
                          .viewEnd=${this.viewEnd}
                          .playheadMs=${this.playheadMs}
                          .nowMs=${this.nowMs}
                          .isLive=${this.isLive}
                          .activeZoom=${this.activeZoom}
                          .dataMode=${this.dataMode}
                        ></upt-timeline-canvas>
                      </div>
                    `
                  : nothing}
                ${bottomHasItems
                  ? html`
                      <div
                        class="overlay-row overlay-bottom fs-bottom-row ${!bottomHasCenter
                          ? "no-center"
                          : ""}"
                      >
                        ${this.renderZoneSlot(displayedZones, "bottom_left", true)}
                        ${this.renderZoneSlot(displayedZones, "bottom_center", true)}
                        ${this.renderZoneSlot(displayedZones, "bottom_right", true)}
                      </div>
                    `
                  : nothing}
              </div>
            `
          : nothing}
      </div>
    `;
  }
}
