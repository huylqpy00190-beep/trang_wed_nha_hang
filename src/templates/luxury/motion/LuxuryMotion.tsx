import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../../../shared/hooks';
import styles from './LuxuryMotion.module.css';

function useInViewOnce(threshold = 0.14): [React.RefObject<HTMLDivElement | null>, boolean] {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState<boolean>(reduced);

  useEffect(() => {
    if (reduced) {
      setVisible(true);
      return;
    }
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin: '0px 0px -28px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reduced, threshold]);

  return [ref, visible];
}

/**
 * 1. Smooth Transitions: Editorial Section Unveil
 */
export const LuxurySmoothSection: React.FC<{
  children: React.ReactNode;
  delayMs?: number;
  className?: string;
}> = ({ children, delayMs = 0, className = '' }) => {
  const [ref, visible] = useInViewOnce(0.1);
  return (
    <div
      ref={ref}
      className={`${styles.sectionTransition} ${visible ? styles.sectionVisible : ''} ${className}`}
      style={delayMs ? ({ '--lux-delay': `${delayMs}ms` } as React.CSSProperties) : undefined}
    >
      {children}
    </div>
  );
};

/**
 * 2. Text Reveal: Masked Editorial Line Rise
 */
export const LuxuryTextReveal: React.FC<{
  children: React.ReactNode;
  delayMs?: number;
  className?: string;
}> = ({ children, delayMs = 0, className = '' }) => {
  const [ref, visible] = useInViewOnce(0.15);
  return (
    <span ref={ref} className={`${styles.textRevealMask} ${className}`}>
      <span
        className={`${styles.textRevealInner} ${visible ? styles.textRevealVisible : ''}`}
        style={delayMs ? ({ '--lux-delay': `${delayMs}ms` } as React.CSSProperties) : undefined}
      >
        {children}
      </span>
    </span>
  );
};

/**
 * 3. Image Reveal: Cinematic Golden-Curtain Clip-Path Aperture
 */
export const LuxuryImageReveal: React.FC<{
  src: string;
  alt: string;
  aspectRatio?: string;
  delayMs?: number;
  className?: string;
  imgClassName?: string;
}> = ({ src, alt, aspectRatio = '16 / 10', delayMs = 0, className = '', imgClassName = '' }) => {
  const [ref, visible] = useInViewOnce(0.12);
  return (
    <div
      ref={ref}
      className={`${styles.imageRevealFrame} ${className}`}
      style={{
        aspectRatio,
        ...(delayMs ? ({ '--lux-delay': `${delayMs}ms` } as React.CSSProperties) : {}),
      }}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={`${styles.imageRevealMedia} ${visible ? styles.imageRevealOpen : ''} ${imgClassName}`}
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />
      <span
        aria-hidden="true"
        className={`${styles.goldShimmerVeil} ${visible ? styles.goldShimmerCleared : ''}`}
      />
    </div>
  );
};

/**
 * 4. Parallax: Bounded rAF Scroll Parallax (Respects prefers-reduced-motion)
 */
export const LuxuryParallax: React.FC<{
  children: React.ReactNode;
  speed?: number;
  maxOffset?: number;
  className?: string;
}> = ({ children, speed = 0.08, maxOffset = 22, className = '' }) => {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (reduced) {
      setOffset(0);
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const centerDelta = rect.top + rect.height / 2 - window.innerHeight / 2;
      const next = Math.max(-maxOffset, Math.min(maxOffset, -centerDelta * speed));
      setOffset(next);
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [maxOffset, reduced, speed]);

  return (
    <div
      ref={ref}
      className={`${styles.parallaxTrack} ${className}`}
      style={offset ? { transform: `translate3d(0, ${offset.toFixed(1)}px, 0)` } : undefined}
    >
      {children}
    </div>
  );
};
