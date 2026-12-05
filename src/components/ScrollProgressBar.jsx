import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export function ScrollProgressBar({ reducedMotion, theme = 'ledger' }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  if (reducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className={`fixed top-0 left-0 right-0 z-[60] h-[3px] origin-left ${
        theme === 'ledger'
          ? 'bg-gradient-to-r from-obsidian via-brass to-brass'
          : 'bg-gradient-to-r from-navy via-white to-red'
      }`}
    />
  );
}
