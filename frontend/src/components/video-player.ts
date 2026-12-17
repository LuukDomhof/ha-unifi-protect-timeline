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
  @state() private isFullscreen = false;

  @query("video") private videoEl?: HTMLVideoElement;
  @query(".player-root") private rootEl?: HTMLElement;

  private boundFullscreenChange = () => {
    this.isFullscreen = document.fullscreenElement === this.rootEl;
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
      min-width: 40px;
      height: 40px;
      padding: 0 10px;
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
    }

    .speed-btn:hover {
      background: rgba(15, 18, 24, 0.82);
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
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    document.removeEventListener("fullscreenchange", this.boundFullscreenChange);
  }

  protected updated(changed: Map<string, unknown>): void {
    if (changed.has("playbackUrl") && !this.isLive && this.videoEl && this.playbackUrl) {
      this.syncVideoOffsetAndPlay();
    }
    if (changed.has("isLive") && this.isLive && this.videoEl) {
      this.videoEl.pause();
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

  private cycleSpeed(): void {
    this.speedIndex = (this.speedIndex + 1) % PLAYBACK_SPEEDS.length;
    if (this.videoEl) {
      this.videoEl.playbackRate = PLAYBACK_SPEEDS[this.speedIndex];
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
        ${this.cameraMenuOpen
          ? html`<div
              class="popover-backdrop"
              @click=${() => {
                this.cameraMenuOpen = false;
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
                    class="speed-btn"
                    @click=${this.cycleSpeed}
                    title="Cycle playback speed"
                    aria-label="Playback speed ${currentSpeed}x"
                  >
                    ${currentSpeed}x
                  </button>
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
