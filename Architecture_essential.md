# Essential Architecture Notes

This is the short, non-negotiable implementation reference. Read this before changing the portfolio.

## Current project facts

- Next.js 14.1.0 App Router, React 18, strict TypeScript 5.
- Three.js 0.160.1 and React Three Fiber 8.15.19 are already installed.
- Node.js 24.x.
- The current homepage is `src/app/page.tsx`.
- Portfolio data lives in `src/content/site.ts`.
- Current 3D experience lives under `src/room/`.
- Current scroll reveals/parallax live in `src/components/RoomMotion.tsx`.
- Current room has a procedural scene, camera, device tiers, reduced-motion detection, and static poster fallback.
- GSAP, Lenis, Framer Motion, and Rive are not in the current package manifest. Do not assume they exist.

## Core architecture

1. Keep one persistent WebGL canvas.
2. Keep all meaningful text, navigation, links, and controls in semantic DOM.
3. Map document scroll to a typed chapter/scene state.
4. Use one controller as the source of truth for scroll progress and active scene.
5. Send frame-frequency values through refs/uniforms, not React state updates.
6. Use data-driven scene presets for camera, palette, lighting, visual forms, and transition parameters.
7. Keep only active and adjacent scenes mounted when possible.
8. Dispose GPU resources, listeners, and animation contexts correctly.
9. Keep the static/DOM fallback fully usable.
10. Do not introduce multiple animation systems that compete for the same properties.

## Visual and interaction direction

- Primary reference: Shopify Editions Spring ’26.
- Recreate the principles: cinematic shared visual layer, chapter-driven scene changes, expressive type, rich depth, coherent transitions.
- Do not copy Shopify's brand assets, page copy, proprietary source, or exact compositions.
- Make the result recognisably Musa's own portfolio.
- Each chapter should change visual atmosphere and story while belonging to one visual world.
- The visitor must be able to scroll normally, navigate directly to chapters, reverse direction, and use the site with a keyboard or touch screen.

## Performance

- Dynamic-load WebGL after first paint.
- Clamp DPR and visual complexity by device capability.
- Pause rendering when offscreen or page-hidden.
- Handle context loss.
- Avoid large synchronous work and oversized textures.
- Profile before adding post-processing, fluid simulations, or framebuffer compositing.
- Mobile Safari is a first-class target.
- Reduced motion must produce a designed static experience, not a broken page.

## Content integrity

- Positioning: Software Engineer & Blockchain Engineer.
- Creastech is past employment; the role ended 4 September 2026. Do not label it current.
- Verify all project status, links, metrics, and responsibilities before publishing.
- Never invent metrics, screenshots, employers, or outcomes.
- Keep live, private/internal, hackathon, experimental, and unfinished work clearly distinguished.

## Required quality gates

- Prototype two distinct chapters before full implementation.
- TypeScript strict checks pass; do not use `any`.
- Production build passes.
- Existing project routes and resume link continue to work.
- Keyboard, reduced-motion, no-WebGL, mobile, and direct-link tests pass.
- No horizontal overflow or console errors in supported browsers.
- Update README after implementation, not before.
