"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { CHAPTERS, CHAPTER_COUNT } from "../chapters";
import { experience } from "../controller";
import { TIER_POINTS, type Tier } from "../capabilities";
import { buildShapes } from "./shapes";
import { createParticleGeometry, createParticleMaterial } from "./particleMaterial";

/** Linear interpolation of a per-chapter scalar at fractional chapter position f. */
function sample(values: readonly number[], f: number): number {
  const i = Math.min(CHAPTER_COUNT - 1, Math.floor(f));
  const j = Math.min(CHAPTER_COUNT - 1, i + 1);
  return values[i] + (values[j] - values[i]) * (f - i);
}

const OFFSET_WIDE_X = CHAPTERS.map((c) => c.offset.wide[0]);
const OFFSET_WIDE_Y = CHAPTERS.map((c) => c.offset.wide[1]);
const OFFSET_NARROW_X = CHAPTERS.map((c) => c.offset.narrow[0]);
const OFFSET_NARROW_Y = CHAPTERS.map((c) => c.offset.narrow[1]);
const SCALE_WIDE = CHAPTERS.map((c) => c.scale.wide);
const SCALE_NARROW = CHAPTERS.map((c) => c.scale.narrow);
const YAW = CHAPTERS.map((c) => c.yaw);
const CAM_Z = CHAPTERS.map((c) => c.cameraZ);
const CAM_Y = CHAPTERS.map((c) => c.cameraY);
const bufferSize = new THREE.Vector2();

export function ParticleField({ tier }: { tier: Tier }) {
  const count = TIER_POINTS[tier];
  const group = useRef<THREE.Group>(null);
  const smooth = useRef({ x: 0, y: 0 });

  // Rebuilt only when the quality tier changes. Disposed below.
  const { geometry, material } = useMemo(() => {
    const { shapes, seeds } = buildShapes(count);
    return { geometry: createParticleGeometry(shapes, seeds), material: createParticleMaterial() };
  }, [count]);
  useEffect(() => () => { geometry.dispose(); material.dispose(); }, [geometry, material]);

  const camera = useThree((s) => s.camera);
  const size = useThree((s) => s.size);
  const gl = useThree((s) => s.gl);

  useFrame((state, dt) => {
    const g = group.current;
    if (!g) return;
    const f = experience.chapterF;
    const wide = size.width / size.height > 1.05;
    const reduced = experience.getSnapshot().reduced;

    // Camera path and composition for this point in the story.
    camera.position.set(0, sample(CAM_Y, f), sample(CAM_Z, f));
    camera.lookAt(0, 0, 0);
    g.position.set(wide ? sample(OFFSET_WIDE_X, f) : sample(OFFSET_NARROW_X, f), wide ? sample(OFFSET_WIDE_Y, f) : sample(OFFSET_NARROW_Y, f), 0);
    g.scale.setScalar(wide ? sample(SCALE_WIDE, f) : sample(SCALE_NARROW, f));

    // Damped pointer parallax, bounded and decorative.
    const k = 1 - Math.exp(-dt * 3);
    smooth.current.x += (experience.pointer.x - smooth.current.x) * k;
    smooth.current.y += (experience.pointer.y - smooth.current.y) * k;
    const drift = reduced ? 0 : state.clock.elapsedTime * 0.06;
    g.rotation.y = sample(YAW, f) + smooth.current.x * 0.22 + drift;
    g.rotation.x = smooth.current.y * 0.12;

    const u = material.uniforms;
    u.uChapter.value = f;
    u.uTime.value = state.clock.elapsedTime;
    u.uMotion.value = reduced ? 0 : 1;
    (u.uPointer.value as THREE.Vector2).set(smooth.current.x, -smooth.current.y);
    u.uScale.value = gl.getDrawingBufferSize(bufferSize).y / (2 * Math.tan(THREE.MathUtils.degToRad((camera as THREE.PerspectiveCamera).fov) / 2));
    (u.uAccent.value as THREE.Vector3).set(...experience.accent);
    (u.uAccent2.value as THREE.Vector3).set(...experience.accent2);
  });

  return (
    <group ref={group}>
      <points geometry={geometry} material={material} frustumCulled={false} />
    </group>
  );
}
