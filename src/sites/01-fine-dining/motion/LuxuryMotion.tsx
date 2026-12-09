import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, type Easing } from 'motion/react';
import { useReducedMotion } from '@animations/index';

export const LUXURY_EASE: Easing = [0.22, 1, 0.36, 1];

/**
 * Observes an unclipped, untransformed outer wrapper element so Chromium's
 * IntersectionObserver never sees a 0px clipped rect.
 */
function useUnclippedInView(immediate = false): [React.RefObject<HTMLDivElement | null>, boolean] {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState<boolean>(immediate || reduced);

  useEffect(() => {
    if (immediate || reduced) {
      setVisible(true);
      return undefined;
    }
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [immediate, reduced]);

  return [ref, visible];
}

/**
 * 1. SMOOTH SCROLL ENGINE (Custom Quintic-Out Glide with Fixed-Navbar Offset)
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

  const durationMs = Math.min(1050, Math.max(560, Math.abs(distance) * 0.4));
  const startTime = performance.now();
  const easeOutQuint = (t: number) => 1 - Math.pow(1 - t, 5);

  const step = (now: number) => {
    const elapsed = now - startTime;
    const progress = Math.min(1, elapsed / durationMs);
    window.scrollTo(0, startY + distance * easeOutQuint(progress));
    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };

  window.requestAnimationFrame(step);
}

/**
 * 2. EDITORIAL MASKED TEXT REVEAL
 * Uses an unclipped outer sentinel so text always reveals reliably on load and scroll.
 */
export const LuxuryTextReveal: React.FC<{
  children: React.ReactNode;
  delay?: number;
  immediate?: boolean;
  className?: string;
}> = ({ children, delay = 0, immediate = false, className }) => {
  const reduced = useReducedMotion();
  const [ref, visible] = useUnclippedInView(immediate);

  if (reduced) {
    return <span className={className} style={{ display: 'block' }}>{children}</span>;
  }

  return (
    <span
      ref={ref as React.RefObject<HTMLSpanElement>}
      className={className}
      style={{
        display: 'block',
        overflow: 'hidden',
      }}
    >
      <motion.span
        style={{ display: 'block' }}
        initial={{ y: '100%', opacity: 0 }}
        animate={visible ? { y: '0%', opacity: 1 } : { y: '100%', opacity: 0 }}
        transition={{
          duration: 0.88,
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
 * 3. IMAGE MASK REVEAL (Champagne Veil Unveil + Slow Editorial Lens Settle)
 * Observes the outer frame while animating a golden-obsidian veil overlay + inner image scale,
 * ensuring images are always crisp and never clipped to 0px by IntersectionObserver.
 */
export const LuxuryImageMask: React.FC<{
  children: React.ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'horizontal';
  className?: string;
}> = ({ children, delay = 0, direction = 'up', className }) => {
  const reduced = useReducedMotion();
  const [ref, visible] = useUnclippedInView(false);

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  const veilExit =
    direction === 'horizontal'
      ? { scaleX: 0 }
      : { scaleY: 0 };

  const veilOrigin =
    direction === 'down'
      ? 'bottom center'
      : direction === 'horizontal'
        ? 'right center'
        : 'top center';

  return (
    <div
      ref={ref}
      className={className}
      style={{ position: 'relative', overflow: 'hidden' }}
    >
      <motion.div
        initial={{ scale: 1.08, opacity: 0.4 }}
        animate={visible ? { scale: 1, opacity: 1 } : { scale: 1.08, opacity: 0.4 }}
        transition={{ duration: 1.3, delay, ease: LUXURY_EASE }}
        style={{ width: '100%', height: '100%' }}
      >
        {children}
      </motion.div>

      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 1, scaleY: 1 }}
        animate={visible ? veilExit : { scaleX: 1, scaleY: 1 }}
        transition={{ duration: 1.05, delay, ease: LUXURY_EASE }}
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, #161310 0%, #09090b 100%)',
          transformOrigin: veilOrigin,
          pointerEvents: 'none',
          zIndex: 2,
        }}
      />
    </div>
  );
};

/**
 * 4. SCROLL-LINKED PARALLAX FRAME (GPU Transform y-shift)
 */
export const LuxuryParallax: React.FC<{
  children: React.ReactNode;
  offsetPx?: number;
  className?: string;
}> = ({ children, offsetPx = 28, className }) => {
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
      <motion.div style={{ y }}>{children}</motion.div>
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
  const [ref, visible] = useUnclippedInView(false);

  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      ref={ref}
      className={className}
      initial="hidden"
      animate={visible ? 'visible' : 'hidden'}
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
        hidden: { opacity: 0, y: 22 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.8, ease: LUXURY_EASE },
        },
      }}
    >
      {children}
    </motion.div>
  );
};
