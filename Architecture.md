# Portfolio Experience Architecture

## 1. Current repository baseline

This document is based on the existing `master` branch at the time of planning.

### Confirmed stack
- Next.js 14.1.0, App Router
- React 18
- TypeScript 5 with `strict: true` and `noEmit: true`
- Three.js 0.160.1
- React Three Fiber 8.15.19
- Tailwind CSS 3
- next-view-transitions
- Lucide React
- Node.js 24.x

### Important current files
- `src/app/page.tsx` — current homepage and chapter/content composition.
- `src/content/site.ts` — project, role, note, artifact, and link data.
- `src/room/RoomExperience.tsx` — client-only room experience orchestration.
- `src/room/canvas/RoomCanvas.tsx` — R3F Canvas, device tier, font readiness, visibility and WebGL lifecycle.
- `src/room/canvas/RoomScene.tsx` — current procedural room composition.
- `src/room/canvas/RoomCamera.tsx` — constrained camera and user input.
- `src/room/store.ts` — small external store with imperative bridge.
- `src/room/config.ts` — camera poses and rendering tiers.
- `src/room/capabilities.ts` — WebGL, reduced-motion and device capability checks.
- `src/components/RoomMotion.tsx` — current IntersectionObserver reveal, process-step state, scroll progress and parallax.
- `src/room/room.css` — room UI and visual styling.
- `src/app/globals.css` — global theme and layout styles.

### Existing strengths to preserve
- WebGL is dynamically imported with SSR disabled.
- There is a static poster fallback.
- Reduced-motion preference is detected.
- Rendering quality tiers already exist.
- The canvas stops rendering when out of view.
- A small external store avoids React renders for every animation frame.
- The room is procedurally composed, making individual objects replaceable.
- The site already has project-story routes and centralised content data.

### Existing gaps relative to the target
- Current 3D scene is one explorable room, not a scroll-mapped chapter scene system.
- Current scroll motion is primarily DOM reveal/parallax, not a shared cinematic WebGL timeline.
- No dedicated scene preset contract exists for multiple visual chapters.
- No shared scene-transition/compositor architecture has been verified.
- Existing design and typography are warm/editorial, not yet aligned with the requested Editions-inspired experience.
- Current `package.json` does not include GSAP, Lenis, Framer Motion, or Rive. Do not assume they are installed. The README's current mention of Framer Motion should be corrected unless the dependency is intentionally added later.

## 2. Architectural goals

- One shared visual rendering system.
- Semantic DOM content and navigation remain independent from WebGL.
- A chapter controller maps scroll progress to scene state.
- Scene presets are data-driven and designer-tunable.
- High-frequency scroll/render values do not cause React re-render loops.
- Scenes/resources are mounted and disposed deliberately.
- Static and reduced-motion experiences are first-class.
- Reuse the current R3F foundation where it helps; retire or refactor the single-room assumptions where necessary.

## 3. Proposed high-level structure

Names are proposed; adapt to repository conventions after inspecting all existing files.

```text
src/
  app/
    page.tsx
    globals.css
  experience/
    ExperienceRoot.tsx
    ExperienceController.ts
    ExperienceStore.ts
    chapterRegistry.ts
    chapters/
      OpeningChapter.tsx
      EngineerChapter.tsx
      MethodChapter.tsx
      WorkChapter.tsx
      LabChapter.tsx
      ExperienceChapter.tsx
      ClosingChapter.tsx
    scroll/
      useExperienceScroll.ts
      scrollConfig.ts
    scene/
      ExperienceCanvas.tsx
      SceneHost.tsx
      SceneTransition.tsx
      SceneCompositor.tsx
      ScenePreset.ts
      scenes/
      shaders/
      materials/
      assets/
    ui/
      ChapterNavigation.tsx
      ChapterProgress.tsx
      ExperienceContent.tsx
      SkipLink.tsx
  content/
    site.ts
    chapters.ts
    projects.ts
  components/
  lib/
```

Do not move every current file just to match this diagram. First decide which existing paths can remain and document any migration. Avoid duplicate implementations of the same responsibilities.

## 4. Runtime flow

```text
Native document scroll
        |
        v
Chapter sections / ScrollTrigger
        |
        v
Imperative experience controller
        |
        +----> DOM chapter state (low-frequency updates only)
        |
        v
Shared progress refs / uniforms
        |
        v
Persistent R3F Canvas
        |
        v
Active scene + neighbour scene(s)
        |
        v
Render targets / transition pass (only if justified)
        |
        v
Final WebGL background layer

Semantic DOM content remains on top and owns all text, links, buttons and forms.
```

### Key rule
Scroll progress, pointer position, transition progress, and other frame-frequency values must be stored in refs or an imperative controller and consumed by the render loop. Do not call React state setters on every scroll event or inside `useFrame`.

React state is appropriate for low-frequency interface state such as the active chapter label, menu open/closed, or a selected project panel.

## 5. Chapter and scene preset contract

Define a strongly typed, serialisable scene preset. It should include only values needed by the renderer and visual system. Example shape:

```ts
type ChapterId =
  | "opening"
  | "engineer"
  | "method"
  | "work"
  | "lab"
  | "experience"
  | "closing";

type ScenePreset = {
  id: ChapterId;
  palette: {
    background: string;
    primary: string;
    secondary: string;
    accent: string;
  };
  camera: {
    position: [number, number, number];
    target: [number, number, number];
    fov: number;
  };
  environment: {
    visual: "particles" | "forms" | "network" | "gallery" | "field";
    density: number;
    scale: number;
    lightIntensity: number;
  };
  transition: {
    enter: "dissolve" | "morph" | "depth" | "reveal";
    duration: number;
    overlap: number;
  };
};
```

This is illustrative, not a mandate to implement unused fields. Keep types narrow and avoid arbitrary string bags. All numeric values need documented ranges and safe defaults.

## 6. Scroll orchestration

- Use native document scrolling.
- If GSAP ScrollTrigger is selected, use it to map section progress and coordinate timelines; do not let it become a second source of truth.
- Consider Lenis only if it materially improves the experience and can be integrated without fighting native scroll, anchors, history, or accessibility.
- Keep one controller responsible for scroll progress and chapter resolution.
- Use a small hysteresis/threshold strategy to prevent active chapter flicker at boundaries.
- Scrub scene values continuously; use discrete chapter state only for UI labels and non-continuous actions.
- Ensure reverse scrolling returns the scene to the correct prior state.
- Avoid a long, global pinned section that makes the whole page feel trapped.
- Handle direct anchor navigation, browser history, resize, orientation change, and reduced motion.

## 7. Rendering strategy

### Phase 1: simplest viable renderer
Start with one R3F Canvas and one scene host. Use procedural geometry and a small number of custom shader materials. Transition via interpolation between scene parameters and objects.

### Phase 2: offscreen compositing, if justified
Only introduce render targets/framebuffer pooling and a GLSL compositor if a prototype proves that simpler scene interpolation cannot achieve the required visual result. Document memory cost and lifecycle.

### Scene residency
- Keep the active scene and at most the immediate previous/next scene alive where transition overlap requires it.
- Reuse shared geometries/materials where safe.
- Dispose unique resources on scene eviction.
- Do not instantiate all chapter scenes at once.
- Avoid multiple WebGL contexts.

### Visibility
- Pause or reduce frame rendering when the canvas is outside the viewport.
- Avoid continuous rendering for static/reduced-motion scenes unless interaction requires it.
- Respond to page visibility changes.
- Recover gracefully from WebGL context loss.

## 8. Quality tiers

Use explicit capability tiers, reusing and extending `src/room/config.ts` and `src/room/capabilities.ts` where sensible.

- **Tier 0 — DOM/static:** no WebGL, context loss, blocked GPU, or user-selected reduced capability.
- **Tier 1 — Mobile/light:** low DPR, low particle count, no expensive post-processing, small assets.
- **Tier 2 — Balanced:** moderate DPR and scene complexity, limited effects.
- **Tier 3 — Desktop/high:** richer particles, lighting and optional compositing, still bounded by measured performance.

Do not equate device type with capability alone. Use hardware hints as an initial guess and runtime frame-time feedback to downgrade. Do not aggressively upgrade and oscillate.

## 9. DOM and accessibility architecture

- All content is semantic HTML.
- Canvas is decorative and marked `aria-hidden` when it contains no unique information.
- Project cards, chapter navigation, controls, and contact links are normal DOM elements.
- Keep focus order logical.
- Provide skip-to-content and visible focus.
- Reduced-motion mode should bypass scroll-linked camera movement and use static scene states.
- If WebGL fails, the DOM layout still looks designed and complete.
- Do not render essential headings as canvas textures.

## 10. Asset pipeline

- Use local, optimised images and 3D assets.
- Record origin, licence, dimensions, and intended use for every third-party asset.
- Prefer procedural geometry and original shaders for the shared atmosphere.
- Lazy-load chapter-specific images and videos.
- Avoid large textures in mobile tiers.
- Precompute expensive visual data when runtime computation adds no value.
- Keep all visual assets outside the core JS bundle where practical.

## 11. Dependencies

Current dependencies are recorded in section 1. Proposed additions must be justified and installed only when implementation begins.

Potential choices:
- GSAP + ScrollTrigger: strong candidate for deterministic scroll timelines.
- Lenis: optional; use only after testing native scrolling and accessibility.
- Rive: optional for authored, interactive vector animation.
- Framer Motion: not currently installed; not required if GSAP/CSS handles the interface motion.

Do not add all of these by default. Avoid overlapping animation libraries with competing control of the same elements.

## 12. Testing strategy

- Unit-test pure chapter resolution and interpolation utilities.
- Test scene preset validation and boundary conditions.
- Browser-test direct links, reverse scroll, fast scroll, resize, reduced motion, and no-WebGL mode.
- Inspect WebGL memory/resource cleanup.
- Run TypeScript checks and production build.
- Test Safari iOS and macOS, Chrome, Firefox, and Edge.
- Use Lighthouse and browser performance profiling on the deployed build.

## 13. Migration plan

1. Audit complete source tree and all current route dependencies.
2. Capture a baseline build and current screenshots.
3. Build the representative two-chapter prototype.
4. Decide which room components can be reused, repurposed, or retired.
5. Implement the chapter registry and shared controller.
6. Implement scene transitions and content composition.
7. Migrate project stories and other content without losing routes.
8. Implement fallbacks and responsive tiers.
9. Validate accessibility and performance.
10. Update README only after the implemented architecture and dependencies are known.

## 14. Risks and mitigations

| Risk | Mitigation |
|---|---|
| GPU memory pressure | Scene residency window, resource disposal, tiered assets |
| Scroll and animation desynchronisation | One controller, refs/uniforms, deterministic progress mapping |
| Mobile Safari instability | Low tier, small textures, static fallback, real-device testing |
| Excessive bundle size | Dynamic imports, lazy assets, dependency restraint |
| Unreadable content over visuals | DOM content layers, contrast overlays, scene composition rules |
| Existing features regress | Baseline audit, route inventory, staged migration |
| Overengineering | Prototype gate; add compositor/fluid simulation only when necessary |
| Incorrect portfolio claims | Verify content against site data and user-confirmed facts |

## 15. Architecture decision record

**Decision:** Begin with one persistent R3F canvas, a typed chapter preset registry, and an imperative scroll/scene controller.

**Reason:** It captures the central experience pattern while keeping the system smaller than Shopify's production rendering pipeline.

**Deferred:** Multi-framebuffer compositing, shared fluid simulation, Rive, Lenis, and advanced volumetric effects. Revisit only after a prototype and profiling demonstrate the need.