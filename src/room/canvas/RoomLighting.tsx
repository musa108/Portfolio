import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { TIERS, type Tier } from "../config";
import { getRoom } from "../store";
import { night, syncNightToTheme } from "./night";

/** Tiny procedural "room" rendered once into a PMREM env map: warm walls, a bright window, a soft ceiling. No network, no HDR file. */
function useRoomEnvironment() {
  const { gl, scene } = useThree();
  useEffect(() => {
    const env = new THREE.Scene();
    const basic = (c: string, k = 1, side: THREE.Side = THREE.FrontSide) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side, toneMapped: false });
    env.add(new THREE.Mesh(new THREE.BoxGeometry(12, 6, 12), basic("#cdb592", 0.55, THREE.BackSide)));
    const win = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.4), basic("#ffe3b8", 5)); win.position.set(5.9, 0.3, -1); win.rotation.y = -Math.PI / 2; env.add(win);
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), basic("#fff0d6", 1.6)); ceil.position.set(0, 2.9, 0); ceil.rotation.x = Math.PI / 2; env.add(ceil);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), basic("#a07a4c", 0.5)); floor.position.y = -2.9; floor.rotation.x = -Math.PI / 2; env.add(floor);
    const pm = new THREE.PMREMGenerator(gl);
    const rt = pm.fromScene(env, 0.04);
    scene.environment = rt.texture;
    pm.dispose();
    env.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh) { m.geometry.dispose(); (m.material as THREE.Material).dispose(); } });
    return () => { scene.environment = null; rt.dispose(); };
  }, [gl, scene]);
}

const C = (h: string) => new THREE.Color(h);
const DAY = { sun: C("#ffd3a0"), skyL: C("#fff3dc"), gndL: C("#c9a070"), clear: C("#eadfc9") };
const NIGHT = { sun: C("#8aa6e6"), skyL: C("#2b3558"), gndL: C("#18130f"), clear: C("#0b0a09") };
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export function RoomLighting({ tier }: { tier: Tier }) {
  useRoomEnvironment();
  const { gl, scene } = useThree();
  const sun = useRef<THREE.DirectionalLight>(null!);
  const hemi = useRef<THREE.HemisphereLight>(null!);
  const lamp = useRef<THREE.SpotLight>(null!);
  const lampGlow = useRef<THREE.PointLight>(null!);
  const screenGlow = useRef<THREE.PointLight>(null!);
  const bounce = useRef<THREE.PointLight>(null!);
  const door = useRef<THREE.PointLight>(null!);
  const sunTarget = useMemo(() => { const o = new THREE.Object3D(); o.position.set(0.2, 0.8, -2.3); return o; }, []);
  const lampTarget = useMemo(() => { const o = new THREE.Object3D(); o.position.set(0.28, 0.77, -1.98); return o; }, []);
  const size = TIERS[tier].shadow;
  useMemo(() => syncNightToTheme(true), []); // first frame already matches the theme: no day-to-night flash

  useEffect(() => {
    const s = sun.current.shadow;
    s.map?.dispose(); (s as unknown as { map: unknown }).map = null;
    s.mapSize.set(size, size);
  }, [size]);

  const lampLevel = useRef(1);
  const envApplied = useRef(-1);
  const tmp = useMemo(() => new THREE.Color(), []);
  useFrame((_, dt) => {
    const r = getRoom();
    syncNightToTheme(false);
    const snap = r.reduced || dt > 0.25;
    night.value = snap ? night.target : night.value + (night.target - night.value) * Math.min(1, dt * 2.2);
    if (Math.abs(night.value - night.target) < 0.002) night.value = night.target;
    const n = night.value;

    sun.current.color.copy(DAY.sun).lerp(NIGHT.sun, n);
    sun.current.intensity = lerp(5.2, 1.0, n);
    hemi.current.color.copy(DAY.skyL).lerp(NIGHT.skyL, n);
    hemi.current.groundColor.copy(DAY.gndL).lerp(NIGHT.gndL, n);
    hemi.current.intensity = lerp(1.25, 0.22, n);
    bounce.current.intensity = lerp(1.4, 0.12, n);
    door.current.intensity = lerp(0.9, 1.5, n);
    screenGlow.current.intensity = lerp(0, 1.15, n);
    lampGlow.current.intensity = lerp(0, 1.2, n);

    const boost = r.entered && (r.hovered === "lamp" || r.panel === "lamp") ? 1.4 : 1;
    lampLevel.current += (boost - lampLevel.current) * Math.min(1, dt * 4);
    lamp.current.intensity = lerp(4, 10, n) * lampLevel.current;

    night.screenI = lerp(0.8, 1.55, n);
    gl.toneMappingExposure = lerp(1.15, 1.2, n);
    gl.setClearColor(tmp.copy(DAY.clear).lerp(NIGHT.clear, n));

    // The environment map is baked once; scale its contribution per material while the theme eases.
    if (Math.abs(envApplied.current - n) > 0.004) {
      envApplied.current = n;
      const k = lerp(1, 0.12, n);
      scene.traverse((o) => { const m = (o as THREE.Mesh).material as THREE.MeshStandardMaterial | undefined; if (m && "envMapIntensity" in m) m.envMapIntensity = k; });
    }
  });

  return (
    <>
      <primitive object={sunTarget} />
      <primitive object={lampTarget} />
      <hemisphereLight ref={hemi} args={["#fff3dc", "#c9a070", 1.25]} />
      <directionalLight
        ref={sun}
        color="#ffd3a0"
        intensity={5.2}
        position={[10.7, 5.2, 2.1]}
        target={sunTarget}
        castShadow
        shadow-bias={-0.0009}
        shadow-normalBias={0.06}
        shadow-radius={5}
        shadow-camera-left={-3.4}
        shadow-camera-right={3.4}
        shadow-camera-top={3.4}
        shadow-camera-bottom={-3.4}
        shadow-camera-near={1}
        shadow-camera-far={22}
      />
      <spotLight ref={lamp} color="#ffbd78" position={[0.3, 1.16, -2.2]} target={lampTarget} angle={0.85} penumbra={0.95} intensity={4} decay={2} distance={3.5} />
      <pointLight ref={lampGlow} color="#ffb870" position={[0.25, 1.05, -2.0]} intensity={0} distance={2.6} decay={2} />
      <pointLight ref={screenGlow} color="#f3ead6" position={[-0.3, 1.12, -1.8]} intensity={0} distance={2.4} decay={2} />
      {/* bounce from the sunlit floor patch, and the passage beyond the door */}
      <pointLight ref={bounce} color="#ffc98a" position={[-0.6, 0.6, -1.4]} intensity={1.4} distance={4} decay={2} />
      <pointLight ref={door} color="#ffd9a8" position={[-1.9, 1.3, -0.1]} intensity={0.9} distance={2.6} decay={2} />
    </>
  );
}
