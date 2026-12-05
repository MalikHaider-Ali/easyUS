import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Minus, Plus } from 'lucide-react';
import { SERVICES } from '../data/taxData.js';

const SITUATION_BY_SERVICE_ID = {
  'expat-1040': 'expat-1040',
  'fbar-fatca': 'expat-1040',
  streamlined: 'streamlined-amnesty',
  'foreign-llc': 'foreign-llc-5472',
  'treaty-relief': 'treaty-equity',
  'itin-estate': 'itin-estate',
};

/**
 * Option II Practice Index — 4-col Sticky Left Dossier + 8-col Numbered Accordion List.
 * Replaces card grids with an architectural parchment legal ledger index.
 */
export function ServicesLedgerSection({ onSelectMandate, reducedMotion }) {
  const [expandedId, setExpandedId] = useState(SERVICES[0].id);

  const toggleService = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="services"
      aria-labelledby="services-ledger-heading"
      className="bg-parchment py-20 text-charcoal lg:py-28"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 lg:grid-cols-12 lg:gap-14">
        {/* Sticky Left Dossier Column (4 cols) */}
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-brass-dark">
              Practice Index · 01–06
            </p>
            <h2
              id="services-ledger-heading"
              className="mt-3 font-display text-3xl font-semibold leading-[1.1] tracking-tight text-charcoal sm:text-4xl lg:text-[2.6rem]"
            >
              Every US cross-border filing discipline under one roof
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-stone-muted sm:text-base">
              Select a compliance track from the docket to inspect deliverables, IRS forms
              covered, and bilateral treaty coordination before initiating intake.
            </p>

            <div className="mt-8 border-t border-ledger-border pt-6">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-charcoal">
                Included in Every Mandate
              </p>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-stone-muted">
                <li>• Dual review by Enrolled Agent or US CPA</li>
                <li>• Written fixed-fee quote prior to engagement</li>
                <li>• 256-bit encrypted client portal exchange</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Right Expandable Numbered Accordion Index (8 cols) */}
        <div className="border-t border-ledger-border lg:col-span-8">
          {SERVICES.map((service) => {
            const isOpen = expandedId === service.id;
            const mappedSituation = SITUATION_BY_SERVICE_ID[service.id] || 'expat-1040';

            return (
              <div
                key={service.id}
                className="border-b border-ledger-border transition-colors duration-200 hover:bg-ivory/70"
              >
                <button
                  type="button"
                  onClick={() => toggleService(service.id)}
                  aria-expanded={isOpen}
                  aria-controls={`ledger-service-${service.id}`}
                  className="group flex w-full items-center justify-between gap-6 px-3 py-6 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-obsidian"
                >
                  <div className="flex items-baseline gap-5 sm:gap-7">
                    <span className="font-display text-xl font-semibold tabular-nums text-brass-dark sm:text-2xl">
                      {service.index}
                    </span>
                    <div>
                      <h3 className="font-display text-2xl font-semibold tracking-tight text-charcoal transition-colors group-hover:text-brass-dark sm:text-[1.75rem]">
                        {service.title}
                      </h3>
                      <p className="mt-1 text-xs font-medium tracking-wide text-stone-muted">
                        {service.deliverable}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                      isOpen
                        ? 'border-obsidian bg-obsidian text-brass'
                        : 'border-ledger-border bg-ivory text-charcoal group-hover:border-charcoal'
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`ledger-service-${service.id}`}
                      initial={reducedMotion ? false : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={reducedMotion ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-3 pt-1 pb-7 pl-12 sm:pl-16">
                        <p className="max-w-2xl text-sm leading-relaxed text-stone-muted sm:text-base">
                          {service.summary}
                        </p>

                        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-ledger-border/70 pt-4">
                          <span className="text-xs font-semibold tracking-[0.14em] uppercase text-charcoal/70">
                            Forms: {service.deliverable}
                          </span>

                          <button
                            type="button"
                            data-cursor="Book"
                            onClick={() => onSelectMandate(mappedSituation)}
                            className="inline-flex items-center gap-2 rounded-lg bg-obsidian px-4 py-2 text-xs font-semibold text-brass cursor-pointer transition-colors hover:bg-obsidian-soft"
                          >
                            Begin Assessment
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
