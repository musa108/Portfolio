# Agent Responsibilities — Portfolio Redesign

Use agents only when they can work on isolated tasks with explicit file ownership. The lead agent owns integration and architectural consistency. Do not allow parallel agents to edit the same files.

## Lead / Architect

**Owns:** overall plan, architecture decisions, integration, review, and release readiness.

Responsibilities:
- Inspect the full repository before editing.
- Read `PRD.md`, `DESIGN.md`, `Architecture.md`, `Architecture_essential.md`, and `Claude.md`.
- Confirm the baseline build and record existing routes/features.
- Define shared types and file ownership before delegation.
- Approve the two-chapter prototype before full implementation.
- Resolve conflicting implementation decisions.
- Review all diffs and verify no unsupported claims or accidental regressions.
- Coordinate test, performance, and README updates.

## Design / Creative Engineering

**Owns:** `DESIGN.md` and visual prototype assets/specification. Do not modify production components unless explicitly assigned.

Responsibilities:
- Translate the Shopify Editions reference into an original Musa-specific visual system.
- Define chapter visual states, palette, typography roles, composition, and transition intent.
- Create a prototype for two chapters.
- Ensure the scene and DOM content are composed together.
- Check visual hierarchy at desktop, tablet, and mobile sizes.
- Avoid copied Shopify assets or generic template aesthetics.

Deliverables:
- Updated design decisions and prototype notes.
- Scene preset values and asset requirements.
- A clear reduced-motion/static visual direction.

## Experience / Scroll Engineering

**Owns:** chapter controller, scroll mapping, chapter registry, and related tests.

Responsibilities:
- Define typed chapter IDs and scroll progress mapping.
- Ensure reverse scroll and fast scroll behave deterministically.
- Avoid React renders on every scroll tick.
- Integrate anchor navigation and browser history.
- Handle resize, orientation change, reduced motion, and cleanup.
- Coordinate with the rendering engineer through documented interfaces.

## WebGL / R3F Engineering

**Owns:** shared canvas, scene host, scene presets, shaders/materials, and GPU resource lifecycle.

Responsibilities:
- Reuse the existing R3F foundation where appropriate.
- Build the simplest viable scene-transition system first.
- Keep one canvas/context.
- Avoid mounting all scenes at once.
- Dispose GPU resources correctly.
- Implement capability tiers, context-loss fallback, and visibility pausing.
- Profile before introducing render-target pools, fluid simulation, or complex post-processing.
- Ensure the visual layer never owns essential content.

## Frontend / Content Engineering

**Owns:** DOM chapter components, navigation, project case-study presentation, responsive layout, and content migration.

Responsibilities:
- Preserve semantic HTML and accessible navigation.
- Reuse and improve `src/content/site.ts` data rather than duplicating content.
- Preserve existing project routes and valid links.
- Use verified project details only.
- Ensure resume and contact actions remain visible and functional.
- Build mobile layouts intentionally.

## QA / Accessibility / Performance

**Owns:** test plans, browser verification, performance review, accessibility audit, and bug reports.

Responsibilities:
- Test desktop and mobile Safari, Chrome, Firefox, and Edge where available.
- Test WebGL disabled/context lost, reduced motion, low-tier rendering, keyboard navigation, direct chapter links, fast/reverse scrolling, and resize.
- Check focus order, contrast, heading structure, skip link, alt text, and touch targets.
- Run TypeScript checks and production build.
- Profile CPU/GPU and inspect resource disposal.
- Report reproducible steps and severity; do not silently patch architectural decisions.

## Documentation / Release

**Owns:** README, implementation notes, and release checklist after the redesign is complete.

Responsibilities:
- Keep README accurate to actual dependencies, scripts, architecture, and features.
- Do not claim Framer Motion, GSAP, Lenis, or Rive is used unless present and actually used.
- Document local setup and environment requirements.
- Confirm production URL and resume link.
- Record known limitations honestly.

## Collaboration rules

1. Lead agent assigns exact file ownership before delegation.
2. Shared types and interfaces are agreed before parallel implementation.
3. Agents must report changed files, decisions, tests, and unresolved risks.
4. Do not fabricate completed tests or claim browser coverage that was not performed.
5. No broad rewrites without an approved migration plan.
6. Keep commits small and reviewable.
