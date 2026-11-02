import { useMemo, useRef } from "react";
import { night } from "./night";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useMats } from "./materials";
import { RBox, Cyl, Box } from "./Parts";
import { Hot } from "./Hot";
import { ROOM } from "../config";
import { WIN, DOOR } from "./RoomShell";

const SHELF = 1.62 + 0.0175;

export function PinnedNote() {
  const m = useMats();
  return (
    <Hot id="note" hit={{ pos: [-1.02, 1.5, -2.4], size: [0.5, 0.56, 0.24] }}>
      <group position={[-1.02, 1.5, -2.494]} rotation={[0, 0, 0.04]}>
        <RBox material={m.paper} size={[0.27, 0.32, 0.003]} r={0.001} cast={false} />
        <mesh material={m.noteMat} position={[0, 0, 0.0018]}><planeGeometry args={[0.264, 0.314]} /></mesh>
        <mesh position={[0, 0.138, 0.012]} castShadow><sphereGeometry args={[0.011, 12, 10]} /><meshStandardMaterial color="#ad513d" roughness={0.4} /></mesh>
      </group>
    </Hot>
  );
}

/** A couple of pinned scraps so the wall reads as worked-on rather than staged. */
export function WallScraps() {
  const m = useMats();
  return (
    <group>
      <RBox material={m.paper} size={[0.16, 0.2, 0.002]} r={0.0005} position={[-1.34, 1.38, -2.495]} rotation={[0, 0, -0.07]} cast={false} />
      <RBox material={m.paper} size={[0.2, 0.14, 0.002]} r={0.0005} position={[-1.3, 1.62, -2.495]} rotation={[0, 0, 0.05]} cast={false} />
    </group>
  );
}

export function ShelfItems() {
  const m = useMats();
  return (
    <group>
      <Hot id="music" hit={{ pos: [-0.05, 1.77, -2.34], size: [0.3, 0.38, 0.3] }}>
        <RBox material={m.speaker} size={[0.14, 0.24, 0.15]} r={0.012} position={[-0.05, SHELF + 0.12, -2.37]} />
        <Cyl material={m.speakerCone} r1={0.045} h={0.012} seg={24} rotation={[Math.PI / 2, 0, 0]} position={[-0.05, SHELF + 0.085, -2.292]} />
        <Cyl material={m.speakerCone} r1={0.02} h={0.012} seg={20} rotation={[Math.PI / 2, 0, 0]} position={[-0.05, SHELF + 0.185, -2.292]} />
      </Hot>
      <Hot id="united" hit={{ pos: [0.38, 1.76, -2.34], size: [0.5, 0.32, 0.3] }}>
        <mesh material={m.ball} castShadow receiveShadow position={[0.43, SHELF + 0.11, -2.36]}><sphereGeometry args={[0.11, 28, 20]} /></mesh>
        <RBox material={m.scarf} size={[0.2, 0.05, 0.12]} r={0.015} position={[0.2, SHELF + 0.025, -2.36]} rotation={[0, 0.15, 0]} />
        <RBox material={m.scarfStripe} size={[0.205, 0.012, 0.122]} r={0.004} position={[0.2, SHELF + 0.025, -2.36]} rotation={[0, 0.15, 0]} />
      </Hot>
      {/* books leaning at the end of the shelf (decor, not interactive) */}
      <RBox material={m.books[3]} size={[0.035, 0.2, 0.14]} r={0.004} position={[0.67, SHELF + 0.1, -2.37]} rotation={[0, 0, -0.06]} />
      <RBox material={m.books[4]} size={[0.04, 0.22, 0.14]} r={0.004} position={[0.715, SHELF + 0.11, -2.37]} rotation={[0, 0, -0.06]} />
      <RBox material={m.books[5]} size={[0.03, 0.18, 0.13]} r={0.004} position={[0.755, SHELF + 0.09, -2.37]} rotation={[0, 0, -0.07]} />
    </group>
  );
}

export function Door() {
  const m = useMats();
  const hingeZ = DOOR.z0 + 0.012;
  const open = 0.36;
  return (
    <group>
      {/* what lies beyond: a warm, bright passage */}
      <mesh material={m.hall} position={[ROOM.minX - 0.62, 1.1, (DOOR.z0 + DOOR.z1) / 2]} rotation={[0, Math.PI / 2, 0]}><planeGeometry args={[1.6, 2.3]} /></mesh>
      <mesh material={m.floor} rotation={[-Math.PI / 2, 0, 0]} position={[ROOM.minX - 0.3, 0.001, (DOOR.z0 + DOOR.z1) / 2]}><planeGeometry args={[0.6, 0.95]} /></mesh>
      <Hot id="door" hit={{ pos: [-2.2, 1.1, (DOOR.z0 + DOOR.z1) / 2], size: [0.7, 2.2, 1.15] }}>
        {/* frame */}
        <Box material={m.cream} size={[0.07, DOOR.h + 0.05, 0.05]} position={[ROOM.minX + 0.03, (DOOR.h + 0.05) / 2, DOOR.z0 - 0.02]} />
        <Box material={m.cream} size={[0.07, DOOR.h + 0.05, 0.05]} position={[ROOM.minX + 0.03, (DOOR.h + 0.05) / 2, DOOR.z1 + 0.02]} />
        <Box material={m.cream} size={[0.07, 0.06, DOOR.z1 - DOOR.z0 + 0.09]} position={[ROOM.minX + 0.03, DOOR.h + 0.03, (DOOR.z0 + DOOR.z1) / 2]} />
        {/* leaf, ajar */}
        <group position={[ROOM.minX + 0.03, 0, hingeZ]} rotation={[0, open, 0]}>
          <RBox material={m.olivePaint} size={[0.04, DOOR.h - 0.02, 0.91]} r={0.004} position={[0, (DOOR.h - 0.02) / 2, 0.455]} />
          {[0.52, 1.5].map((y, i) => <RBox key={i} material={m.cream} size={[0.012, i ? 0.62 : 0.8, 0.62]} r={0.003} position={[0.024, y + (i ? 0.1 : 0.25), 0.455]} />)}
          <Cyl material={m.brass} r1={0.012} h={0.05} seg={14} rotation={[0, 0, Math.PI / 2]} position={[0.05, 1.0, 0.8]} />
          <Cyl material={m.brass} r1={0.007} h={0.1} seg={10} rotation={[Math.PI / 2, 0, 0]} position={[0.08, 1.0, 0.75]} />
        </group>
      </Hot>
    </group>
  );
}

/** Window frame + sill + a hazy, generic skyline. Sunlight comes through the real opening. */
export function WindowAssembly() {
  const m = useMats();
  const cz = (WIN.z0 + WIN.z1) / 2, cy = (WIN.y0 + WIN.y1) / 2, w = WIN.z1 - WIN.z0, h = WIN.y1 - WIN.y0;
  const X = ROOM.maxX + 0.1;
  const dayRef = useRef<THREE.Mesh>(null!);
  useFrame(() => { m.skyNightMat.opacity = night.value; if (dayRef.current) dayRef.current.visible = night.value < 0.995; });
  return (
    <group>
      <mesh ref={dayRef} material={m.skyMat} position={[ROOM.maxX + 9, 2.2, cz - 1]} rotation={[0, -Math.PI / 2, 0]}><planeGeometry args={[34, 14]} /></mesh>
      <mesh material={m.skyNightMat} position={[ROOM.maxX + 8.9, 2.2, cz - 1]} rotation={[0, -Math.PI / 2, 0]} renderOrder={2}><planeGeometry args={[34, 14]} /></mesh>
      <Hot id="window" hit={{ pos: [2.42, cy, cz], size: [0.4, h + 0.3, w + 0.3] }}>
        <Box material={m.cream} size={[0.12, 0.07, w + 0.14]} position={[X, WIN.y0 + 0.035, cz]} />
        <Box material={m.cream} size={[0.12, 0.07, w + 0.14]} position={[X, WIN.y1 - 0.035, cz]} />
        <Box material={m.cream} size={[0.12, h, 0.07]} position={[X, cy, WIN.z0 + 0.035]} />
        <Box material={m.cream} size={[0.12, h, 0.07]} position={[X, cy, WIN.z1 - 0.035]} />
        <Box material={m.cream} size={[0.07, h - 0.1, 0.04]} position={[X, cy, cz]} />
        <Box material={m.cream} size={[0.07, 0.04, w - 0.1]} position={[X, cy + 0.12, cz]} />
        <RBox material={m.cream} size={[0.2, 0.04, w + 0.22]} r={0.01} position={[ROOM.maxX - 0.07, WIN.y0 - 0.02, cz]} />
      </Hot>
    </group>
  );
}

/** Linen curtains with a very slight, slow sway. Vertex-only; no per-frame JS geometry work. */
export function Curtains() {
  const m = useMats();
  const uTime = useRef({ value: 0 });
  const mat = useMemo(() => {
    const c = m.curtain.clone();
    c.onBeforeCompile = (s) => {
      s.uniforms.uTime = uTime.current;
      s.vertexShader = "uniform float uTime;\n" + s.vertexShader.replace(
        "#include <begin_vertex>",
        "vec3 transformed = vec3(position);\nfloat k = clamp((0.9 - position.y) / 1.8, 0.0, 1.0);\ntransformed.z += sin(uTime * 0.7 + position.y * 2.2 + position.x * 3.0) * 0.016 * k * k;",
      );
    };
    return c;
  }, [m]);
  useFrame((s) => { uTime.current.value = s.clock.elapsedTime; });
  const panel = (z: number, wd: number) => (
    <mesh material={mat} position={[ROOM.maxX - 0.1, 2.28 - 0.9, z]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
      <planeGeometry args={[wd, 1.8, 10, 14]} />
    </mesh>
  );
  return (
    <group>
      <Cyl material={m.brass} r1={0.012} h={1.95} seg={10} rotation={[Math.PI / 2, 0, 0]} position={[ROOM.maxX - 0.1, 2.3, -1.55]} cast={false} />
      {panel(-2.38, 0.34)}
      {panel(-0.8, 0.4)}
    </group>
  );
}
