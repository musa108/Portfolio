"use client";

import { useCallback, useEffect, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { experience } from "../controller";
import { useExperience } from "../hooks";
import { TIER_DPR, TIER_FPS, readOverrides, type Tier } from "../capabilities";
import { ParticleField } from "./ParticleField";
import { PerfGovernor } from "./PerfGovernor";

/** Renders on demand at a per-tier frame cap, and stops entirely while the page is hidden. */
function Ticker({ fps }: { fps: number }) {
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    const interval = 1000 / fps;
    let raf = 0;
    let last = 0;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (now - last < interval - 2) return;
      last = now;
      invalidate();
    };
    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (document.visibilityState === "visible") raf = requestAnimationFrame(loop);
    };
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => { cancelAnimationFrame(raf); document.removeEventListener("visibilitychange", onVisibility); };
  }, [fps, invalidate]);
  return null;
}

export default function ExperienceCanvas() {
  const tier = useExperience((s) => s.tier);
  const [adaptive] = useState(() => readOverrides().adaptive);
  const [ready, setReady] = useState(false);
  const downgrade = useCallback((t: Tier) => experience.setTier(t), []);
  const giveUp = useCallback(() => experience.setMode("static", "performance"), []);

  return (
    <div className="scene" data-ready={ready ? "true" : "false"} aria-hidden="true">
      <Canvas
        frameloop="demand"
        dpr={[1, TIER_DPR[tier]]}
        camera={{ fov: 40, near: 0.1, far: 60, position: [0, 0, 10] }}
        gl={{ alpha: true, antialias: false, powerPreference: "high-performance" }}
        onCreated={({ gl }) => {
          setReady(true);
          gl.domElement.addEventListener("webglcontextlost", (e) => { e.preventDefault(); experience.setMode("static", "context-lost"); });
        }}
      >
        <ParticleField tier={tier} />
        <Ticker fps={TIER_FPS[tier]} />
        <PerfGovernor tier={tier} enabled={adaptive} onDowngrade={downgrade} onGiveUp={giveUp} />
      </Canvas>
    </div>
  );
}
