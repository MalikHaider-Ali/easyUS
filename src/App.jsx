import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Layers } from 'lucide-react';
import { useMediaPreferences } from './hooks/useMediaPreferences.js';
import { useLenis } from './hooks/useLenis.js';
import { Preloader } from './components/Preloader.jsx';
import { CustomCursor } from './components/CustomCursor.jsx';
import { ScrollProgressBar } from './components/ScrollProgressBar.jsx';
import { Navbar } from './components/Navbar.jsx';
import { HeroSection } from './sections/HeroSection.jsx';
import { HeroSovereignSection } from './sections/HeroSovereignSection.jsx';
import { MarqueeSection } from './sections/MarqueeSection.jsx';
import { TrustStripSection } from './sections/TrustStripSection.jsx';
import { ServicesSection } from './sections/ServicesSection.jsx';
import { ServicesSovereignSection } from './sections/ServicesSovereignSection.jsx';
import { HowItWorksSection } from './sections/HowItWorksSection.jsx';
import { WhyUsSection } from './sections/WhyUsSection.jsx';
import { WhyUsSovereignSection } from './sections/WhyUsSovereignSection.jsx';
import { PricingSection } from './sections/PricingSection.jsx';
import { PricingSovereignSection } from './sections/PricingSovereignSection.jsx';
import { TestimonialsSection } from './sections/TestimonialsSection.jsx';
import { FaqSection } from './sections/FaqSection.jsx';
import { CtaAndConsultationSection } from './sections/CtaAndConsultationSection.jsx';
import { SecondaryRouteView } from './sections/SecondaryRouteView.jsx';
import { Footer } from './sections/Footer.jsx';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const { prefersReducedMotion, isMobile } = useMediaPreferences();
  const { scrollToSection } = useLenis(prefersReducedMotion);
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [preselectedPlan, setPreselectedPlan] = useState('');
  const [preselectedSituation, setPreselectedSituation] = useState('');
  const [currentRoute, setCurrentRoute] = useState('home');
  // Defaults to Option II ('sovereign') while keeping Option I ('editorial') toggleable
  const [edition, setEdition] = useState('sovereign');
  const [wipeActive, setWipeActive] = useState(false);

  // Subtle GSAP data-speed parallax controller + ScrollTrigger layout sync
  useEffect(() => {
    if (prefersReducedMotion || isMobile || currentRoute !== 'home') {
      return undefined;
    }

    const ctx = gsap.context(() => {
      const elements = gsap.utils.toArray('[data-speed]');
      elements.forEach((el) => {
        const speed = parseFloat(el.getAttribute('data-speed') || '1');
        const yDelta = (1 - speed) * 140;
        gsap.to(el, {
          y: yDelta,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      });
    });

    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 140);

    return () => {
      window.clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, [prefersReducedMotion, isMobile, currentRoute, edition]);

  /**
   * Navy Wipe Route Transition
   */
  const handleNavigateRoute = useCallback(
    (nextRoute, targetSection = null) => {
      if (nextRoute === currentRoute && targetSection) {
        scrollToSection(targetSection);
        return;
      }

      if (prefersReducedMotion) {
        setCurrentRoute(nextRoute);
        window.scrollTo({ top: 0, behavior: 'auto' });
        if (targetSection) {
          requestAnimationFrame(() => scrollToSection(targetSection));
        }
        return;
      }

      setWipeActive(true);
      setTimeout(() => {
        setCurrentRoute(nextRoute);
        window.scrollTo({ top: 0, behavior: 'auto' });
        ScrollTrigger.refresh();
        if (targetSection) {
          setTimeout(() => scrollToSection(targetSection), 120);
        }
      }, 320);

      setTimeout(() => {
        setWipeActive(false);
      }, 720);
    },
    [currentRoute, prefersReducedMotion, scrollToSection]
  );

  /**
   * Switch between Option II (Sovereign) and Option I (Editorial) with a clean Navy Wipe
   */
  const handleToggleEdition = useCallback(
    (nextEdition) => {
      if (nextEdition === edition) return;

      if (prefersReducedMotion) {
        setEdition(nextEdition);
        setCurrentRoute('home');
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }

      setWipeActive(true);
      setTimeout(() => {
        setEdition(nextEdition);
        setCurrentRoute('home');
        window.scrollTo({ top: 0, behavior: 'auto' });
      }, 320);

      setTimeout(() => {
        ScrollTrigger.refresh();
        setWipeActive(false);
      }, 720);
    },
    [edition, prefersReducedMotion]
  );

  const handleBookClick = useCallback(() => {
    if (currentRoute !== 'home') {
      handleNavigateRoute('home', '#consultation');
    } else {
      scrollToSection('#consultation');
    }
  }, [currentRoute, handleNavigateRoute, scrollToSection]);

  const handleSelectPlan = useCallback(
    (planLabel) => {
      setPreselectedPlan(planLabel);
      if (currentRoute !== 'home') {
        handleNavigateRoute('home', '#consultation');
      } else {
        scrollToSection('#consultation');
      }
    },
    [currentRoute, handleNavigateRoute, scrollToSection]
  );

  const handleSelectMandate = useCallback(
    (situationKey) => {
      setPreselectedSituation(situationKey);
      if (currentRoute !== 'home') {
        handleNavigateRoute('home', '#consultation');
      } else {
        scrollToSection('#consultation');
      }
    },
    [currentRoute, handleNavigateRoute, scrollToSection]
  );

  return (
    <MotionConfig reducedMotion={prefersReducedMotion ? 'always' : 'user'}>
      <div className="min-h-screen bg-off-white text-navy antialiased selection:bg-navy selection:text-white">
        {/* Sub-2s Editorial Preloader Curtain */}
        <Preloader
          theme="editorial"
          reducedMotion={prefersReducedMotion}
          onComplete={() => setPreloaderDone(true)}
        />

        {/* Custom Desktop Cursor ("View" / "Book") */}
        <CustomCursor theme="editorial" reducedMotion={prefersReducedMotion} />

        {/* Subtle Top Scroll Progress */}
        <ScrollProgressBar theme="editorial" reducedMotion={prefersReducedMotion} />

        {/* Framer Motion #0A3161 Navy Wipe Page & Edition Transition Curtain */}
        <AnimatePresence>
          {wipeActive && (
            <motion.div
              aria-hidden="true"
              initial={{ scaleY: 0, originY: 1 }}
              animate={{ scaleY: 1, originY: 1 }}
              exit={{ scaleY: 0, originY: 0 }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-0 z-[95] bg-navy"
            />
          )}
        </AnimatePresence>

        {/* Accessible Skip-to-Content Link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[80] focus:rounded-lg focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <Navbar
          theme={edition}
          onNavigate={scrollToSection}
          onBookClick={handleBookClick}
          onNavigateRoute={handleNavigateRoute}
          currentRoute={currentRoute}
          reducedMotion={prefersReducedMotion}
        />

        <main id="main-content">
          <AnimatePresence mode="wait">
            {currentRoute === 'home' ? (
              <motion.div
                key={`route-home-${edition}`}
                initial={prefersReducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                {edition === 'sovereign' ? (
                  <>
                    <HeroSovereignSection
                      onBookClick={handleBookClick}
                      onSelectMandate={handleSelectMandate}
                      onServicesClick={() => scrollToSection('#services')}
                      prefersReducedMotion={prefersReducedMotion}
                      isMobile={isMobile}
                      preloaderDone={preloaderDone}
                    />

                    <MarqueeSection />

                    <ServicesSovereignSection
                      onSelectMandate={handleSelectMandate}
                      reducedMotion={prefersReducedMotion}
                    />

                    <HowItWorksSection
                      reducedMotion={prefersReducedMotion}
                      isMobile={isMobile}
                    />

                    <WhyUsSovereignSection
                      onBookClick={handleBookClick}
                      reducedMotion={prefersReducedMotion}
                    />

                    <PricingSovereignSection
                      onSelectPlan={handleSelectPlan}
                      reducedMotion={prefersReducedMotion}
                    />

                    <TestimonialsSection
                      reducedMotion={prefersReducedMotion}
                      isMobile={isMobile}
                    />

                    <FaqSection reducedMotion={prefersReducedMotion} />

                    <CtaAndConsultationSection
                      preselectedPlan={preselectedPlan}
                      preselectedSituation={preselectedSituation}
                      prefersReducedMotion={prefersReducedMotion}
                      onNavigateRoute={handleNavigateRoute}
                    />
                  </>
                ) : (
                  <>
                    <HeroSection
                      onBookClick={handleBookClick}
                      onServicesClick={() => scrollToSection('#services')}
                      prefersReducedMotion={prefersReducedMotion}
                      isMobile={isMobile}
                      preloaderDone={preloaderDone}
                    />

                    <MarqueeSection />

                    <TrustStripSection />

                    <ServicesSection reducedMotion={prefersReducedMotion} />

                    <HowItWorksSection
                      reducedMotion={prefersReducedMotion}
                      isMobile={isMobile}
                    />

                    <WhyUsSection reducedMotion={prefersReducedMotion} />

                    <PricingSection
                      onSelectPlan={handleSelectPlan}
                      reducedMotion={prefersReducedMotion}
                    />

                    <TestimonialsSection
                      reducedMotion={prefersReducedMotion}
                      isMobile={isMobile}
                    />

                    <FaqSection reducedMotion={prefersReducedMotion} />

                    <CtaAndConsultationSection
                      preselectedPlan={preselectedPlan}
                      preselectedSituation={preselectedSituation}
                      prefersReducedMotion={prefersReducedMotion}
                      onNavigateRoute={handleNavigateRoute}
                    />
                  </>
                )}
              </motion.div>
            ) : (
              <motion.div
                key={`route-${currentRoute}`}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <SecondaryRouteView
                  route={currentRoute}
                  onBackHome={(anchor) => handleNavigateRoute('home', anchor)}
                  onBookConsultation={handleBookClick}
                  reducedMotion={prefersReducedMotion}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <Footer
          onNavigate={scrollToSection}
          onNavigateRoute={handleNavigateRoute}
          currentRoute={currentRoute}
        />

        {/* Subtle Floating Edition Switcher for comparing Option I vs Option II */}
        <div
          role="group"
          aria-label="Design edition switcher"
          className="fixed bottom-4 right-4 z-[70] flex items-center gap-1 rounded-xl border border-navy/20 bg-white/95 p-1 shadow-[0_8px_28px_rgba(6,24,48,0.18)]"
        >
          <span className="hidden items-center gap-1.5 px-2.5 text-[11px] font-semibold tracking-wider uppercase text-navy/65 sm:inline-flex">
            <Layers className="h-3.5 w-3.5 text-red" aria-hidden="true" />
            Theme
          </span>
          <button
            type="button"
            onClick={() => handleToggleEdition('editorial')}
            className={`rounded-lg px-2.5 py-1.5 text-[11px] font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              edition === 'editorial'
                ? 'bg-navy text-white'
                : 'text-navy/75 hover:bg-off-white hover:text-navy'
            }`}
          >
            01 Light
          </button>
          <button
            type="button"
            onClick={() => handleToggleEdition('sovereign')}
            className={`rounded-lg px-2.5 py-1.5 text-[11px] font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              edition === 'sovereign'
                ? 'bg-red text-white'
                : 'text-navy/75 hover:bg-off-white hover:text-navy'
            }`}
          >
            02 Sovereign
          </button>
        </div>
      </div>
    </MotionConfig>
  );
}
