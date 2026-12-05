import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * Magnetic CTA button reserved strictly for primary CTAs.
 * Smoothly pulls toward the cursor and settles with cubic-bezier(0.22, 1, 0.36, 1).
 */
export function MagneticButton({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  className = '',
  reducedMotion = false,
  cursorLabel = 'Book',
  ...props
}) {
  const buttonRef = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (event) => {
    if (reducedMotion || !buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const deltaX = (event.clientX - centerX) * 0.2;
    const deltaY = (event.clientY - centerY) * 0.24;
    setOffset({ x: deltaX, y: deltaY });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const variantClasses =
    variant === 'brass'
      ? 'bg-brass text-obsidian hover:bg-brass-dark shadow-[0_8px_24px_rgba(197,155,95,0.28)]'
      : variant === 'primary'
      ? 'bg-red text-white hover:bg-red-dark shadow-[0_6px_20px_rgba(179,25,66,0.22)]'
      : 'bg-navy text-white hover:bg-navy-deep shadow-sm';

  return (
    <motion.button
      ref={buttonRef}
      type={type}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-cursor={cursorLabel}
      animate={reducedMotion ? undefined : { x: offset.x, y: offset.y }}
      whileTap={reducedMotion ? undefined : { scale: 0.98 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className={`inline-flex items-center justify-center gap-2.5 rounded-lg px-6 py-3.5 text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy ${variantClasses} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}
