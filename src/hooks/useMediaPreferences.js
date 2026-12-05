import { useEffect, useState } from 'react';

/**
 * Tracks user accessibility preference for reduced motion and mobile viewport width.
 * Used to disable heavy 3D animations / parallax and reduce instanced star count on mobile.
 */
export function useMediaPreferences() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.innerWidth < 768;
  });

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleMotionChange = (event) => {
      setPrefersReducedMotion(event.matches);
    };

    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    motionQuery.addEventListener('change', handleMotionChange);
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      motionQuery.removeEventListener('change', handleMotionChange);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return { prefersReducedMotion, isMobile };
}
