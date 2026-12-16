import { CHAPTERS, CHAPTER_COUNT, CHAPTER_IDS, type ChapterId } from "./chapters";
import { hexToRgb, lerpRgbInto, rgbToCss, smoothstep, clamp01, type Rgb } from "./color";
import type { Tier } from "./capabilities";

export type Mode = "pending" | "webgl" | "static";

/** Low-frequency state that React may subscribe to. Replaced (never mutated) on change. */
export type Snapshot = Readonly<{ active: number; mode: Mode; tier: Tier; reduced: boolean; reason: string | null }>;

const PALETTE = CHAPTERS.map((c) => ({ bg: hexToRgb(c.bg), accent: hexToRgb(c.accent), accent2: hexToRgb(c.accent2), glow: hexToRgb(c.glow) }));

const INITIAL: Snapshot = { active: 0, mode: "pending", tier: "high", reduced: false, reason: null };

/**
 * One imperative controller owns scroll progress, the (damped) chapter position and the interpolated palette.
 * Per-frame values live on plain fields and CSS variables so scrolling never causes a React render.
 * `chapterF` is a float in [0, CHAPTER_COUNT - 1]: the integer part is a chapter, the fraction is transition progress.
 */
class ExperienceController {
  /** Damped chapter position: what the scene and the CSS atmosphere display. */
  chapterF = 0;
  /** Chapter position computed directly from scroll. */
  targetF = 0;
  /** Document scroll progress 0..1. */
  progress = 0;
  /** Normalised pointer, -1..1 (fine pointers only). */
  readonly pointer = { x: 0, y: 0 };
  readonly bg: Rgb = [...PALETTE[0].bg];
  readonly accent: Rgb = [...PALETTE[0].accent];
  readonly accent2: Rgb = [...PALETTE[0].accent2];
  readonly glow: Rgb = [...PALETTE[0].glow];

  private snap: Snapshot = INITIAL;
  private readonly listeners = new Set<() => void>();
  private tops: number[] = [];
  private raf = 0;
  private lastTime = 0;
  private startedAt = 0;
  private running = false;

  subscribe = (cb: () => void) => { this.listeners.add(cb); return () => { this.listeners.delete(cb); }; };
  getSnapshot = (): Snapshot => this.snap;
  getServerSnapshot = (): Snapshot => INITIAL;

  private patch(next: Partial<Snapshot>) {
    const merged = { ...this.snap, ...next };
    if ((Object.keys(merged) as (keyof Snapshot)[]).every((k) => merged[k] === this.snap[k])) return;
    this.snap = merged;
    this.listeners.forEach((l) => l());
  }

  setMode(mode: Mode, reason: string | null = null) { this.patch({ mode, reason }); }
  setTier(tier: Tier) { this.patch({ tier }); }
  setReduced(reduced: boolean) { this.patch({ reduced }); this.request(); }

  /** Binds scroll/resize/pointer listeners. Returns the cleanup. */
  start(): () => void {
    if (this.running) return () => undefined;
    this.running = true;
    this.startedAt = performance.now();
    const onScroll = () => { this.readScroll(); this.syncHash(); this.request(); };
    const onResize = () => { this.measure(); this.readScroll(); this.request(); };
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      this.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      this.pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    this.measure();
    this.readScroll();
    this.chapterF = this.targetF;
    this.apply();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointer, { passive: true });
    // Content height changes (fonts, images, route restore) move chapter boundaries: re-measure.
    const ro = new ResizeObserver(onResize);
    ro.observe(document.body);
    if ("fonts" in document) void document.fonts.ready.then(onResize);
    window.addEventListener("load", onResize);

    return () => {
      this.running = false;
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("load", onResize);
      ro.disconnect();
      if (this.raf) cancelAnimationFrame(this.raf);
      this.raf = 0;
      const style = document.documentElement.style;
      for (const name of ["--bg", "--accent", "--accent-2", "--glow", "--glow-x", "--glow-y", "--chapter", "--progress"]) style.removeProperty(name);
      delete document.documentElement.dataset.scene;
      delete document.documentElement.dataset.sceneReason;
    };
  }

  private measure() {
    const tops: number[] = new Array<number>(CHAPTER_COUNT).fill(Number.NaN);
    document.querySelectorAll<HTMLElement>("[data-chapter]").forEach((el) => {
      const i = CHAPTER_IDS.indexOf(el.dataset.chapter as ChapterId);
      if (i >= 0) tops[i] = el.getBoundingClientRect().top + window.scrollY;
    });
    this.tops = tops.every((t) => Number.isFinite(t)) ? tops : [];
  }

  private readScroll() {
    const vh = window.innerHeight;
    const max = document.documentElement.scrollHeight - vh;
    this.progress = max > 0 ? clamp01(window.scrollY / max) : 0;
    const tops = this.tops;
    if (tops.length !== CHAPTER_COUNT) return;

    // The chapter whose top has passed the probe line is current.
    const probe = window.scrollY + vh * 0.6;
    let k = 0;
    for (let i = 0; i < CHAPTER_COUNT; i++) if (probe >= tops[i]) k = i;

    if (k >= CHAPTER_COUNT - 1) {
      this.targetF = CHAPTER_COUNT - 1;
    } else {
      // The transition completes as the next chapter reaches the probe line, over a bounded distance,
      // so very long chapters (selected work) do not smear it across several screens.
      const next = tops[k + 1];
      const len = next - tops[k];
      const span = Math.max(1, Math.min(vh * 0.9, len * 0.45));
      this.targetF = k + smoothstep(0, 1, (probe - (next - span)) / span);
    }
    this.patch({ active: k });
  }

  /** Keeps the URL hash in step with the visible chapter, without adding history entries or scrolling. */
  private syncHash() {
    // Ignore scroll events caused by the browser jumping to a deep link during load.
    if (performance.now() - this.startedAt < 1500) return;
    const id = CHAPTER_IDS[this.snap.active];
    const want = this.snap.active === 0 ? "" : `#${id}`;
    if (window.location.hash === want) return;
    if (this.snap.active === 0 && window.location.hash === "") return;
    window.history.replaceState(window.history.state, "", `${window.location.pathname}${window.location.search}${want}`);
  }

  private request() {
    if (!this.running || this.raf) return;
    this.lastTime = performance.now();
    this.raf = requestAnimationFrame(this.step);
  }

  private step = (now: number) => {
    this.raf = 0;
    const dt = Math.min(0.25, (now - this.lastTime) / 1000);
    this.lastTime = now;
    const diff = this.targetF - this.chapterF;
    if (this.snap.reduced) {
      // Reduced motion: no scrubbed morphing. The atmosphere changes at chapter boundaries only.
      this.chapterF = Math.round(this.targetF);
    } else if (Math.abs(diff) < 0.0005) {
      this.chapterF = this.targetF;
    } else {
      this.chapterF += diff * (1 - Math.exp(-dt * 8));
    }
    this.apply();
    if (Math.abs(this.targetF - this.chapterF) > 0.0005 && !this.snap.reduced) {
      this.raf = requestAnimationFrame(this.step);
    }
  };

  /** Interpolates the palette for the current chapter position and publishes it as CSS variables. */
  private apply() {
    const f = Math.min(CHAPTER_COUNT - 1, Math.max(0, this.chapterF));
    const i = Math.min(CHAPTER_COUNT - 1, Math.floor(f));
    const j = Math.min(CHAPTER_COUNT - 1, i + 1);
    const t = f - i;
    lerpRgbInto(this.bg, PALETTE[i].bg, PALETTE[j].bg, t);
    lerpRgbInto(this.accent, PALETTE[i].accent, PALETTE[j].accent, t);
    lerpRgbInto(this.accent2, PALETTE[i].accent2, PALETTE[j].accent2, t);
    lerpRgbInto(this.glow, PALETTE[i].glow, PALETTE[j].glow, t);
    const gx = CHAPTERS[i].glowAt[0] + (CHAPTERS[j].glowAt[0] - CHAPTERS[i].glowAt[0]) * t;
    const gy = CHAPTERS[i].glowAt[1] + (CHAPTERS[j].glowAt[1] - CHAPTERS[i].glowAt[1]) * t;
    const s = document.documentElement.style;
    s.setProperty("--bg", rgbToCss(this.bg));
    s.setProperty("--accent", rgbToCss(this.accent));
    s.setProperty("--accent-2", rgbToCss(this.accent2));
    s.setProperty("--glow", rgbToCss(this.glow));
    s.setProperty("--glow-x", `${gx.toFixed(2)}%`);
    s.setProperty("--glow-y", `${gy.toFixed(2)}%`);
    s.setProperty("--chapter", f.toFixed(3));
    s.setProperty("--progress", this.progress.toFixed(4));
  }
}

export const experience = new ExperienceController();
