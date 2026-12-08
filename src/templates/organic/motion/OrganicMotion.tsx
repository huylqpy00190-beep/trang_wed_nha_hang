import React, { useEffect, useRef, useState } from 'react';
import styles from './OrganicMotion.module.css';

interface BotanicalSoftRevealProps {
  children: React.ReactNode;
  delayMs?: number;
  className?: string;
}

/**
 * Soft Reveal: Feather-gentle morning mist rise & settle on scroll without jarring bounce.
 */
export const BotanicalSoftReveal: React.FC<BotanicalSoftRevealProps> = ({
  children,
  delayMs = 0,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(() => typeof IntersectionObserver === 'undefined');

  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [visible]);

  return (
    <div
      ref={ref}
      className={`${styles.softReveal} ${visible ? styles.softRevealVisible : ''} ${className}`}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </div>
  );
};

/**
 * Organic Motion: Gentle botanical leaf-breeze drift for floating macro badges & botanical seals.
 */
export const LeafBreezeFloat: React.FC<{
  children: React.ReactNode;
  delaySec?: number;
  className?: string;
}> = ({ children, delaySec = 0, className = '' }) => (
  <div
    className={`${styles.organicFloat} ${className}`}
    style={delaySec ? { animationDelay: `${delaySec}s` } : undefined}
  >
    {children}
  </div>
);

/**
 * Organic Pebble Morph Frame: Living breathing organic contour around flagship healthy bowl photography.
 */
export const OrganicPebbleFrame: React.FC<{
  src: string;
  alt: string;
  aspectRatio?: string;
  className?: string;
}> = ({ src, alt, aspectRatio = '1 / 1', className = '' }) => (
  <div className={`${styles.pebbleMorphFrame} ${className}`} style={{ aspectRatio }}>
    <img src={src} alt={alt} className={styles.pebbleMorphImg} loading="eager" />
  </div>
);

/**
 * Botanical Harvest Photo Frame: Rounded natural frame for healthy food photography cards.
 */
export const BotanicalFoodPhoto: React.FC<{
  src: string;
  alt: string;
  aspectRatio?: string;
  badgeText?: string;
}> = ({ src, alt, aspectRatio = '16 / 10.5', badgeText }) => (
  <div className={styles.harvestPhotoWrap} style={{ aspectRatio }}>
    <img src={src} alt={alt} className={styles.harvestPhotoImg} loading="lazy" />
    {badgeText && (
      <span
        style={{
          position: 'absolute',
          top: 12,
          left: 12,
          padding: '5px 11px',
          borderRadius: 999,
          background: 'rgba(250, 251, 246, 0.94)',
          color: '#1e5631',
          fontSize: 11,
          fontWeight: 800,
          letterSpacing: '0.06em',
          boxShadow: '0 6px 16px rgba(20, 38, 26, 0.12)',
        }}
      >
        {badgeText}
      </span>
    )}
  </div>
);
