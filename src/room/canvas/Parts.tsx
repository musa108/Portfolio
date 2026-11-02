import { useMemo, useEffect } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

type P = JSX.IntrinsicElements["group"] & { material: THREE.Material; cast?: boolean; receive?: boolean };

/** Rounded box mesh: soft edges catch light, which is most of what makes small objects read as real. */
export function RBox({ size, r = 0.008, material, cast = true, receive = true, ...rest }: P & { size: [number, number, number]; r?: number }) {
  const geo = useMemo(() => new RoundedBoxGeometry(size[0], size[1], size[2], 2, Math.min(r, Math.min(...size) / 2 - 0.0005)), [size[0], size[1], size[2], r]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => geo.dispose(), [geo]);
  return <group {...rest}><mesh geometry={geo} material={material} castShadow={cast} receiveShadow={receive} /></group>;
}

export function Box({ size, material, cast = true, receive = true, ...rest }: P & { size: [number, number, number] }) {
  return <group {...rest}><mesh material={material} castShadow={cast} receiveShadow={receive}><boxGeometry args={size} /></mesh></group>;
}

export function Cyl({ r1, r2 = r1, h, seg = 20, material, cast = true, receive = true, ...rest }: P & { r1: number; r2?: number; h: number; seg?: number }) {
  return <group {...rest}><mesh material={material} castShadow={cast} receiveShadow={receive}><cylinderGeometry args={[r2, r1, h, seg]} /></mesh></group>;
}

/** Soft contact shadow blob, laid on a surface. */
export function Blob({ material, w, d, y = 0.0085, ...rest }: JSX.IntrinsicElements["group"] & { material: THREE.Material; w: number; d: number; y?: number }) {
  return <group {...rest}><mesh material={material} rotation={[-Math.PI / 2, 0, 0]} position={[0, y, 0]} renderOrder={1}><planeGeometry args={[w, d]} /></mesh></group>;
}
