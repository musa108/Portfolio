# Musa Umaru — Software Engineer & Blockchain Engineer

An original, scroll-driven interactive portfolio. One persistent WebGL scene and one atmosphere evolve across seven chapters while all content stays in semantic HTML.

**Live:** [zaheerdev.vercel.app](https://zaheerdev.vercel.app) · **GitHub:** [@musa108](https://github.com/musa108) · **Resume:** [PDF](https://zaheerdev.vercel.app/MUSA_UMARU-RESUME_Software-Engineering.pdf)

## The experience

Chapters: Arrival, Perspective, Engineering, Work, Systems, Experience, Contact. Scrolling morphs a single field of particles from one procedural form to the next (rings, cloud, lattice, framed canvases, torus knot, wave ribbons, sunburst) while the background colour, light position, camera and accent colours interpolate together. The whole palette is light and luminous by design.

- **Content first:** every heading, project, role and link is server-rendered HTML. The page reads fully with WebGL off, reduced motion on, or JavaScript disabled.
- **Native scrolling:** no scroll hijacking. Navigation is plain anchors (header, progress rail, mobile menu) and the URL hash follows the visible chapter.
- **Honest labels:** projects are tagged Production, Internal tool, Product build, Hackathon build or Experiment.

## Architecture

```text
src/experience/
  chapters.ts        typed chapter registry: palette, light, composition, camera
  controller.ts      imperative controller: scroll -> chapter position, damping, palette, CSS variables
  ExperienceRoot.tsx capability detection, atmosphere layers, lazy canvas, navigation
  ChapterNav.tsx     header, progress rail, mobile sheet (keyboard + aria-current)
  Reveal.tsx         progressive reveal-on-scroll
  scene/             shapes.ts (procedural point sets), particleMaterial.ts (GLSL), ParticleField,
                     ExperienceCanvas (frame-capped ticker, context loss), PerfGovernor
src/app/             page.tsx (chapters), Showcase.tsx, projects/[slug]/, globals.css (design system)
src/content/site.ts  portfolio content: single source of truth
```

**Scroll orchestration** is a small custom controller rather than GSAP ScrollTrigger: the whole mapping is one function from `scrollY` to a float chapter position, so there is no timeline to keep in sync, no extra dependency, and reverse or fast scrolling is deterministic. Per-frame values live on plain fields and CSS variables; React only subscribes to the low-frequency active chapter and render mode.

**Rendering:** one canvas, one `Points` object whose vertex shader blends seven shape attributes by the chapter float with per-point staggering. Tiers (high/medium/low) set point count, pixel ratio and frame cap; a governor steps quality down from measured frame times and finally falls back to the static composition. Geometry and material are disposed on tier change and unmount; rendering pauses when the tab is hidden; WebGL context loss falls back to static.

**Fallbacks:** no WebGL, `prefers-reduced-motion`, context loss or sustained low frame rate all switch to a designed static composition (CSS light, rings and sun) that still changes with the chapter.

Diagnostics: `?scene=off` forces static, `?tier=low|medium|high` pins quality, `?perf=off` disables adaptive downgrades. `data-scene` and `data-scene-reason` on `<html>` show the current mode.

## Stack

Next.js 14 (App Router), React 18, TypeScript (strict), Three.js 0.160 with React Three Fiber 8, Tailwind CSS (reset only; the design system is `globals.css`), `next-view-transitions` for project transitions, Lucide icons. Fonts are self-hosted through Fontsource: Bricolage Grotesque (display), DM Sans (text), DM Mono (metadata). No animation library: motion is the controller plus CSS.

## Run locally

Node 24.x (the `engines` field); Node 22 also builds.

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run build && npm run start
```

Browser checks live in [`scripts/e2e`](scripts/e2e/README.md).

## Known limitations

- Visual quality was reviewed in a software-rendered headless Chromium only. Real-GPU, iOS Safari and Firefox behaviour has not been tested.
- Project statuses and copy come from the existing content file and have not been re-verified against live deployments.
- Lighthouse has not been run.
