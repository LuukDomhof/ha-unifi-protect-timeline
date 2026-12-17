import { LitElement, css, html, nothing } from "lit";
import { customElement, property, query, state } from "lit/decorators.js";
import { PLAYBACK_SPEEDS } from "../constants";
import type { DataMode, HomeAssistant, ProtectCamera } from "../types";
import { formatTimeFull } from "../utils/time";

@customElement("upt-video-player")
export class UptVideoPlayer extends LitElement {
  @property({ attribute: false }) hass?: HomeAssistant;
  @property({ attribute: false }) camera?: ProtectCamera;
  @property({ attribute: false }) cameras: ProtectCamera[] = [];
  @property({ type: Boolean }) isLive = true;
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

  @state() private playing = true;
  @state() private muted = true;
  @state() private speedIndex = 1; // 1x

  @query("video") private videoEl?: HTMLVideoElement;
  @query(".player-root") private rootEl?: HTMLElement;

  static styles = css`
    :host {
      display: block;
    }

    .player-root {
      position: relative;
      background: #090b10;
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
      background: #090b10;
    }

    .mock-live-stage {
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

    .mock-live-stage .cam-label {
      font-size: 16px;
      font-weight: 600;
    }

    .mock-live-stage .cam-sub {
      font-size: 12px;
      color: #94a3b8;
    }

    .live-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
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
    }

    .grid-tile.active {
      border-color: var(--upt-primary, #03a9f4);
    }

    .grid-tile-label {
      position: absolute;
      left: 8px;
      bottom: 6px;
      padding: 2px 6px;
      border-radius: 4px;
      background: rgba(0, 0, 0, 0.65);
      color: #fff;
      font-size: 11px;
      font-weight: 600;
    }

    .top-overlay {
      position: absolute;
      top: 10px;
      left: 12px;
      right: 12px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      pointer-events: none;
      z-index: 3;
      gap: 8px;
    }

    .live-pill {
      pointer-events: auto;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 10px;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.2);
      background: rgba(15, 23, 42, 0.78);
      color: #f8fafc;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.04em;
      backdrop-filter: blur(6px);
    }

    .live-pill.is-live {
      background: rgba(220, 38, 38, 0.9);
      border-color: rgba(255, 255, 255, 0.25);
    }

    .live-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: #94a3b8;
    }

    .live-pill.is-live .live-dot {
      background: #ffffff;
      animation: pulse 1.6s infinite;
    }

    @keyframes pulse {
      0%,
      100% {
        opacity: 1;
      }
      50% {
        opacity: 0.35;
      }
    }

    .time-badge {
      padding: 4px 10px;
      border-radius: 6px;
      background: rgba(15, 23, 42, 0.76);
      color: #f8fafc;
      font-size: 12px;
      font-variant-numeric: tabular-nums;
      backdrop-filter: blur(6px);
    }

    .status-banner {
      position: absolute;
      inset: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      background: rgba(9, 11, 16, 0.72);
      color: #e2e8f0;
      font-size: 13px;
      gap: 8px;
      z-index: 2;
      pointer-events: none;
    }

    .controls-overlay {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      padding: 8px 12px;
      background: linear-gradient(transparent, rgba(0, 0, 0, 0.82));
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      z-index: 3;
      color: #f8fafc;
    }

    .ctrl-group {
      display: flex;
      align-items: center;
      gap: 4px;
    }

    .ctrl-btn {
      background: rgba(255, 255, 255, 0.12);
      border: 1px solid rgba(255, 255, 255, 0.15);
      color: #f8fafc;
      border-radius: 6px;
      padding: 4px 8px;
      font-size: 12px;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      text-decoration: none;
    }

    .ctrl-btn:hover {
      background: rgba(255, 255, 255, 0.24);
    }

    .ctrl-btn:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }
  `;

  protected updated(changed: Map<string, unknown>): void {
    if (changed.has("playbackUrl") && !this.isLive && this.videoEl && this.playbackUrl) {
      this.syncVideoOffsetAndPlay();
    }
    if (changed.has("isLive") && this.isLive && this.videoEl) {
      this.videoEl.pause();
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

  private togglePlayPause(): void {
    if (this.isLive) {
      this.dispatchEvent(
        new CustomEvent("skip-seconds", {
          detail: { deltaSeconds: -10 },
          bubbles: true,
          composed: true,
        })
      );
      return;
    }
    this.playing = !this.playing;
    const video = this.videoEl;
    if (video) {
      if (this.playing) {
        void video.play().catch(() => undefined);
      } else {
        video.pause();
      }
    }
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

  private emitSkip(deltaSeconds: number): void {
    this.dispatchEvent(
      new CustomEvent("skip-seconds", {
        detail: { deltaSeconds },
        bubbles: true,
        composed: true,
      })
    );
  }

  private emitSelectCamera(cameraId: string): void {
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
          controls
          allow-exoplayer
        ></ha-camera-stream>
      `;
    }

    const poster = (stateObj?.attributes?.entity_picture as string) ?? "";
    return html`
      <div class="mock-live-stage">
        ${poster
          ? html`<img
              src=${poster}
              alt=${cam?.name ?? "Camera"}
              style="position:absolute;inset:0;width:100%;height:100%;object-fit:contain;"
            />`
          : nothing}
        <div class="cam-label">${cam?.name ?? "No Camera Selected"}</div>
        <div class="cam-sub">
          ${cam
            ? `${cam.model || "UniFi Protect"} • ${
                cam.is_connected ? "Live Stream Ready" : "Camera Offline"
              }`
            : "Configure a camera entity in card settings"}
        </div>
      </div>
    `;
  }

  protected render() {
    const activeCam = this.camera;
    const showGrid = this.isLive && this.showLiveGrid && this.cameras.length > 1;
    const currentSpeed = PLAYBACK_SPEEDS[this.speedIndex];

    return html`
      <div class="player-root">
        <div class="top-overlay">
          <button
            class="live-pill ${this.isLive ? "is-live" : ""}"
            @click=${this.emitReturnToLive}
            title=${this.isLive ? "Streaming Live" : "Jump back to Live"}
          >
            <span class="live-dot"></span>
            <span>${this.isLive ? "LIVE" : "RETURN TO LIVE"}</span>
          </button>

          <div class="time-badge">
            ${this.isLive
              ? activeCam?.name ?? "Live"
              : `${formatTimeFull(this.playheadMs)} • Ch ${this.activeChannel}`}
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
          ? html`<div class="status-banner">Loading recorded footage…</div>`
          : nothing}
        ${!this.isLive && !this.loadingChunk && this.footageGap
          ? html`
              <div class="status-banner">
                <strong>No recorded footage at this timestamp</strong>
                <span>
                  ${this.dataMode === "basic"
                    ? "Basic Mode only plays recorded event clips. Click an event marker on the timeline."
                    : "There is a recording gap here. Scrub to another point or click an event."}
                </span>
              </div>
            `
          : nothing}

        <div class="controls-overlay">
          <div class="ctrl-group">
            <button
              class="ctrl-btn"
              @click=${this.togglePlayPause}
              title=${this.isLive ? "Step back 10s" : this.playing ? "Pause" : "Play"}
            >
              ${this.isLive ? "Replay -10s" : this.playing ? "Pause" : "Play"}
            </button>
            <button class="ctrl-btn" @click=${() => this.emitSkip(-10)}>-10s</button>
            <button
              class="ctrl-btn"
              @click=${() => this.emitSkip(10)}
              ?disabled=${this.isLive}
            >
              +10s
            </button>
            ${!this.isLive
              ? html`
                  <button class="ctrl-btn" @click=${this.cycleSpeed} title="Playback speed">
                    ${currentSpeed}x
                  </button>
                `
              : nothing}
          </div>

          <div class="ctrl-group">
            ${!this.isLive && this.downloadUrl && this.dataMode === "enhanced"
              ? html`
                  <a
                    class="ctrl-btn"
                    href=${this.downloadUrl}
                    download
                    title="Download MP4 clip"
                  >
                    Download Clip
                  </a>
                `
              : nothing}
            <button class="ctrl-btn" @click=${this.toggleMute}>
              ${this.muted ? "Unmute" : "Mute"}
            </button>
            <button class="ctrl-btn" @click=${this.toggleFullscreen}>
              Fullscreen
            </button>
          </div>
        </div>
      </div>
    `;
  }
}
