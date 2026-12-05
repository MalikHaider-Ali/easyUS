import React from 'react';

const MARQUEE_TERMS = [
  'Expat Form 1040',
  'FBAR FinCEN 114',
  'FATCA Form 8938',
  'ITIN Certification',
  'Form 1040-NR',
  'Foreign LLC Form 5472',
  'Streamlined Amnesty',
  'Bilateral Treaty Relief',
];

/**
 * Single continuous editorial text marquee between sections.
 * Respects prefers-reduced-motion (CSS pauses animation) and pauses on hover.
 */
export function MarqueeSection({ theme = 'editorial' }) {
  const isLedger = theme === 'ledger';

  return (
    <section
      aria-label="Cross-border tax practice areas"
      className={`marquee-wrapper overflow-hidden border-y py-3.5 select-none ${
        isLedger
          ? 'border-brass/25 bg-obsidian-soft text-ivory'
          : 'border-navy bg-navy text-white'
      }`}
    >
      <div className="animate-editorial-marquee flex w-max items-center whitespace-nowrap">
        {[0, 1].map((dupIndex) => (
          <div
            key={dupIndex}
            aria-hidden={dupIndex === 1}
            className="flex items-center"
          >
            {MARQUEE_TERMS.map((term) => (
              <span key={`${dupIndex}-${term}`} className="flex items-center">
                <span
                  className={`px-6 text-xs font-medium tracking-[0.22em] uppercase sm:text-sm ${
                    isLedger ? 'text-ivory/85' : 'text-white/90'
                  }`}
                >
                  {term}
                </span>
                <span
                  aria-hidden="true"
                  className={`h-1.5 w-1.5 rounded-full ${
                    isLedger ? 'bg-brass' : 'bg-red'
                  }`}
                />
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
