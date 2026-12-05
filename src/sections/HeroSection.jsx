import React, { Component, Suspense, lazy, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { MagneticButton } from '../components/MagneticButton.jsx';
import heroEagleImg from '../assets/images/hero_eagle_flag_waves_1796454280414.jpg';

gsap.registerPlugin(ScrollTrigger);

const HeroAbstractScene = lazy(() => import('../components/HeroAbstractScene.jsx'));

/**
 * Error boundary ensuring the Hero never breaks if WebGL context creation fails.
 */
class SceneErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

const HEADLINE_LINES = [
  'Cross-border US tax,',
  'engineered for clarity',
  'across every jurisdiction.',
];

/**
 * 50/50 Editorial Split Hero over Full-Bleed 3D Waving Flag Background
 * Background: Full-width animated 3D silk ribbons in #0A3161, #FFFFFF, and #B31942
 *             with drifting 3D bevelled stars, glass prisms, mouse parallax & scroll camera.
 * Left 50%:   Kinetic masked typography + Magnetic CTA + crisp WCAG-safe backdrop contrast.
 * Right 50%:  Sculpted Eagle & American flag-color wave frame with subtle 3D perspective tilt.
 */
export function HeroSection({
  onBookClick,
  onServicesClick,
  prefersReducedMotion,
  isMobile,
  preloaderDone = true,
}) {
  const sectionRef = useRef(null);
  const eagleCardRef = useRef(null);
  const scrollProgressRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [mount3D, setMount3D] = useState(false);

  // Lazy-mount the full-bleed 3D wave background shortly after initial paint
  useEffect(() => {
    if (prefersReducedMotion) return undefined;
    const timer = setTimeout(() => setMount3D(true), 60);
    return () => clearTimeout(timer);
  }, [prefersReducedMotion]);

  // GSAP ScrollTrigger camera & Eagle card scroll-parallax sync
  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return undefined;

    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top top',
      end: 'bottom top',
      scrub: 0.6,
      onUpdate: (self) => {
        const p = self.progress;
        scrollProgressRef.current = p;
        if (eagleCardRef.current) {
          eagleCardRef.current.style.transform = `perspective(1100px) translate3d(0, ${
            p * -22
          }px, 0) rotateY(${pointerRef.current.x * 4}deg) rotateX(${
            -pointerRef.current.y * 4
          }deg)`;
        }
      },
    });

    return () => {
      trigger.kill();
    };
  }, [prefersReducedMotion]);

  const handlePointerMove = (e) => {
    if (prefersReducedMotion || isMobile || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    pointerRef.current = { x: nx, y: ny };

    if (eagleCardRef.current) {
      const p = scrollProgressRef.current;
      eagleCardRef.current.style.transform = `perspective(1100px) translate3d(0, ${
        p * -22
      }px, 0) rotateY(${nx * 4.5}deg) rotateX(${-ny * 4.5}deg)`;
    }
  };

  const handlePointerLeave = () => {
    pointerRef.current = { x: 0, y: 0 };
    if (eagleCardRef.current) {
      const p = scrollProgressRef.current;
      eagleCardRef.current.style.transform = `perspective(1100px) translate3d(0, ${
        p * -22
      }px, 0) rotateY(0deg) rotateX(0deg)`;
    }
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-off-white pt-28 pb-16 sm:pt-32 sm:pb-20 lg:min-h-[90vh] lg:flex lg:items-center"
    >
      {/* Static editorial flag-color wave SVG underlay (always visible immediately & on reduced motion) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 720"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-40"
      >
        <path
          d="M-60,540 C260,390 520,620 880,440 C1150,305 1320,380 1500,260 L1500,370 C1310,490 1130,415 860,550 C500,730 240,500 -60,650 Z"
          fill="#0A3161"
          fillOpacity="0.16"
        />
        <path
          d="M-60,610 C280,460 540,680 900,500 C1160,370 1330,445 1500,330 L1500,430 C1320,545 1140,475 880,605 C520,785 260,565 -60,715 Z"
          fill="#B31942"
          fillOpacity="0.14"
        />
      </svg>

      {/* Full-Bleed 3D Animated Waving American Flag Ribbons, Stars & Glass Prisms */}
      {!prefersReducedMotion && mount3D && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
        >
          <SceneErrorBoundary>
            <Suspense fallback={null}>
              <HeroAbstractScene
                isMobile={isMobile}
                scrollProgressRef={scrollProgressRef}
                pointerRef={pointerRef}
              />
            </Suspense>
          </SceneErrorBoundary>
        </div>
      )}

      {/* Foreground 50/50 Editorial Split Grid */}
      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-6 lg:grid-cols-12 lg:gap-12">
        {/* Left 50% (6 cols): Editorial Typography & Primary Action */}
        <div className="relative lg:col-span-6">
          {/* Crisp localized alabaster backing strictly behind text for sharp subpixel contrast */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-6 -z-10 rounded-2xl bg-[radial-gradient(ellipse_at_45%_48%,rgba(245,247,250,0.97)_0%,rgba(245,247,250,0.9)_60%,rgba(245,247,250,0)_88%)]"
          />

          <div className="mb-5 flex items-center gap-3 text-xs font-semibold tracking-[0.18em] uppercase text-navy">
            <span className="inline-block h-[2px] w-7 bg-red" aria-hidden="true" />
            <span>US Expat &amp; Non-Resident CPA Practice</span>
          </div>

          <h1
            id="hero-heading"
            className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-navy sm:text-5xl lg:text-[3.35rem]"
          >
            {HEADLINE_LINES.map((line, index) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span
                  className={`block ${index === 1 ? 'italic font-semibold text-red' : ''}`}
                  initial={prefersReducedMotion ? false : { y: '105%', opacity: 0 }}
                  animate={
                    preloaderDone || prefersReducedMotion
                      ? { y: '0%', opacity: 1 }
                      : { y: '105%', opacity: 0 }
                  }
                  transition={{
                    duration: 0.78,
                    delay: prefersReducedMotion ? 0 : 0.08 + index * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={
              preloaderDone || prefersReducedMotion
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 18 }
            }
            transition={{ duration: 0.7, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-lg text-base leading-relaxed text-navy/90 sm:text-[17px]"
          >
            Fixed-fee IRS 1040, FBAR, Form 5472, and bilateral tax treaty compliance for
            Americans abroad and foreign-owned US companies—led directly by licensed Enrolled
            Agents and CPAs.
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={
              preloaderDone || prefersReducedMotion
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 16 }
            }
            transition={{ duration: 0.7, delay: 0.46, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              variant="primary"
              onClick={onBookClick}
              reducedMotion={prefersReducedMotion}
              cursorLabel="Book"
            >
              Book Free Consultation
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>

            <button
              type="button"
              data-cursor="View"
              onClick={onServicesClick}
              className="inline-flex items-center justify-center rounded-lg border border-navy/25 bg-white px-5 py-3.5 text-sm font-semibold text-navy cursor-pointer transition-colors duration-150 hover:border-navy hover:bg-off-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
            >
              Explore Services
            </button>
          </motion.div>

          {/* Editorial hairline credential strip — zero boxed pills */}
          <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-navy/15 pt-6 text-left">
            <div>
              <dt className="text-[11px] font-semibold tracking-wider uppercase text-navy/75">
                Returns Filed
              </dt>
              <dd className="mt-1 font-display text-xl font-bold text-navy tabular-nums">
                4,200+
              </dd>
            </div>
            <div className="border-l border-navy/15 pl-4">
              <dt className="text-[11px] font-semibold tracking-wider uppercase text-navy/75">
                Jurisdictions
              </dt>
              <dd className="mt-1 font-display text-xl font-bold text-navy tabular-nums">
                48 Countries
              </dd>
            </div>
            <div className="border-l border-navy/15 pl-4">
              <dt className="text-[11px] font-semibold tracking-wider uppercase text-navy/75">
                Turnaround
              </dt>
              <dd className="mt-1 font-display text-xl font-bold text-navy tabular-nums">
                14 Days Avg.
              </dd>
            </div>
          </dl>
        </div>

        {/* Right 50% (6 cols): Sculpted Eagle & Flag-Color Waves with 3D Perspective Tilt */}
        <div className="lg:col-span-6">
          <div
            ref={eagleCardRef}
            className="relative aspect-[1/1] w-full overflow-hidden rounded-2xl border border-border-hairline bg-white shadow-[0_28px_70px_rgba(10,49,97,0.14)] transition-transform duration-150 ease-out will-change-transform"
          >
            <img
              src={heroEagleImg}
              alt="Sculpted white porcelain American eagle soaring above sweeping navy, crimson, and frosted white silk wave ribbons"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white/75 to-transparent"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-4 left-5 right-5 flex items-center justify-between text-[11px] font-medium tracking-[0.16em] uppercase text-navy/80"
            >
              <span>Federal Compliance · Cross-Border</span>
              <span>Circular 230</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
