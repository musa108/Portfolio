import { useSyncExternalStore } from "react";
import type { Tier } from "./config";

/**
 * Tiny external store for room UI state. Scene code reads/writes it imperatively
 * (no React re-render per frame); HTML subscribes through `useRoom`.
 * Page navigation state lives in the URL hash, not here.
 */
export type RoomState = {
  /** Visitor pressed "Enter the room" (or opened something). */
  entered: boolean;
  hovered: string | null;
  panel: string | null;
  /** pending → live (WebGL running) | poster (static fallback) */
  mode: "pending" | "live" | "poster";
  tier: Tier;
  reduced: boolean;
  /** Why we are in poster mode, for diagnostics. */
  reason: string | null;
};

let state: RoomState = { entered: false, hovered: null, panel: null, mode: "pending", tier: "high", reduced: false, reason: null };
const listeners = new Set<() => void>();

export const getRoom = () => state;
export const setRoom = (patch: Partial<RoomState>) => {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
};
export const useRoom = <T,>(select: (s: RoomState) => T): T => useSyncExternalStore(
  (cb) => { listeners.add(cb); return () => { listeners.delete(cb); }; },
  () => select(state),
  () => select(state),
);

/** Imperative bridge between the HTML overlay and the canvas (never triggers renders). */
export const bridge = {
  /** Hotspot marker elements, positioned by the canvas each frame. */
  markers: new Map<string, HTMLElement>(),
  label: null as HTMLElement | null,
  /** Insets (px) the overlay currently covers; the camera re-centres the room in the free area. */
  inset: { left: 0, right: 0, top: 0, bottom: 0 },
  /** Reset request counter for the camera. */
  resetTick: 0,
  /** Keyboard / button look nudges (radians), consumed by the camera. */
  nudge: { yaw: 0, pitch: 0 },
};
