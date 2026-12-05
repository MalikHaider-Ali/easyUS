import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/taxData.js';

/**
 * Editorial 3-Zone Top Navigation Bar:
 * [Brand Wordmark] — [5 single-line nav links] — [1 primary CTA]
 */
export function Navbar({
  onNavigate,
  onBookClick,
  onNavigateRoute,
  currentRoute,
  reducedMotion,
  theme = 'editorial',
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('');

  const isLedger = theme === 'ledger';
  const isSovereign = theme === 'sovereign';
  const isDarkTop = (isLedger || isSovereign) && currentRoute === 'home' && !scrolled;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
      if (window.scrollY < 260) {
        setActiveHref('');
      }
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (currentRoute !== 'home') {
      setActiveHref('');
      return;
    }

    const ids = NAV_LINKS.map((l) => l.href.replace('#', ''));
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [currentRoute]);

  const handleLinkClick = (event, href) => {
    event.preventDefault();
    setMobileOpen(false);
    if (currentRoute !== 'home') {
      onNavigateRoute('home', href);
    } else {
      setActiveHref(href === '#top' ? '' : href);
      onNavigate(href);
    }
  };

  const headerSurface = scrolled
    ? isLedger
      ? 'bg-ivory border-b border-ledger-border shadow-[0_1px_16px_rgba(13,17,23,0.06)]'
      : 'bg-white border-b border-border-hairline shadow-[0_1px_16px_rgba(10,49,97,0.06)]'
    : isDarkTop
    ? isLedger
      ? 'bg-obsidian/92 border-b border-white/10'
      : 'bg-[#041630]/92 border-b border-white/10'
    : isLedger
    ? 'bg-ivory/95 border-b border-ledger-border'
    : 'bg-off-white/95 border-b border-border-hairline/70';

  return (
    <motion.header
      initial={reducedMotion ? false : { y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-200 ${headerSurface}`}
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-8 px-6 py-3.5">
        {/* Zone 1: Clean single-line Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => handleLinkClick(e, '#top')}
          className={`font-display text-xl font-bold tracking-tight whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 ${
            isDarkTop
              ? isLedger
                ? 'text-ivory focus-visible:outline-brass'
                : 'text-white focus-visible:outline-white'
              : isLedger
              ? 'text-charcoal focus-visible:outline-obsidian'
              : 'text-navy focus-visible:outline-navy'
          }`}
        >
          easy
          <span className={isLedger ? (isDarkTop ? 'text-brass' : 'text-brass-dark') : 'text-red'}>
            US
          </span>{' '}
          Tax
        </a>

        {/* Zone 2: Single-line editorial text links */}
        <nav
          aria-label="Primary navigation"
          className={`hidden md:flex items-center gap-7 text-sm font-medium ${
            isDarkTop
              ? isLedger
                ? 'text-ivory/80'
                : 'text-white/85'
              : isLedger
              ? 'text-charcoal/80'
              : 'text-navy/80'
          }`}
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 ${
                  isDarkTop
                    ? isLedger
                      ? 'hover:text-ivory focus-visible:outline-brass'
                      : 'hover:text-white focus-visible:outline-white'
                    : isLedger
                    ? 'hover:text-charcoal focus-visible:outline-obsidian'
                    : 'hover:text-navy focus-visible:outline-navy'
                } ${
                  isActive
                    ? isDarkTop
                      ? isLedger
                        ? 'text-ivory font-semibold'
                        : 'text-white font-semibold'
                      : isLedger
                      ? 'text-charcoal font-semibold'
                      : 'text-navy font-semibold'
                    : ''
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className={`absolute bottom-0 left-0 right-0 h-[1.5px] ${
                      isLedger ? 'bg-brass' : 'bg-red'
                    }`}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            data-cursor="Book"
            onClick={() => {
              if (currentRoute !== 'home') {
                onNavigateRoute('home', '#consultation');
              } else {
                onBookClick();
              }
            }}
            className={`hidden sm:inline-flex items-center justify-center rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 ${
              isDarkTop
                ? isLedger
                  ? 'bg-brass text-obsidian hover:bg-brass-dark hover:text-ivory focus-visible:outline-brass'
                  : 'bg-red text-white hover:bg-red-dark focus-visible:outline-white'
                : isLedger
                ? 'bg-obsidian text-brass hover:bg-obsidian-soft focus-visible:outline-obsidian'
                : 'bg-navy text-white hover:bg-navy-deep focus-visible:outline-navy'
            }`}
          >
            Book Free Consultation
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border md:hidden cursor-pointer focus-visible:outline-2 ${
              isDarkTop
                ? isLedger
                  ? 'border-white/20 text-ivory hover:bg-white/10 focus-visible:outline-brass'
                  : 'border-white/25 text-white hover:bg-white/10 focus-visible:outline-white'
                : isLedger
                ? 'border-ledger-border text-charcoal hover:bg-parchment focus-visible:outline-obsidian'
                : 'border-border-hairline text-navy hover:bg-white focus-visible:outline-navy'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className={`overflow-hidden border-t md:hidden ${
              isLedger
                ? 'border-ledger-border bg-ivory'
                : 'border-border-hairline bg-white'
            }`}
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1 px-6 py-4">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium ${
                    isLedger
                      ? 'text-charcoal hover:bg-parchment'
                      : 'text-navy hover:bg-off-white'
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  if (currentRoute !== 'home') {
                    onNavigateRoute('home', '#consultation');
                  } else {
                    onBookClick();
                  }
                }}
                className={`mt-2 w-full rounded-lg px-4 py-3 text-sm font-semibold cursor-pointer ${
                  isLedger
                    ? 'bg-obsidian text-brass hover:bg-obsidian-soft'
                    : 'bg-red text-white hover:bg-red-dark'
                }`}
              >
                Book Free Consultation
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
