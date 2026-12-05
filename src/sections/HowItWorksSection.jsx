import React, {
  Component,
  Suspense,
  lazy,
  useEffect,
  useRef,
  useState,
} from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, Check } from 'lucide-react';
import { PROCESS_STEPS } from '../data/taxData.js';
import methodologyTreasuryImg from '../assets/images/methodology_navy_crimson_arch_1796461149007.jpg';

gsap.registerPlugin(ScrollTrigger);

const MethodologyBackgroundScene = lazy(() =>
  import('../components/MethodologyBackgroundScene.jsx')
);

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

const CARD_THEMES = [
  {
    code: 'PHASE 01 · INTAKE',
    deliverable: 'Residency & bilateral treaty mapping',
    surface: 'bg-white text-navy border-white/80',
    muted: 'text-slate-muted',
    accent: 'text-red',
    divider: 'border-border-hairline',
    motifOuter: 'rotate-0 rounded-2xl border-navy/25 bg-off-white',
    motifInner: 'rotate-45 rounded-xl border-navy/40 bg-white',
    motifCore: 'rounded-full bg-red',
  },
  {
    code: 'PHASE 02 · ENCRYPTED VAULT',
    deliverable: '256-bit TLS structured ledger collection',
    surface: 'bg-[#F4F7FB] text-navy border-white/75',
    muted: 'text-slate-muted',
    accent: 'text-red',
    divider: 'border-border-hairline',
    motifOuter: 'rotate-12 rounded-xl border-navy/35 bg-white',
    motifInner: 'rotate-0 rounded-lg border-navy/50 bg-navy/5',
    motifCore: 'rotate-45 rounded-md bg-navy',
  },
  {
    code: 'PHASE 03 · CPA TREATY AUDIT',
    deliverable: 'FEIE vs. Form 1116 optimization check',
    surface: 'bg-white text-navy border-red/30',
    muted: 'text-slate-muted',
    accent: 'text-red',
    divider: 'border-border-hairline',
    motifOuter: '-rotate-12 rounded-[2rem] border-red/35 bg-off-white',
    motifInner: 'rotate-45 rounded-full border-red/45 bg-white',
    motifCore: 'rounded-lg bg-red',
  },
  {
    code: 'PHASE 04 · IRS & FINCEN E-FILE',
    deliverable: 'Dual-signed submission & year-round defense',
    surface:
      'bg-gradient-to-br from-[#8F1233] via-[#A3163B] to-[#6B0C25] text-white border-[#FF6B8B]/35',
    muted: 'text-white/85',
    accent: 'text-white',
    divider: 'border-white/20',
    motifOuter: 'rotate-0 rounded-full border-white/30 bg-white/10',
    motifInner: 'rotate-0 rounded-full border-white/45 bg-white/15',
    motifCore: 'rounded-full bg-white',
  },
];

/**
 * Rich Federal Navy (#061830 -> #0A3161) & Crimson (#B31942) Colored Backdrop
 * Pairs the twilight illuminated architectural Treasury Hall with luminous 3D coordinate drafting
 * lines and meridian rings, framed by a clean dark-navy contrast scrim (zero blur).
 */
function MethodologyBackdrop({
  reducedMotion,
  isMobile,
  inView,
  mount3D,
  scrollProgressRef,
  pointerRef,
}) {
  return (
    <>
      {/* 1. Deep Federal Navy & Crimson Architectural Treasury Hall Photograph */}
      <img
        src={methodologyTreasuryImg}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-[0.72] select-none"
      />

      {/* 2. On-Brand Navy & Crimson Atmospheric Color Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_82%_75%,rgba(179,25,66,0.34)_0%,rgba(10,49,97,0.18)_48%,transparent_75%)]"
      />

      {/* 3. Static Precision Meridian Arcs SVG (immediate paint & reduced-motion) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 820"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
      >
        <circle
          cx="1060"
          cy="410"
          r="340"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1"
          strokeOpacity="0.16"
          strokeDasharray="6 8"
        />
        <circle
          cx="1060"
          cy="410"
          r="250"
          fill="none"
          stroke="#FF4D79"
          strokeWidth="1.15"
          strokeOpacity="0.32"
        />
        <line
          x1="700"
          y1="410"
          x2="1420"
          y2="410"
          stroke="#6EB2FF"
          strokeWidth="0.75"
          strokeOpacity="0.2"
        />
        <line
          x1="1060"
          y1="50"
          x2="1060"
          y2="770"
          stroke="#6EB2FF"
          strokeWidth="0.75"
          strokeOpacity="0.2"
        />
      </svg>

      {/* 4. Lazy-Mounted 3D Luminous Coordinate Grid & Meridian Astrolabe */}
      {!reducedMotion && mount3D && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
          <SceneErrorBoundary>
            <Suspense fallback={null}>
              <MethodologyBackgroundScene
                isMobile={isMobile}
                inView={inView}
                scrollProgressRef={scrollProgressRef}
                pointerRef={pointerRef}
              />
            </Suspense>
          </SceneErrorBoundary>
        </div>
      )}

      {/* 5. Measured Left-to-Right Navy Contrast Scrim (crisp white type on left, vivid hall on right) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#051226]/92 via-[#061830]/64 to-[#061830]/20"
      />

      {/* 6. Crisp Top & Bottom Architectural Edge Framing */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-20 bg-gradient-to-b from-[#051226]/75 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-20 bg-gradient-to-t from-[#051226]/80 to-transparent"
      />
    </>
  );
}

/**
 * How It Works — Full-Overlay Stacked Card Scrollytelling
 * As the user scrolls, Step 2 slides smoothly upward completely over Step 1,
 * Step 3 slides over Step 2, and Step 4 slides over Step 3.
 * Desktop: Pinned GSAP ScrollTrigger scrub timeline.
 * Mobile: Native CSS sticky card-stacking (zero JS pinning overhead).
 */
export function HowItWorksSection({ reducedMotion = false, isMobile = false }) {
  const pinSectionRef = useRef(null);
  const cardsRef = useRef([]);
  const progressBarRef = useRef(null);
  const triggerRef = useRef(null);
  const scrollProgressRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollRatio, setScrollRatio] = useState(0);
  const [inView, setInView] = useState(false);
  const [mount3D, setMount3D] = useState(false);

  const enablePinning = !reducedMotion && !isMobile;

  // Lazy-mount the 3D scene when approaching viewport and pause frameloop when scrolled away
  useEffect(() => {
    if (reducedMotion || !pinSectionRef.current) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.isIntersecting;
        setInView(visible);
        if (visible) {
          setMount3D(true);
        }
      },
      { rootMargin: '320px 0px' }
    );

    observer.observe(pinSectionRef.current);
    return () => observer.disconnect();
  }, [reducedMotion]);

  useEffect(() => {
    if (!enablePinning || !pinSectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      const cardEls = cardsRef.current.filter(Boolean);
      if (cardEls.length < 2) return;

      // Step 1 starts anchored; Steps 2–4 start staged cleanly below the deck frame
      cardEls.forEach((card, idx) => {
        gsap.set(card, {
          yPercent: idx === 0 ? 0 : 108,
          scale: 1,
          opacity: 1,
          zIndex: 10 + idx * 10,
        });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinSectionRef.current,
          start: 'top top',
          end: '+=280%',
          pin: true,
          scrub: 0.55,
          anticipatePin: 1,
          onUpdate: (self) => {
            triggerRef.current = self;
            const p = self.progress;
            scrollProgressRef.current = p;
            setScrollRatio(p);

            // Determine dominant visible card in the stack
            let dominant = 0;
            if (p >= 0.82) dominant = 3;
            else if (p >= 0.48) dominant = 2;
            else if (p >= 0.16) dominant = 1;
            setActiveIndex(dominant);

            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${Math.max(0.05, p)})`;
            }
          },
        },
      });

      // Sequentially slide each incoming card completely over the preceding card
      for (let i = 1; i < cardEls.length; i += 1) {
        const prevCard = cardEls[i - 1];
        const nextCard = cardEls[i];
        const slotStart = i - 1;

        tl.to(
          nextCard,
          {
            yPercent: 0,
            duration: 1,
            ease: 'power2.out',
          },
          slotStart
        ).to(
          prevCard,
          {
            scale: 0.95,
            y: -8,
            opacity: 0.35,
            duration: 1,
            ease: 'power2.out',
          },
          slotStart
        );
      }

      triggerRef.current = tl.scrollTrigger;
    }, pinSectionRef);

    return () => ctx.revert();
  }, [enablePinning]);

  const handlePointerMove = (e) => {
    if (reducedMotion || isMobile || !pinSectionRef.current) return;
    const rect = pinSectionRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    pointerRef.current = { x: nx, y: ny };
  };

  const handlePointerLeave = () => {
    pointerRef.current = { x: 0, y: 0 };
  };

  const handleJumpToStep = (idx) => {
    setActiveIndex(idx);
    const st = triggerRef.current;
    if (!st) return;
    const targetProgress = idx === 0 ? 0 : idx / (PROCESS_STEPS.length - 1);
    const targetScrollY = st.start + (st.end - st.start) * targetProgress;
    window.scrollTo({ top: targetScrollY, behavior: 'smooth' });
  };

  // Mobile or reduced-motion: native CSS sticky card stack (or clean vertical list if reducedMotion)
  if (!enablePinning) {
    return (
      <section
        id="how-it-works"
        ref={pinSectionRef}
        aria-labelledby="how-heading"
        className="relative overflow-hidden bg-gradient-to-br from-[#061830] via-[#0A3161] to-[#230E24] py-20 text-white"
      >
        <MethodologyBackdrop
          reducedMotion={reducedMotion}
          isMobile={isMobile}
          inView={inView}
          mount3D={mount3D}
          scrollProgressRef={scrollProgressRef}
          pointerRef={pointerRef}
        />

        <div className="relative z-10 mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.18em] uppercase text-[#FF6B8B]">
              <span className="inline-block h-[2px] w-7 bg-[#B31942]" aria-hidden="true" />
              <span>Filing Methodology</span>
            </p>
            <h2
              id="how-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              Four transparent steps from intake to e-file
            </h2>
          </div>

          <div className="relative mt-12 space-y-6">
            {PROCESS_STEPS.map((step, idx) => {
              const theme = CARD_THEMES[idx] || CARD_THEMES[0];
              return (
                <article
                  key={step.step}
                  style={
                    reducedMotion
                      ? undefined
                      : {
                          top: `${88 + idx * 10}px`,
                          zIndex: 10 + idx * 10,
                        }
                  }
                  className={`${
                    reducedMotion ? '' : 'sticky'
                  } rounded-2xl border p-7 shadow-[0_20px_50px_rgba(0,0,0,0.35)] ${theme.surface}`}
                >
                  <div
                    className={`flex items-center justify-between border-b pb-4 text-xs font-semibold tracking-[0.16em] uppercase ${theme.divider}`}
                  >
                    <span className={theme.accent}>Step {step.step}</span>
                    <span className={theme.muted}>{step.timeframe}</span>
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold">
                    {step.title}
                  </h3>
                  <p className={`mt-3 text-sm leading-relaxed ${theme.muted}`}>
                    {step.detail}
                  </p>
                  <p className={`mt-5 text-xs font-medium ${theme.muted}`}>
                    {theme.deliverable}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="how-it-works"
      ref={pinSectionRef}
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      aria-labelledby="how-heading"
      className="relative flex min-h-screen items-center overflow-hidden bg-gradient-to-br from-[#061830] via-[#0A3161] to-[#230E24] py-20 text-white"
    >
      <MethodologyBackdrop
        reducedMotion={reducedMotion}
        isMobile={isMobile}
        inView={inView}
        mount3D={mount3D}
        scrollProgressRef={scrollProgressRef}
        pointerRef={pointerRef}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-12 items-center gap-10 px-6">
        {/* Left Column (5 cols): Editorial Header + Interactive Step Ledger */}
        <div className="col-span-5">
          <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.18em] uppercase text-[#FF6B8B]">
            <span className="inline-block h-[2px] w-7 bg-[#B31942]" aria-hidden="true" />
            <span>Filing Methodology</span>
          </p>
          <h2
            id="how-heading"
            className="mt-3 font-display text-3xl font-bold tracking-tight text-white text-balance lg:text-4xl"
          >
            Four stages layered from intake to IRS acceptance
          </h2>

          {/* Horizontal Scroll Progress Indicator */}
          <div className="mt-7">
            <div className="flex items-center justify-between text-[11px] font-semibold tracking-[0.16em] uppercase text-white/70">
              <span>Stage {PROCESS_STEPS[activeIndex]?.step} of 04</span>
              <span className="tabular-nums text-white">
                {Math.round(scrollRatio * 100)}%
              </span>
            </div>
            <div className="mt-2 h-[2px] w-full overflow-hidden bg-white/15">
              <div
                ref={progressBarRef}
                style={{ transform: 'scaleX(0.05)' }}
                className="h-full w-full origin-left bg-gradient-to-r from-[#B31942] to-[#FF5C82] transition-transform duration-75"
              />
            </div>
          </div>

          {/* Clickable Step Index List */}
          <div className="mt-7 divide-y divide-white/15 border-y border-white/15">
            {PROCESS_STEPS.map((item, idx) => {
              const isActive = idx === activeIndex;
              const isCompleted = idx < activeIndex;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => handleJumpToStep(idx)}
                  className={`flex w-full items-center justify-between gap-4 py-3.5 text-left transition-opacity duration-200 cursor-pointer ${
                    isActive
                      ? 'opacity-100'
                      : isCompleted
                      ? 'opacity-75 hover:opacity-100'
                      : 'opacity-55 hover:opacity-90'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`font-display text-sm font-bold tabular-nums shrink-0 ${
                        isActive ? 'text-[#FF6B8B]' : 'text-white'
                      }`}
                    >
                      {item.step}
                    </span>
                    <span className="truncate text-sm font-semibold text-white">
                      {item.title}
                    </span>
                  </div>
                  <span className="flex items-center gap-1.5 text-xs text-white/75 shrink-0">
                    {isCompleted && (
                      <Check className="h-3.5 w-3.5 text-[#FF6B8B]" aria-hidden="true" />
                    )}
                    <span>{item.timeframe}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <p className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-white/75">
            <ArrowDown className="h-3.5 w-3.5 text-[#FF6B8B]" aria-hidden="true" />
            <span>Scroll to layer the next filing stage into view</span>
          </p>
        </div>

        {/* Right Column (7 cols): Full-Overlay Stacked Card Deck */}
        <div className="col-span-7">
          <div className="relative h-[450px] w-full overflow-hidden rounded-2xl">
            {PROCESS_STEPS.map((item, idx) => {
              const theme = CARD_THEMES[idx] || CARD_THEMES[0];
              return (
                <article
                  key={item.step}
                  ref={(el) => {
                    cardsRef.current[idx] = el;
                  }}
                  className={`absolute inset-0 flex flex-col justify-between rounded-2xl border p-8 sm:p-10 shadow-[0_28px_70px_rgba(0,0,0,0.42)] will-change-transform ${theme.surface}`}
                >
                  {/* Top Card Meta */}
                  <div
                    className={`flex items-center justify-between border-b pb-5 text-xs font-semibold tracking-[0.18em] uppercase ${theme.divider}`}
                  >
                    <span className={theme.accent}>{theme.code}</span>
                    <span className={`tabular-nums ${theme.muted}`}>
                      {item.timeframe}
                    </span>
                  </div>

                  {/* Center Card Body + Geometric Emblem */}
                  <div className="my-auto grid grid-cols-12 items-center gap-6 py-4">
                    <div className="col-span-8">
                      <div className="font-display text-6xl font-bold tabular-nums leading-none tracking-tight opacity-90">
                        {item.step}
                      </div>
                      <h3 className="mt-4 font-display text-2xl font-bold leading-snug sm:text-3xl">
                        {item.title}
                      </h3>
                      <p className={`mt-4 text-sm leading-relaxed sm:text-base ${theme.muted}`}>
                        {item.detail}
                      </p>
                    </div>

                    {/* Morphing Layered Emblem per Card */}
                    <div
                      aria-hidden="true"
                      className="col-span-4 flex items-center justify-center"
                    >
                      <div
                        className={`flex h-32 w-32 items-center justify-center border transition-transform duration-500 ${theme.motifOuter}`}
                      >
                        <div
                          className={`flex h-20 w-20 items-center justify-center border ${theme.motifInner}`}
                        >
                          <div className={`h-7 w-7 shadow-sm ${theme.motifCore}`} />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Deliverable Footer */}
                  <div
                    className={`flex items-center justify-between border-t pt-4 text-xs font-medium ${theme.divider} ${theme.muted}`}
                  >
                    <span>{theme.deliverable}</span>
                    <span className="tabular-nums">0{idx + 1} / 04</span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
