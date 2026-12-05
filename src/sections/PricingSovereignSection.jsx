import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { PRICING_TIERS } from '../data/taxData.js';

/**
 * Sovereign Rate-Sheet Pricing — Wide Horizontal Engagement Bands
 * Distinct from Option I's 3-column vertical card grid.
 */
export function PricingSovereignSection({ onSelectPlan, reducedMotion }) {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-sovereign-heading"
      className="border-t border-border-hairline bg-off-white py-20 text-navy lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 border-b border-border-hairline pb-10 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-red">
              Fixed-Fee Schedule
            </p>
            <h2
              id="pricing-sovereign-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl"
            >
              Published engagement rates, zero hourly billing
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-slate-muted">
            Select an engagement tier to pre-fill your intake docket. Multi-year catch-up
            bundles receive written fixed pricing before work begins.
          </p>
        </div>

        {/* Horizontal Architectural Rate Bands */}
        <div className="mt-10 space-y-5">
          {PRICING_TIERS.map((tier, index) => {
            const isFeatured = tier.featured;
            return (
              <motion.article
                key={tier.id}
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: reducedMotion ? 0 : index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`grid grid-cols-1 items-center gap-8 rounded-2xl border p-7 sm:p-9 lg:grid-cols-12 ${
                  isFeatured
                    ? 'border-navy-deep bg-navy-deep text-white shadow-[0_24px_60px_rgba(7,34,69,0.2)]'
                    : 'border-border-hairline bg-white text-navy'
                }`}
              >
                {/* Left Column (4 cols): Tier & Rate */}
                <div className="lg:col-span-4">
                  <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] uppercase">
                    <span className={isFeatured ? 'text-[#FF6B8B]' : 'text-red'}>
                      Tier 0{index + 1}
                    </span>
                    {isFeatured && (
                      <span className="border-l border-white/20 pl-3 text-white/85">
                        Most Requested
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
                    {tier.name}
                  </h3>

                  <p
                    className={`mt-2 text-xs leading-relaxed sm:text-sm ${
                      isFeatured ? 'text-white/78' : 'text-slate-muted'
                    }`}
                  >
                    {tier.audience}
                  </p>

                  <div className="mt-5 flex items-baseline gap-2.5">
                    <span className="font-display text-4xl font-bold tabular-nums">
                      {tier.price}
                    </span>
                    <span
                      className={`text-xs ${
                        isFeatured ? 'text-white/65' : 'text-slate-muted'
                      }`}
                    >
                      {tier.period}
                    </span>
                  </div>
                </div>

                {/* Center Column (5 cols): Two-Column Deliverable Matrix */}
                <ul
                  className={`grid grid-cols-1 gap-x-6 gap-y-2.5 border-y py-6 text-xs sm:grid-cols-2 lg:col-span-5 lg:border-y-0 lg:border-x lg:px-8 lg:py-0 ${
                    isFeatured ? 'border-white/15' : 'border-border-hairline'
                  }`}
                >
                  {tier.features.map((feat) => (
                    <li
                      key={feat}
                      className={`flex items-start gap-2.5 leading-relaxed ${
                        isFeatured ? 'text-white/90' : 'text-navy/85'
                      }`}
                    >
                      <Check
                        className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                          isFeatured ? 'text-[#FF6B8B]' : 'text-red'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* Right Column (3 cols): Action Button */}
                <div className="flex flex-col items-stretch justify-center lg:col-span-3">
                  <button
                    type="button"
                    data-cursor="Book"
                    onClick={() => onSelectPlan(`${tier.name} (${tier.price})`)}
                    className={`inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3.5 text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                      isFeatured
                        ? 'bg-red text-white hover:bg-red-dark focus-visible:outline-white'
                        : 'bg-navy text-white hover:bg-navy-deep focus-visible:outline-navy'
                    }`}
                  >
                    {tier.ctaLabel}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <span
                    className={`mt-2.5 text-center text-[11px] ${
                      isFeatured ? 'text-white/60' : 'text-slate-muted'
                    }`}
                  >
                    Zero SSN required to request quote
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
