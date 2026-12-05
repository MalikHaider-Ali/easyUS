import React from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';
import { PRICING_TIERS } from '../data/taxData.js';

/**
 * Editorial Fixed-Fee Pricing Comparison
 * High-contrast Swiss-ledger cards: alabaster cards paired with a deep navy featured tier.
 */
export function PricingSection({ onSelectPlan, reducedMotion }) {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-6 border-b border-border-hairline pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-red">
              Transparent Fixed Fees
            </p>
            <h2
              id="pricing-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl"
            >
              Upfront written pricing before a single hour is billed
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-slate-muted lg:col-span-5 sm:text-base">
            Every engagement includes your dedicated Enrolled Agent or CPA, encrypted portal
            access, and direct IRS &amp; FinCEN e-filing.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
          {PRICING_TIERS.map((tier, idx) => {
            const isFeatured = tier.featured;
            return (
              <motion.article
                key={tier.id}
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={reducedMotion ? undefined : { y: -4 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: reducedMotion ? 0 : idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`relative flex flex-col justify-between rounded-xl border p-8 transition-shadow duration-200 ${
                  isFeatured
                    ? 'border-navy bg-navy text-white shadow-[0_24px_60px_rgba(10,49,97,0.16)]'
                    : 'border-border-hairline bg-off-white/45 text-navy hover:bg-white hover:shadow-[0_14px_38px_rgba(10,49,97,0.06)]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between border-b pb-4 border-current/15">
                    <h3
                      className={`font-display text-xl font-bold ${
                        isFeatured ? 'text-white' : 'text-navy'
                      }`}
                    >
                      {tier.name}
                    </h3>
                    {isFeatured && (
                      <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-red">
                        Most Popular
                      </span>
                    )}
                  </div>

                  <div className="mt-6 flex items-baseline gap-2">
                    <span className="font-display text-4xl font-bold tabular-nums tracking-tight">
                      {tier.price}
                    </span>
                    <span
                      className={`text-xs font-medium ${
                        isFeatured ? 'text-white/70' : 'text-slate-muted'
                      }`}
                    >
                      {tier.period}
                    </span>
                  </div>

                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      isFeatured ? 'text-white/80' : 'text-slate-muted'
                    }`}
                  >
                    {tier.audience}
                  </p>

                  <ul className="mt-7 space-y-3 border-t border-current/15 pt-6 text-sm">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isFeatured ? 'text-red' : 'text-navy'
                          }`}
                          aria-hidden="true"
                        />
                        <span className={isFeatured ? 'text-white/90' : 'text-navy/85'}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-2">
                  <button
                    type="button"
                    data-cursor="Book"
                    onClick={() => onSelectPlan(`${tier.name} (${tier.price})`)}
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                      isFeatured
                        ? 'bg-red text-white hover:bg-red-dark focus-visible:outline-white'
                        : 'border border-navy bg-white text-navy hover:bg-navy hover:text-white focus-visible:outline-navy'
                    }`}
                  >
                    {tier.ctaLabel}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
