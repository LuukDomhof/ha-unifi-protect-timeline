import { LitElement, css, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import { UI_ICONS } from "../constants";

@customElement("upt-controls-bar")
export class UptControlsBar extends LitElement {
  @property({ type: Boolean }) isLive = true;
  @property({ type: Boolean }) playing = true;

  static styles = css`
    :host {
      display: block;
    }

    .controls-root {
      padding: 8px 12px;
      background: var(--upt-bg, #ffffff);
      border-radius: inherit;
    }

    .transport-dock {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }

    .dock-btn {
      min-width: 44px;
      min-height: 44px;
      border-radius: var(--upt-control-radius, 12px);
      border: none;
      background: var(--upt-surface, rgba(127, 127, 127, 0.08));
      color: var(--upt-text, inherit);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      padding: 0 10px;
      font-size: 13px;
      font-weight: 600;
      box-sizing: border-box;
      cursor: pointer;
      transition: background 0.15s ease, transform 0.1s ease, opacity 0.15s ease;
    }

    .dock-btn:hover:not(:disabled) {
      background: var(--upt-surface-hover, rgba(127, 127, 127, 0.14));
    }

    .dock-btn:active:not(:disabled) {
      transform: scale(0.96);
    }

    .dock-btn:disabled {
      opacity: 0.38;
      cursor: not-allowed;
    }

    .dock-btn svg {
      width: 22px;
      height: 22px;
      fill: currentColor;
      flex-shrink: 0;
    }

    .dock-primary {
      flex: 1 1 auto;
      min-height: 44px;
      border-radius: 999px;
      background: var(--upt-primary, #03a9f4);
      color: var(--upt-primary-text, #ffffff);
      padding: 0 16px;
    }

    .dock-primary:hover:not(:disabled) {
      background: color-mix(in srgb, var(--upt-primary, #03a9f4) 88%, #000000);
    }

    .dock-primary.is-live {
      background: var(--upt-primary-soft, rgba(3, 169, 244, 0.16));
      color: var(--upt-primary, #03a9f4);
    }

    .dock-primary.is-live:hover:not(:disabled) {
      background: color-mix(in srgb, var(--upt-primary, #03a9f4) 24%, transparent);
    }

    .live-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--upt-live-red, #ef4444);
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
  `;

  private emit(name: string, detail?: unknown): void {
    this.dispatchEvent(
      new CustomEvent(name, { detail, bubbles: true, composed: true })
    );
  }

  private handlePrimaryCenterClick(): void {
    if (this.isLive) {
      this.emit("skip-seconds", { deltaSeconds: -10 });
    } else {
      this.emit("toggle-play-pause");
    }
  }

  protected render() {
    return html`
      <div class="controls-root">
        <div class="transport-dock" role="toolbar" aria-label="Playback controls">
          <button
            type="button"
            class="dock-btn"
            @click=${() => this.emit("step-event", { direction: "prev" })}
            title="Previous detection"
            aria-label="Previous detection"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d=${UI_ICONS.skipPrevious}></path>
            </svg>
          </button>

          <button
            type="button"
            class="dock-btn"
            @click=${() => this.emit("skip-seconds", { deltaSeconds: -10 })}
            title="Rewind 10 seconds"
            aria-label="Rewind 10 seconds"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d=${UI_ICONS.rewind10}></path>
            </svg>
          </button>

          <button
            type="button"
            class="dock-btn dock-primary ${this.isLive ? "is-live" : ""}"
            @click=${this.handlePrimaryCenterClick}
            title=${this.isLive
              ? "Streaming Live (tap to instant-replay -10s)"
              : this.playing
                ? "Pause playback"
                : "Resume playback"}
            aria-label=${this.isLive
              ? "Live streaming, tap to replay 10 seconds"
              : this.playing
                ? "Pause"
                : "Play"}
          >
            ${this.isLive
              ? html`
                  <span class="live-dot"></span>
                  <span>LIVE</span>
                `
              : html`
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      d=${this.playing ? UI_ICONS.pause : UI_ICONS.play}
                    ></path>
                  </svg>
                  <span>${this.playing ? "Pause" : "Play"}</span>
                `}
          </button>

          <button
            type="button"
            class="dock-btn"
            ?disabled=${this.isLive}
            @click=${() => this.emit("skip-seconds", { deltaSeconds: 10 })}
            title="Forward 10 seconds"
            aria-label="Forward 10 seconds"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d=${UI_ICONS.forward10}></path>
            </svg>
          </button>

          <button
            type="button"
            class="dock-btn"
            ?disabled=${this.isLive}
            @click=${() => this.emit("step-event", { direction: "next" })}
            title="Next detection"
            aria-label="Next detection"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d=${UI_ICONS.skipNext}></path>
            </svg>
          </button>
        </div>
      </div>
    `;
  }
}
