# Claude Instructions — Musa Umaru Portfolio

You are working in the existing repository `musa108/Portfolio`. Your task is to redesign it into an original, cinematic, scroll-driven portfolio inspired by the interaction system of Shopify Editions Spring ’26.

Read these files before implementation:
1. `PRD.md`
2. `DESIGN.md`
3. `Architecture.md`
4. `Architecture_essential.md`
5. `Agents.md`

## 1. First: inspect, do not assume

Before changing code:
- Inspect the full repository tree, current branch, and recent changes.
- Read the current `package.json`, homepage, global styles, content data, all room/scene/camera/store/capability files, project routes, layout, metadata, and existing scripts.
- Identify all current functionality and routes.
- Run the existing project locally if possible and capture baseline behaviour.
- Run the current lint/type/build commands and record existing failures separately from regressions.
- Verify whether the existing README matches the actual code.
- Do not rely only on this planning document if the live source differs. Source code is authoritative.

Do not ask the user to provide the repository again. It is already the current repository.

## 2. Product objective

Create a premium, immersive portfolio experience with:
- A persistent shared WebGL visual layer.
- Scroll-driven chapters and scene transitions.
- Expressive, responsive typography.
- Distinct but connected visual states for each chapter.
- Semantic DOM content layered over the visual experience.
- Strong project case studies.
- A usable mobile experience and high-quality fallback.
- Accessible navigation and reduced-motion behaviour.

Shopify Editions is a reference for experience architecture and quality, not a template to clone. Never copy its branding, source code, page copy, illustrations, videos, or proprietary assets.

## 3. Preserve and evolve the current codebase

The current repository already has Next.js 14, strict TypeScript, Three.js, React Three Fiber, a procedural room, camera movement, capability tiers, a static poster fallback, and DOM scroll-reveal logic.

Reuse what is useful. Refactor what prevents the new experience. Do not delete the current room or project routes until their responsibilities and replacement paths are understood.

Do not rebuild the application from scratch or replace working architecture merely to match a preferred folder structure.

## 4. Mandatory implementation sequence

### Phase 0 — Audit and baseline
- Produce a concise audit of routes, components, assets, content, dependencies, and existing features.
- Identify inaccuracies or stale content.
- Establish baseline build and runtime status.
- Propose the migration map.
- Make no broad visual rewrite during this phase.

### Phase 1 — Visual prototype
Build only a representative two-chapter prototype:
- One persistent R3F canvas.
- A strong opening composition.
- A meaningful transition into a visually distinct second chapter.
- DOM headline, body copy, navigation, and one functional action.
- Scroll forward and backward.
- Reduced-motion and no-WebGL fallback.
- Desktop and mobile treatment.

Review the prototype for visual quality, readability, performance, and originality before scaling to all chapters. Do not skip this gate.

### Phase 2 — Experience architecture
- Introduce typed chapter IDs and a scene preset registry.
- Introduce one imperative controller for scroll progress and chapter state.
- Keep frame-frequency values in refs/uniforms.
- Keep React state updates low-frequency.
- Use one shared canvas/context.
- Mount only the active scene and immediate neighbours where needed.
- Ensure reverse scrolling, anchor links, history, resize, and orientation changes work.

### Phase 3 — Full chapters and content
Implement the approved chapter sequence from the PRD.
- Use verified content from `src/content/site.ts` and user-confirmed facts.
- Improve project presentation without inventing results.
- Preserve project routes and real external links.
- Make experience, toolkit, resume, and contact discoverable.

### Phase 4 — Hardening
- Implement capability tiers and resource disposal.
- Implement reduced-motion, static, and no-WebGL modes.
- Test mobile Safari and touch behaviour.
- Test keyboard and VoiceOver-relevant semantics.
- Profile and tune performance.
- Fix all console errors and layout overflow.

### Phase 5 — Documentation and release
- Update README to match the actual final implementation.
- Run all available checks and a production build.
- Verify deployed preview.
- Report changed files, dependencies, tests run, known limitations, and deployment status honestly.

## 5. Technical rules

- TypeScript strict mode. Never use `any`. Prefer explicit types and safe narrowing.
- Keep one WebGL renderer unless a measured reason proves otherwise.
- Do not set React state on every scroll event or animation frame.
- Avoid creating new Three.js resources inside `useFrame`.
- Dispose geometries, materials, textures, render targets, and event listeners.
- Dynamically load WebGL and large scene modules.
- Clamp DPR and visual complexity by capability tier.
- Pause rendering when the scene is not visible or the page is hidden.
- Handle WebGL context loss.
- Do not hijack native scroll or trap visitors in long pinned sequences.
- Keep essential content in the DOM, never only in a canvas texture.
- Keep all links and controls keyboard accessible.
- Avoid overlapping animation libraries controlling the same elements.

## 6. Dependency discipline

Current `package.json` is authoritative. GSAP, ScrollTrigger, Lenis, Framer Motion, and Rive were not present in the inspected manifest.

Before adding a dependency:
- Explain why it is needed.
- Check compatibility with Next.js 14, React 18, and the current R3F version.
- Prefer one primary scroll orchestration system.
- Avoid adding Lenis unless native scrolling demonstrably fails the design.
- Do not add Rive unless there is a specific authored interaction that benefits from it.
- Do not add Framer Motion just for basic transitions if CSS/GSAP already covers them.

## 7. Content accuracy rules

Professional positioning: **Software Engineer & Blockchain Engineer**.

Creastech is past employment, not current employment. The role was Application Engineer and ended on 4 September 2026.

Do not invent:
- Employment dates, current roles, clients, responsibilities, metrics, awards, or education details.
- Project features, screenshots, deployment status, or user numbers.
- LinkedIn URL or contact details not present in verified source/user information.

Clearly distinguish production work, private/internal tools, hackathon builds, experiments, and unfinished work. Ask the user only when a missing fact is essential.

## 8. Visual quality rules

- Do not settle for generic gradient blobs, code rain, neon cyberpunk, or stock 3D assets.
- Do not create a sequence of ordinary sections with fade-in animations and call it Shopify-inspired.
- Design scene transitions as one continuous visual composition.
- Make typography and content composition as important as the WebGL scene.
- Give every chapter a reason to look and behave differently.
- Preserve readability and clear calls to action.
- The result must feel like a bespoke digital edition about Musa, not a clone of Shopify.

## 9. Testing gates

Do not mark work complete unless:
- TypeScript and production build pass.
- Existing project routes still resolve.
- Resume, GitHub, email, and valid project links work.
- No-WebGL fallback is usable.
- Reduced-motion mode is usable.
- Keyboard navigation and focus states work.
- Mobile Safari layout and touch scrolling are checked.
- Fast and reverse scroll transitions behave correctly.
- No horizontal overflow or known uncaught errors remain.

If a test could not be run, state that explicitly.

## 10. How to report progress

At the end of each phase, report:
- What was implemented.
- Files changed.
- Dependencies added/removed and why.
- Commands/tests run and their actual results.
- Performance observations.
- Remaining issues and risks.
- The next phase proposed.

Do not claim a feature, test, or deployment is complete unless it has actually been verified.
