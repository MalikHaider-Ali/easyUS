import React from 'react';
import { motion } from 'framer-motion';
import { Lock, ShieldCheck, FileCheck2, ArrowUpRight } from 'lucide-react';
import { ConsultationForm } from '../components/ConsultationForm.jsx';

/**
 * Final CTA & Book Consultation Section
 * Intentionally flat architectural Swiss-editorial layout (3D lives in Hero ONLY).
 */
export function CtaAndConsultationSection({
  preselectedPlan = '',
  preselectedSituation = '',
  prefersReducedMotion = false,
  onNavigateRoute,
  theme = 'editorial',
}) {
  const isLedger = theme === 'ledger';

  return (
    <section
      id="consultation"
      aria-labelledby="consultation-heading"
      className={`relative border-t py-20 sm:py-24 ${
        isLedger
          ? 'border-ledger-border bg-parchment text-charcoal'
          : 'border-border-hairline bg-off-white text-navy'
      }`}
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 lg:grid-cols-12 lg:items-start">
        {/* Left Column: Fiduciary Trust Summary & Secondary Route Links */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <p
            className={`text-xs font-semibold tracking-[0.18em] uppercase ${
              isLedger ? 'text-brass-dark' : 'text-red'
            }`}
          >
            Schedule Intake
          </p>
          <h2
            id="consultation-heading"
            className={`mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl ${
              isLedger ? 'text-charcoal' : 'text-navy'
            }`}
          >
            Resolve your US filing position with confidence
          </h2>
          <p
            className={`mt-5 text-base leading-relaxed ${
              isLedger ? 'text-stone-muted' : 'text-slate-muted'
            }`}
          >
            Speak directly with a licensed Enrolled Agent or CPA experienced in cross-border
            income exclusions, FBAR catch-up amnesty, and non-resident Delaware LLCs.
          </p>

          <dl
            className={`mt-8 space-y-5 border-t pt-7 ${
              isLedger ? 'border-ledger-border' : 'border-border-hairline'
            }`}
          >
            <div className="flex items-start gap-3.5">
              <Lock
                className={`mt-0.5 h-5 w-5 shrink-0 ${
                  isLedger ? 'text-brass-dark' : 'text-red'
                }`}
                aria-hidden="true"
              />
              <div>
                <dt
                  className={`text-sm font-semibold ${
                    isLedger ? 'text-charcoal' : 'text-navy'
                  }`}
                >
                  Zero-SSN Public Consultation Form
                </dt>
                <dd
                  className={`mt-1 text-xs leading-relaxed ${
                    isLedger ? 'text-stone-muted' : 'text-slate-muted'
                  }`}
                >
                  Never send tax IDs or statements by email. Document uploads happen strictly
                  inside your encrypted 256-bit client vault after onboarding.
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <ShieldCheck
                className={`mt-0.5 h-5 w-5 shrink-0 ${
                  isLedger ? 'text-charcoal' : 'text-navy'
                }`}
                aria-hidden="true"
              />
              <div>
                <dt
                  className={`text-sm font-semibold ${
                    isLedger ? 'text-charcoal' : 'text-navy'
                  }`}
                >
                  IRS Circular 230 Representation
                </dt>
                <dd
                  className={`mt-1 text-xs leading-relaxed ${
                    isLedger ? 'text-stone-muted' : 'text-slate-muted'
                  }`}
                >
                  Credentialed practitioners authorized across all 50 US states and
                  international taxpayer jurisdictions.
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <FileCheck2
                className={`mt-0.5 h-5 w-5 shrink-0 ${
                  isLedger ? 'text-charcoal' : 'text-navy'
                }`}
                aria-hidden="true"
              />
              <div>
                <dt
                  className={`text-sm font-semibold ${
                    isLedger ? 'text-charcoal' : 'text-navy'
                  }`}
                >
                  Written Fixed-Fee Proposal
                </dt>
                <dd
                  className={`mt-1 text-xs leading-relaxed ${
                    isLedger ? 'text-stone-muted' : 'text-slate-muted'
                  }`}
                >
                  Receive a locked flat-rate scope quote within 24 hours of your 20-minute
                  assessment call.
                </dd>
              </div>
            </div>
          </dl>

          {onNavigateRoute && (
            <div
              className={`mt-8 flex flex-wrap gap-4 border-t pt-6 text-xs font-semibold ${
                isLedger
                  ? 'border-ledger-border text-charcoal'
                  : 'border-border-hairline text-navy'
              }`}
            >
              <button
                type="button"
                data-cursor="View"
                onClick={() => onNavigateRoute('security')}
                className={`inline-flex items-center gap-1 underline underline-offset-4 cursor-pointer ${
                  isLedger
                    ? 'decoration-brass-dark/70 hover:text-brass-dark'
                    : 'decoration-red/60 hover:text-red'
                }`}
              >
                Read Security &amp; Encryption Architecture
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                data-cursor="View"
                onClick={() => onNavigateRoute('treaties')}
                className={`inline-flex items-center gap-1 underline underline-offset-4 cursor-pointer ${
                  isLedger
                    ? 'decoration-charcoal/40 hover:text-brass-dark'
                    : 'decoration-navy/40 hover:text-red'
                }`}
              >
                View Bilateral Treaty Coverage
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          )}
        </motion.div>

        {/* Right Column: Validated Zero-SSN Consultation Form */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <ConsultationForm
            preselectedPlan={preselectedPlan}
            preselectedSituation={preselectedSituation}
            reducedMotion={prefersReducedMotion}
            theme={theme}
          />
        </motion.div>
      </div>
    </section>
  );
}
