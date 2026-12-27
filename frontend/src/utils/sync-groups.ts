import { getActiveSyncGroups } from "../state/timeline-store";
import type { HomeAssistant } from "../types";

export const SYNC_GROUPS_STORAGE_KEY = "upt_recent_sync_groups";
const MAX_RECENT_SYNC_GROUPS = 30;
const MAX_CONFIG_DEPTH = 25;

const NON_DASHBOARD_PREFIXES = new Set([
  "lovelace",
  "config",
  "developer-tools",
  "hacs",
  "media-browser",
  "history",
  "logbook",
  "map",
  "energy",
  "profile",
]);

function dedupeAndSort(values: Iterable<string>): string[] {
  const unique = new Set<string>();
  for (const raw of values) {
    if (typeof raw !== "string") continue;
    const trimmed = raw.trim();
    if (trimmed) unique.add(trimmed);
  }
  return Array.from(unique).sort((a, b) => a.localeCompare(b));
}

/**
 * Recursively walk a Home Assistant Lovelace config object to collect
 * all configured `sync_group` names on UniFi Protect Timeline cards.
 */
export function extractSyncGroupsFromConfig(root: unknown): string[] {
  const found = new Set<string>();
  const visited = new WeakSet<object>();

  const walk = (node: unknown, depth: number): void => {
    if (depth > MAX_CONFIG_DEPTH || !node || typeof node !== "object") {
      return;
    }
    if (visited.has(node)) {
      return;
    }
    visited.add(node);

    if (Array.isArray(node)) {
      for (const item of node) {
        walk(item, depth + 1);
      }
      return;
    }

    const record = node as Record<string, unknown>;
    if (
      typeof record.type === "string" &&
      record.type.startsWith("custom:unifi-protect-") &&
      typeof record.sync_group === "string"
    ) {
      const trimmed = record.sync_group.trim();
      if (trimmed) found.add(trimmed);
    }

    for (const val of Object.values(record)) {
      if (val && typeof val === "object") {
        walk(val, depth + 1);
      }
    }
  };

  walk(root, 0);
  return Array.from(found).sort((a, b) => a.localeCompare(b));
}

export function getRecentSyncGroups(): string[] {
  try {
    const raw = globalThis.localStorage?.getItem(SYNC_GROUPS_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return dedupeAndSort(parsed.filter((item): item is string => typeof item === "string"));
  } catch {
    return [];
  }
}

export function rememberSyncGroup(group?: string): void {
  const trimmed = group?.trim();
  if (!trimmed) return;
  try {
    const existing = getRecentSyncGroups().filter((g) => g !== trimmed);
    const next = [trimmed, ...existing].slice(0, MAX_RECENT_SYNC_GROUPS);
    globalThis.localStorage?.setItem(
      SYNC_GROUPS_STORAGE_KEY,
      JSON.stringify(next)
    );
  } catch {
    // Ignore storage errors (private mode, quotas, SSR/tests).
  }
}

export function detectLovelaceUrlPath(pathname?: string): string | null {
  const rawPath =
    pathname ?? (typeof window !== "undefined" ? window.location.pathname : "");
  const segments = rawPath.split("/").filter(Boolean);
  if (segments.length === 0) return null;
  const first = segments[0];
  if (NON_DASHBOARD_PREFIXES.has(first)) {
    return null;
  }
  return first;
}

export async function discoverDashboardSyncGroups(
  hass?: HomeAssistant,
  currentGroup?: string
): Promise<string[]> {
  const merged = new Set<string>();

  for (const g of getActiveSyncGroups()) {
    merged.add(g);
  }
  for (const g of getRecentSyncGroups()) {
    merged.add(g);
  }
  const trimmedCurrent = currentGroup?.trim();
  if (trimmedCurrent) {
    merged.add(trimmedCurrent);
  }

  if (hass?.callWS) {
    const urlPath = detectLovelaceUrlPath();
    let cfg: unknown = null;
    try {
      cfg = await hass.callWS({ type: "lovelace/config", url_path: urlPath });
    } catch {
      if (urlPath !== null) {
        try {
          cfg = await hass.callWS({ type: "lovelace/config", url_path: null });
        } catch {
          cfg = null;
        }
      }
    }
    if (cfg) {
      for (const g of extractSyncGroupsFromConfig(cfg)) {
        merged.add(g);
      }
    }
  }

  return dedupeAndSort(merged);
}

export function buildSyncGroupSelector(groups: string[]): Record<string, unknown> {
  const unique = dedupeAndSort(groups);
  return {
    select: {
      mode: "dropdown",
      custom_value: true,
      options: unique.map((g) => ({ value: g, label: g })),
    },
  };
}
