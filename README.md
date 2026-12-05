# easyUS Tax — Cross-Border US Tax Filing & Advisory

A production-quality, TypeScript-free React + Vite + Tailwind CSS landing page template for **easyUS Tax**, a US cross-border tax filing and expat CPA advisory firm built in a Swiss-editorial fiduciary aesthetic (**Navy `#0A3161`**, **Crimson `#B31942`**, **White `#FFFFFF`**, and **Off-White `#F5F7FA`**).

## Tech Stack

- **Framework**: React 19 + Vite (clean JSX)
- **Styling**: Tailwind CSS v4 with custom `@theme` editorial tokens (`#0A3161`, `#B31942`, `#FFFFFF`, `#F5F7FA`)
- **Typography**: Playfair Display (headings) & Inter (body)
- **Abstract 3D Hero**: React Three Fiber (`@react-three/fiber`) + `@react-three/drei` + Three.js (`MeshTransmissionMaterial` frosted glass coin, folded document, shield, ring & prism over custom GLSL simplex-noise ribbons)
- **Motion & Scroll Choreography**: GSAP (`gsap` + `ScrollTrigger`) + Lenis (`lenis`) + Framer Motion (`framer-motion`)
- **Form Validation**: React Hook Form (`react-hook-form`) + Zod (`zod`)
- **Icons**: Lucide React (`lucide-react`)

## Folder Structure

```text
src/
├── assets/images/           # Reduced-motion abstract glass sculpture static fallback
├── components/
│   ├── ConsultationForm.jsx # Validated intake form with zero-SSN guard & security checklist
│   ├── CustomCursor.jsx     # Desktop editorial dot + lerped ring ("View" / "Book" CTA badges)
│   ├── HeroAbstractScene.jsx# Lazy-loaded 3D frosted glass shapes + GLSL simplex ribbons (Hero only)
│   ├── MagneticButton.jsx   # Magnetic hover primary CTA button
│   ├── Navbar.jsx           # 3-zone sticky editorial navigation bar
│   ├── Preloader.jsx        # Sub-2s 0–100 counter & upward navy curtain reveal
│   └── ScrollProgressBar.jsx# Subtle top scroll progress bar
├── data/
│   └── taxData.js           # Services, process steps, stats, pricing tiers, testimonials, FAQ
├── hooks/
│   ├── useLenis.js          # Lenis smooth scroll wired to GSAP ScrollTrigger
│   └── useMediaPreferences.js # prefers-reduced-motion & mobile viewport listeners
├── sections/                # Hero, Marquee, TrustStrip, Services, HowItWorks (pinned), WhyUs, Pricing, Testimonials (horizontal pinned), FAQ, CTA + Form, SecondaryRouteView, Footer
├── App.jsx
├── index.css
└── main.jsx
```

## Setup & Development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server on port 3000:
   ```bash
   npm run dev
   ```

3. Build for production:
   ```bash
   npm run build
   ```

## Performance, Motion Restraint & Security Highlights

- **Hero-Only Code-Split 3D**: `HeroAbstractScene` is lazy-loaded via `React.lazy` and `Suspense`, capped at `dpr={[1, 1.5]}`, reduces mesh count on mobile (3 vs 5 shapes), detects software WebGL for safe physical-glass fallback, and renders a static editorial fallback image when `prefers-reduced-motion` is enabled.
- **Restrained Motion System**: Combines Lenis + GSAP `ScrollTrigger` (pinned 4-step scrollytelling, horizontal testimonial scroll, `data-speed` parallax, camera glide) with Framer Motion (`AnimatePresence` navy wipe route transitions, masked kinetic typography, `clip-path` reveals) while automatically disabling heavy effects on mobile and reduced-motion setups.
- **Sensitive Data Protection**: The public consultation form never asks for SSNs, ITINs, or passport numbers, enforces a Zod regex guard against accidental 9-digit tax ID entry, and displays `"Never send sensitive documents by email"`. See `src/components/ConsultationForm.jsx` for the complete backend hardening checklist (HTTPS, strict CORS allow-list, rate limiting, input sanitization, and server-only environment variables).
