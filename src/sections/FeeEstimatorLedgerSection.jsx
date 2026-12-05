import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { STATS, WHY_US_PILLARS } from '../data/taxData.js';

function LedgerStatCounter({ value, decimals = 0, suffix = '', reducedMotion }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.45 });
  const [display, setDisplay] = useState(reducedMotion ? value : 0);

  useEffect(() => {
    if (reducedMotion || !isInView) {
      if (reducedMotion) setDisplay(value);
      return undefined;
    }

    let rafId = 0;
    const duration = 900;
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

const TRACK_OPTIONS = [
  {
    id: 'expat',
    label: 'Salaried Expat (1040 + FEIE)',
    basePrice: 450,
    situation: 'expat-1040',
    planName: 'Essential Expat ($450)',
  },
  {
    id: 'pro',
    label: 'Executive / Investor (1040 + 1116 + FATCA)',
    basePrice: 890,
    situation: 'treaty-equity',
    planName: 'Global Professional ($890)',
  },
  {
    id: 'streamlined',
    label: 'Streamlined Catch-Up Amnesty (3 Yrs + 6 FBARs)',
    basePrice: 1450,
    situation: 'streamlined-amnesty',
    planName: 'Streamlined Offshore Scope ($1,450+)',
  },
  {
    id: 'llc',
    label: 'Non-Resident US LLC (Pro-Forma 1120 + 5472)',
    basePrice: 1350,
    situation: 'foreign-llc-5472',
    planName: 'Foreign-Owned US LLC ($1,350)',
  },
];

const FBAR_TIERS = [
  { id: '0-5', label: '0–5 accounts', delta: 0 },
  { id: '6-15', label: '6–15 accounts', delta: 140 },
  { id: '16+', label: '16+ accounts', delta: 280 },
];

const ADDONS = [
  { id: 'pfic', label: 'PFIC Mutual Fund Audit (Form 8621)', price: 220 },
  { id: 'state', label: 'State Part-Year / Nexus Return', price: 180 },
  { id: 'itin', label: 'CAA Passport Certification (Form W-7)', price: 320 },
];

/**
 * Option II Fiduciary Metrics & Interactive Fixed-Fee Scope Estimator
 * Crisp White architectural sheet pairing verified counters on the left with an
 * interactive fee & filing-scope calculator on the right.
 */
export function FeeEstimatorLedgerSection({ onLockEstimate, reducedMotion }) {
  const [trackId, setTrackId] = useState('pro');
  const [fbarTier, setFbarTier] = useState('0-5');
  const [selectedAddons, setSelectedAddons] = useState([]);

  const activeTrack = TRACK_OPTIONS.find((t) => t.id === trackId) || TRACK_OPTIONS[1];
  const activeFbar = FBAR_TIERS.find((f) => f.id === fbarTier) || FBAR_TIERS[0];

  const estimateTotal = useMemo(() => {
    const addonSum = selectedAddons.reduce((sum, id) => {
      const found = ADDONS.find((a) => a.id === id);
      return sum + (found ? found.price : 0);
    }, 0);
    return activeTrack.basePrice + activeFbar.delta + addonSum;
  }, [activeTrack, activeFbar, selectedAddons]);

  const toggleAddon = (id) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      id="estimator"
      aria-labelledby="estimator-heading"
      className="border-t border-ledger-border bg-white py-20 text-charcoal lg:py-24"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 lg:grid-cols-12 lg:items-start">
        {/* Left 6 Columns: Fiduciary Standards & Animated Counters */}
        <div className="lg:col-span-6">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-brass-dark">
            Fiduciary Benchmarks &amp; Scope
          </p>
          <h2
            id="estimator-heading"
            className="mt-3 font-display text-3xl font-semibold tracking-tight text-charcoal sm:text-4xl"
          >
            Verified compliance metrics with upfront fixed-fee quoting
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-stone-muted sm:text-base">
            Every engagement begins with a locked flat rate written before onboarding—never
            unpredictable hourly CPA billing.
          </p>

          {/* 2x2 Animated Counter Ledger */}
          <div className="mt-9 grid grid-cols-2 gap-x-8 gap-y-7 border-y border-ledger-border py-8">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-4xl font-semibold text-charcoal sm:text-[2.65rem]">
                  <LedgerStatCounter
                    value={stat.value}
                    decimals={stat.decimals || 0}
                    suffix={stat.suffix}
                    reducedMotion={reducedMotion}
                  />
                </div>
                <p className="mt-1 text-xs font-semibold tracking-wide uppercase text-brass-dark">
                  {stat.label}
                </p>
                <p className="mt-0.5 text-xs text-stone-muted">{stat.context}</p>
              </div>
            ))}
          </div>

          {/* 3 Editorial Credential Notes */}
          <div className="mt-8 space-y-5">
            {WHY_US_PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.title}
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: reducedMotion ? 0 : idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex items-start gap-4"
              >
                <span className="font-display text-base font-semibold tabular-nums text-brass-dark">
                  0{idx + 1}
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-charcoal">{pillar.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-stone-muted">
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right 6 Columns: Interactive Complexity & Flat-Fee Estimator */}
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-2xl border border-obsidian bg-obsidian p-7 text-ivory shadow-[0_24px_60px_rgba(13,17,23,0.12)] sm:p-9">
            <div className="flex items-center justify-between border-b border-white/15 pb-5">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-brass">
                  Interactive Fee Schedule
                </p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-ivory">
                  Estimate Your Flat Rate
                </h3>
              </div>
              <div className="text-right">
                <p className="text-[11px] uppercase tracking-wider text-ivory/60">
                  Estimated Scope
                </p>
                <p className="font-display text-3xl font-semibold text-brass tabular-nums">
                  ${estimateTotal.toLocaleString()}
                </p>
              </div>
            </div>

            {/* Step 1: Primary Track */}
            <div className="mt-6">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-ivory/75">
                1. Filing Classification
              </p>
              <div className="mt-3 grid grid-cols-1 gap-2">
                {TRACK_OPTIONS.map((option) => {
                  const selected = option.id === trackId;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setTrackId(option.id)}
                      className={`flex items-center justify-between rounded-lg border px-4 py-3 text-left text-xs font-medium cursor-pointer transition-colors ${
                        selected
                          ? 'border-brass bg-brass/15 text-ivory'
                          : 'border-white/15 bg-obsidian-soft text-ivory/75 hover:border-white/30 hover:text-ivory'
                      }`}
                    >
                      <span>{option.label}</span>
                      <span className="font-semibold tabular-nums text-brass">
                        ${option.basePrice.toLocaleString()}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Foreign Accounts */}
            <div className="mt-6">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-ivory/75">
                2. Foreign Bank &amp; Custody Accounts (FBAR / 8938)
              </p>
              <div className="mt-2.5 grid grid-cols-3 gap-2">
                {FBAR_TIERS.map((tier) => {
                  const selected = tier.id === fbarTier;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setFbarTier(tier.id)}
                      className={`rounded-lg border px-3 py-2.5 text-center text-xs font-medium cursor-pointer transition-colors ${
                        selected
                          ? 'border-brass bg-brass text-obsidian font-semibold'
                          : 'border-white/15 bg-obsidian-soft text-ivory/75 hover:border-white/30'
                      }`}
                    >
                      {tier.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Supplemental Schedules */}
            <div className="mt-6">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-ivory/75">
                3. Optional International Schedules
              </p>
              <div className="mt-2.5 space-y-2">
                {ADDONS.map((addon) => {
                  const checked = selectedAddons.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      aria-pressed={checked}
                      className={`flex w-full items-center justify-between rounded-lg border px-4 py-2.5 text-left text-xs cursor-pointer transition-colors ${
                        checked
                          ? 'border-brass/70 bg-brass/10 text-ivory'
                          : 'border-white/15 bg-obsidian-soft/70 text-ivory/70 hover:border-white/30'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <span
                          className={`flex h-4 w-4 items-center justify-center rounded border ${
                            checked
                              ? 'border-brass bg-brass text-obsidian'
                              : 'border-white/30'
                          }`}
                        >
                          {checked && <Check className="h-3 w-3" aria-hidden="true" />}
                        </span>
                        <span>{addon.label}</span>
                      </span>
                      <span className="tabular-nums text-brass">+${addon.price}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Lock Estimate Action */}
            <div className="mt-7 border-t border-white/15 pt-5">
              <button
                type="button"
                data-cursor="Book"
                onClick={() =>
                  onLockEstimate(
                    `${activeTrack.planName} · Custom Est. $${estimateTotal.toLocaleString()}`,
                    activeTrack.situation
                  )
                }
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brass px-5 py-3.5 text-sm font-semibold text-obsidian cursor-pointer transition-colors hover:bg-brass-dark hover:text-ivory"
              >
                Lock Estimate in Consultation Form
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <p className="mt-2.5 text-center text-[11px] text-ivory/60">
                Final fixed fee confirmed in writing after your 20-minute intake call.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
