import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { STATS, WHY_US_PILLARS } from '../data/taxData.js';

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
 * Why Us + Fiduciary Metrics
 * Deep Navy editorial band paired with high-contrast alabaster pillar cards and animated counters.
 */
export function WhyUsSection({ reducedMotion }) {
  return (
    <section
      aria-labelledby="why-heading"
      className="relative overflow-hidden bg-navy py-20 text-white sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-red">
              Why easyUS Tax
            </p>
            <h2
              id="why-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              Built like a cross-border private client desk, priced transparently
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-white/75 lg:col-span-5 sm:text-base">
            Generic domestic software cannot interpret bilateral pension treaties, PFIC
            ledgers, or Form 5472 intercompany schedules. Every file is reviewed by a
            credentialed specialist.
          </p>
        </div>

        {/* Stat Counters Row */}
        <div
          data-speed="0.97"
          className="mt-14 grid grid-cols-1 gap-6 border-y border-white/15 py-10 sm:grid-cols-2 lg:grid-cols-4"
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

        {/* 3 Fiduciary Pillars */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {WHY_US_PILLARS.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.65,
                delay: reducedMotion ? 0 : index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="rounded-xl border border-white/15 bg-white/5 p-7"
            >
              <span className="font-display text-xs font-semibold tracking-widest text-red">
                0{index + 1}
              </span>
              <h3 className="mt-3 font-display text-xl font-bold text-white">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/75">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
