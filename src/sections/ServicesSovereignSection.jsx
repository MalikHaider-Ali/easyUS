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
 * Sovereign Practice Docket — Sticky 4-col Overview + 8-col Numbered Accordion List.
 * Distinct architectural layout from Option I's 3x2 card grid.
 */
export function ServicesSovereignSection({ onSelectMandate, reducedMotion }) {
  const [expandedId, setExpandedId] = useState(SERVICES[0].id);

  const toggleService = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="services"
      aria-labelledby="services-sovereign-heading"
      className="bg-white py-20 text-navy lg:py-28"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 lg:grid-cols-12 lg:gap-14">
        {/* Sticky Left Dossier Column (4 cols) */}
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-red">
              Practice Docket · 01–06
            </p>
            <h2
              id="services-sovereign-heading"
              className="mt-3 font-display text-3xl font-bold leading-[1.12] tracking-tight text-navy sm:text-4xl"
            >
              Every US cross-border filing discipline in-house
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-slate-muted sm:text-base">
              Inspect each compliance track to review exact IRS forms covered, bilateral
              treaty coordination, and deliverables before initiating intake.
            </p>

            <div className="mt-8 border-t border-border-hairline pt-6">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-navy">
                Standard Across All Engagements
              </p>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-muted">
                <li>· Dual review by Enrolled Agent or US CPA</li>
                <li>· Written fixed-fee quote prior to engagement</li>
                <li>· 256-bit TLS encrypted client vault</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Right Expandable Numbered Mandate Index (8 cols) */}
        <div className="border-t border-border-hairline lg:col-span-8">
          {SERVICES.map((service) => {
            const isOpen = expandedId === service.id;
            const mappedSituation = SITUATION_BY_SERVICE_ID[service.id] || 'expat-1040';

            return (
              <div
                key={service.id}
                className="border-b border-border-hairline transition-colors duration-200 hover:bg-off-white/70"
              >
                <button
                  type="button"
                  onClick={() => toggleService(service.id)}
                  aria-expanded={isOpen}
                  aria-controls={`sovereign-service-${service.id}`}
                  className="group flex w-full items-center justify-between gap-6 px-3 py-6 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
                >
                  <div className="flex items-baseline gap-5 sm:gap-7">
                    <span className="font-display text-xl font-bold tabular-nums text-red sm:text-2xl">
                      {service.index}
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-bold tracking-tight text-navy transition-colors group-hover:text-red sm:text-2xl">
                        {service.title}
                      </h3>
                      <p className="mt-1 text-xs font-medium tracking-wide text-slate-muted">
                        {service.deliverable}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                      isOpen
                        ? 'border-navy bg-navy text-white'
                        : 'border-border-hairline bg-off-white text-navy group-hover:border-navy'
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
                      id={`sovereign-service-${service.id}`}
                      initial={reducedMotion ? false : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={reducedMotion ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-3 pt-1 pb-7 pl-12 sm:pl-16">
                        <p className="max-w-2xl text-sm leading-relaxed text-slate-muted sm:text-base">
                          {service.summary}
                        </p>

                        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-border-hairline pt-4">
                          <span className="text-xs font-semibold tracking-[0.14em] uppercase text-navy/75">
                            Forms: {service.deliverable}
                          </span>

                          <button
                            type="button"
                            data-cursor="Book"
                            onClick={() => onSelectMandate(mappedSituation)}
                            className="inline-flex items-center gap-2 rounded-lg bg-red px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-red-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
                          >
                            Start This Filing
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
