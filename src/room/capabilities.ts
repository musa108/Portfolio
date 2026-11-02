import type { Tier } from "./config";

export function detectWebGL(): boolean {
  try {
    const c = document.createElement("canvas");
    const gl = (c.getContext("webgl2") || c.getContext("webgl")) as WebGLRenderingContext | null;
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return !!gl;
  } catch { return false; }
}

/** First guess only; PerfGovernor corrects it from measured frame times. */
export function pickTier(): Tier {
  const n = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  const mem = n.deviceMemory ?? 8, cores = n.hardwareConcurrency ?? 8;
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  if (n.connection?.saveData || mem <= 2) return "low";
  if (coarse || mem <= 4 || cores <= 4) return "medium";
  return "high";
}

export const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** `?perf=off` keeps quality fixed; `?room=off` forces the poster; `?room=still` freezes ambient motion and disables adaptive quality: deterministic frames for baking posters and tests. */
export const readMode = () => {
  const q = new URLSearchParams(window.location.search);
  return { still: q.get("room") === "still", off: q.get("room") === "off", tier: q.get("tier") as Tier | null, adaptive: q.get("perf") !== "off" };
};
