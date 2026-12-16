"use client";

import dynamic from "next/dynamic";
import { useEffect } from "react";
import { experience } from "./controller";
import { useExperience } from "./hooks";
import { detectWebGL, pickTier, prefersReducedMotion, readOverrides } from "./capabilities";
import ChapterNav from "./ChapterNav";

// WebGL is browser-only and heavy: never render it on the server, and only fetch it after first paint.
const ExperienceCanvas = dynamic(() => import("./scene/ExperienceCanvas"), { ssr: false });

type IdleWindow = Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void };

/**
 * Owns the persistent visual layer: the CSS atmosphere (always present), the single WebGL canvas (when supported
 * and wanted), and the chapter navigation. Page content lives in the server-rendered <main> beside it.
 */
export default function ExperienceRoot() {
  const mode = useExperience((s) => s.mode);
  const reason = useExperience((s) => s.reason);

  useEffect(() => {
    const stop = experience.start();
    const o = readOverrides();
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const webgl = detectWebGL();
    experience.setReduced(prefersReducedMotion());
    experience.setTier(o.tier ?? pickTier());

    let idle = 0;
    const idleWin = window as IdleWindow;
    const goLive = () => {
      const go = () => experience.setMode("webgl");
      if (idleWin.requestIdleCallback) idle = idleWin.requestIdleCallback(go, { timeout: 1200 });
      else idle = window.setTimeout(go, 150);
    };
    if (o.off) experience.setMode("static", "disabled");
    else if (!webgl) experience.setMode("static", "no-webgl");
    else if (mq.matches) experience.setMode("static", "reduced-motion");
    else goLive();

    const onMotionChange = () => {
      experience.setReduced(mq.matches);
      if (mq.matches) experience.setMode("static", "reduced-motion");
      else if (webgl && !o.off && experience.getSnapshot().reason === "reduced-motion") goLive();
    };
    mq.addEventListener("change", onMotionChange);
    return () => {
      stop();
      mq.removeEventListener("change", onMotionChange);
      if (idle) { if (idleWin.cancelIdleCallback) idleWin.cancelIdleCallback(idle); else window.clearTimeout(idle); }
    };
  }, []);

  useEffect(() => {
    const d = document.documentElement.dataset;
    d.scene = mode;
    if (reason) d.sceneReason = reason; else delete d.sceneReason;
  }, [mode, reason]);

  return (
    <>
      <div className="backdrop" aria-hidden="true">
        <span className="backdrop-glow" />
        <span className="backdrop-ring backdrop-ring-a" />
        <span className="backdrop-ring backdrop-ring-b" />
        <span className="backdrop-sun" />
      </div>
      {mode === "webgl" && <ExperienceCanvas />}
      <ChapterNav />
    </>
  );
}
