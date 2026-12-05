import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const EDITORIAL_PHASES = [
  'Cross-Border Tax Advisory',
  'Treaty & FBAR Precision',
  'Ready for Review',
];

/**
 * Editorial Preloader (~1.75s total)
 * Supports both 'ledger' (Obsidian & Brass) and 'editorial' (Navy & Crimson) themes.
 */
export function Preloader({ reducedMotion, onComplete, theme = 'ledger' }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(reducedMotion);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const isLedger = theme === 'ledger';

  useEffect(() => {
    if (reducedMotion) {
      setDone(true);
      onCompleteRef.current?.();
      return undefined;
    }

    let rafId = 0;
    let finishTimer = 0;
    const duration = 1050;
    const start = performance.now();

    const step = (now) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - ratio, 4);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        finishTimer = window.setTimeout(() => {
          setDone(true);
          onCompleteRef.current?.();
        }, 140);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(finishTimer);
    };
  }, [reducedMotion]);

  const phaseIndex = progress < 38 ? 0 : progress < 82 ? 1 : 2;
  const ringRadius = 46;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const strokeDashoffset = ringCircumference * (1 - progress / 100);
  const accentHex = isLedger ? '#C59B5F' : '#B31942';

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          aria-hidden="true"
          initial={{ y: '0%' }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          className={`fixed inset-0 z-[100] flex flex-col justify-between overflow-hidden border-b-2 px-6 py-8 text-white sm:px-14 sm:py-12 ${
            isLedger ? 'border-brass bg-obsidian' : 'border-red bg-navy'
          }`}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(255,255,255,0.07)_0%,rgba(0,0,0,0)_64%)]"
          />

          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex items-center justify-between border-b border-white/15 pb-4 text-[11px] font-medium tracking-[0.2em] uppercase text-white/75"
          >
            <span>easyUS Tax</span>
            <span>Circular 230 Practice · 48 Jurisdictions</span>
          </motion.div>

          <div className="relative mx-auto flex max-w-2xl flex-col items-center text-center">
            <div className="relative mb-7 flex h-28 w-28 items-center justify-center sm:h-32 sm:w-32">
              <svg viewBox="0 0 112 112" className="h-full w-full -rotate-90" fill="none">
                <circle
                  cx="56"
                  cy="56"
                  r={ringRadius}
                  stroke="rgba(255,255,255,0.14)"
                  strokeWidth="1.25"
                />
                <circle
                  cx="56"
                  cy="56"
                  r="34"
                  stroke="rgba(255,255,255,0.2)"
                  strokeWidth="1"
                  strokeDasharray="3 5"
                />
                <circle
                  cx="56"
                  cy="56"
                  r={ringRadius}
                  stroke={accentHex}
                  strokeWidth="2.25"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={strokeDashoffset}
                />
              </svg>

              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-display text-xl font-bold tracking-tight text-white">
                  e<span className={isLedger ? 'italic text-brass' : 'italic text-red'}>U</span>S
                </span>
              </div>
            </div>

            <div className="overflow-hidden">
              <motion.h2
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-4xl font-bold tracking-tight text-white sm:text-6xl"
              >
                easy<span className={isLedger ? 'italic text-brass' : 'italic text-red'}>US</span> Tax
              </motion.h2>
            </div>

            <div className="mt-3 h-5 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.p
                  key={EDITORIAL_PHASES[phaseIndex]}
                  initial={{ y: 14, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -14, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="text-xs font-medium tracking-[0.22em] uppercase text-white/75"
                >
                  {EDITORIAL_PHASES[phaseIndex]}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          <div className="relative space-y-4">
            <div className="flex items-end justify-between">
              <div className="hidden sm:block">
                <p className="text-xs font-medium text-white/80">
                  Federal 1040 · FinCEN FBAR · Form 5472
                </p>
                <p className="mt-0.5 text-[11px] text-white/55">
                  Licensed Enrolled Agents &amp; CPAs
                </p>
              </div>

              <div className="ml-auto font-display text-6xl font-bold tabular-nums leading-none tracking-tight text-white sm:text-7xl">
                {String(progress).padStart(2, '0')}
                <span
                  className={`ml-1 text-2xl font-semibold sm:text-3xl ${
                    isLedger ? 'text-brass' : 'text-red'
                  }`}
                >
                  %
                </span>
              </div>
            </div>

            <div className="h-[2px] w-full overflow-hidden bg-white/15">
              <div
                className={`h-full w-full origin-left ${
                  isLedger
                    ? 'bg-gradient-to-r from-white/70 via-brass to-brass'
                    : 'bg-gradient-to-r from-white/80 via-red to-red'
                }`}
                style={{ transform: `scaleX(${progress / 100})` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
