"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import { TIERS, POSES, type Tier } from "../config";
import { getRoom, setRoom, useRoom, bridge } from "../store";
import { closePanel } from "../nav";
import { hotspots } from "../hotspots";
import { RoomScene } from "./RoomScene";
import { RoomCamera } from "./RoomCamera";
import { PerfGovernor } from "./PerfGovernor";

const withTimeout = <T,>(p: Promise<T>, ms: number) => Promise.race([p, new Promise<void>((r) => setTimeout(r, ms))]);

/** Draw-time fonts: textures are painted to canvas once, so the faces must be loaded first (but never block for long). */
const loadFonts = () => withTimeout(Promise.all([
  document.fonts.load("600 40px Caveat"), document.fonts.load("500 28px 'Playfair Display'"), document.fonts.load("400 18px 'DM Mono'"),
]).catch(() => undefined), 1400);

export default function RoomCanvas({ still, adaptive }: { still: boolean; adaptive: boolean }) {
  const tier = useRoom((s) => s.tier);
  const [fonts, setFonts] = useState(false);
  const [visible, setVisible] = useState(true);
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => { let on = true; loadFonts().then(() => on && setFonts(true)); return () => { on = false; }; }, []);

  // Stop rendering entirely while the hero is scrolled out of view.
  useEffect(() => {
    const el = host.current; if (!el || still) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0 });
    io.observe(el); return () => io.disconnect();
  }, [still]);

  const onReady = useCallback(() => setRoom({ mode: "live" }), []);
  const downgrade = useCallback((t: Tier) => setRoom({ tier: t }), []);
  const giveUp = useCallback(() => setRoom({ mode: "poster", reason: "performance" }), []);

  const cfg = TIERS[tier];
  const landscape = typeof window === "undefined" || window.innerWidth >= window.innerHeight;
  const P = landscape ? POSES.landscape : POSES.portrait;

  return (
    <div ref={host} className="room-canvas" style={{ touchAction: "pan-y" }}>
      {fonts && (
        <Canvas
          key={cfg.antialias ? "aa" : "noaa"}
          shadows={{ type: THREE.PCFSoftShadowMap }}
          dpr={[1, cfg.dpr]}
          frameloop={still ? "demand" : visible ? "always" : "never"}
          camera={{ fov: P.vFov, near: 0.05, far: 60, position: P.arrival.pos }}
          gl={{ antialias: cfg.antialias, powerPreference: "high-performance", preserveDrawingBuffer: still, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.15 }}
          onCreated={({ gl, scene, camera }) => {
            gl.setClearColor("#eadfc9");
            const w = window as unknown as Record<string, unknown>;
            if (still) {
              const v = new THREE.Vector3();
              w.__spots = hotspots;
              w.__room = { gl, scene, camera, bridge, getRoom, project: (a: [number, number, number]) => { v.set(...a).project(camera); return [(v.x + 1) / 2, (1 - v.y) / 2]; } };
            }
            gl.domElement.addEventListener("webglcontextlost", (e) => { e.preventDefault(); setRoom({ mode: "poster", reason: "context-lost" }); });
          }}
          onPointerMissed={(e) => { if (e.type === "click" && getRoom().panel) closePanel(); }}
          aria-hidden="true"
        >
          <RoomScene tier={tier} />
          <RoomCamera still={still} onReady={onReady} />
          <PerfGovernor tier={tier} enabled={!still && adaptive} onDowngrade={downgrade} onGiveUp={giveUp} />
        </Canvas>
      )}
    </div>
  );
}
