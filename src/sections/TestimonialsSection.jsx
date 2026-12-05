import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/taxData.js';

gsap.registerPlugin(ScrollTrigger);

/**
 * Horizontal Scroll Testimonials
 * Desktop: Pinned horizontal GSAP ScrollTrigger scrub moving cards sideways cleanly.
 * Mobile / reduced-motion: Clean vertical / horizontally-scrollable card grid.
 */
export function TestimonialsSection({
  reducedMotion = false,
  isMobile = false,
  theme = 'editorial',
}) {
  const isLedger = theme === 'ledger';
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const enableHorizontalPin = !reducedMotion && !isMobile;

  useEffect(() => {
    if (!enableHorizontalPin || !sectionRef.current || !trackRef.current) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      const track = trackRef.current;
      const getScrollAmount = () =>
        Math.max(0, track.scrollWidth - track.parentElement.clientWidth);

      gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${Math.max(900, getScrollAmount() * 1.15)}`,
          pin: true,
          scrub: 0.65,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [enableHorizontalPin, theme]);

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      aria-labelledby="testimonials-heading"
      className={`relative overflow-hidden border-y py-20 lg:flex lg:min-h-screen lg:flex-col lg:justify-center ${
        isLedger
          ? 'border-white/10 bg-obsidian text-ivory'
          : 'border-border-hairline bg-off-white text-navy'
      }`}
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <div
          className={`flex flex-wrap items-end justify-between gap-6 border-b pb-8 ${
            isLedger ? 'border-white/15' : 'border-border-hairline'
          }`}
        >
          <div>
            <p
              className={`text-xs font-semibold tracking-[0.18em] uppercase ${
                isLedger ? 'text-brass' : 'text-red'
              }`}
            >
              Client Outcomes
            </p>
            <h2
              id="testimonials-heading"
              className={`mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl ${
                isLedger ? 'text-ivory' : 'text-navy'
              }`}
            >
              Verified cross-border filing case studies
            </h2>
          </div>

          <p
            className={`text-xs font-medium tracking-[0.14em] uppercase ${
              isLedger ? 'text-ivory/65' : 'text-slate-muted'
            }`}
          >
            {enableHorizontalPin ? 'Scroll to explore cases →' : '4 Global Corridors'}
          </p>
        </div>

        {/* Horizontal Track */}
        <div className="mt-10 overflow-hidden">
          <div
            ref={trackRef}
            className={
              enableHorizontalPin
                ? 'flex gap-6 will-change-transform'
                : 'grid grid-cols-1 gap-6 md:grid-cols-2'
            }
          >
            {TESTIMONIALS.map((item, idx) => (
              <article
                key={item.id}
                data-cursor="View"
                className={`flex flex-col justify-between rounded-xl border p-8 ${
                  isLedger
                    ? 'border-white/15 bg-obsidian-soft shadow-[0_18px_40px_rgba(0,0,0,0.28)]'
                    : 'border-border-hairline bg-white shadow-[0_8px_28px_rgba(10,49,97,0.04)]'
                } ${enableHorizontalPin ? 'w-[440px] shrink-0' : 'w-full'}`}
              >
                <div>
                  <div
                    className={`flex items-center justify-between border-b pb-4 text-xs font-semibold tracking-[0.14em] uppercase ${
                      isLedger ? 'border-white/15' : 'border-border-hairline'
                    }`}
                  >
                    <span className={isLedger ? 'text-brass' : 'text-red'}>
                      {item.corridor}
                    </span>
                    <span
                      className={`tabular-nums ${
                        isLedger ? 'text-ivory/55' : 'text-slate-muted'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </div>

                  <Quote
                    className={`mt-6 h-5 w-5 ${
                      isLedger ? 'text-brass/45' : 'text-navy/30'
                    }`}
                    aria-hidden="true"
                  />

                  <blockquote
                    className={`mt-4 text-base leading-relaxed ${
                      isLedger ? 'text-ivory/90' : 'text-navy'
                    }`}
                  >
                    “{item.quote}”
                  </blockquote>
                </div>

                <footer
                  className={`mt-8 border-t pt-4 ${
                    isLedger ? 'border-white/15' : 'border-border-hairline'
                  }`}
                >
                  <p
                    className={`font-display text-lg font-bold ${
                      isLedger ? 'text-ivory' : 'text-navy'
                    }`}
                  >
                    {item.name}
                  </p>
                  <p
                    className={`mt-0.5 text-xs ${
                      isLedger ? 'text-ivory/65' : 'text-slate-muted'
                    }`}
                  >
                    {item.role} · {item.company}
                  </p>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
