# PROJECT: INTERACTIVE 3D COUTURE EXPERIENCE
## Technical Implementation Brief

**Project:** Premium Luxury Fashion Academy Website
**Feature:** Scroll-Driven Interactive 3D Corset
**Priority:** High
**Primary objective:** Transform an actual couture creation into an interactive 3D experience controlled by website scrolling.

## Current implementation status

- The viewer is integrated only in the hero on `/fr/masterclasses` and `/en/masterclasses`. The shared `PageHero` still uses its existing image on every other route.
- The project includes GSAP and GSAP `ScrollTrigger`, plus Three.js for future 3D work.
- `components/InteractiveCorsetViewer.tsx` uses the transparent front, side and back images in `public/3D-corset/`. Scrolling crossfades and compresses the images to suggest a full turn; the side image is mirrored on the return to front.
- These three raster views are not a continuous 3D model. The viewer respects reduced-motion preferences by holding the front view. A true continuous rotation requires a production model at `public/models/corset.glb`.
- `components/CorsetScene.tsx` contains an earlier Three.js prototype and is not mounted by the current image-based viewer.
- The pinned scroll story occupies 420 viewport heights on desktop and 300 on mobile.

---

# 1. PROJECT OBJECTIVE

Implement a photorealistic 3D representation of the corset shown in the reference video.

The 3D corset must be integrated into the website as an interactive visual element.

As the visitor scrolls down the page:
- The corset progressively rotates around its vertical axis.
- The front, side profiles and back become visible.
- The camera can progressively zoom in on construction details.
- The corset remains visually centered during the main animation.
- The animation must be synchronized with scroll position.

The experience should resemble a luxury fashion campaign, not a conventional e-commerce product viewer.

**Important:** This must be a real 3D model, not a flat image, GIF, video background or AI-generated sequence of unrelated images.

# 2. SOURCE MATERIAL AND REFERENCE

Use the supplied original video as the primary reference:

`Download (2).mp4`

Video specifications:
- Duration: approximately 17.8 seconds.
- Resolution: 576 × 1024.
- Orientation: Portrait.
- Frame rate: 30 FPS.
- Subject: Black couture corset displayed on a gold mannequin.

## Corset characteristics to reproduce

### Front
- Strapless structured corset.
- Sculpted bust cups.
- Deep central neckline.
- Black satin-like fabric.
- Vertical boning channels.
- Transparent mesh sections.
- Hourglass waist structure.
- Extended and slightly flared hip panels.
- Black piping around the edges.

### Back
- Structured corset back.
- Metallic eyelets.
- Crossed black lacing.
- Adjustable lace closure.
- Visible vertical construction lines.
- Transparent mesh panels.

### Materials
Create separate physically based materials for:
1. Black satin.
2. Transparent black mesh.
3. Boning channels.
4. Edge piping.
5. Metallic eyelets.
6. Lacing.

Do not simplify the construction into one smooth black surface.

The original garment's proportions, silhouette, construction and details must be preserved.

# 3. 3D MODEL CREATION

The first major task is producing a genuine 3D asset.

## Recommended software

- Blender: 3D modeling, retopology, UV mapping and optimization.
- CLO3D: Optional professional garment reconstruction and fabric simulation.
- Meshy: Optional AI-assisted initial geometry generation.

The final model must be manually inspected and corrected.

## Modeling requirements

Create:
- Accurate front construction.
- Accurate back construction.
- Side profiles.
- Individual mesh panels where necessary.
- Realistic fabric thickness.
- Structured boning.
- Separate transparent mesh regions.
- Correct corset silhouette.

The model must be complete, including the back.

Avoid using AI-generated geometry without inspection because it can distort the corset's proportions and construction.

## Required exports

Primary asset:

`corset.glb`

Additional files:
- `corset.blend` — editable Blender source.
- `corset_preview.png` — preview render.
- `corset_front.png` — front reference.
- `corset_back.png` — back reference.

The GLB must contain:
- Geometry.
- UV coordinates.
- Materials.
- Textures.
- Correct scale.
- Correct orientation.

# 4. WEBSITE TECHNOLOGY

First inspect the existing project and identify its framework, architecture and rendering setup.

Do not replace the existing stack unnecessarily.

Preferred implementation:

| Technology | Purpose |
|---|---|
| React | Component architecture, if already used |
| Three.js | 3D rendering |
| React Three Fiber | React integration for Three.js |
| Drei | GLB loading, camera and environment helpers |
| GSAP | Scroll-driven animation |
| ScrollTrigger | Synchronization between scrolling and animation |
| GLTFLoader | GLB asset loading |

If the project does not use React, use native Three.js with GSAP instead of introducing a new framework solely for this feature.

# 5. WEBSITE EXPERIENCE AND SCROLL ANIMATION

Create a dedicated section for the 3D corset.

Suggested component:

`InteractiveCorsetSection`

Suggested layout:

- Full-width section.
- Dark luxury background.
- Large central 3D corset.
- Minimal editorial typography.
- Smooth transitions.
- No unnecessary UI controls.

## Animation sequence

The animation must be controlled by scroll progress.

### STAGE 01 — INTRODUCTION
Scroll progress: 0%–15%

- Corset appears in the center.
- Front-facing orientation.
- Slightly distant camera.
- Smooth entrance animation.
- Elegant lighting reveals the silhouette.

Suggested headline:

"THE ART OF STRUCTURE"

Supporting text:

"Where craftsmanship meets sculptural design."

### STAGE 02 — FRONT VIEW
Scroll progress: 15%–30%

- Corset remains front-facing.
- Camera moves slightly closer.
- Highlight bust construction.
- Reveal vertical boning and mesh details.

### STAGE 03 — SIDE ROTATION
Scroll progress: 30%–50%

- Corset progressively rotates.
- Rotation reveals the left and right profiles.
- Camera remains focused on the garment.
- Preserve natural proportions.

### STAGE 04 — BACK VIEW
Scroll progress: 50%–75%

- Continue rotation until the back is visible.
- Reveal crossed lacing.
- Highlight metallic eyelets.
- Camera moves closer to the back construction.

### STAGE 05 — FINAL PRESENTATION
Scroll progress: 75%–90%

- Complete the rotation.
- Return toward the front-facing orientation.
- Slight camera pullback.
- Present the complete silhouette.

### STAGE 06 — EXIT
Scroll progress: 90%–100%

- Fade or transition the corset out.
- Release the sticky section.
- Continue into the next website section.

The scroll animation must be reversible: scrolling upward should reverse the animation naturally.

# 6. TECHNICAL ANIMATION IMPLEMENTATION

Use GSAP ScrollTrigger to synchronize the model rotation with the scroll position.

Conceptual implementation:

```javascript
gsap.to(corset.rotation, {
  y: Math.PI * 2,
  scrollTrigger: {
    trigger: sectionRef.current,
    start: "top top",
    end: "bottom bottom",
    scrub: 1,
  },
});
```

The example illustrates the rotation only. The final implementation must coordinate rotation, camera position, scale, lighting and opacity.

Use a sticky viewport during the main animation:

- Animation section height: approximately 400–600vh.
- 3D viewport: sticky, 100vh on desktop.
- ScrollTrigger scrub: approximately 0.8–1.5.
- Rotation: 360 degrees.
- No autoplay rotation independent of scrolling.

Use a timeline rather than independent animations wherever possible.

# 7. LIGHTING AND VISUAL QUALITY

The 3D presentation must communicate luxury craftsmanship.

Recommended lighting:

- Soft key light.
- Controlled fill light.
- Subtle rim light.
- Low-intensity ambient illumination.
- Optional reflective environment map.

Background:

- Deep black.
- Charcoal.
- Dark warm grey.

Avoid excessive bloom, exaggerated reflections and unrealistic metallic effects.

The corset must remain the visual focus.

Use physically based rendering with realistic roughness and metalness values.

# 8. WEBSITE DESIGN DIRECTION

Visual direction:

**Luxury Editorial / Haute Couture / Minimalist Fashion House**

Typography:
- Elegant serif for headings.
- Minimal sans-serif for supporting information.
- Large editorial headlines.
- Generous spacing.

Suggested content:

THE ART OF COUTURE

"Every silhouette tells a story. Every detail reflects craftsmanship."

Explore the construction of an original creation by the academy.

Do not overcrowd the section with text or buttons.

# 9. RESPONSIVE DESIGN

The implementation must support:

### Desktop
- Full-screen 3D presentation.
- Smooth scroll-controlled rotation.
- High-quality materials and lighting.

### Tablet
- Optimized rendering.
- Reduced texture resolution if necessary.
- Responsive camera framing.

### Mobile
- Portrait-oriented camera framing.
- Reduced polygon and texture complexity.
- Touch scrolling controls the animation.
- No horizontal overflow.
- No forced mouse interactions.

On low-performance mobile devices, provide an optimized fallback.

# 10. PERFORMANCE OPTIMIZATION

The feature must not compromise the website's loading speed.

Requirements:

- Use GLB with Draco compression where appropriate.
- Compress textures using KTX2/Basis when supported.
- Lazy-load the 3D model when approaching the section.
- Avoid loading the model before it is needed.
- Use requestAnimationFrame through the rendering engine.
- Avoid unnecessary React state updates on every frame.
- Limit device pixel ratio.
- Dispose of GPU resources when the component unmounts.
- Use a static image fallback while the model loads.

Suggested performance targets:

| Metric | Target |
|---|---|
| Initial page loading | No blocking 3D download |
| Model file | Preferably under 10 MB |
| Desktop frame rate | 60 FPS |
| Mobile frame rate | 30–60 FPS |
| Animation | Smooth and reversible |
| Layout shift | Minimal |

The model size is a target, not a reason to sacrifice the garment's visual fidelity.

# 11. ACCESSIBILITY AND FALLBACKS

Implement:

- Reduced-motion support using `prefers-reduced-motion`.
- Static poster image when WebGL is unavailable.
- Accessible descriptive text.
- No essential information communicated only through animation.
- Appropriate loading and error states.

When reduced motion is enabled, show a high-quality static presentation or a simple non-animated transition.

# 12. SUGGESTED PROJECT STRUCTURE

Adapt this structure to the existing repository:

```text
public/
  models/
    corset.glb
  textures/
  images/
    corset-poster.webp

src/
  components/
    InteractiveCorset/
      InteractiveCorsetSection.jsx
      CorsetCanvas.jsx
      CorsetModel.jsx
      CorsetLighting.jsx
      useCorsetScrollAnimation.js
      corset.css
```

Responsibilities:

- `InteractiveCorsetSection`: Section layout and scroll container.
- `CorsetCanvas`: Three.js canvas and rendering configuration.
- `CorsetModel`: Load and display the GLB.
- `CorsetLighting`: Environment and lighting.
- `useCorsetScrollAnimation`: GSAP timeline and ScrollTrigger integration.
- `corset.css`: Responsive styling and sticky behavior.

# 13. IMPLEMENTATION PHASES

## Phase 1 — Repository inspection

- Inspect the current project.
- Identify framework and existing design system.
- Identify routing and homepage structure.
- Check current dependencies.
- Determine where the experience should be integrated.

Do not modify unrelated components.

## Phase 2 — 3D asset preparation

- Extract reference frames from the original video.
- Reconstruct the corset in Blender or CLO3D.
- Create separate materials.
- Validate front, side and back views.
- Export and optimize GLB.
- Test the asset independently.

This phase must not be replaced with a static AI image.

## Phase 3 — 3D viewer

- Install or reuse the appropriate 3D dependencies.
- Create the Three.js scene.
- Load the GLB.
- Configure camera and lighting.
- Verify model scale and orientation.
- Test rendering on desktop and mobile.

## Phase 4 — Scroll animation

- Implement GSAP ScrollTrigger.
- Create a pinned section.
- Synchronize model rotation with scroll progress.
- Add camera transitions.
- Add entrance and exit animations.
- Ensure reverse scrolling works.

## Phase 5 — Luxury art direction

- Implement typography.
- Add editorial text.
- Refine background and lighting.
- Integrate the animation into the existing website.
- Maintain visual consistency with the academy's brand.

## Phase 6 — Testing and optimization

- Test Chrome, Firefox and Safari.
- Test desktop, tablet and mobile.
- Test reduced-motion behavior.
- Test low-performance devices.
- Optimize model and textures.
- Check loading behavior.
- Fix visual and performance issues.

# 14. ACCEPTANCE CRITERIA

The implementation is complete only when:

1. The corset is represented by an actual 3D model.
2. The model faithfully reproduces the supplied reference video.
3. The front, sides and back are correctly modeled.
4. The garment rotates smoothly as the visitor scrolls.
5. The rotation is reversible.
6. The camera and lighting preserve the luxury aesthetic.
7. The experience works on mobile and desktop.
8. The website remains responsive.
9. A fallback is available when WebGL is unavailable.
10. No unrelated website functionality is broken.

# 15. IMPORTANT DEVELOPMENT RULES

- Do not invent details of the original garment.
- Do not substitute the model with a generated photograph.
- Do not use a GIF as the main 3D implementation.
- Do not use a sequence of unrelated AI images to simulate rotation.
- Do not introduce unnecessary dependencies.
- Do not rewrite the entire website.
- Keep the 3D model independent of the website's content components.
- Keep animation parameters configurable.
- Document the asset replacement process so future academy creations can be integrated.

# FINAL DELIVERABLES

The development agent must deliver:

1. Functional scroll-driven 3D corset experience.
2. Optimized `corset.glb`.
3. Reusable React/Three.js components or equivalent for the existing framework.
4. GSAP scroll animation.
5. Responsive desktop and mobile experience.
6. Loading state and static fallback.
7. Documentation explaining how to replace the corset model with another garment.

**FINAL PRODUCT VISION**

The visitor should feel as if they are exploring an actual haute couture creation in a digital fashion exhibition.

The corset is not merely displayed: it is progressively revealed through movement, light, structure and craftsmanship.

The final experience must feel premium, immersive, elegant and technically polished.