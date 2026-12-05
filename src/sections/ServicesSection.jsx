import React from 'react';
import { motion } from 'framer-motion';
import {
  FileText,
  Landmark,
  ShieldCheck,
  Building2,
  Globe2,
  Scale,
} from 'lucide-react';
import { SERVICES } from '../data/taxData.js';

const ICON_MAP = {
  FileText,
  Landmark,
  ShieldCheck,
  Building2,
  Globe2,
  Scale,
};

/**
 * Editorial Services Grid
 * Uses clean clip-path inset wipe reveals and subtle crimson top-border hover reveals.
 */
export function ServicesSection({ reducedMotion }) {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-6 border-b border-border-hairline pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-red">
              Practice Scope
            </p>
            <h2
              id="services-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl"
            >
              Specialized US tax preparation across every border
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-slate-muted lg:col-span-5 sm:text-base">
            From straightforward Form 1040 expat filings to penalty-free streamlined amnesty
            and non-resident Delaware LLCs, every engagement is handled in-house.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-border-hairline bg-border-hairline md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => {
            const Icon = ICON_MAP[service.icon] || FileText;
            return (
              <motion.article
                key={service.id}
                data-cursor="View"
                initial={
                  reducedMotion
                    ? false
                    : { clipPath: 'inset(0 0 18% 0)', opacity: 0, y: 14 }
                }
                whileInView={{ clipPath: 'inset(0 0 0% 0)', opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: reducedMotion ? 0 : (index % 3) * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative flex flex-col justify-between bg-white p-7 transition-colors duration-200 hover:bg-off-white/75"
              >
                {/* Animated crimson top hairline reveal on hover */}
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 right-0 h-[2px] origin-left scale-x-0 bg-red transition-transform duration-300 ease-out group-hover:scale-x-100"
                />

                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-sm font-semibold tabular-nums text-red">
                      {service.index}
                    </span>
                    <Icon
                      className="h-5 w-5 text-navy/70 transition-transform duration-300 group-hover:rotate-6 group-hover:text-navy"
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="mt-6 font-display text-xl font-bold text-navy">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-muted">
                    {service.summary}
                  </p>
                </div>

                <p className="mt-6 border-t border-border-hairline pt-4 text-xs font-medium tracking-wide text-navy/80">
                  {service.deliverable}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
