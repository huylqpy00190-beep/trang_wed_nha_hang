import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../../../shared/hooks';
import styles from './VietnameseMotion.module.css';

function useBambooInView(threshold = 0.1): [React.RefObject<HTMLDivElement | null>, boolean] {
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
      { threshold, rootMargin: '0px 0px -18px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reduced, threshold]);

  return [ref, visible];
}

/**
 * 1. Organic Reveal: Featherlight 10px natural rise (never heavy or slow)
 */
export const BambooOrganicReveal: React.FC<{
  children: React.ReactNode;
  delayMs?: number;
  className?: string;
}> = ({ children, delayMs = 0, className = '' }) => {
  const [ref, visible] = useBambooInView(0.1);
  return (
    <div
      ref={ref}
      className={`${styles.organicReveal} ${visible ? styles.organicRevealVisible : ''} ${className}`}
      style={delayMs ? ({ '--vn-delay': `${delayMs}ms` } as React.CSSProperties) : undefined}
    >
      {children}
    </div>
  );
};

/**
 * 2. Soft Floating: Subtle 4.5px silk-lantern / bamboo-leaf breeze
 */
export const LanternSoftFloat: React.FC<{
  children: React.ReactNode;
  durationSec?: number;
  delaySec?: number;
  className?: string;
}> = ({ children, durationSec = 7.6, delaySec = 0, className = '' }) => {
  return (
    <div
      className={`${styles.softFloating} ${className}`}
      style={
        {
          '--vn-float-dur': `${durationSec}s`,
          '--vn-float-delay': `${delaySec}s`,
        } as React.CSSProperties
      }
    >
      {children}
    </div>
  );
};

/**
 * 3. Natural Image Transitions: Warm timber/bamboo frame with calm crossfade & gentle hover settle
 */
export const WovenImageFrame: React.FC<{
  src: string;
  alt: string;
  aspectRatio?: string;
  showTrim?: boolean;
  className?: string;
}> = ({ src, alt, aspectRatio = '16 / 10', showTrim = false, className = '' }) => {
  const [ref, visible] = useBambooInView(0.08);
  return (
    <div
      ref={ref}
      className={`${styles.naturalImageFrame} ${className}`}
      style={{ aspectRatio }}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={`${styles.naturalImg} ${visible ? styles.naturalImgReady : ''}`}
      />
      {showTrim && <span aria-hidden="true" className={styles.bambooInnerTrim} />}
    </div>
  );
};
