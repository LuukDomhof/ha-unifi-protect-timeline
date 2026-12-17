import { LitElement, css, html, nothing } from "lit";
import { customElement, property, query, state } from "lit/decorators.js";
import { PLAYBACK_SPEEDS, UI_ICONS } from "../constants";
import type { DataMode, HomeAssistant, ProtectCamera } from "../types";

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
  @property({ type: Number }) chunkStartMs = 0;
  @property({ type: Number }) chunkEndMs = 0;
  @property({ type: Boolean }) loadingChunk = false;
  @property({ type: Boolean }) footageGap = false;
  @property({ type: String }) dataMode: DataMode = "enhanced";
  @property({ type: Number }) activeChannel = 0;

  @state() private muted = true;
  @state() private speedIndex = 1; // 1x
  @state() private cameraMenuOpen = false;
  @state() private speedMenuOpen = false;
  @state() private isFullscreen = false;

  @query("video") private videoEl?: HTMLVideoElement;
  @query(".player-root") private rootEl?: HTMLElement;

  private boundFullscreenChange = () => {
    this.isFullscreen = document.fullscreenElement === this.rootEl;
  };

  private boundKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape" && (this.cameraMenuOpen || this.speedMenuOpen)) {
      this.cameraMenuOpen = false;
      this.speedMenuOpen = false;
    }
  };

  static styles = css`
    :host {
      display: block;
    }

    .player-root {
      position: relative;
      background: #0a0c10;
      aspect-ratio: 16 / 9;
      width: 100%;
      overflow: hidden;
      user-select: none;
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

    .top-overlay {
      position: absolute;
      top: 10px;
      left: 10px;
      right: 10px;
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      pointer-events: none;
      z-index: 4;
      gap: 8px;
    }

    .cam-selector-wrap {
      position: relative;
      pointer-events: auto;
      min-width: 0;
      max-width: 62%;
    }

    .glass-pill {
      min-height: 40px;
      padding: 0 12px;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.16);
      background: rgba(15, 18, 24, 0.62);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      color: #ffffff;
      font-size: 13px;
      font-weight: 500;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      max-width: 100%;
      box-sizing: border-box;
      transition: background 0.15s ease;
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
      width: 18px;
      height: 18px;
      fill: currentColor;
      flex-shrink: 0;
      opacity: 0.88;
    }

    .camera-popover {
      position: absolute;
      top: calc(100% + 6px);
      left: 0;
      min-width: 210px;
      max-width: 280px;
      background: var(--upt-bg, #1c1c1c);
      color: var(--upt-text, #e1e1e1);
      border: 1px solid var(--upt-card-border, rgba(127, 127, 127, 0.2));
      border-radius: 14px;
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.36);
      padding: 6px;
      z-index: 12;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .camera-option {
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
      width: 40px;
      height: 40px;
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
      text-decoration: none;
      cursor: pointer;
      transition: background 0.15s ease, transform 0.1s ease;
    }

    .icon-btn:hover {
      background: rgba(15, 18, 24, 0.82);
    }

    .icon-btn:active {
      transform: scale(0.95);
    }

    .icon-btn svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
    }

    .speed-btn {
      min-width: 42px;
      height: 40px;
      padding: 0 11px;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.16);
      background: rgba(15, 18, 24, 0.62);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      color: #ffffff;
      font-size: 12px;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      display: inline-flex;
      align-items: center;
      justify-content: center;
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
      width: 236px;
      max-width: calc(100vw - 32px);
      background: rgba(18, 22, 30, 0.92);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      color: #f8fafc;
      border: 1px solid rgba(255, 255, 255, 0.16);
      border-radius: 14px;
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45);
      padding: 10px 12px 10px;
      box-sizing: border-box;
      z-index: 12;
      display: flex;
      flex-direction: column;
      gap: 8px;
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

    .speed-notches-row {
      display: grid;
      grid-template-columns: repeat(5, minmax(0, 1fr));
      gap: 2px;
    }

    .speed-notch-btn {
      min-height: 28px;
      padding: 0 2px;
      border-radius: 8px;
      border: none;
      background: transparent;
      color: rgba(248, 250, 252, 0.72);
      font-size: 11px;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      cursor: pointer;
      transition: background 0.12s ease, color 0.12s ease;
    }

    .speed-notch-btn:hover {
      background: rgba(255, 255, 255, 0.12);
      color: #ffffff;
    }

    .speed-notch-btn.active {
      background: color-mix(in srgb, var(--upt-primary, #41bdf5) 26%, transparent);
      color: var(--upt-primary, #41bdf5);
      font-weight: 700;
    }

    .bottom-badge-row {
      position: absolute;
      left: 10px;
      right: 10px;
      bottom: 10px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      pointer-events: none;
      z-index: 3;
    }

    .status-pill {
      pointer-events: auto;
      min-height: 32px;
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
    }

    .spinner {
      width: 24px;
      height: 24px;
      border: 2.5px solid rgba(255, 255, 255, 0.25);
      border-top-color: var(--upt-primary, #41bdf5);
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }

    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }

    .popover-backdrop {
      position: absolute;
      inset: 0;
      z-index: 3;
    }
  `;

  connectedCallback(): void {
    super.connectedCallback();
    document.addEventListener("fullscreenchange", this.boundFullscreenChange);
    document.addEventListener("keydown", this.boundKeyDown);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    document.removeEventListener("fullscreenchange", this.boundFullscreenChange);
    document.removeEventListener("keydown", this.boundKeyDown);
  }

  protected updated(changed: Map<string, unknown>): void {
    if (changed.has("playbackUrl") && !this.isLive && this.videoEl && this.playbackUrl) {
      this.syncVideoOffsetAndPlay();
    }
    if (changed.has("isLive") && this.isLive) {
      this.speedMenuOpen = false;
      if (this.videoEl) {
        this.videoEl.pause();
      }
    }
    if (changed.has("playing") && !this.isLive && this.videoEl && this.playbackUrl) {
      if (this.playing) {
        void this.videoEl.play().catch(() => undefined);
      } else {
        this.videoEl.pause();
      }
    }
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
      if (this.playing) {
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
    if (!video || this.isLive || !this.chunkStartMs) return;
    const currentMs = this.chunkStartMs + video.currentTime * 1000;
    this.dispatchEvent(
      new CustomEvent("playback-progress", {
        detail: { playheadMs: Math.round(currentMs) },
        bubbles: true,
        composed: true,
      })
    );
  }

  private handleEnded(): void {
    if (this.isLive) return;
    this.dispatchEvent(
      new CustomEvent("chunk-ended", {
        detail: { chunkEndMs: this.chunkEndMs },
        bubbles: true,
        composed: true,
      })
    );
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
    }
  }

  private toggleMute(): void {
    this.muted = !this.muted;
    if (this.videoEl) {
      this.videoEl.muted = this.muted;
    }
  }

  private toggleFullscreen(): void {
    const el = this.rootEl;
    if (!el) return;
    if (document.fullscreenElement) {
      void document.exitFullscreen().catch(() => undefined);
    } else if (el.requestFullscreen) {
      void el.requestFullscreen().catch(() => undefined);
    }
  }

  private emitReturnToLive(): void {
    this.dispatchEvent(
      new CustomEvent("return-to-live", { bubbles: true, composed: true })
    );
  }

  private emitTogglePlayPause(): void {
    this.dispatchEvent(
      new CustomEvent("toggle-play-pause", { bubbles: true, composed: true })
    );
  }

  private emitSelectCamera(cameraId: string): void {
    this.cameraMenuOpen = false;
    this.dispatchEvent(
      new CustomEvent("select-camera", {
        detail: { cameraId },
        bubbles: true,
        composed: true,
      })
    );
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
          ? html`<img src=${poster} alt=${cam?.name ?? "Camera"} />`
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

  protected render() {
    const activeCam = this.camera;
    const showGrid = this.isLive && this.showLiveGrid && this.cameras.length > 1;
    const currentSpeed = PLAYBACK_SPEEDS[this.speedIndex];
    const displayName =
      activeCam?.name || this.cardTitle || "UniFi Protect";
    const hasMultipleCams = this.cameras.length > 1;

    return html`
      <div class="player-root">
        ${this.cameraMenuOpen || this.speedMenuOpen
          ? html`<div
              class="popover-backdrop"
              @click=${() => {
                this.cameraMenuOpen = false;
                this.speedMenuOpen = false;
              }}
            ></div>`
          : nothing}

        <div class="top-overlay">
          <div class="cam-selector-wrap">
            ${hasMultipleCams
              ? html`
                  <button
                    class="glass-pill"
                    type="button"
                    aria-haspopup="listbox"
                    aria-expanded=${String(this.cameraMenuOpen)}
                    aria-label="Switch camera"
                    @click=${() => {
                      this.cameraMenuOpen = !this.cameraMenuOpen;
                      if (this.cameraMenuOpen) this.speedMenuOpen = false;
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
                  ${this.cameraMenuOpen
                    ? html`
                        <div class="camera-popover" role="listbox">
                          ${this.cameras.map(
                            (cam) => html`
                              <button
                                type="button"
                                role="option"
                                aria-selected=${String(
                                  cam.camera_id === activeCam?.camera_id
                                )}
                                class="camera-option ${cam.camera_id ===
                                activeCam?.camera_id
                                  ? "active"
                                  : ""}"
                                @click=${() =>
                                  this.emitSelectCamera(cam.camera_id)}
                              >
                                <span class="camera-option-left">
                                  <span
                                    class="cam-status-dot ${cam.is_connected
                                      ? ""
                                      : "offline"}"
                                  ></span>
                                  <span class="camera-option-name"
                                    >${cam.name}</span
                                  >
                                </span>
                              </button>
                            `
                          )}
                        </div>
                      `
                    : nothing}
                `
              : html`
                  <div class="glass-pill">
                    <span
                      class="cam-status-dot ${activeCam?.is_connected === false
                        ? "offline"
                        : ""}"
                    ></span>
                    <span class="cam-name-text">${displayName}</span>
                  </div>
                `}
          </div>

          <div class="action-cluster">
            ${!this.isLive
              ? html`
                  <button
                    type="button"
                    class="speed-btn ${this.speedMenuOpen
                      ? "active"
                      : currentSpeed !== 1
                        ? "modified"
                        : ""}"
                    aria-haspopup="dialog"
                    aria-expanded=${String(this.speedMenuOpen)}
                    @click=${this.toggleSpeedMenu}
                    title="Adjust playback speed"
                    aria-label="Playback speed ${currentSpeed}x"
                  >
                    ${currentSpeed}x
                  </button>
                `
              : nothing}
            ${!this.isLive && this.speedMenuOpen
              ? html`
                  <div
                    class="speed-popover"
                    role="dialog"
                    aria-label="Playback speed selector"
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

                    <div class="speed-notches-row">
                      ${PLAYBACK_SPEEDS.map(
                        (spd, idx) => html`
                          <button
                            type="button"
                            class="speed-notch-btn ${idx === this.speedIndex
                              ? "active"
                              : ""}"
                            @click=${() => this.setSpeedIndex(idx)}
                          >
                            ${spd}x
                          </button>
                        `
                      )}
                    </div>
                  </div>
                `
              : nothing}
            ${!this.isLive && this.downloadUrl && this.dataMode === "enhanced"
              ? html`
                  <a
                    class="icon-btn"
                    href=${this.downloadUrl}
                    download
                    title="Download MP4 clip"
                    aria-label="Download clip"
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d=${UI_ICONS.download}></path>
                    </svg>
                  </a>
                `
              : nothing}
            <button
              type="button"
              class="icon-btn"
              @click=${this.toggleMute}
              title=${this.muted ? "Unmute" : "Mute"}
              aria-label=${this.muted ? "Unmute" : "Mute"}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d=${this.muted ? UI_ICONS.volumeOff : UI_ICONS.volumeHigh}
                ></path>
              </svg>
            </button>
            <button
              type="button"
              class="icon-btn"
              @click=${this.toggleFullscreen}
              title=${this.isFullscreen ? "Exit fullscreen" : "Fullscreen"}
              aria-label=${this.isFullscreen ? "Exit fullscreen" : "Fullscreen"}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d=${this.isFullscreen
                    ? UI_ICONS.fullscreenExit
                    : UI_ICONS.fullscreen}
                ></path>
              </svg>
            </button>
          </div>
        </div>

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
                  .src=${this.playbackUrl ?? ""}
                  ?muted=${this.muted}
                  playsinline
                  @click=${this.emitTogglePlayPause}
                  @timeupdate=${this.handleTimeUpdate}
                  @ended=${this.handleEnded}
                  @error=${() =>
                    this.dispatchEvent(
                      new CustomEvent("video-error", {
                        bubbles: true,
                        composed: true,
                      })
                    )}
                ></video>
              `}

        ${!this.isLive && this.loadingChunk
          ? html`
              <div class="status-banner">
                <div class="spinner" aria-hidden="true"></div>
                <span>Loading recorded footage…</span>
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

        <div class="bottom-badge-row">
          ${this.isLive
            ? html`
                <div class="status-pill is-live">
                  <span class="status-dot"></span>
                  <span>LIVE</span>
                </div>
              `
            : html`
                <button
                  type="button"
                  class="status-pill"
                  @click=${this.emitReturnToLive}
                  title="Jump back to Live"
                >
                  <span class="status-dot"></span>
                  <span>${this.playing ? "PLAYBACK" : "PAUSED"}</span>
                </button>
              `}
        </div>
      </div>
    `;
  }
}
