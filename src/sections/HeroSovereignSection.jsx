import React, { Component, Suspense, lazy, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { MagneticButton } from '../components/MagneticButton.jsx';
import heroSovereignEagleImg from '../assets/images/hero_sovereign_eagle_navy_1796462309525.jpg';

gsap.registerPlugin(ScrollTrigger);

const HeroAbstractScene = lazy(() => import('../components/HeroAbstractScene.jsx'));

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

const SOVEREIGN_HEADLINE_LINES = [
  'Sovereign clarity for',
  'cross-border US tax',
  '& global capital.',
];

const QUICK_MANDATES = [
  {
    label: 'Expat Form 1040',
    situationKey: 'expat-1040',
  },
  {
    label: 'Streamlined Amnesty',
    situationKey: 'streamlined-amnesty',
  },
  {
    label: 'Foreign LLC 5472',
    situationKey: 'foreign-llc-5472',
  },
];

/**
 * Option II Hero — Sovereign Navy (#041630) & Crimson (#B31942) Editorial Split
 * Sweeping full-bleed 3D silk flag-wave ribbons behind left-column Playfair typography,
 * inline mandate pre-fill buttons, primary CTAs, and 3-column metrics, aligned alongside
 * a dark-obsidian porcelain American eagle portrait frame on the right.
 */
export function HeroSovereignSection({
  onBookClick,
  onSelectMandate,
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
      aria-labelledby="hero-sovereign-heading"
      className="relative flex min-h-[calc(100vh-46px)] items-center overflow-hidden bg-[#041630] pt-24 pb-12 text-white sm:pt-28 sm:pb-14"
    >
      {/* Subtle architectural flag-wave SVG underlay (immediate paint & reduced-motion fallback) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 760"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
      >
        <path
          d="M-80,450 C260,360 540,280 900,190 C1160,125 1340,70 1520,25 L1520,175 C1330,225 1130,275 860,335 C510,410 250,485 -80,570 Z"
          fill="#0A3161"
          fillOpacity="0.65"
        />
        <path
          d="M-80,535 C270,440 550,360 910,270 C1170,205 1340,155 1520,105 L1520,240 C1330,290 1140,340 880,400 C530,480 260,555 -80,640 Z"
          fill="#FFFFFF"
          fillOpacity="0.16"
        />
        <path
          d="M-80,620 C280,520 560,445 920,360 C1180,300 1350,250 1520,200 L1520,340 C1340,390 1150,440 890,500 C540,575 270,650 -80,735 Z"
          fill="#B31942"
          fillOpacity="0.45"
        />
      </svg>

      {/* Lazy-mounted Full-Bleed 3D Silk Flag-Wave Ribbons */}
      {!prefersReducedMotion && mount3D && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 opacity-85">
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

      {/* Gentle directional contrast tint preserving ribbon luminosity while keeping text crisp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(90deg,rgba(4,22,48,0.62)_0%,rgba(4,22,48,0.34)_48%,rgba(4,22,48,0.12)_100%)]"
      />

      {/* Centered 12-Column Sovereign Split Stage */}
      <div className="relative z-10 mx-auto grid w-full max-w-5xl grid-cols-1 items-center gap-10 px-6 lg:grid-cols-12 lg:gap-10">
        {/* Left Column (7 cols): Headline, Narrative, Quick Mandate Buttons, CTAs & Metrics */}
        <div className="lg:col-span-7">
          <div className="mb-4 flex items-center gap-3 text-[10px] font-semibold tracking-[0.22em] uppercase text-white/85 sm:text-[11px]">
            <span className="inline-block h-[1.5px] w-6 bg-red" aria-hidden="true" />
            <span>US Cross-Border Private Client Practice</span>
          </div>

          <h1
            id="hero-sovereign-heading"
            style={{ fontSize: 'clamp(2.5rem, 4.15vw, 3.6rem)' }}
            className="font-display font-bold leading-[1.06] tracking-tight text-white text-balance"
          >
            {SOVEREIGN_HEADLINE_LINES.map((line, index) => (
              <span key={line} className="block overflow-hidden pb-0.5">
                <motion.span
                  className={`block ${index === 1 ? 'italic font-semibold text-[#E8436A]' : ''}`}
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
            transition={{ duration: 0.7, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 max-w-[445px] text-sm leading-[1.6] text-white/85 sm:text-[15px]"
          >
            Direct Enrolled Agent &amp; CPA representation for Americans living abroad and
            international founders scaling US entities—structured under fixed written fees.
          </motion.p>

          {/* Select Mandate to Pre-Fill Intake */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={
              preloaderDone || prefersReducedMotion
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 14 }
            }
            transition={{ duration: 0.7, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6"
          >
            <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-white/65">
              Select Mandate to Pre-Fill Intake
            </p>
            <div className="mt-2.5 flex flex-wrap items-center gap-2">
              {QUICK_MANDATES.map((mandate) => (
                <button
                  key={mandate.situationKey}
                  type="button"
                  data-cursor="Book"
                  onClick={() => onSelectMandate(mandate.situationKey)}
                  className="inline-flex items-center justify-center rounded-md border border-white/25 bg-white/[0.08] px-3 py-1.5 text-[11px] font-medium text-white/95 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 hover:border-white/60 hover:bg-white/16 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {mandate.label}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Primary & Secondary CTAs */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={
              preloaderDone || prefersReducedMotion
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 16 }
            }
            transition={{ duration: 0.7, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 flex flex-wrap items-center gap-3.5"
          >
            <MagneticButton
              variant="primary"
              onClick={onBookClick}
              reducedMotion={prefersReducedMotion}
              cursorLabel="Book"
              className="px-5 py-3 text-xs sm:text-[13px]"
            >
              Book Free Consultation
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </MagneticButton>

            <button
              type="button"
              data-cursor="View"
              onClick={onServicesClick}
              className="inline-flex items-center justify-center rounded-lg border border-white/25 bg-white/[0.04] px-5 py-3 text-xs font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 hover:border-white/55 hover:bg-white/12 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-[13px]"
            >
              Explore Practice Areas
            </button>
          </motion.div>

          {/* Bottom-Left 3-Column Credential Hairline Strip */}
          <dl className="mt-8 grid max-w-[490px] grid-cols-3 gap-5 border-t border-white/15 pt-5 text-left">
            <div>
              <dt className="text-[9.5px] font-semibold tracking-[0.16em] uppercase text-white/60">
                Returns Accepted
              </dt>
              <dd className="mt-1 font-display text-base font-bold text-white tabular-nums sm:text-[17px]">
                99.8% On-Time
              </dd>
            </div>
            <div className="border-l border-white/15 pl-4">
              <dt className="text-[9.5px] font-semibold tracking-[0.16em] uppercase text-white/60">
                Active Corridors
              </dt>
              <dd className="mt-1 font-display text-base font-bold text-white tabular-nums sm:text-[17px]">
                48 Jurisdictions
              </dd>
            </div>
            <div className="border-l border-white/15 pl-4">
              <dt className="text-[9.5px] font-semibold tracking-[0.16em] uppercase text-white/60">
                Public Intake
              </dt>
              <dd className="mt-1 font-display text-base font-bold text-white sm:text-[17px]">
                Zero–SSN Safe
              </dd>
            </div>
          </dl>
        </div>

        {/* Right Column (5 cols): Dark Porcelain Eagle & Swirling Ribbons Portrait Card */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={
            preloaderDone || prefersReducedMotion
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 20 }
          }
          transition={{ duration: 0.78, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div
            ref={eagleCardRef}
            className="relative mx-auto aspect-[4/5] w-full max-w-[385px] overflow-hidden rounded-2xl border border-white/15 bg-[#020A16] shadow-[0_32px_80px_rgba(0,0,0,0.55)] transition-transform duration-150 ease-out will-change-transform lg:ml-auto"
          >
            <img
              src={heroSovereignEagleImg}
              alt="Sculpted white porcelain American eagle soaring above swirling federal navy, white, and crimson silk ribbons"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#020A16]/90 via-[#020A16]/40 to-transparent"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3.5 left-5 right-5 flex items-center justify-between text-[10px] font-semibold tracking-[0.18em] uppercase text-white/75"
            >
              <span>Circular 230 Advisory</span>
              <span className="tabular-nums">Est. 2019</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
