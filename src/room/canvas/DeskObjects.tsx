import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { night } from "./night";
import * as THREE from "three";
import { useMats } from "./materials";
import { RBox, Cyl, Blob } from "./Parts";
import { Hot } from "./Hot";

const TOP = 0.75;

export function Computer() {
  const m = useMats();
  return (
    <Hot id="computer" hit={{ pos: [-0.3, 0.98, -2.15], size: [0.82, 0.64, 0.5] }}>
      <RBox material={m.charcoal} size={[0.2, 0.012, 0.15]} r={0.005} position={[-0.3, TOP + 0.006, -2.27]} />
      <RBox material={m.charcoal} size={[0.035, 0.21, 0.018]} r={0.006} position={[-0.3, TOP + 0.11, -2.33]} />
      <group position={[-0.3, 1.1, -2.3]} rotation={[-0.07, 0, 0]}>
        <RBox material={m.charcoal} size={[0.66, 0.4, 0.026]} r={0.01} />
        <mesh material={m.screen} position={[0, 0.002, 0.0135]}><planeGeometry args={[0.62, 0.349]} /></mesh>
      </group>
      <RBox material={m.keyBody} size={[0.42, 0.018, 0.14]} r={0.008} position={[-0.3, TOP + 0.009, -1.95]} rotation={[0, 0.04, 0]} />
      <mesh material={m.keyTop} position={[-0.3, TOP + 0.0192, -1.95]} rotation={[-Math.PI / 2, 0, 0.04]}><planeGeometry args={[0.4, 0.125]} /></mesh>
      <RBox material={m.keyBody} size={[0.06, 0.026, 0.1]} r={0.013} position={[0.05, TOP + 0.013, -1.94]} rotation={[0, -0.15, 0]} />
    </Hot>
  );
}

export function Notebook() {
  const m = useMats();
  // Open pages: one bent sheet, lowest at the gutter, lifting gently toward the outer edges.
  const pages = useMemo(() => {
    const g = new THREE.PlaneGeometry(0.46, 0.31, 36, 1);
    g.rotateX(-Math.PI / 2);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = Math.abs(p.getX(i)) / 0.23; p.setY(i, 0.004 + 0.012 * Math.pow(x, 1.4)); }
    g.computeVertexNormals();
    return g;
  }, []);
  return (
    <Hot id="notebook" hit={{ pos: [0.33, 0.8, -1.98], size: [0.62, 0.16, 0.46] }}>
      <group position={[0.33, TOP, -1.98]} rotation={[0, -0.22, 0]}>
        <RBox material={m.cover} size={[0.49, 0.012, 0.335]} r={0.004} position={[0, 0.006, 0]} />
        <RBox material={m.paper} size={[0.46, 0.012, 0.31]} r={0.002} position={[0, 0.012, 0]} />
        <mesh geometry={pages} material={m.pages} position={[0, 0.012, 0]} receiveShadow castShadow />
        <Cyl material={m.charcoal} r1={0.0045} h={0.14} seg={10} position={[-0.02, 0.03, 0.02]} rotation={[0, 0, Math.PI / 2]} />
      </group>
      {/* loose sheets nearby */}
      <RBox material={m.paper} size={[0.21, 0.002, 0.29]} r={0.0005} position={[0.74, TOP + 0.001, -1.97]} rotation={[0, 0.3, 0]} />
      <RBox material={m.paper} size={[0.21, 0.002, 0.29]} r={0.0005} position={[0.76, TOP + 0.0032, -1.95]} rotation={[0, -0.12, 0]} />
    </Hot>
  );
}

export function Lamp() {
  const m = useMats();
  const shade = useRef<THREE.Mesh>(null!);
  useFrame(() => { const mat = shade.current?.material as THREE.MeshStandardMaterial | undefined; if (mat) mat.emissiveIntensity = 0.28 + night.value * 1.0; });
  const rod = (a: [number, number, number], b: [number, number, number], r = 0.006) => {
    const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b);
    const mid = va.clone().add(vb).multiplyScalar(0.5); const len = va.distanceTo(vb);
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), vb.clone().sub(va).normalize());
    return <mesh material={m.lampMetal} castShadow position={mid} quaternion={q}><cylinderGeometry args={[r, r, len, 8]} /></mesh>;
  };
  return (
    <Hot id="lamp" hit={{ pos: [0.4, 1.0, -2.24], size: [0.4, 0.62, 0.32] }}>
      <Cyl material={m.lampMetal} r1={0.085} r2={0.075} h={0.022} seg={24} position={[0.5, TOP + 0.011, -2.3]} />
      {rod([0.5, TOP + 0.02, -2.3], [0.42, 1.13, -2.27])}
      {rod([0.42, 1.13, -2.27], [0.31, 1.2, -2.22])}
      <mesh material={m.brass} position={[0.42, 1.13, -2.27]} castShadow><sphereGeometry args={[0.014, 12, 10]} /></mesh>
      <group position={[0.3, 1.18, -2.21]} rotation={[-0.5, 0, 0]}>
        <mesh ref={shade} material={m.shade} castShadow><cylinderGeometry args={[0.035, 0.095, 0.115, 28, 1, true]} /></mesh>
        <mesh material={m.bulb} position={[0, -0.035, 0]}><sphereGeometry args={[0.022, 12, 10]} /></mesh>
      </group>
    </Hot>
  );
}

export function DeskDressing() {
  const m = useMats();
  return (
    <group>
      {/* soft contact shadows on the desk surface */}
      <Blob material={m.blob} w={0.3} d={0.24} y={TOP + 0.002} position={[-0.3, 0, -2.27]} />
      <Blob material={m.blob} w={0.58} d={0.4} y={TOP + 0.002} position={[0.33, 0, -1.98]} />
      <Blob material={m.blob} w={0.3} d={0.26} y={TOP + 0.002} position={[-0.8, 0, -2.3]} />
      <Blob material={m.blob} w={0.16} d={0.16} y={TOP + 0.002} position={[-0.8, 0, -1.98]} />
      <Blob material={m.blob} w={0.26} d={0.26} y={TOP + 0.002} position={[0.5, 0, -2.3]} />
      {/* mug */}
      <Cyl material={m.mug} r1={0.04} r2={0.043} h={0.092} seg={24} position={[-0.8, TOP + 0.046, -1.98]} />
      <mesh material={m.mug} castShadow position={[-0.757, TOP + 0.05, -1.98]} rotation={[0, 0, 0]}><torusGeometry args={[0.022, 0.006, 8, 16]} /></mesh>
      {/* books */}
      <RBox material={m.books[0]} size={[0.24, 0.035, 0.17]} r={0.004} position={[-0.8, TOP + 0.0175, -2.3]} rotation={[0, 0.08, 0]} />
      <RBox material={m.books[1]} size={[0.22, 0.03, 0.16]} r={0.004} position={[-0.79, TOP + 0.05, -2.3]} rotation={[0, -0.12, 0]} />
      <RBox material={m.books[2]} size={[0.2, 0.026, 0.15]} r={0.004} position={[-0.8, TOP + 0.078, -2.3]} rotation={[0, 0.2, 0]} />
    </group>
  );
}
