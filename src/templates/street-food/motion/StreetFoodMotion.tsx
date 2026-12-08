import React, { useEffect, useRef, useState } from 'react';
import { useI18n } from '../../../i18n/I18nContext';
import { Magnet } from '../../../shared/components';
import { useReducedMotion } from '../../../shared/hooks';
import styles from './StreetFoodMotion.module.css';

function useUrbanInView(threshold = 0.1): [React.RefObject<HTMLDivElement | null>, boolean] {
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
 * 1. Glitch Text: Street-Sign RGB/CMYK Chromatic Slice Glitch (i18n-aware & crisp at rest)
 */
export const UrbanGlitchText: React.FC<{
  text: string;
  className?: string;
}> = ({ text, className = '' }) => {
  const { t } = useI18n();
  const reduced = useReducedMotion();
  const localized = t(text);

  return (
    <span className={`${styles.glitchTextRoot} ${className}`}>
      <span className={styles.glitchMainText}>{localized}</span>
      {!reduced && (
        <>
          <span aria-hidden="true" className={styles.glitchLayerCyan}>
            {localized}
          </span>
          <span aria-hidden="true" className={styles.glitchLayerRed}>
            {localized}
          </span>
        </>
      )}
    </span>
  );
};

/**
 * 2. Magnetic Hover: Powered by React Bits Physics Spring Magnet
 */
export const UrbanMagneticHover: React.FC<{
  children: React.ReactNode;
  fullWidth?: boolean;
  strength?: number;
  maxOffset?: number;
  tilt?: number;
  className?: string;
}> = ({
  children,
  fullWidth = false,
  strength = 2.4,
  maxOffset = 14,
  tilt = 3.5,
  className = '',
}) => {
  const reduced = useReducedMotion();
  return (
    <Magnet
      disabled={reduced}
      padding={56}
      magnetStrength={strength}
      maxOffset={maxOffset}
      tilt={tilt}
      scale={1.03}
      exclusive={false}
      wrapperClassName={`${fullWidth ? styles.magnetFull : styles.magnetInline} ${className}`}
      style={fullWidth ? { display: 'block', width: '100%' } : undefined}
    >
      {children}
    </Magnet>
  );
};

/**
 * 3a. Dynamic Motion: Snappy Neo-Brutalist Spring Pop-In
 */
export const UrbanDynamicPop: React.FC<{
  children: React.ReactNode;
  delayMs?: number;
  restTiltDeg?: number;
  className?: string;
}> = ({ children, delayMs = 0, restTiltDeg = 0, className = '' }) => {
  const [ref, visible] = useUrbanInView(0.1);
  return (
    <div
      ref={ref}
      className={`${styles.dynamicPop} ${visible ? styles.dynamicPopVisible : ''} ${className}`}
      style={
        {
          ...(delayMs ? { '--st-delay': `${delayMs}ms` } : {}),
          ...(restTiltDeg ? { '--st-tilt-rest': `${restTiltDeg}deg` } : {}),
        } as React.CSSProperties
      }
    >
      {children}
    </div>
  );
};

/**
 * 3b. Dynamic Motion: Continuous Night-Market Caution Marquee Tape
 */
export const UrbanKineticMarquee: React.FC<{
  items: string[];
  variant?: 'blackYellow' | 'limeBlack';
  durationSec?: number;
}> = ({ items, variant = 'blackYellow', durationSec = 24 }) => {
  const repeated = [...items, ...items];
  return (
    <div
      className={`${styles.marqueeViewport} ${
        variant === 'limeBlack' ? styles.marqueeViewportLime : ''
      }`}
      aria-label="Bảng chạy thông tin Hẻm Lửa Đêm"
    >
      <div
        className={styles.marqueeTrack}
        style={{ '--st-marquee-dur': `${durationSec}s` } as React.CSSProperties}
      >
        <div className={styles.marqueeChunk}>
          {repeated.map((txt, idx) => (
            <span key={`${txt}-${idx}`}>⚡ {txt}</span>
          ))}
        </div>
        <div className={styles.marqueeChunk} aria-hidden="true">
          {repeated.map((txt, idx) => (
            <span key={`dup-${txt}-${idx}`}>⚡ {txt}</span>
          ))}
        </div>
      </div>
    </div>
  );
};
