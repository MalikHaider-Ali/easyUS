import React from 'react';
import { ArrowLeft, ArrowRight, ShieldCheck, Globe2, Lock } from 'lucide-react';
import { MagneticButton } from '../components/MagneticButton.jsx';

const ROUTE_CONTENT = {
  security: {
    eyebrow: 'Data Protection & Circular 230',
    title: 'How we safeguard cross-border taxpayer records',
    intro:
      'Cross-border tax filings involve passport data, foreign bank balances, and corporate ownership schedules. Our intake architecture intentionally separates initial discovery from encrypted vault storage.',
    cards: [
      {
        title: 'Zero-SSN Public Intake Policy',
        detail:
          'Public consultation requests never collect Social Security Numbers, ITINs, passport scans, or foreign bank account numbers. Automated client-side and server-side validation blocks accidental 9-digit tax ID entry.',
      },
      {
        title: '256-Bit TLS Vault & Least-Privilege Access',
        detail:
          'Financial statements, W-2/P60 records, and signed Form 8879 e-file authorizations are exchanged exclusively inside our encrypted client portal with audit-logged CPA access.',
      },
      {
        title: 'IRS Circular 230 & FinCEN Compliance',
        detail:
          'Every return is reviewed and electronically transmitted by an IRS-authorized Enrolled Agent or CPA following Publication 4557 data-security safeguards.',
      },
    ],
  },
  treaties: {
    eyebrow: 'Bilateral Treaty Coverage',
    title: 'Coordinated US treaty positions across 48 jurisdictions',
    intro:
      'Dual taxation happens when foreign residency rules clash with US worldwide income taxation. We align Form 1116 Foreign Tax Credits, Form 2555 exclusions, and Form 8833 treaty disclosures.',
    cards: [
      {
        title: 'United Kingdom & Europe (HMRC ↔ IRS)',
        detail:
          'Harmonized handling of UK ISAs, SIPP pension contributions, non-dom remittance claims, and US RSU vesting schedules across split-year moves.',
      },
      {
        title: 'UAE, Saudi Arabia & GCC Corridors',
        detail:
          'Structuring Form 2555 Foreign Earned Income Exclusion and housing allowances for zero-income-tax jurisdictions alongside FBAR reporting.',
      },
      {
        title: 'Pakistan, India & Canada (NRE/NRO, PFIC, TFSA)',
        detail:
          'Proactive PFIC Form 8621 analysis on foreign mutual funds, Indian NRE/NRO interest reporting, and Form 3520 foreign gift compliance.',
      },
    ],
  },
};

/**
 * Editorial sub-route detail view rendered inside Framer Motion AnimatePresence
 * with the #0A3161 Navy Wipe page transition.
 */
export function SecondaryRouteView({
  route,
  onBackHome,
  onBookConsultation,
  reducedMotion,
  theme = 'editorial',
}) {
  const isLedger = theme === 'ledger';
  const content = ROUTE_CONTENT[route] || ROUTE_CONTENT.security;

  return (
    <article
      className={`min-h-[82vh] pt-32 pb-24 ${
        isLedger ? 'bg-parchment text-charcoal' : 'bg-off-white text-navy'
      }`}
    >
      <div className="mx-auto max-w-5xl px-6">
        <button
          type="button"
          onClick={() => onBackHome('#top')}
          className={`inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase cursor-pointer ${
            isLedger
              ? 'text-charcoal hover:text-brass-dark'
              : 'text-navy hover:text-red'
          }`}
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Overview
        </button>

        <header
          className={`mt-8 border-b pb-10 ${
            isLedger ? 'border-ledger-border' : 'border-border-hairline'
          }`}
        >
          <div
            className={`flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase ${
              isLedger ? 'text-brass-dark' : 'text-red'
            }`}
          >
            {route === 'security' ? (
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Globe2 className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{content.eyebrow}</span>
          </div>

          <h1
            className={`mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl ${
              isLedger ? 'text-charcoal' : 'text-navy'
            }`}
          >
            {content.title}
          </h1>

          <p
            className={`mt-5 max-w-2xl text-base leading-relaxed sm:text-lg ${
              isLedger ? 'text-stone-muted' : 'text-slate-muted'
            }`}
          >
            {content.intro}
          </p>
        </header>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {content.cards.map((card, index) => (
            <div
              key={card.title}
              className={`flex flex-col justify-between rounded-xl border p-7 ${
                isLedger
                  ? 'border-ledger-border bg-ivory'
                  : 'border-border-hairline bg-white'
              }`}
            >
              <div>
                <span
                  className={`font-display text-sm font-semibold ${
                    isLedger ? 'text-brass-dark' : 'text-red'
                  }`}
                >
                  0{index + 1}
                </span>
                <h2
                  className={`mt-4 font-display text-xl font-bold ${
                    isLedger ? 'text-charcoal' : 'text-navy'
                  }`}
                >
                  {card.title}
                </h2>
                <p
                  className={`mt-3 text-sm leading-relaxed ${
                    isLedger ? 'text-stone-muted' : 'text-slate-muted'
                  }`}
                >
                  {card.detail}
                </p>
              </div>
              <div
                className={`mt-6 flex items-center gap-2 border-t pt-4 text-xs font-medium ${
                  isLedger
                    ? 'border-ledger-border text-charcoal/75'
                    : 'border-border-hairline text-navy/75'
                }`}
              >
                <Lock
                  className={`h-3.5 w-3.5 ${
                    isLedger ? 'text-brass-dark' : 'text-red'
                  }`}
                  aria-hidden="true"
                />
                <span>Verified Practice Standard</span>
              </div>
            </div>
          ))}
        </div>

        <div
          className={`mt-12 flex flex-wrap items-center justify-between gap-6 rounded-xl border p-8 ${
            isLedger
              ? 'border-obsidian bg-obsidian text-ivory'
              : 'border-navy bg-navy text-white'
          }`}
        >
          <div>
            <h2 className="font-display text-2xl font-bold">
              Need clarity on your specific jurisdiction?
            </h2>
            <p
              className={`mt-1.5 text-sm ${
                isLedger ? 'text-ivory/75' : 'text-white/75'
              }`}
            >
              Schedule a 20-minute intake review—never share sensitive IDs until portal onboarding.
            </p>
          </div>
          <MagneticButton
            variant={isLedger ? 'brass' : 'primary'}
            onClick={onBookConsultation}
            reducedMotion={reducedMotion}
            cursorLabel="Book"
          >
            Book Free Consultation
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </MagneticButton>
        </div>
      </div>
    </article>
  );
}
