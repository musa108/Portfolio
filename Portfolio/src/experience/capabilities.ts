export type Tier = "high" | "medium" | "low";

export function detectWebGL(): boolean {
  try {
    const c = document.createElement("canvas");
    const gl = (c.getContext("webgl2") || c.getContext("webgl")) as WebGLRenderingContext | null;
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return !!gl;
  } catch {
    return false;
  }
}

/** First guess only; PerfGovernor corrects it from measured frame times. */
export function pickTier(): Tier {
  const n = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  const mem = n.deviceMemory ?? 8;
  const cores = n.hardwareConcurrency ?? 8;
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  if (n.connection?.saveData || mem <= 2) return "low";
  if (coarse || mem <= 4 || cores <= 4) return "medium";
  return "high";
}

export const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Diagnostic overrides: `?scene=off` forces the static experience, `?tier=low|medium|high` pins the quality
 * tier, `?perf=off` stops adaptive quality changes.
 */
export function readOverrides(): { off: boolean; tier: Tier | null; adaptive: boolean } {
  const q = new URLSearchParams(window.location.search);
  const t = q.get("tier");
  return { off: q.get("scene") === "off", tier: t === "high" || t === "medium" || t === "low" ? t : null, adaptive: q.get("perf") !== "off" };
}

/** Frame-rate cap per tier for the render ticker. */
export const TIER_FPS: Record<Tier, number> = { high: 60, medium: 40, low: 30 };
export const TIER_POINTS: Record<Tier, number> = { high: 16000, medium: 9000, low: 4500 };
export const TIER_DPR: Record<Tier, number> = { high: 2, medium: 1.5, low: 1 };
