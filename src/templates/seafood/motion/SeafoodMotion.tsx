import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../../../shared/hooks';
import styles from './SeafoodMotion.module.css';

function useOceanInView(threshold = 0.1): [React.RefObject<HTMLDivElement | null>, boolean] {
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
      { threshold, rootMargin: '0px 0px -20px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reduced, threshold]);

  return [ref, visible];
}

/**
 * 1. Wave-inspired Background: Dual-layer Animated SVG Ocean Waves
 */
export const OceanWaveBackdrop: React.FC<{
  backFill?: string;
  frontFill?: string;
  flip?: boolean;
  className?: string;
}> = ({
  backFill = 'rgba(14, 116, 144, 0.22)',
  frontFill = '#ffffff',
  flip = false,
  className = '',
}) => {
  return (
    <div
      aria-hidden="true"
      className={`${styles.waveContainer} ${flip ? styles.waveContainerFlip : ''} ${className}`}
    >
      <svg
        className={styles.waveSvgLayerBack}
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
      >
        <path
          fill={backFill}
          d="M0,48 C240,108 480,4 720,52 C960,100 1200,18 1440,64 L1440,120 L0,120 Z"
        />
      </svg>
      <svg
        className={styles.waveSvgLayerFront}
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
      >
        <path
          fill={frontFill}
          d="M0,74 C300,18 560,114 860,58 C1120,10 1300,88 1440,54 L1440,120 L0,120 Z"
        />
      </svg>
    </div>
  );
};

/**
 * 2. Fluid Transitions: Smooth Liquid Tide-Swell Section & Card Reveal
 */
export const OceanFluidReveal: React.FC<{
  children: React.ReactNode;
  delayMs?: number;
  className?: string;
}> = ({ children, delayMs = 0, className = '' }) => {
  const [ref, visible] = useOceanInView(0.1);
  return (
    <div
      ref={ref}
      className={`${styles.fluidReveal} ${visible ? styles.fluidRevealVisible : ''} ${className}`}
      style={delayMs ? ({ '--sf-delay': `${delayMs}ms` } as React.CSSProperties) : undefined}
    >
      {children}
    </div>
  );
};

/**
 * 3. Floating Elements: Buoyant Maritime Badges & Sea-Breeze Elements
 */
export const OceanFloatingElement: React.FC<{
  children: React.ReactNode;
  durationSec?: number;
  delaySec?: number;
  amplitudePx?: number;
  className?: string;
  style?: React.CSSProperties;
}> = ({
  children,
  durationSec = 5.4,
  delaySec = 0,
  amplitudePx = -9,
  className = '',
  style,
}) => {
  return (
    <div
      className={`${styles.floatingBuoy} ${className}`}
      style={
        {
          '--sf-float-dur': `${durationSec}s`,
          '--sf-float-delay': `${delaySec}s`,
          '--sf-float-amp': `${amplitudePx}px`,
          ...style,
        } as React.CSSProperties
      }
    >
      {children}
    </div>
  );
};
