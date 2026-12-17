import { css } from "lit";

export const cardThemeStyles = css`
  :host {
    display: block;
    --upt-bg: var(--ha-card-background, var(--card-background-color, #ffffff));
    --upt-surface: var(--secondary-background-color, rgba(127, 127, 127, 0.08));
    --upt-surface-strong: rgba(127, 127, 127, 0.14);
    --upt-text: var(--primary-text-color, #1f2937);
    --upt-text-muted: var(--secondary-text-color, #6b7280);
    --upt-primary: var(--primary-color, #03a9f4);
    --upt-divider: var(--divider-color, rgba(127, 127, 127, 0.22));
    --upt-radius: var(--ha-card-border-radius, 12px);
    --upt-danger: var(--error-color, #ef4444);
    --upt-live-red: #ef4444;
    color: var(--upt-text);
    font-family: var(--paper-font-body1_-_font-family, system-ui, -apple-system, sans-serif);
  }

  ha-card,
  .card-shell {
    background: var(--upt-bg);
    border-radius: var(--upt-radius);
    border: 1px solid var(--ha-card-border-color, var(--upt-divider));
    box-shadow: var(--ha-card-box-shadow, none);
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }

  .card-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px 14px;
    border-bottom: 1px solid var(--upt-divider);
    gap: 8px;
  }

  .card-title {
    font-size: 15px;
    font-weight: 600;
    margin: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .mode-badge {
    font-size: 11px;
    font-weight: 600;
    padding: 2px 8px;
    border-radius: 999px;
    background: var(--upt-surface);
    color: var(--upt-text-muted);
    border: 1px solid var(--upt-divider);
    white-space: nowrap;
  }

  .mode-badge.basic {
    color: #f59e0b;
    border-color: rgba(245, 158, 11, 0.4);
  }

  button {
    font-family: inherit;
    color: inherit;
    cursor: pointer;
  }

  button:focus-visible,
  select:focus-visible,
  input:focus-visible {
    outline: 2px solid var(--upt-primary);
    outline-offset: 1px;
  }
`;
