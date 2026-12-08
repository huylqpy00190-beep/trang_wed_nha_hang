import React, { useEffect, useRef, useState } from 'react';
import { useI18n } from '../../../i18n/I18nContext';
import { useReducedMotion } from '../../../shared/hooks';
import styles from './ItalianMotion.module.css';

function useTuscanInView(threshold = 0.12): [React.RefObject<HTMLDivElement | null>, boolean] {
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
      { threshold, rootMargin: '0px 0px -24px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reduced, threshold]);

  return [ref, visible];
}

/**
 * 1. Staggered Text: Word-by-word warm editorial stagger (i18n-aware & SSR-complete)
 */
export const TuscanStaggerText: React.FC<{
  text: string;
  staggerMs?: number;
  baseDelayMs?: number;
  className?: string;
}> = ({ text, staggerMs = 52, baseDelayMs = 0, className = '' }) => {
  const { t } = useI18n();
  const [ref, visible] = useTuscanInView(0.14);
  const localized = t(text);
  const words = localized.split(/\s+/).filter(Boolean);

  return (
    <span ref={ref} className={`${styles.staggerContainer} ${className}`}>
      {words.map((word, idx) => (
        <React.Fragment key={`${word}-${idx}`}>
          <span className={styles.staggerWordMask}>
            <span
              className={`${styles.staggerWordInner} ${visible ? styles.staggerWordVisible : ''}`}
              style={
                {
                  '--it-word-delay': `${baseDelayMs + idx * staggerMs}ms`,
                } as React.CSSProperties
              }
            >
              {word}
            </span>
          </span>
          {idx < words.length - 1 ? ' ' : ''}
        </React.Fragment>
      ))}
    </span>
  );
};

/**
 * 2. Organic Motion: Gentle Tuscan breeze float & organic reveal
 */
export const TuscanOrganicMotion: React.FC<{
  children: React.ReactNode;
  mode?: 'reveal' | 'float' | 'morphBadge';
  durationSec?: number;
  delayMs?: number;
  className?: string;
}> = ({ children, mode = 'reveal', durationSec = 6.4, delayMs = 0, className = '' }) => {
  const [ref, visible] = useTuscanInView(0.1);

  if (mode === 'float') {
    return (
      <div
        className={`${styles.organicFloatWrap} ${className}`}
        style={{ '--it-float-dur': `${durationSec}s` } as React.CSSProperties}
      >
        {children}
      </div>
    );
  }

  if (mode === 'morphBadge') {
    return <div className={`${styles.organicMorphBadge} ${className}`}>{children}</div>;
  }

  return (
    <div
      ref={ref}
      className={`${styles.organicSectionReveal} ${visible ? styles.organicSectionVisible : ''} ${className}`}
      style={delayMs ? ({ '--it-delay': `${delayMs}ms` } as React.CSSProperties) : undefined}
    >
      {children}
    </div>
  );
};

/**
 * 3. Image Reveal: Sunlit Tuscan Romanesque Archway Unveil
 */
export const TuscanArchImageReveal: React.FC<{
  src: string;
  alt: string;
  aspectRatio?: string;
  shape?: 'arch' | 'card' | 'oval';
  showStitch?: boolean;
  delayMs?: number;
  className?: string;
}> = ({
  src,
  alt,
  aspectRatio = '4 / 3',
  shape = 'card',
  showStitch = false,
  delayMs = 0,
  className = '',
}) => {
  const [ref, visible] = useTuscanInView(0.1);
  const shapeClass =
    shape === 'arch'
      ? styles.shapeRomanArch
      : shape === 'oval'
        ? styles.shapeTerracottaOval
        : styles.shapeRusticCard;

  return (
    <div
      ref={ref}
      className={`${styles.archRevealFrame} ${shapeClass} ${className}`}
      style={{
        aspectRatio,
        ...(delayMs ? ({ '--it-delay': `${delayMs}ms` } as React.CSSProperties) : {}),
      }}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={`${styles.archRevealImg} ${visible ? styles.archRevealImgOpen : ''}`}
      />
      <span
        aria-hidden="true"
        className={`${styles.terracottaSunVeil} ${visible ? styles.terracottaSunVeilCleared : ''}`}
      />
      {showStitch && <span aria-hidden="true" className={styles.innerArchStitch} />}
    </div>
  );
};
