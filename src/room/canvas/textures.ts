import * as THREE from "three";
import { projects } from "@/content/site";

/** Seeded RNG so every render (and the baked poster) is identical. */
export const rng = (seed: number) => {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
};

const make = (w: number, h: number) => {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  return [c, c.getContext("2d")!] as const;
};

const finish = (c: HTMLCanvasElement, opts: { repeat?: [number, number]; color?: boolean; aniso?: number } = {}) => {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = opts.color === false ? THREE.NoColorSpace : THREE.SRGBColorSpace;
  t.anisotropy = opts.aniso ?? 4;
  if (opts.repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...opts.repeat); }
  t.needsUpdate = true;
  return t;
};

const shade = (hex: string, amt: number) => {
  const n = parseInt(hex.slice(1), 16);
  const f = (v: number) => Math.max(0, Math.min(255, Math.round(v + amt)));
  return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`;
};

/** Planks running along canvas-y. */
export function floorTexture() {
  const r = rng(11); const [c, g] = make(1024, 1024); const n = 7; const pw = 1024 / n;
  const tones = ["#b98a56", "#c19462", "#ad7f4d", "#b78750", "#c59a68", "#a97a49", "#bd8f5c"];
  for (let i = 0; i < n; i++) {
    const base = tones[i % tones.length]; const x0 = i * pw;
    g.fillStyle = shade(base, (r() - 0.5) * 18); g.fillRect(x0, 0, pw, 1024);
    for (let k = 0; k < 90; k++) {
      const x = x0 + 4 + r() * (pw - 8); const w = 0.5 + r() * 1.6;
      g.strokeStyle = `rgba(${r() > 0.5 ? "70,42,20" : "225,185,135"},${0.05 + r() * 0.11})`; g.lineWidth = w;
      g.beginPath(); g.moveTo(x, 0);
      let y = 0; let xx = x;
      while (y < 1024) { y += 60 + r() * 90; xx += (r() - 0.5) * 3.5; g.lineTo(xx, y); }
      g.stroke();
    }
    // knots
    if (r() > 0.45) {
      const kx = x0 + pw * (0.3 + r() * 0.4); const ky = r() * 1024; g.strokeStyle = "rgba(80,48,22,.35)";
      for (let q = 1; q < 5; q++) { g.lineWidth = 1; g.beginPath(); g.ellipse(kx, ky, 3 + q * 3, 8 + q * 7, 0, 0, Math.PI * 2); g.stroke(); }
    }
    g.fillStyle = "rgba(45,26,12,.55)"; g.fillRect(x0, 0, 1.5, 1024); // plank gap
    for (let b = 0; b < 2; b++) { const by = (i * 331 + b * 517) % 1024; g.fillRect(x0, by, pw, 1.5); }
  }
  return finish(c, { repeat: [3.4, 3.4], aniso: 8 });
}

export function woodTexture(base: string, seed: number, rep: [number, number] = [1, 1], horizontal = true) {
  const r = rng(seed); const [c, g] = make(512, 512);
  g.fillStyle = base; g.fillRect(0, 0, 512, 512);
  for (let k = 0; k < 160; k++) {
    const y = r() * 512; g.strokeStyle = `rgba(${r() > 0.5 ? "60,36,18" : "235,200,150"},${0.04 + r() * 0.12})`; g.lineWidth = 0.5 + r() * 2.2;
    g.beginPath(); g.moveTo(0, y);
    for (let x = 0; x <= 512; x += 64) g.lineTo(x, y + (r() - 0.5) * 6);
    g.stroke();
  }
  const t = finish(c, { repeat: rep });
  if (!horizontal) t.rotation = Math.PI / 2;
  return t;
}

export function plasterTexture(base = "#f4ead5", rep: [number, number] = [2, 1]) {
  const r = rng(5); const [c, g] = make(512, 512);
  g.fillStyle = base; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 260; i++) {
    const x = r() * 512, y = r() * 512, rad = 20 + r() * 90;
    const gr = g.createRadialGradient(x, y, 0, x, y, rad);
    const dark = r() > 0.5;
    gr.addColorStop(0, dark ? "rgba(170,135,90,.03)" : "rgba(255,252,240,.05)"); gr.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = gr; g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }
  return finish(c, { repeat: rep });
}

export function rugTexture() {
  const r = rng(21); const [c, g] = make(512, 384);
  g.fillStyle = "#e1d2b2"; g.fillRect(0, 0, 512, 384);
  const bands: [number, string][] = [[26, "#c98466"], [74, "#d6c4a0"], [118, "#a3a77c"], [166, "#e1d2b2"], [214, "#c98466"], [262, "#d6c4a0"], [306, "#a3a77c"], [350, "#c98466"]];
  bands.forEach(([y, col]) => { g.fillStyle = col; g.fillRect(0, y, 512, 22); });
  const img = g.getImageData(0, 0, 512, 384);
  for (let i = 0; i < img.data.length; i += 4) { const v = (r() - 0.5) * 18; img.data[i] += v; img.data[i + 1] += v; img.data[i + 2] += v; }
  g.putImageData(img, 0, 0);
  g.strokeStyle = "rgba(60,40,25,.55)"; g.lineWidth = 6; g.strokeRect(3, 3, 506, 378);
  return finish(c);
}

/** Soft radial blob used as fake ambient occlusion under furniture. */
export function blobTexture() {
  const [c, g] = make(128, 128);
  const gr = g.createRadialGradient(64, 64, 4, 64, 64, 62);
  gr.addColorStop(0, "rgba(40,24,12,.62)"); gr.addColorStop(0.55, "rgba(40,24,12,.28)"); gr.addColorStop(1, "rgba(40,24,12,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  return finish(c, { color: false });
}

const HAND = "'Caveat','Segoe Print','Bradley Hand','Comic Sans MS',cursive";
const jitterLine = (g: CanvasRenderingContext2D, r: () => number, x1: number, y1: number, x2: number, y2: number, j = 1.4) => {
  g.beginPath(); g.moveTo(x1 + (r() - 0.5) * j, y1 + (r() - 0.5) * j);
  const mx = (x1 + x2) / 2 + (r() - 0.5) * j * 2, my = (y1 + y2) / 2 + (r() - 0.5) * j * 2;
  g.quadraticCurveTo(mx, my, x2 + (r() - 0.5) * j, y2 + (r() - 0.5) * j); g.stroke();
};
const jitterBox = (g: CanvasRenderingContext2D, r: () => number, x: number, y: number, w: number, h: number) => {
  jitterLine(g, r, x, y, x + w, y); jitterLine(g, r, x + w, y, x + w, y + h); jitterLine(g, r, x + w, y + h, x, y + h); jitterLine(g, r, x, y + h, x, y);
};
const arrow = (g: CanvasRenderingContext2D, r: () => number, x1: number, y1: number, x2: number, y2: number) => {
  jitterLine(g, r, x1, y1, x2, y2, 2);
  const a = Math.atan2(y2 - y1, x2 - x1);
  jitterLine(g, r, x2, y2, x2 - 12 * Math.cos(a - 0.5), y2 - 12 * Math.sin(a - 0.5), 1);
  jitterLine(g, r, x2, y2, x2 - 12 * Math.cos(a + 0.5), y2 - 12 * Math.sin(a + 0.5), 1);
};

/** Open notebook: two pages. Only his real note titles are written; the rest is doodled structure. */
export function notebookTexture() {
  const r = rng(33); const [c, g] = make(1024, 700);
  g.fillStyle = "#f3ead6"; g.fillRect(0, 0, 1024, 700);
  g.fillStyle = "rgba(120,90,50,.18)"; g.fillRect(508, 0, 8, 700); // gutter
  g.strokeStyle = "rgba(110,140,170,.22)"; g.lineWidth = 1.2;
  for (let y = 70; y < 700; y += 34) { jitterLine(g, r, 40, y, 490, y, 0.4); jitterLine(g, r, 534, y, 984, y, 0.4); }
  g.strokeStyle = "#2f2a24"; g.fillStyle = "#2f2a24"; g.lineWidth = 3; g.lineCap = "round";
  g.font = `600 54px ${HAND}`; g.fillText("friction", 60, 96);
  g.font = `500 34px ${HAND}`;
  g.fillText("want  →  get", 60, 170); g.fillText("what sits in between?", 60, 214);
  jitterBox(g, r, 60, 262, 130, 70); jitterBox(g, r, 330, 262, 130, 70); arrow(g, r, 192, 297, 328, 297);
  g.font = `500 28px ${HAND}`; g.fillText("idea", 98, 306); g.fillText("real", 378, 306);
  g.strokeStyle = "#ad513d"; g.lineWidth = 3;
  [[200, 355, 320, 440], [330, 440, 250, 520]].forEach(([a, b, c2, d]) => jitterLine(g, r, a, b, c2, d, 6));
  g.beginPath(); g.arc(250, 560, 38, 0, Math.PI * 2); g.stroke();
  g.fillStyle = "#ad513d"; g.font = `500 30px ${HAND}`; g.fillText("?", 242, 572);
  g.strokeStyle = "#2f2a24"; g.fillStyle = "#2f2a24";
  g.font = `600 54px ${HAND}`; g.fillText("rewind", 566, 96);
  g.font = `500 32px ${HAND}`; g.fillText("how does a program", 566, 160); g.fillText("remember what it touches?", 566, 200);
  g.lineWidth = 3; jitterLine(g, r, 574, 330, 970, 330, 1.2);
  for (let i = 0; i < 9; i++) { const x = 590 + i * 44; jitterLine(g, r, x, 316, x, 344, 1); if (i % 3 === 1) { g.strokeStyle = "#ad513d"; g.beginPath(); g.arc(x, 330, 7, 0, 6.3); g.stroke(); g.strokeStyle = "#2f2a24"; } }
  g.font = `500 26px ${HAND}`; g.fillText("t0", 580, 372); g.fillText("t1", 800, 372); g.fillText("now", 930, 372);
  arrow(g, r, 940, 430, 640, 430); g.fillText("rewind", 700, 470);
  jitterBox(g, r, 590, 520, 170, 90); jitterBox(g, r, 800, 520, 170, 90); arrow(g, r, 762, 565, 798, 565);
  g.font = `500 26px ${HAND}`; g.fillText("events", 622, 574); g.fillText("timeline", 826, 574);
  return finish(c, { aniso: 8 });
}

/** The pinned note, "Notice → Imagine → Research → Build", with a loop back to the start. */
export function noteTexture() {
  const r = rng(41); const [c, g] = make(512, 600);
  g.fillStyle = "#f1e3b8"; g.fillRect(0, 0, 512, 600);
  const gr = g.createLinearGradient(0, 0, 0, 600); gr.addColorStop(0, "rgba(255,255,255,.28)"); gr.addColorStop(1, "rgba(160,120,60,.14)");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 600);
  g.fillStyle = "#2f2a24"; g.strokeStyle = "#2f2a24"; g.lineCap = "round"; g.textAlign = "left";
  g.font = `600 62px ${HAND}`;
  ["Notice", "Imagine", "Research", "Build"].forEach((w, i) => {
    const y = 120 + i * 108; g.fillText(w, 74, y);
    if (i < 3) arrow(g, r, 120, y + 22, 120, y + 66);
  });
  g.strokeStyle = "#ad513d"; g.fillStyle = "#ad513d"; g.lineWidth = 3.5;
  g.beginPath(); g.moveTo(330, 440); g.bezierCurveTo(470, 430, 480, 120, 340, 96); g.stroke();
  jitterLine(g, r, 340, 96, 360, 118, 1); jitterLine(g, r, 340, 96, 366, 84, 1);
  g.font = `500 34px ${HAND}`; g.fillText("learn", 400, 280);
  return finish(c, { aniso: 8 });
}

/** Monitor face: his real project names, laid out as a quiet index. */
export function screenTexture() {
  const [c, g] = make(1024, 576);
  g.fillStyle = "#f4ecdb"; g.fillRect(0, 0, 1024, 576);
  g.fillStyle = "#e6d9bd"; g.fillRect(0, 0, 1024, 48);
  ["#d9826a", "#d8b45f", "#9aa56f"].forEach((col, i) => { g.fillStyle = col; g.beginPath(); g.arc(30 + i * 26, 24, 8, 0, 6.3); g.fill(); });
  g.fillStyle = "#6f6757"; g.font = "500 18px 'DM Mono',monospace"; g.fillText("things I've made", 130, 30);
  g.fillStyle = "#292823"; g.font = "500 54px 'Playfair Display',Georgia,serif"; g.fillText("Things I've made.", 56, 130);
  g.font = "400 22px 'DM Mono',monospace";
  projects.slice(0, 7).forEach((p, i) => {
    const y = 190 + i * 52; g.fillStyle = "rgba(41,40,35,.22)"; g.fillRect(56, y + 18, 912, 1);
    g.fillStyle = "#292823"; g.font = "500 26px 'Playfair Display',Georgia,serif"; g.fillText(p.name, 56, y + 8);
    g.fillStyle = "#777368"; g.font = "400 17px 'DM Mono',monospace"; const s = p.status.toUpperCase(); g.fillText(s, 968 - g.measureText(s).width, y + 6);
  });
  g.fillStyle = "#ad513d"; g.fillRect(0, 556, 1024, 20);
  return finish(c, { aniso: 8 });
}

export function keyboardTexture() {
  const r = rng(7); const [c, g] = make(512, 160);
  g.fillStyle = "#cfc4ad"; g.fillRect(0, 0, 512, 160);
  for (let row = 0; row < 5; row++) for (let col = 0; col < 15; col++) {
    const x = 12 + col * 33; const y = 12 + row * 28; g.fillStyle = row === 4 && col > 3 && col < 10 ? "#ece3cf" : "#f1e9d6";
    g.fillRect(x, y, 29, 24); g.fillStyle = "rgba(60,40,20,.18)"; g.fillRect(x, y + 21, 29, 3);
    if (r() > 0.55) { g.fillStyle = "rgba(60,40,20,.28)"; g.fillRect(x + 11, y + 8, 7, 3); }
  }
  return finish(c, { aniso: 4 });
}

export function footballTexture() {
  const [c, g] = make(256, 128);
  g.fillStyle = "#f4efe4"; g.fillRect(0, 0, 256, 128);
  g.fillStyle = "#2b2824";
  const pent = (x: number, y: number, s: number) => { g.beginPath(); for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * 1.2566; g.lineTo(x + s * Math.cos(a), y + s * Math.sin(a)); } g.fill(); };
  [[32, 40], [96, 84], [160, 36], [224, 80], [128, 8], [128, 120], [8, 96], [248, 110]].forEach(([x, y]) => pent(x, y, 16));
  return finish(c);
}

/** Sky + layered, softly hazed rooftops. Generic by design; not a depiction of any real view. */
export function skyTexture() {
  const r = rng(77); const [c, g] = make(1024, 512);
  const sky = g.createLinearGradient(0, 0, 0, 512);
  sky.addColorStop(0, "#9fc3d8"); sky.addColorStop(0.55, "#efe0bd"); sky.addColorStop(1, "#f5c98f");
  g.fillStyle = sky; g.fillRect(0, 0, 1024, 512);
  const sun = g.createRadialGradient(780, 330, 6, 780, 330, 220); sun.addColorStop(0, "rgba(255,246,214,.95)"); sun.addColorStop(1, "rgba(255,230,170,0)");
  g.fillStyle = sun; g.fillRect(0, 0, 1024, 512);
  for (let i = 0; i < 7; i++) { g.fillStyle = "rgba(255,255,255,.28)"; g.beginPath(); g.ellipse(80 + r() * 860, 60 + r() * 150, 90 + r() * 90, 12 + r() * 10, 0, 0, 6.3); g.fill(); }
  const layer = (base: number, col: string, hMin: number, hMax: number, step: number) => {
    g.fillStyle = col; let x = -20;
    while (x < 1040) { const w = step * (0.7 + r() * 0.9); const h = hMin + r() * (hMax - hMin); g.fillRect(x, base - h, w, h + 200); if (r() > 0.7) g.fillRect(x + w * 0.2, base - h - 14, w * 0.25, 14); x += w + r() * 6; }
  };
  layer(400, "rgba(198,170,140,.72)", 40, 150, 46); layer(430, "rgba(170,140,112,.82)", 30, 90, 56); layer(470, "rgba(138,112,90,.95)", 20, 56, 70);
  return finish(c, { aniso: 2 });
}

/** Night version of the window view: deep navy sky, a few stars, a faint moon, and a hazy skyline with a handful of lit windows. */
export function skyNightTexture() {
  const r = rng(91); const [c, g] = make(1024, 512);
  const sky = g.createLinearGradient(0, 0, 0, 512);
  sky.addColorStop(0, "#0a1024"); sky.addColorStop(0.55, "#1b2547"); sky.addColorStop(1, "#4a3a52");
  g.fillStyle = sky; g.fillRect(0, 0, 1024, 512);
  for (let i = 0; i < 110; i++) { g.fillStyle = `rgba(235,240,255,${0.15 + r() * 0.55})`; const x = r() * 1024, y = r() * 300, z = r() > 0.9 ? 2 : 1; g.fillRect(x, y, z, z); }
  const moon = g.createRadialGradient(760, 120, 4, 760, 120, 120); moon.addColorStop(0, "rgba(236,238,255,.95)"); moon.addColorStop(0.12, "rgba(220,226,255,.75)"); moon.addColorStop(1, "rgba(160,176,230,0)");
  g.fillStyle = moon; g.fillRect(0, 0, 1024, 512);
  const glow = g.createLinearGradient(0, 330, 0, 512); glow.addColorStop(0, "rgba(255,170,110,0)"); glow.addColorStop(1, "rgba(255,170,110,.22)"); g.fillStyle = glow; g.fillRect(0, 330, 1024, 182);
  const layer = (base: number, col: string, hMin: number, hMax: number, step: number, lit: number) => {
    let x = -20; const blocks: [number, number, number, number][] = [];
    while (x < 1040) { const w = step * (0.7 + r() * 0.9); const h = hMin + r() * (hMax - hMin); blocks.push([x, base - h, w, h]); x += w + r() * 6; }
    g.fillStyle = col; blocks.forEach(([bx, by, bw, bh]) => g.fillRect(bx, by, bw, bh + 200));
    blocks.forEach(([bx, by, bw, bh]) => { for (let k = 0; k < bh / 14; k++) if (r() < lit) { g.fillStyle = r() > 0.3 ? "rgba(255,206,130,.85)" : "rgba(255,236,190,.7)"; g.fillRect(bx + 4 + r() * (bw - 10), by + 6 + k * 13, 3, 4); } });
  };
  layer(400, "#1b2038", 40, 150, 46, 0.1); layer(430, "#141829", 30, 90, 56, 0.16); layer(470, "#0d101c", 20, 56, 70, 0.2);
  return finish(c, { aniso: 2 });
}
