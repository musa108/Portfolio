import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Tier } from "../config";

/**
 * Watches real frame times and steps quality down (high → medium → low),
 * then asks the page to switch to the poster fallback if even `low` struggles.
 * It never steps back up, to avoid oscillation. Disabled in deterministic test mode.
 */
export function PerfGovernor({ tier, enabled, onDowngrade, onGiveUp }: { tier: Tier; enabled: boolean; onDowngrade: (t: Tier) => void; onGiveUp: () => void }) {
  const acc = useRef({ n: 0, sum: 0, warm: 0, bad: 0, lastTier: tier });
  useFrame((_, dt) => {
    const a = acc.current;
    if (!enabled || document.visibilityState !== "visible") return;
    if (a.lastTier !== tier) { a.lastTier = tier; a.warm = 0; a.n = 0; a.sum = 0; a.bad = 0; }
    if (a.warm < 45) { a.warm++; return; } // let shader compilation / texture upload settle
    if (dt > 0.5) return; // tab was backgrounded
    a.n++; a.sum += dt;
    if (a.n < 60) return;
    const avg = a.sum / a.n; a.n = 0; a.sum = 0;
    if (avg < 0.027) { a.bad = 0; return; } // comfortably above ~37fps
    a.bad++;
    if (tier === "high") { onDowngrade("medium"); return; }
    if (tier === "medium") { onDowngrade("low"); return; }
    if (a.bad >= 3 && avg > 0.045) onGiveUp(); // < ~22fps even at the lightest setting
  });
  return null;
}
