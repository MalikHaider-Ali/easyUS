import React from 'react';
import { NAV_LINKS } from '../data/taxData.js';

/**
 * Editorial Footer with section anchors and route-switching links.
 */
export function Footer({
  onNavigate,
  onNavigateRoute,
  currentRoute,
  theme = 'editorial',
}) {
  const isLedger = theme === 'ledger';

  const handleSectionLink = (e, href) => {
    e.preventDefault();
    if (currentRoute !== 'home' && onNavigateRoute) {
      onNavigateRoute('home', href);
    } else {
      onNavigate(href);
    }
  };

  return (
    <footer
      className={`relative border-t py-14 ${
        isLedger
          ? 'border-white/10 bg-obsidian text-ivory/85'
          : 'border-navy/20 bg-navy-deep text-white/85'
      }`}
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-8 border-b border-white/15 pb-10 md:flex-row md:items-center">
          <div>
            <a
              href="#top"
              onClick={(e) => handleSectionLink(e, '#top')}
              className="font-display text-xl font-bold tracking-tight text-white"
            >
              easy<span className={isLedger ? 'text-brass' : 'text-red'}>US</span> Tax
            </a>
            <p className="mt-2.5 max-w-md text-xs leading-relaxed text-white/70">
              Fixed-fee US expat tax preparation, FBAR/FATCA compliance, and bilateral treaty
              advisory for Americans abroad and international founders.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleSectionLink(e, link.href)}
                className={`transition-colors ${
                  isLedger ? 'hover:text-brass' : 'hover:text-white'
                }`}
              >
                {link.label}
              </a>
            ))}
            {onNavigateRoute && (
              <>
                <button
                  type="button"
                  onClick={() => onNavigateRoute('security')}
                  className={`cursor-pointer transition-colors ${
                    isLedger ? 'hover:text-brass' : 'hover:text-white'
                  }`}
                >
                  Security &amp; Circular 230
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateRoute('treaties')}
                  className={`cursor-pointer transition-colors ${
                    isLedger ? 'hover:text-brass' : 'hover:text-white'
                  }`}
                >
                  Treaty Coverage
                </button>
              </>
            )}
            <a
              href="#consultation"
              onClick={(e) => handleSectionLink(e, '#consultation')}
              className={`font-semibold text-white underline decoration-2 underline-offset-4 transition-colors ${
                isLedger
                  ? 'decoration-brass hover:text-brass'
                  : 'decoration-red hover:text-white/90'
              }`}
            >
              Consultation
            </a>
          </nav>
        </div>

        <div className="mt-7 flex flex-col justify-between gap-4 text-xs text-white/60 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} easyUS Tax Advisory. All rights reserved.</p>
          <p>
            IRS Circular 230 Notice: Consultation intake does not create CPA-client privilege
            until a signed engagement letter is executed.
          </p>
        </div>
      </div>
    </footer>
  );
}
