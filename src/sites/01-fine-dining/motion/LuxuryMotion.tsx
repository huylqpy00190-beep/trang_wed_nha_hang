import React, { useRef } from 'react';
import { motion, useScroll, useTransform, type Easing } from 'motion/react';
import { useReducedMotion } from '@animations/index';

export const LUXURY_EASE: Easing = [0.22, 1, 0.36, 1];

/**
 * 1. SMOOTH SCROLL ENGINE (Custom Cubic-Out Glide with Fixed-Navbar Offset)
 * Respects OS prefers-reduced-motion while providing silk-smooth section navigation.
 */
export function smoothScrollToAnchor(sectionId: string, headerOffset = 84): void {
  if (typeof window === 'undefined') return;
  const target = document.getElementById(sectionId);
  if (!target) return;

  const prefersReduced =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const targetY = Math.max(
    0,
    target.getBoundingClientRect().top + window.scrollY - headerOffset
  );

  if (prefersReduced) {
    window.scrollTo({ top: targetY, behavior: 'auto' });
    return;
  }

  const startY = window.scrollY;
  const distance = targetY - startY;
  if (Math.abs(distance) < 4) return;

  const durationMs = Math.min(1050, Math.max(580, Math.abs(distance) * 0.42));
  const startTime = performance.now();

  const easeOutQuint = (t: number) => 1 - Math.pow(1 - t, 5);

  const step = (now: number) => {
    const elapsed = now - startTime;
    const progress = Math.min(1, elapsed / durationMs);
    const eased = easeOutQuint(progress);
    window.scrollTo(0, startY + distance * eased);
    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };

  window.requestAnimationFrame(step);
}

/**
 * 2. EDITORIAL MASKED TEXT REVEAL
 * Rises gently from behind an invisible baseline mask like fine letterpress typography.
 */
export const LuxuryTextReveal: React.FC<{
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: 'div' | 'span';
}> = ({ children, delay = 0, className, as = 'div' }) => {
  const reduced = useReducedMotion();

  if (reduced) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <span
      className={className}
      style={{
        display: as === 'span' ? 'inline-block' : 'block',
        overflow: 'hidden',
        verticalAlign: 'bottom',
      }}
    >
      <motion.span
        style={{ display: 'block', willChange: 'transform, opacity' }}
        initial={{ y: '105%', opacity: 0 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: 0.92,
          delay,
          ease: LUXURY_EASE,
        }}
      >
        {children}
      </motion.span>
    </span>
  );
};

/**
 * 3. IMAGE MASK REVEAL (Champagne Aperture Curtain Unveil + Slow Lens Settle)
 */
export const LuxuryImageMask: React.FC<{
  children: React.ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'horizontal';
  className?: string;
}> = ({ children, delay = 0, direction = 'up', className }) => {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  const initialClip =
    direction === 'up'
      ? 'inset(100% 0% 0% 0%)'
      : direction === 'down'
        ? 'inset(0% 0% 100% 0%)'
        : 'inset(0% 50% 0% 50%)';

  return (
    <motion.div
      className={className}
      style={{ overflow: 'hidden', willChange: 'clip-path, transform' }}
      initial={{ clipPath: initialClip, opacity: 0.65 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 1.15, delay, ease: LUXURY_EASE }}
    >
      <motion.div
        initial={{ scale: 1.09 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.16 }}
        transition={{ duration: 1.45, delay, ease: LUXURY_EASE }}
        style={{ width: '100%', height: '100%' }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
};

/**
 * 4. SCROLL-LINKED PARALLAX FRAME (GPU Transform y-shift)
 */
export const LuxuryParallax: React.FC<{
  children: React.ReactNode;
  offsetPx?: number;
  className?: string;
}> = ({ children, offsetPx = 36, className }) => {
  const reduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-offsetPx, offsetPx]);

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={containerRef} className={className} style={{ overflow: 'hidden' }}>
      <motion.div style={{ y, willChange: 'transform' }}>{children}</motion.div>
    </div>
  );
};

/**
 * 5. STAGGER ANIMATION ORCHESTRATORS
 */
export const LuxuryStaggerGroup: React.FC<{
  children: React.ReactNode;
  staggerSec?: number;
  className?: string;
}> = ({ children, staggerSec = 0.11, className }) => {
  const reduced = useReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: staggerSec },
        },
      }}
    >
      {children}
    </motion.div>
  );
};

export const LuxuryStaggerItem: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className }) => {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 24 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.82, ease: LUXURY_EASE },
        },
      }}
    >
      {children}
    </motion.div>
  );
};
