import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { STATS, WHY_US_PILLARS } from '../data/taxData.js';
import methodologyTreasuryImg from '../assets/images/methodology_navy_crimson_arch_1796461149007.jpg';

function StatCounter({ value, decimals = 0, suffix = '', reducedMotion }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(reducedMotion ? value : 0);

  useEffect(() => {
    if (reducedMotion || !isInView) {
      if (reducedMotion) setDisplay(value);
      return undefined;
    }

    let rafId = 0;
    const duration = 950;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, value, reducedMotion]);

  const formatted =
    decimals > 0 ? display.toFixed(decimals) : Math.round(display).toLocaleString();

  return (
    <span ref={ref} className="tabular-nums">
      {formatted}
      {suffix}
    </span>
  );
}

/**
 * Sovereign Why Us — Asymmetric Fiduciary Architecture on Deep Navy (#072245)
 * Pairs quantified practice outcomes with an architectural visual frame and numbered standards list.
 */
export function WhyUsSovereignSection({ onBookClick, reducedMotion }) {
  return (
    <section
      aria-labelledby="why-sovereign-heading"
      className="relative overflow-hidden bg-navy-deep py-20 text-white sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#FF6B8B]">
              Why easyUS Tax
            </p>
            <h2
              id="why-sovereign-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl"
            >
              Built like a cross-border private client desk, quoted upfront
            </h2>
          </div>

          <button
            type="button"
            data-cursor="Book"
            onClick={onBookClick}
            className="inline-flex items-center justify-center gap-2 self-start rounded-lg bg-red px-5 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-red-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:self-auto"
          >
            Book Free Consultation
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Stat Counters Row */}
        <div
          data-speed="0.97"
          className="grid grid-cols-1 gap-6 border-b border-white/15 py-10 sm:grid-cols-2 lg:grid-cols-4"
        >
          {STATS.map((stat) => (
            <div key={stat.label} className="space-y-1.5">
              <div className="font-display text-4xl font-bold text-white sm:text-5xl">
                <StatCounter
                  value={stat.value}
                  decimals={stat.decimals || 0}
                  suffix={stat.suffix}
                  reducedMotion={reducedMotion}
                />
              </div>
              <p className="text-sm font-semibold text-white">{stat.label}</p>
              <p className="text-xs text-white/65">{stat.context}</p>
            </div>
          ))}
        </div>

        {/* Asymmetric 12-Col Visual + Fiduciary Pillars */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-xl border border-white/15 bg-navy">
              <img
                src={methodologyTreasuryImg}
                alt="Illuminated architectural treasury hall representing cross-border US tax governance"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-navy-deep/25 to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-xs font-medium tracking-wider uppercase text-white/85">
                <span>IRS Circular 230</span>
                <span>48 Jurisdictions</span>
              </div>
            </div>
          </div>

          <div className="divide-y divide-white/15 border-y border-white/15 lg:col-span-7">
            {WHY_US_PILLARS.map((pillar, index) => (
              <motion.div
                key={pillar.title}
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: reducedMotion ? 0 : index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex flex-col gap-3 py-7 sm:flex-row sm:items-start sm:gap-7"
              >
                <span className="font-display text-lg font-bold tabular-nums text-[#FF6B8B] shrink-0">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/78">
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
