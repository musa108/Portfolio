"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Tier } from "../capabilities";

/**
 * Watches real frame times and steps quality down (high, medium, low), then asks the page to fall back to the
 * static experience if even `low` struggles. It never steps back up, to avoid oscillation.
 */
export function PerfGovernor({ tier, enabled, onDowngrade, onGiveUp }: { tier: Tier; enabled: boolean; onDowngrade: (t: Tier) => void; onGiveUp: () => void }) {
  const acc = useRef({ n: 0, sum: 0, warm: 0, bad: 0, lastTier: tier });
  useFrame((_, dt) => {
    const a = acc.current;
    if (!enabled || document.visibilityState !== "visible") return;
    if (a.lastTier !== tier) { a.lastTier = tier; a.warm = 0; a.n = 0; a.sum = 0; a.bad = 0; }
    if (a.warm < 40) { a.warm++; return; } // let shader compilation and buffer upload settle
    if (dt > 0.5) return; // tab was backgrounded
    a.n++; a.sum += dt;
    if (a.n < 60) return;
    const avg = a.sum / a.n;
    a.n = 0; a.sum = 0;
    // Frames are rate-capped per tier (60/40/30 fps), so anything slower than ~26 fps is genuine struggle.
    if (avg < 0.038) { a.bad = 0; return; }
    a.bad++;
    if (tier === "high") { onDowngrade("medium"); return; }
    if (tier === "medium") { onDowngrade("low"); return; }
    if (a.bad >= 3 && avg > 0.06) onGiveUp(); // below ~16 fps even at the lightest setting
  });
  return null;
}
