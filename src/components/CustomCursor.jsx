import React, { useEffect, useRef, useState } from 'react';

/**
 * Custom editorial cursor: crisp 6px dot + smooth-lerped 34px follower ring.
 * Expands over links/interactive targets and shows "View" or "Book" labels on CTAs.
 * Automatically hidden on touch devices and when prefers-reduced-motion is active.
 */
export function CustomCursor({ reducedMotion, theme = 'ledger' }) {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState('');
  const [mode, setMode] = useState('default'); // 'default' | 'link' | 'cta'
  const [visible, setVisible] = useState(false);

  const isLedger = theme === 'ledger';

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') {
      setEnabled(false);
      return;
    }

    const isTouch =
      window.matchMedia('(pointer: coarse)').matches ||
      !window.matchMedia('(hover: hover)').matches ||
      window.innerWidth < 768;

    if (isTouch) {
      setEnabled(false);
      return;
    }

    setEnabled(true);

    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ring = { x: mouse.x, y: mouse.y };
    let rafId = 0;

    const onMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      setVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0) translate(-50%, -50%)`;
      }

      const target = e.target?.closest?.('[data-cursor], a, button');
      if (target) {
        const customLabel = target.getAttribute('data-cursor');
        if (customLabel === 'Book' || customLabel === 'View') {
          setMode('cta');
          setLabel(customLabel);
        } else {
          setMode('link');
          setLabel('');
        }
      } else {
        setMode('default');
        setLabel('');
      }
    };

    const onMouseLeave = () => setVisible(false);

    const animateRing = () => {
      ring.x += (mouse.x - ring.x) * 0.16;
      ring.y += (mouse.y - ring.y) * 0.16;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(animateRing);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    rafId = requestAnimationFrame(animateRing);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [reducedMotion]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[90] transition-opacity duration-200 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 h-1.5 w-1.5 rounded-full transition-transform duration-150 ${
          isLedger ? 'bg-brass' : 'bg-red'
        } ${mode === 'cta' ? 'scale-0' : 'scale-100'}`}
      />

      <div
        ref={ringRef}
        className={`fixed top-0 left-0 flex items-center justify-center rounded-full transition-[width,height,background-color,border-color] duration-200 ease-out ${
          mode === 'cta'
            ? isLedger
              ? 'h-16 w-16 bg-obsidian text-brass border border-brass shadow-md'
              : 'h-16 w-16 bg-navy text-white border border-navy shadow-md'
            : mode === 'link'
            ? isLedger
              ? 'h-11 w-11 border border-brass/80 bg-brass/12'
              : 'h-11 w-11 border border-red/70 bg-red/8'
            : isLedger
            ? 'h-8 w-8 border border-brass/45 bg-transparent'
            : 'h-8 w-8 border border-navy/40 bg-transparent'
        }`}
      >
        {mode === 'cta' && label && (
          <span className="text-[11px] font-semibold tracking-wider uppercase">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
