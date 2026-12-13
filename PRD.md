# Portfolio Redesign — Product Requirements Document

**Project:** Musa Umaru Portfolio  
**Repository:** https://github.com/musa108/Portfolio  
**Production URL:** https://zaheerdev.vercel.app  
**Status:** Planning / implementation brief  
**Primary experience reference:** Shopify Editions Spring ’26 — https://www.shopify.com/editions/spring2026

## 1. Product vision

Transform the existing portfolio into a cinematic, scroll-driven digital experience inspired by the interaction design and technical ambition of Shopify Editions Spring ’26.

The goal is not to copy Shopify's branding, copy, product imagery, proprietary assets, or source code. The goal is to learn from the experience: a continuous visual system, a shared WebGL atmosphere, chapter-based scroll storytelling, deliberate transitions, expressive typography, and readable DOM content layered over the visuals.

The result should feel like an original interactive edition about Musa Umaru: a software engineer and blockchain engineer who builds useful software, explores AI and emerging technology, and cares about how systems work for real people.

**Core experience statement:** One continuous visual journey. Each scroll chapter changes the environment, visual language, typography, and story while remaining part of the same coherent experience.

## 2. Goals

1. Deliver a distinctive, high-quality portfolio that feels art-directed rather than template-based.
2. Make scrolling an intentional visual journey, not a sequence of generic fade-ins.
3. Use one coordinated visual rendering system for atmosphere and scene transitions.
4. Make the visitor understand who Musa is, what he builds, how he thinks, and how to contact or hire him.
5. Present projects as compelling case studies with real context, responsibilities, technical decisions, and outcomes.
6. Retain a conventional, accessible content layer that works without WebGL.
7. Perform reliably on mobile Safari and mid-range devices, not only high-end desktops.
8. Preserve useful parts of the existing repository rather than rebuilding blindly.
9. Keep all professional claims accurate, verifiable, and consistent with the current source content and confirmed user facts.

## 3. Non-goals

- Pixel-perfect reproduction of Shopify's page.
- Reuse of Shopify trademarks, illustrations, images, videos, fonts, shaders, or proprietary code.
- A full-screen 3D game or free-roam environment.
- Animation that makes reading, navigation, or accessibility harder.
- Fabricated project metrics, client names, responsibilities, awards, or employment dates.
- Adding a backend or CMS unless a concrete requirement emerges.
- Adding dependencies simply because they appear in the reference implementation.

## 4. Target visitors and primary tasks

### Recruiters and engineering managers
- Understand Musa's engineering profile within the first screen.
- Find selected projects, professional experience, technical strengths, and resume quickly.
- Verify project links and contact details.

### Engineering peers and potential collaborators
- Explore how Musa approaches problems and makes technical decisions.
- Inspect project case studies and source repositories.
- Understand interests in AI, blockchain, systems, and product engineering.

### General visitors
- Enjoy an immersive experience without needing instructions or a powerful computer.
- Navigate directly to meaningful chapters and leave with a clear understanding of the person behind the work.

## 5. Information architecture

Use a single long-form experience with these proposed chapters. Final chapter count and copy can be tuned during art direction.

1. **Opening / The Edition** — A cinematic introduction, name, role, short positioning statement, location, and clear paths to explore work or view the resume.
2. **The Engineer** — A concise personal and professional introduction; engineering approach and the types of problems Musa likes to solve.
3. **How I Build** — A visual explanation of the process: understand the problem, model the system, build and validate, ship and learn.
4. **Selected Work** — High-quality project case studies, each with the problem, role, solution, stack, evidence/outcomes, and links where available.
5. **Experiments / The Lab** — AI, blockchain, systems experiments, hackathon builds, and work-in-progress clearly labelled by status.
6. **Experience & Toolkit** — Verified work history, education where appropriate, technical capabilities, and downloadable resume.
7. **Closing / Contact** — A memorable final scene, email, GitHub, LinkedIn only if a valid URL is supplied, and resume link.

The top-level navigation should provide direct chapter access. It must remain understandable and usable on touch devices and with a keyboard.

## 6. Content requirements

### Professional positioning
Use: **Software Engineer & Blockchain Engineer**.

Do not describe Creastech as a current employer. The confirmed role ended on 4 September 2026. Show it in past tense and use the verified title **Application Engineer**.

### Project content
The existing source of truth is `src/content/site.ts`. Audit it before changing copy. Existing projects include Olubadan of Ibadan, XPay, Leave Management System, Agent Town, Orkestra, LinkStore, and Rewind. Other projects may be added only after verifying their current status and details with Musa.

Preserve the distinction between:
- Live production work
- Internal/private systems
- Hackathon submissions
- Experiments and prototypes
- Unfinished work

Do not imply that a project is live, commercially adopted, or independently authored beyond what its verified content supports.

### Case study structure
Each featured case study should answer:
- What problem or need existed?
- What was Musa's role?
- What was built?
- What were the important technical choices?
- What is the verified outcome?
- Where can a visitor explore it further?

Use real screenshots, product visuals, or original generated assets. Never invent screenshots or present conceptual mockups as actual product UI.

## 7. Experience and interaction requirements

### Scroll-driven storytelling
- Scroll progress maps to chapter progress and scene transitions.
- Visual transitions should feel continuous, not like unrelated full-screen slides.
- Each chapter can change environment, lighting, palette, depth, point-cloud form, camera framing, and typography treatment.
- Use a clear active chapter state and a persistent progress/navigation affordance.
- Transitions must remain stable when users scroll quickly, reverse direction, use anchor links, resize the viewport, or reload at a hash/deep link.

### Pointer and touch interaction
- Desktop pointer movement may subtly influence the visual field.
- Any pointer-driven effect must be decorative and must not block links or text selection.
- Touch interaction must not hijack native vertical scrolling.
- Do not require dragging or hovering to discover essential information.

### Navigation
- Provide a clear skip-to-content link.
- Provide chapter navigation and a visible way to access projects/resume/contact.
- Anchor navigation must work with keyboard, browser history, and direct links.
- The experience must not trap focus or prevent normal browser controls.

### Motion
- Use motion to communicate transitions and hierarchy.
- Avoid excessive perpetual animation, motion sickness triggers, rapid flashing, and needless parallax.
- Respect `prefers-reduced-motion`; provide a calm, fully usable non-cinematic mode.
- Ensure content is visible if JavaScript or WebGL fails.

## 8. Visual direction

Use Shopify Editions Spring ’26 as the primary interaction and visual-systems reference:
- Large, confident typography.
- Cinematic visual composition.
- A persistent, shared visual layer.
- Chapter-specific scene presets.
- Rich depth, atmospheric light, particles, and transitions.
- Clear, editorial content hierarchy.

Create an original Musa-specific art direction. Do not copy Shopify's palette or assets mechanically. The exact palette, typefaces, visual metaphors, and scene treatments should be selected in `DESIGN.md` and validated through a representative prototype before the entire page is built.

The visual language must support the content rather than obscure it. Keep readable contrast and strong type scale across all chapters.

## 9. Responsive requirements

### Desktop
- Full visual quality where hardware allows.
- Layered WebGL scene and DOM content.
- Richer particle density and compositing only when the device tier supports it.

### Tablet
- Reduced scene complexity and texture sizes.
- Preserve chapter choreography and content hierarchy.
- Ensure navigation remains touch-friendly.

### Mobile
- Mobile-first content layout.
- Lower DPR and simplified effects.
- Avoid excessive framebuffer allocations and large textures.
- Prefer baked visual assets or simpler shader variants when needed.
- No horizontal overflow.
- No scroll hijacking.
- Essential content and project navigation must work even if WebGL is disabled.

## 10. Performance and reliability requirements

- Keep the initial HTML/content useful before WebGL has loaded.
- Load the 3D runtime after first paint and only when appropriate.
- Use one persistent renderer/canvas unless a measured technical reason requires otherwise.
- Keep only the active scene and immediate neighbours alive where practical.
- Dispose geometries, materials, render targets, textures, and listeners correctly.
- Avoid React state updates on every scroll tick or animation frame.
- Clamp DPR and use device-aware quality tiers.
- Detect WebGL failure/context loss and recover to a static or simplified presentation.
- Pause or reduce rendering when the visual layer is not visible.
- Avoid loading large visual assets before they are needed.
- Test production build, not only the development server.

### Initial quality targets
Treat these as engineering targets to measure, not promises:
- Lighthouse Performance: aim for 85+ on mobile and 90+ on desktop after visual assets are final.
- No uncaught runtime errors in supported browsers.
- No horizontal overflow at common viewport widths.
- Main content readable and navigable with WebGL disabled.
- Aim for stable 50–60 FPS on supported desktop hardware; mobile quality must degrade gracefully rather than stutter.
- Avoid blocking the main thread with large synchronous scene construction.

## 11. Accessibility requirements

- Semantic HTML for all content and controls.
- Keyboard-accessible chapter navigation, project links, and controls.
- Visible focus indicators.
- Appropriate heading hierarchy.
- Descriptive alt text for meaningful images; empty alt for decorative imagery.
- Adequate text contrast in every chapter palette.
- Respect reduced-motion preferences and avoid scroll-dependent content availability.
- Do not encode essential text only in WebGL textures.
- Provide a skip link and a static/DOM fallback.
- Test with keyboard-only navigation and VoiceOver on iOS/macOS where available.

## 12. Browser support and testing

Prioritise:
- Current Safari on iOS and macOS.
- Current Chrome on desktop and Android.
- Current Firefox and Edge desktop.

Test:
- Initial load and WebGL fallback.
- Reduced motion.
- Direct chapter links and browser back/forward.
- Fast scroll, reverse scroll, and resize during transitions.
- Touch scrolling and orientation changes.
- WebGL context loss.
- Low-quality device tier.
- Project links, resume, email, and navigation.
- Production build and deployed Vercel preview.

## 13. Success criteria

The redesign is ready when:
- The first screen clearly communicates Musa's identity and value.
- The visitor experiences coherent, meaningful visual transitions between chapters.
- The site feels like one continuous art-directed experience.
- Project details are accurate and easy to inspect.
- Recruiters can reach the resume and contact information quickly.
- The experience remains usable on mobile and with WebGL/reduced motion disabled.
- No existing useful project route or feature is accidentally broken.
- The production build passes and the deployed version is tested.

## 14. Delivery phases

1. Repository audit and baseline verification.
2. Visual direction and one representative scene prototype.
3. Experience controller and shared rendering architecture.
4. Chapter content and scene presets.
5. Project storytelling and responsive layouts.
6. Accessibility, performance, and browser hardening.
7. Content verification, README update, production build, and deployment validation.

Do not start a broad implementation until the audit and prototype have been reviewed.