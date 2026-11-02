import { useMats } from "./materials";
import { RBox, Cyl, Blob } from "./Parts";

export const DESK = { x: -0.2, z: -2.12, top: 0.75, w: 1.6, d: 0.72 };

export function Desk() {
  const m = useMats();
  const { x, z, top, w, d } = DESK;
  const lx = w / 2 - 0.05, lz = d / 2 - 0.05;
  return (
    <group position={[x, 0, z]}>
      <RBox material={m.oak} size={[w, 0.04, d]} r={0.012} position={[0, top - 0.02, 0]} />
      <RBox material={m.walnut} size={[w - 0.1, 0.07, d - 0.1]} r={0.005} position={[0, top - 0.075, 0]} />
      {[[-lx, -lz], [lx, -lz], [-lx, lz], [lx, lz]].map(([px, pz], i) => (
        <RBox key={i} material={m.walnut} size={[0.05, top - 0.04, 0.05]} r={0.006} position={[px, (top - 0.04) / 2, pz]} />
      ))}
      {/* drawer pedestal, right side */}
      <RBox material={m.oak} size={[0.42, 0.5, d - 0.08]} r={0.008} position={[w / 2 - 0.3, 0.46, 0]} />
      {[0.58, 0.4].map((y, i) => (
        <group key={i} position={[w / 2 - 0.3, y, d / 2 - 0.035]}>
          <RBox material={m.walnut} size={[0.38, 0.2, 0.012]} r={0.004} position={[0, 0, 0.004]} />
          <Cyl material={m.brass} r1={0.011} h={0.02} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.025]} seg={14} />
        </group>
      ))}
      <Blob material={m.blob} w={w + 0.5} d={d + 0.5} position={[0, 0, 0]} />
    </group>
  );
}

export function Chair() {
  const m = useMats();
  return (
    <group position={[-0.78, 0, -1.42]} rotation={[0, 0.75, 0]}>
      <RBox material={m.fabric} size={[0.46, 0.07, 0.44]} r={0.025} position={[0, 0.47, 0]} />
      <RBox material={m.fabric} size={[0.44, 0.38, 0.05]} r={0.02} position={[0, 0.8, 0.2]} rotation={[-0.12, 0, 0]} />
      {[-0.19, 0.19].map((px, i) => <RBox key={i} material={m.walnut} size={[0.035, 0.46, 0.035]} r={0.008} position={[px, 0.66, 0.205]} rotation={[-0.12, 0, 0]} />)}
      {[[-0.19, -0.18], [0.19, -0.18], [-0.19, 0.18], [0.19, 0.18]].map(([px, pz], i) => (
        <Cyl key={i} material={m.walnut} r1={0.016} r2={0.024} h={0.44} seg={12} position={[px, 0.22, pz]} rotation={[pz > 0 ? -0.06 : 0.06, 0, px > 0 ? 0.06 : -0.06]} />
      ))}
      <Blob material={m.blob} w={0.95} d={0.95} position={[0, 0, 0]} />
    </group>
  );
}

export function Shelf() {
  const m = useMats();
  return (
    <group position={[0.25, 1.62, -2.39]}>
      <RBox material={m.walnut} size={[1.1, 0.035, 0.22]} r={0.01} />
      {[-0.4, 0.4].map((px, i) => <RBox key={i} material={m.charcoal} size={[0.025, 0.12, 0.17]} r={0.004} position={[px, -0.075, -0.01]} />)}
    </group>
  );
}

export function Plant({ position = [0, 0, 0] as [number, number, number], scale = 1 }) {
  const m = useMats();
  const leaves = Array.from({ length: 11 }, (_, i) => {
    const a = (i / 11) * Math.PI * 2 + (i % 2) * 0.4;
    const tilt = 0.35 + (i % 4) * 0.18;
    return { a, tilt, h: 0.55 + (i % 5) * 0.12 };
  });
  return (
    <group position={position} scale={scale}>
      <Cyl material={m.pot} r1={0.13} r2={0.17} h={0.3} position={[0, 0.15, 0]} />
      <Cyl material={m.soil} r1={0.15} h={0.02} position={[0, 0.3, 0]} cast={false} />
      {leaves.map((l, i) => (
        <group key={i} position={[0, 0.3, 0]} rotation={[0, l.a, 0]}>
          <group rotation={[0, 0, l.tilt]}>
            <mesh material={m.leaf} castShadow position={[0, l.h / 2, 0]} scale={[0.07, l.h / 2, 0.012]}><sphereGeometry args={[1, 10, 8]} /></mesh>
          </group>
        </group>
      ))}
    </group>
  );
}
