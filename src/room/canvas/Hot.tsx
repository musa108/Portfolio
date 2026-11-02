import { useLayoutEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { getRoom, setRoom } from "../store";
import { openPanel } from "../nav";
import { night } from "./night";
import type { HotspotId } from "../hotspots";

const GLOW = new THREE.Color(1, 0.62, 0.3);

type Entry = { mat: THREE.MeshStandardMaterial; base: THREE.Color; baseI: number; mapped: boolean };

/**
 * Wraps the visual parts of an interactive object. Provides:
 *  - a generous invisible hit volume (`hit`: centre + size, world-relative to this group)
 *  - subtle warm emphasis on hover / selection (written straight to materials, no React renders)
 */
export function Hot({ id, hit, children, ...rest }: { id: HotspotId; hit: { pos: [number, number, number]; size: [number, number, number] } } & Omit<JSX.IntrinsicElements["group"], "id">) {
  const group = useRef<THREE.Group>(null!);
  const entries = useRef<Entry[]>([]);
  const h = useRef(0);

  useLayoutEffect(() => {
    const list: Entry[] = [];
    group.current.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (!mesh.isMesh || mesh.userData.hit) return;
      const src = mesh.material as THREE.Material;
      if (!(src as THREE.MeshStandardMaterial).isMeshStandardMaterial) return;
      const mat = src.clone() as THREE.MeshStandardMaterial; // own copy: emphasis must not leak to shared materials
      mesh.material = mat;
      list.push({ mat, base: mat.emissive.clone(), baseI: mat.emissiveIntensity, mapped: !!mat.emissiveMap });
    });
    entries.current = list;
    return () => list.forEach((e) => e.mat.dispose());
  }, []);

  useFrame((_, dt) => {
    const st = getRoom();
    const on = st.entered && (st.hovered === id || st.panel === id) ? 1 : 0;
    const moving = Math.abs(on - h.current) >= 0.002;
    if (moving) h.current += (on - h.current) * Math.min(1, dt * 8);
    for (const e of entries.current) {
      if (e.mapped) e.mat.emissiveIntensity = night.screenI * (1 + 0.28 * h.current); // the monitor is a light source at night
      else if (moving) { const k = h.current * 0.2; e.mat.emissive.setRGB(e.base.r + GLOW.r * k, e.base.g + GLOW.g * k, e.base.b + GLOW.b * k); }
    }
  });

  return (
    <group ref={group} {...rest}>
      {children}
      <mesh
        position={hit.pos}
        userData={{ hit: true }}
        onPointerOver={(e) => { e.stopPropagation(); if (!getRoom().entered || getRoom().panel) return; setRoom({ hovered: id }); document.body.style.cursor = "pointer"; }}
        onPointerOut={() => { if (getRoom().hovered === id) setRoom({ hovered: null }); document.body.style.cursor = ""; }}
        onClick={(e) => { if (e.delta > 6) return; e.stopPropagation(); document.body.style.cursor = ""; openPanel(id); }}
      >
        <boxGeometry args={hit.size} />
        <meshBasicMaterial visible={false} />
      </mesh>
    </group>
  );
}
