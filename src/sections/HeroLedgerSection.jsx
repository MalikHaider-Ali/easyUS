import React, { Component, Suspense, lazy, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { MagneticButton } from '../components/MagneticButton.jsx';
import heroObsidianFallback from '../assets/images/hero_obsidian_brass_fallback_1796455793647.jpg';

gsap.registerPlugin(ScrollTrigger);

const HeroObsidianScene = lazy(() => import('../components/HeroObsidianScene.jsx'));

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

const LEDGER_HEADLINE_LINES = [
  'Cross-border US tax',
  'counsel, built on',
  'fixed-fee precision.',
];

/**
 * Option II Hero — Centered Monumental Editorial Layout on Obsidian (#0D1117)
 * Full-bleed lazy R3F Armillary Brass Gyroscope & Smoked Obsidian Monoliths behind
 * centered Cormorant Garamond typography, Brass Magnetic CTA, and bottom hairline ledger strip.
 */
export function HeroLedgerSection({
  onBookClick,
  onEstimatorClick,
  prefersReducedMotion,
  isMobile,
  preloaderDone = true,
}) {
  const sectionRef = useRef(null);
  const scrollProgressRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [mount3D, setMount3D] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return undefined;
    const timer = setTimeout(() => setMount3D(true), 60);
    return () => clearTimeout(timer);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return undefined;

    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top top',
      end: 'bottom top',
      scrub: 0.6,
      onUpdate: (self) => {
        scrollProgressRef.current = self.progress;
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
  };

  const handlePointerLeave = () => {
    pointerRef.current = { x: 0, y: 0 };
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      aria-labelledby="hero-ledger-heading"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-obsidian pt-28 pb-10 text-ivory sm:pt-32"
    >
      {/* Static fallback artwork for prefers-reduced-motion */}
      {prefersReducedMotion && (
        <img
          src={heroObsidianFallback}
          alt="Brushed champagne gold armillary gyroscope rings interlocking with smoked obsidian ledger slabs"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55"
        />
      )}

      {/* Lazy-loaded React Three Fiber Armillary Brass & Obsidian 3D Scene */}
      {!prefersReducedMotion && mount3D && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
          <SceneErrorBoundary>
            <Suspense fallback={null}>
              <HeroObsidianScene
                isMobile={isMobile}
                scrollProgressRef={scrollProgressRef}
                pointerRef={pointerRef}
              />
            </Suspense>
          </SceneErrorBoundary>
        </div>
      )}

      {/* Subtle tactile grain overlay without blurring underlying geometry */}
      <div
        aria-hidden="true"
        className="film-grain-overlay pointer-events-none absolute inset-0 z-[1]"
      />

      {/* Centered Monumental Editorial Stage */}
      <div className="relative z-10 mx-auto my-auto flex w-full max-w-4xl flex-col items-center px-6 py-12 text-center">
        {/* Soft radial contrast scrim strictly behind typography for crisp legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-8 -inset-y-6 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(13,17,23,0.86)_0%,rgba(13,17,23,0.68)_52%,rgba(13,17,23,0)_82%)]"
        />

        <div className="mb-6 flex items-center justify-center gap-4 text-[11px] font-semibold tracking-[0.26em] uppercase text-brass">
          <span className="h-[1px] w-8 bg-brass/70" aria-hidden="true" />
          <span>Private Client US Tax Counsel</span>
          <span className="h-[1px] w-8 bg-brass/70" aria-hidden="true" />
        </div>

        <h1
          id="hero-ledger-heading"
          style={{ fontSize: 'clamp(2.75rem, 4.8vw, 4.5rem)' }}
          className="font-display font-semibold leading-[1.03] tracking-tight text-ivory text-balance"
        >
          {LEDGER_HEADLINE_LINES.map((line, index) => (
            <span key={line} className="block overflow-hidden pb-1">
              <motion.span
                className={`block ${
                  index === 2 ? 'italic font-medium text-brass' : ''
                }`}
                initial={prefersReducedMotion ? false : { y: '105%', opacity: 0 }}
                animate={
                  preloaderDone || prefersReducedMotion
                    ? { y: '0%', opacity: 1 }
                    : { y: '105%', opacity: 0 }
                }
                transition={{
                  duration: 0.82,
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
          className="mt-7 max-w-xl text-base leading-relaxed text-ivory/80 sm:text-[17px]"
        >
          Licensed US Enrolled Agents and CPAs coordinating Form 1040, FBAR FinCEN 114,
          Delaware LLC Form 5472, and bilateral tax treaties across 48 jurisdictions.
        </motion.p>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={
            preloaderDone || prefersReducedMotion
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 16 }
          }
          transition={{ duration: 0.7, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton
            variant="brass"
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
            onClick={onEstimatorClick}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-brass/45 bg-obsidian-soft/90 px-5 py-3.5 text-sm font-semibold text-ivory cursor-pointer transition-colors duration-150 hover:border-brass hover:text-brass focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
          >
            Calculate Complexity
            <ArrowDownRight className="h-4 w-4 text-brass" aria-hidden="true" />
          </button>
        </motion.div>
      </div>

      {/* Bottom 4-Column Hairline Credential Ledger */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6">
        <dl className="grid grid-cols-2 gap-6 border-t border-white/15 pt-6 text-left md:grid-cols-4">
          <div>
            <dt className="text-[11px] font-semibold tracking-[0.18em] uppercase text-brass">
              Returns Filed
            </dt>
            <dd className="mt-1 font-display text-2xl font-semibold text-ivory tabular-nums">
              4,200+
            </dd>
          </div>
          <div className="md:border-l md:border-white/15 md:pl-6">
            <dt className="text-[11px] font-semibold tracking-[0.18em] uppercase text-brass">
              Treaty Reach
            </dt>
            <dd className="mt-1 font-display text-2xl font-semibold text-ivory tabular-nums">
              48 Jurisdictions
            </dd>
          </div>
          <div className="md:border-l md:border-white/15 md:pl-6">
            <dt className="text-[11px] font-semibold tracking-[0.18em] uppercase text-brass">
              IRS &amp; FinCEN Record
            </dt>
            <dd className="mt-1 font-display text-2xl font-semibold text-ivory tabular-nums">
              99.8% On-Time
            </dd>
          </div>
          <div className="md:border-l md:border-white/15 md:pl-6">
            <dt className="text-[11px] font-semibold tracking-[0.18em] uppercase text-brass">
              Advisory Credential
            </dt>
            <dd className="mt-1 font-display text-2xl font-semibold text-ivory">
              Circular 230 CPAs
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
