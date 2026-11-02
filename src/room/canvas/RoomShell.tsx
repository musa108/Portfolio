import { ROOM } from "../config";
import { useMats } from "./materials";
import { Box, Blob } from "./Parts";

const T = 0.3; // wall thickness: real slabs so the sun is properly blocked and the window has depth
export const WIN = { z0: -2.25, z1: -0.95, y0: 0.95, y1: 2.15 };
export const DOOR = { z0: -0.575, z1: 0.375, h: 2.1 };

export function RoomShell() {
  const m = useMats();
  const { minX, maxX, minZ, maxZ, height: H } = ROOM;
  const W = maxX - minX, D = maxZ - minZ;
  const wz = (a: number, b: number) => ({ c: (a + b) / 2, len: b - a });

  // Right wall (window): four slabs around the opening
  const wr = (y0: number, y1: number, z0: number, z1: number) => {
    const z = wz(z0, z1);
    return <Box key={`${y0}${z0}`} material={m.plaster} size={[T, y1 - y0, z.len]} position={[maxX + T / 2, (y0 + y1) / 2, z.c]} />;
  };
  // Left wall (door): slabs around the opening
  const wl = (y0: number, y1: number, z0: number, z1: number) => {
    const z = wz(z0, z1);
    return <Box key={`l${y0}${z0}`} material={m.plaster} size={[T, y1 - y0, z.len]} position={[minX - T / 2, (y0 + y1) / 2, z.c]} />;
  };

  return (
    <group>
      {/* floor + ceiling */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow material={m.floor}><planeGeometry args={[W, D]} /></mesh>
      <Box material={m.ceiling} size={[W + 2 * T, T, D + 2 * T]} position={[0, H + T / 2, 0]} cast={false} />
      {/* back + front walls */}
      <Box material={m.plaster} size={[W + 2 * T, H, T]} position={[0, H / 2, minZ - T / 2]} />
      <Box material={m.plaster} size={[W + 2 * T, H, T]} position={[0, H / 2, maxZ + T / 2]} />
      {/* right wall around the window */}
      {wr(0, WIN.y0, minZ, maxZ)}
      {wr(WIN.y1, H, minZ, maxZ)}
      {wr(WIN.y0, WIN.y1, minZ, WIN.z0)}
      {wr(WIN.y0, WIN.y1, WIN.z1, maxZ)}
      {/* left wall around the door */}
      {wl(0, H, minZ, DOOR.z0)}
      {wl(0, H, DOOR.z1, maxZ)}
      {wl(DOOR.h, H, DOOR.z0, DOOR.z1)}

      {/* skirting boards */}
      <Box material={m.cream} size={[W, 0.11, 0.02]} position={[0, 0.055, minZ + 0.01]} />
      <Box material={m.cream} size={[0.02, 0.11, D]} position={[maxX - 0.01, 0.055, 0]} cast={false} />
      <Box material={m.cream} size={[0.02, 0.11, DOOR.z0 - minZ]} position={[minX + 0.01, 0.055, (minZ + DOOR.z0) / 2]} cast={false} />
      <Box material={m.cream} size={[0.02, 0.11, maxZ - DOOR.z1]} position={[minX + 0.01, 0.055, (maxZ + DOOR.z1) / 2]} cast={false} />

      {/* rug + fake ambient occlusion where furniture meets the floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-0.1, 0.006, -0.95]} receiveShadow material={m.rug}><planeGeometry args={[2.5, 1.9]} /></mesh>
      <Blob material={m.blob} w={2.2} d={0.5} position={[0, 0, minZ + 0.28]} />
      <Blob material={m.blob} w={0.1} d={D} position={[minX + 0.05, 0.003, 0]} rotation={[0, 0, 0]} />
    </group>
  );
}
