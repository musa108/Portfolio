/**
 * Procedural point sets, one per chapter. Pure functions over a seeded RNG, so the scene is deterministic.
 * Every shape fits roughly inside a sphere of radius 4 around the origin.
 */
import { CHAPTER_COUNT } from "../chapters";

export type Rng = () => number;

export function mulberry32(seed: number): Rng {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const TAU = Math.PI * 2;
const gauss = (r: Rng) => (r() + r() + r() + r() - 2) * 0.9;

type Writer = (i: number, x: number, y: number, z: number) => void;

/** Arrival: an armillary of three tilted rings around a dense core. */
function arrival(n: number, r: Rng, w: Writer) {
  const rings = [{ R: 2.2, tilt: 0.5, roll: 0.2 }, { R: 3.1, tilt: 1.15, roll: -0.5 }, { R: 3.9, tilt: -0.7, roll: 0.9 }];
  for (let i = 0; i < n; i++) {
    if (r() < 0.14) {
      const u = r() * 2 - 1, a = r() * TAU, s = Math.sqrt(1 - u * u), rad = 0.9 * Math.cbrt(r());
      w(i, s * Math.cos(a) * rad, u * rad, s * Math.sin(a) * rad);
      continue;
    }
    const ring = rings[Math.floor(r() * 3)];
    const a = r() * TAU, rad = ring.R + gauss(r) * 0.07;
    let x = Math.cos(a) * rad, y = gauss(r) * 0.05, z = Math.sin(a) * rad;
    const ct = Math.cos(ring.tilt), st = Math.sin(ring.tilt);
    [y, z] = [y * ct - z * st, y * st + z * ct];
    const cr = Math.cos(ring.roll), sr = Math.sin(ring.roll);
    [x, y] = [x * cr - y * sr, x * sr + y * cr];
    w(i, x, y, z);
  }
}

/** Perspective: a soft, slightly lopsided cloud with a sparse halo. */
function perspective(n: number, r: Rng, w: Writer) {
  for (let i = 0; i < n; i++) {
    const u = r() * 2 - 1, a = r() * TAU, s = Math.sqrt(1 - u * u);
    const lobe = 1 + 0.28 * Math.sin(3 * a) * u + 0.18 * Math.cos(2 * Math.asin(u) + a);
    const halo = r() < 0.16;
    const rad = halo ? 3.4 + r() * 0.9 : 2.9 * Math.cbrt(r()) * lobe;
    w(i, s * Math.cos(a) * rad, u * rad * 0.92, s * Math.sin(a) * rad);
  }
}

/** Engineering: a cubic lattice of nodes joined by struts. */
function engineering(n: number, r: Rng, w: Writer) {
  const N = 3, sp = 1.15;
  for (let i = 0; i < n; i++) {
    const ix = Math.round((r() * 2 - 1) * N), iy = Math.round((r() * 2 - 1) * N), iz = Math.round((r() * 2 - 1) * N);
    let x = ix * sp, y = iy * sp, z = iz * sp;
    if (r() < 0.62) {
      const axis = Math.floor(r() * 3), along = r() * sp;
      if (axis === 0) x += along; else if (axis === 1) y += along; else z += along;
    } else {
      x += gauss(r) * 0.05; y += gauss(r) * 0.05; z += gauss(r) * 0.05;
    }
    w(i, x, y, z);
  }
}

/** Work: an arc of framed canvases facing the viewer. */
function work(n: number, r: Rng, w: Writer) {
  const panels = 5, PW = 1.7, PH = 2.5, R = 4;
  for (let i = 0; i < n; i++) {
    const p = Math.floor(r() * panels);
    const ang = ((p / (panels - 1)) - 0.5) * 1.5;
    let u = (r() - 0.5) * PW, v = (r() - 0.5) * PH;
    if (r() < 0.58) {
      const edge = Math.floor(r() * 4);
      if (edge === 0) v = PH / 2; else if (edge === 1) v = -PH / 2; else if (edge === 2) u = PW / 2; else u = -PW / 2;
    }
    const lift = Math.sin(p * 1.7) * 0.35;
    w(i, Math.sin(ang) * R + u * Math.cos(ang), v + lift, -Math.cos(ang) * R * 0.45 + 1.6 - u * Math.sin(ang) * 0.5);
  }
}

/** Systems: a (2,3) torus knot with orbiting satellites. */
function systems(n: number, r: Rng, w: Writer) {
  for (let i = 0; i < n; i++) {
    if (r() < 0.2) {
      const a = r() * TAU, rad = 3.6 + gauss(r) * 0.15;
      w(i, Math.cos(a) * rad, gauss(r) * 0.18 + Math.sin(a * 2) * 0.3, Math.sin(a) * rad);
      continue;
    }
    const t = r() * TAU, p = 2, q = 3;
    const rr = Math.cos(q * t) + 2;
    const cx = rr * Math.cos(p * t), cy = rr * Math.sin(p * t), cz = -Math.sin(q * t);
    const tube = 0.2 + 0.1 * r();
    const a = r() * TAU;
    w(i, cx * 0.95 + Math.cos(a) * tube, cy * 0.95 + Math.sin(a) * tube, cz * 1.1 + gauss(r) * 0.1);
  }
}

/** Experience: calm, structured ribbons of a gentle wave. */
function experience(n: number, r: Rng, w: Writer) {
  const rows = 22;
  for (let i = 0; i < n; i++) {
    const row = Math.floor(r() * rows);
    const z = (row / (rows - 1) - 0.5) * 6.4;
    const x = (r() - 0.5) * 9;
    const y = Math.sin(x * 0.7 + z * 0.35) * 0.55 + Math.cos(z * 0.9) * 0.25 - 0.4;
    w(i, x, y + gauss(r) * 0.02, z);
  }
}

/** Contact: a bright core with rays opening outwards. */
function contact(n: number, r: Rng, w: Writer) {
  for (let i = 0; i < n; i++) {
    const u = r() * 2 - 1, a = r() * TAU, s = Math.sqrt(1 - u * u);
    if (r() < 0.38) {
      const rad = 1.5 + gauss(r) * 0.03;
      w(i, s * Math.cos(a) * rad, u * rad, s * Math.sin(a) * rad);
    } else {
      const rad = 1.7 + Math.pow(r(), 1.8) * 3;
      const dx = s * Math.cos(Math.round(a * 6 / TAU) * TAU / 6 + gauss(r) * 0.02);
      w(i, dx * rad, u * rad * 0.9, s * Math.sin(a) * rad * 0.8);
    }
  }
}

const BUILDERS = [arrival, perspective, engineering, work, systems, experience, contact] as const;

/** One Float32Array (xyz per point) per chapter, plus a per-point random seed. */
export function buildShapes(count: number): { shapes: Float32Array[]; seeds: Float32Array } {
  if (BUILDERS.length !== CHAPTER_COUNT) throw new Error("shape count must match chapter count");
  const shapes = BUILDERS.map((build, k) => {
    const out = new Float32Array(count * 3);
    build(count, mulberry32(0x9e3779b1 + k * 7919), (i, x, y, z) => { out[i * 3] = x; out[i * 3 + 1] = y; out[i * 3 + 2] = z; });
    return out;
  });
  const rng = mulberry32(42);
  const seeds = new Float32Array(count);
  for (let i = 0; i < count; i++) seeds[i] = rng();
  return { shapes, seeds };
}
