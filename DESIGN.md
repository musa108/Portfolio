# Design Direction — Musa Umaru Portfolio

**Primary reference:** [Shopify Editions Spring ’26](https://www.shopify.com/editions/spring2026)  
**Technical case study:** [Engineering the Web Experience Behind Shopify’s Spring ’26 Edition](https://tympanus.net/codrops/2026/06/26/engineering-the-web-experience-behind-shopifys-spring-26-edition/)

## 1. What we are taking from the reference

The reference is a web experience, not merely a visual theme. Study and adapt these principles:

- A continuous, full-viewport visual layer that evolves as the visitor scrolls.
- Content and interaction remain in semantic DOM elements.
- WebGL supplies atmosphere, depth, particles, lighting, and transitions.
- Each content chapter maps to a configurable scene/preset.
- Camera, environment, visual density, and post-processing evolve together.
- Strong typography and clear editorial hierarchy coexist with cinematic visuals.
- Interactions are purposeful and content remains easy to read.
- Performance tiers and fallbacks are part of the design, not an afterthought.

Do not reproduce Shopify's exact assets, branding, page copy, proprietary implementation, or visual compositions one-for-one.

## 2. Musa's creative concept

**Working title:** THE MAKING OF THINGS  
**Descriptor:** An interactive edition by Musa Umaru.

The portfolio should feel like entering a visual world built from ideas, systems, experiments, and things shipped. It should have the confidence and production polish of a major product launch, but its subject is one engineer and the work behind him.

Avoid returning to a literal cosy bedroom as the main visual metaphor. The current room can remain as a source of reusable geometry, lighting, textures, camera utilities, and fallback patterns, but the new direction should be a more abstract, cinematic visual system.

## 3. Art direction principles

1. **Cinematic, not chaotic.** Every transition has a visual reason and a clear focal point.
2. **Expressive, not ornamental.** Large typography and scene composition should reinforce the message.
3. **Technical, but human.** Use visual metaphors for systems, connections, data, architecture, and making—not generic code rain.
4. **One world, multiple states.** Chapters feel different, but a shared visual grammar ties them together.
5. **Content first.** The WebGL scene is atmospheric; all essential information remains in HTML.
6. **Originality.** The result must look like Musa's portfolio, not a Shopify clone or a generic futuristic developer template.

## 4. Proposed chapter art direction

These are starting creative directions. Validate the actual visual transitions with a short prototype before committing to the full set.

| Chapter | Story | Visual behaviour | Content treatment |
|---|---|---|---|
| Opening | Identity and invitation | A bold central form/field resolves from particles or layered geometry; controlled camera reveal | Very large name, concise role, one strong statement, explore/work/resume actions |
| Engineer | The person behind the work | The visual field becomes more spacious and human; light and depth soften | Editorial text, short biography, location and principles |
| Method | How ideas become systems | Lines, nodes, modular structures, layered diagrams or flowing forms assemble | A short, legible build process with real engineering principles |
| Work | Things built and shipped | Visual environment becomes a gallery of large project canvases; transitions between project identities | Project case studies with real screenshots, role, stack, outcomes and links |
| Lab | Experiments and future interests | More exploratory forms, controlled motion, shifting structures | AI, blockchain, systems experiments and clearly labelled prototypes |
| Experience | Professional record | Visual noise reduces; composition becomes structured and legible | Verified experience, education, toolkit and resume |
| Closing | Contact and next chapter | The visual field resolves, opens, or gently disperses | Strong contact invitation, email, GitHub, resume |

The chapter palette and typography may shift, but maintain a coherent system through shared spacing, navigation, transition timing, and recurring visual motifs.

## 5. Typography

Do not lock in fonts solely because they are fashionable. Prototype a combination with:
- A distinctive display face for large chapter headlines.
- A highly readable sans-serif for paragraphs and navigation.
- A restrained mono face for metadata, indices, technical labels, and status.

The current site uses DM Sans, Playfair Display, DM Mono, and Caveat. Audit whether any of these remain useful. The new direction may require a more contemporary display face and a simpler supporting family. Self-host fonts where licensing permits and avoid render-blocking remote font imports.

Typography must be responsive with fluid sizing, sensible line lengths, and no clipped headlines at mobile widths.

## 6. Colour and materials

Do not decide the final palette from a single screenshot. Build a palette system with:
- A dominant base environment.
- A high-contrast text colour.
- One or two chapter accents.
- A restrained highlight colour for active navigation and interaction.
- Explicit accessible text/background pairings.

Chapter colour shifts should be meaningful and smooth. Avoid arbitrary rainbow gradients, excessive neon, and the generic cyberpunk look.

Use lighting, depth, transparency, particle density, and material response to make chapters feel different even when the palette remains related.

## 7. Motion language

### Scroll
- Scroll is the primary timeline.
- Scene changes should begin before the chapter boundary and settle after it, creating overlap rather than hard cuts.
- Motion should be reversible and deterministic when scrolling upward.
- Avoid pinning the entire site for long periods. If a pinned chapter is used, it must preserve user control and work on mobile.
- Use scrubbed animation for continuous transitions and short timed animation for discrete interface feedback.

### Pointer
- Pointer influence should be subtle, damped, and optional.
- Do not use custom cursor behaviour that makes the pointer harder to understand.
- Pointer effects must not compete with text or project interactions.

### Timing
- Prefer smooth acceleration/deceleration and layered timing.
- Avoid making every element animate at once.
- Use motion hierarchy: environment first, headline second, supporting copy and controls last.

### Reduced motion
Provide a designed reduced-motion mode, not merely a disabled animation stylesheet. Use static scene states and immediate or short opacity transitions while preserving all content and navigation.

## 8. Layout and interface

- Keep a minimal persistent wordmark and chapter navigation.
- Make resume and selected work easy to find.
- Use a clear progress indicator or chapter index.
- Use generous negative space and strong typographic scale.
- Project cards should have enough room for actual product imagery and readable context.
- Do not hide the main navigation behind an obscure interaction on desktop.
- On mobile, use a compact, accessible menu with large touch targets.

## 9. WebGL composition

The visual canvas should be a shared layer behind or between DOM content layers. Keep essential text and controls outside the canvas.

Potential visual techniques:
- Point clouds derived from original procedural geometry or properly licensed assets.
- Custom GLSL shaders for displacement, blending, light, and transitions.
- Volumetric-looking light using performant approximations.
- Layered depth and parallax with bounded movement.
- Scene presets that describe camera, palette, lighting, visual assets, and transition parameters.
- Optional Rive or pre-rendered video for authored motion only when there is a clear benefit and browser fallback.

Do not add complex fluid simulation, multiple render targets, or expensive post-processing without profiling and a clear visual need. Build a compelling first prototype with the smallest viable rendering system.

## 10. Asset direction

Use original procedural geometry, custom illustrations, and verified project screenshots. Create or commission original visual assets if a chapter needs a distinctive hero element. Keep source assets organised and optimise formats/sizes.

Never use:
- Shopify's page images or videos as portfolio assets.
- Unlicensed third-party 3D models.
- Fake screenshots that look like actual deployed project interfaces.
- Random stock imagery as a substitute for art direction.

## 11. Prototype gate

Before building every chapter, create one representative prototype containing:
1. A full-screen WebGL scene.
2. A large DOM headline and supporting copy.
3. A scroll-driven scene transformation.
4. A transition into a second distinct scene.
5. One interactive element.
6. A reduced-motion/static fallback.
7. A mobile quality profile.

Review it at desktop and mobile sizes. Only proceed when the experience feels coherent, readable, and performant.

## 12. Reference notes

The Codrops technical case study describes Shopify's Spring ’26 approach as a shared WebGL rendering system with DOM-managed content and interactions, chapter scene presets, offscreen rendering/compositing, performance tiers, and scroll values kept out of React render cycles.

Treat the article as an architectural learning reference, not a requirement to reproduce every technique. The portfolio is smaller in scope; use the simplest architecture that achieves the intended result.

## 13. Design review checklist

- [ ] Does the first screen immediately communicate Musa's identity?
- [ ] Does the visual system feel continuous across chapters?
- [ ] Does each chapter have a distinct narrative and visual state?
- [ ] Are the typography and project content readable over every scene?
- [ ] Is the visual language original rather than a Shopify clone?
- [ ] Does motion reinforce the story?
- [ ] Does the experience work with reduced motion?
- [ ] Does mobile feel intentionally designed rather than merely simplified?
- [ ] Are all project visuals real and accurately labelled?
- [ ] Is the experience compelling without relying on expensive effects?