# easyUS Tax — Sculptural 3D American Flag Theme & Motion Redesign

This plan replaces the hero's 3D globe with a bespoke, museum-grade **3D American Flag Ribbon & Star Crest** sculpture in React Three Fiber and standardizes the entire application onto the exact American flag color triad (**Old Glory Blue `#0A3161`**, **Old Glory Red `#B31942`**, and **Pure White `#FFFFFF`**) paired with executive fintech motion choreography.

---

### User Review & Critical Decisions

> [!IMPORTANT]
> Because you asked us to choose the strongest American-themed design without compromise, the architectural defaults below replace the globe completely and lock the palette strictly to exact flag colors. Please review and approve to begin implementation.

- **Hero 3D Centerpiece Replacement**: Replaces the rotating dotted globe with a **Sculptural 3D American Flag Ribbon & Star Crest** built from 13 physically-lit, vertex-waving satin-lacquer stripes, a beveled Old Glory Blue union frame, and instanced 3D faceted stars.
- **Exact Flag Color Discipline**: Eliminates off-brand bright pinks and murky near-black tones so every dark surface, highlight, stripe, and accent strictly uses `#0A3161` (Old Glory Blue), `#B31942` (Old Glory Red), `#FFFFFF` (Pure White), and `#F5F7FA` (Starlight Off-White).
- **Reduced-Motion Static Artwork**: Generates a matching 3D-style static sculptural flag centerpiece image for users with `prefers-reduced-motion: reduce` or disabled WebGL.

---

### 1. Overview & Core Concept

- **What It Does**: Presents **easyUS Tax** as an authoritative, modern US cross-border tax and expat advisory platform. The hero immediately anchors American institutional credibility through a kinetic 3D flag sculpture responding smoothly to cursor movement and scroll depth, followed by a conversion-focused flow covering corridors, specialized services, a 14-day filing timeline, verified metrics, fixed-fee pricing, client outcomes, FAQs, and a zero-SSN consultation intake form.
- **Target Audience / Persona**: US citizens living abroad (UK, UAE, Pakistan, India, Canada, Australia) and international founders operating US LLCs who demand trustworthy, modern fiduciary presentation over dated generic templates.
- **Key Value**: Transforms the first impression from a generic dark globe template into a distinctive, unmistakable American institutional fintech brand.

---

### 2. User Experience & Visual Design

- **Key User Flows**:
  1. **Immediate Fold Impression**: Visitors land on a full-bleed Old Glory Blue (`#0A3161`) hero where masked headline typography rises cleanly beside the live 3D waving flag ribbon sculpture.
  2. **Scroll-Driven Exploration**: A top tri-color progress bar tracks scroll depth while an adaptive navigation bar highlights the active section with a sliding crimson underline.
  3. **Plan Selection to Consultation**: Selecting any fixed-fee tier pre-fills the validated consultation form below, guiding users through a zero-SSN intake flow with prominent security notices.

- **Visual Identity & Theme**:
  - *Aesthetic Direction*: Executive Washington-meets-Wall-Street institutional fintech—architectural precision, generous whitespace on content sections, and purposeful patriotic geometry without cliché clipart.
  - *Color Palette & Mood*:
    - `--color-navy` (`#0A3161`): Primary brand authority canvas (Hero, Why Us, Featured Pricing Card, Final CTA).
    - `--color-red` (`#B31942`): High-intent accent (primary CTAs, active nav underline, animated stripe edges, timeline progress).
    - `--color-white` (`#FFFFFF`) & `--color-off-white` (`#F5F7FA`): Dominant reading surfaces (60% neutral balance) ensuring crisp WCAG AA+ contrast.
  - *Typography & Hierarchy*: **Playfair Display** (`clamp(2.25rem, 4vw, 3.5rem)` with balanced wrapping) for authoritative editorial headings paired with **Inter** (`15px–16px`, `tabular-nums` on all prices, indices, and counters) for high-legibility prose.
  - *Component Styling & Layout*: Full-width `max-w-6xl` container rhythm alternating Old Glory Blue anchor bands (`#0A3161`) with crisp white and off-white bento/timeline sections, subtle 1px hairline borders, and tri-color architectural pinstripe dividers.

- **Interactive Feedback & Motion**:
  - **Hero 3D Sculpture**: 13 separated 3D curved ribbon meshes alternating `#B31942` and `#FFFFFF`, driven by a smooth `onBeforeCompile` PBR vertex wave shader so real studio highlights glide across each fold, anchored by a beveled `#0A3161` union crest with inlaid + orbiting 3D extruded stars (`InstancedMesh`). Reacts to mouse pointer (`THREE.MathUtils.damp`) and scroll offset.
  - **UI Motion System**: Top scroll progress bar, sliding `layoutId` nav indicator, baseline-masked headline word reveal, continuous corridor marquee (pauses on hover), spring-lifted Bento service cards with crimson top-border draw and icon rotation, scroll-drawn 4-step timeline, count-up stat counters, pulsing featured pricing border, drag-enabled testimonial carousel with progress timer bar, and metallic-sheen magnetic CTA buttons.

---

### 3. Key Product Decisions & Trade-Offs

- **Decision 1: PBR `MeshPhysicalMaterial` + `onBeforeCompile` Waves vs. Flat `ShaderMaterial` Plane**
  - *Chosen Approach*: Use 13 distinct 3D ribbon geometries extended with `MeshPhysicalMaterial` clearcoat and `onBeforeCompile` GLSL vertex waves, alongside a beveled `#0A3161` union crest and `InstancedMesh` 3D stars.
  - *Why*: A single flat plane looks cheap and lacks depth; 13 physically separated ribbons cast and catch crisp studio specular highlights from procedural `<Lightformer>` panels, creating genuine luxury 3D depth.
  - *Alternatives Considered*: A single textured plane or rotating geometric shield (passed over as too flat or too abstract).

- **Decision 2: Strict Flag Color Normalization Across Dark & Light Surfaces**
  - *Chosen Approach*: Remove off-brand bright pinks and near-black shades, anchoring dark sections strictly in `#0A3161` (and deeper `#072448` only for subtle nested card contrast) while using pure `#FFFFFF` and `#B31942` for highlights and actions.
  - *Why*: Guarantees exact fidelity to the American flag palette while maintaining strict WCAG AA contrast ratios on every heading, caption, and button.
  - *Alternatives Considered*: Keeping near-black navy `#061830` and neon crimson `#FF5C7C` (rejected because it drifted from exact American flag colors).

---

### 4. Technical Architecture & Data Strategy *(Technical Reference)*

- **Architecture & Component Hierarchy**:

```text
┌─────────────────────────────────────────────────────────────────────────┐
│                              App Shell                                  │
│  [Lenis Smooth Scroll] ── [Media/Motion Preferences] ── [Scroll Bar]    │
└───────────────────────────────┬─────────────────────────────────────────┘
                                │
        ┌───────────────────────┼───────────────────────┐
        ▼                       ▼                       ▼
┌───────────────┐      ┌────────────────┐      ┌──────────────────┐
│ Adaptive Nav  │      │ Hero Showcase  │      │ Content Sections │
│ • 3-Zone Bar  │      │ • Masked Type  │      │ • Marquee Strip  │
│ • layoutId    │      │ • Magnetic CTA │      │ • Bento Services │
│   Active Bar  │      │ • Lazy 3D Flag │      │ • Scroll Timeline│
└───────────────┘      │   Ribbon Scene │      │ • Why Us & Stats │
                       │ • Static Image │      │ • Tiered Pricing │
                       │   Fallback     │      │ • Drag Carousel  │
                       └────────────────┘      │ • FAQ Accordion  │
                                               └────────┬─────────┘
                                                        │ Pre-fills Tier
                                                        ▼
                                               ┌──────────────────┐
                                               │ CTA & Intake Form│
                                               │ • Waving 3D Flag │
                                               │ • Zod + RHF Form │
                                               │ • Zero-SSN Guard │
                                               └──────────────────┘
```

- **Data Model & State**: Static structured domain arrays drive all corridors, 6 services, 4 process steps, 4 stat counters, 3 pricing tiers, testimonials, and FAQs. Client UI state tracks active navigation intersection, selected pricing tier (passed to the consultation form), active carousel slide with pause/drag state, open FAQ accordion item, and form validation/submission state.
- **Interactive Component & State Mapping**:
  - *Pricing Tier Selection* updates `selectedPlan` state and smoothly scrolls via Lenis to the consultation form, pre-populating the preferred tier input.
  - *3D Scene Lifecycle* lazy-loads the WebGL canvas inside `Suspense` and an error boundary, caps DPR at `[1, 1.5]`, reduces instanced star counts on mobile viewports, pre-allocates matrix helpers outside `useFrame`, disposes procedural geometries/materials on unmount, and swaps to the static generated image whenever `prefers-reduced-motion` is active.
  - *Consultation Intake Form* validates all inputs client-side with Zod (including regex rejection of accidental 9-digit SSN/ITIN patterns), displays the `"Never send sensitive documents by email"` warning and encryption trust indicators, and preserves full backend security integration comments.
