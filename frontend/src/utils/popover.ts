import type { OverlayZone } from "../types";

export interface PopoverAnchorRect {
  top: number;
  bottom: number;
  left: number;
  right: number;
  width: number;
  height: number;
}

export interface PopoverViewportSize {
  width: number;
  height: number;
}

export interface FloatingPopoverLayout {
  left: number;
  top?: number;
  bottom?: number;
  maxHeight: number;
  maxWidth: number;
}

export interface FloatingPopoverOptions {
  popoverWidth?: number;
  popoverHeight?: number;
  gap?: number;
  margin?: number;
  maxHeightCap?: number;
  maxViewportHeightRatio?: number;
}

/**
 * Compute viewport-clamped `position: fixed` geometry for a floating overlay
 * popover anchored to a control in any of the 8 video overlay zones.
 */
export function computeFloatingPopoverPosition(
  anchor: PopoverAnchorRect,
  zone: OverlayZone,
  viewport: PopoverViewportSize,
  opts: FloatingPopoverOptions = {}
): FloatingPopoverLayout {
  const gap = opts.gap ?? 6;
  const margin = opts.margin ?? 8;
  const maxHeightCap = opts.maxHeightCap ?? 320;
  const maxViewportHeightRatio = opts.maxViewportHeightRatio ?? 0.45;

  const vw = Math.max(0, viewport.width);
  const vh = Math.max(0, viewport.height);
  const maxWidth = Math.max(160, Math.min(280, vw - margin * 2));
  const minPreferredWidth = Math.min(210, maxWidth);
  const effectiveWidth = Math.min(
    maxWidth,
    Math.max(minPreferredWidth, opts.popoverWidth ?? 240)
  );

  // Horizontal placement respecting zone alignment and flipping for side zones.
  let left: number;
  if (zone === "middle_left") {
    const rightSide = anchor.right + gap;
    const leftSide = anchor.left - gap - effectiveWidth;
    if (rightSide + effectiveWidth <= vw - margin) {
      left = rightSide;
    } else if (leftSide >= margin) {
      left = leftSide;
    } else {
      left = anchor.left;
    }
  } else if (zone === "middle_right") {
    const leftSide = anchor.left - gap - effectiveWidth;
    const rightSide = anchor.right + gap;
    if (leftSide >= margin) {
      left = leftSide;
    } else if (rightSide + effectiveWidth <= vw - margin) {
      left = rightSide;
    } else {
      left = anchor.right - effectiveWidth;
    }
  } else if (zone.endsWith("_right")) {
    left = anchor.right - effectiveWidth;
  } else if (zone.endsWith("_center")) {
    left = anchor.left + anchor.width / 2 - effectiveWidth / 2;
  } else {
    left = anchor.left;
  }

  left = Math.round(Math.max(margin, Math.min(left, vw - effectiveWidth - margin)));

  const preferredCap = Math.max(
    120,
    Math.min(maxHeightCap, Math.floor(vh * maxViewportHeightRatio))
  );

  // Vertical placement for side-middle zones: vertically center near trigger.
  if (zone === "middle_left" || zone === "middle_right") {
    const maxHeight = Math.max(
      96,
      Math.min(preferredCap, Math.max(96, vh - margin * 2))
    );
    const visualHeight = Math.min(opts.popoverHeight || maxHeight, maxHeight);
    const centerY = anchor.top + anchor.height / 2;
    const top = Math.round(
      Math.max(margin, Math.min(centerY - visualHeight / 2, vh - visualHeight - margin))
    );
    return { left, top, maxHeight, maxWidth };
  }

  // Vertical placement for top/bottom zones with automatic flip when cramped.
  const spaceBelow = Math.max(0, Math.floor(vh - anchor.bottom - gap - margin));
  const spaceAbove = Math.max(0, Math.floor(anchor.top - gap - margin));
  const preferUp = zone.startsWith("bottom_");

  const openUp = preferUp
    ? !(spaceAbove < 140 && spaceBelow > spaceAbove)
    : spaceBelow < 160 && spaceAbove > spaceBelow;

  if (openUp) {
    const maxHeight =
      spaceAbove > 0 ? Math.min(preferredCap, Math.max(80, spaceAbove)) : 120;
    const bottom = Math.round(Math.max(margin, vh - anchor.top + gap));
    return { left, bottom, maxHeight, maxWidth };
  }

  const maxHeight =
    spaceBelow > 0 ? Math.min(preferredCap, Math.max(80, spaceBelow)) : 120;
  const top = Math.round(Math.max(margin, anchor.bottom + gap));
  return { left, top, maxHeight, maxWidth };
}
