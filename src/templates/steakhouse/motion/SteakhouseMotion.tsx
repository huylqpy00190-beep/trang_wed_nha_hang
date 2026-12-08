import React, { useEffect, useRef, useState } from 'react';
import styles from './SteakhouseMotion.module.css';

/**
 * Cinematic Reveal: Widescreen cinema shutter iris & slow dolly-in settle on scroll.
 */
export const CinematicCurtainReveal: React.FC<{
  children: React.ReactNode;
  delayMs?: number;
  className?: string;
}> = ({ children, delayMs = 0, className = '' }) => {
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
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [visible]);

  return (
    <div
      ref={ref}
      className={`${styles.cinematicReveal} ${visible ? styles.cinematicRevealVisible : ''} ${className}`}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </div>
  );
};

/**
 * Text Masking: Baseline clip mask reveal with optional wine-crimson gradient text masking.
 */
export const WineMaskedHeadline: React.FC<{
  children: React.ReactNode;
  delayMs?: number;
  wineSheen?: boolean;
  className?: string;
}> = ({ children, delayMs = 0, wineSheen = false, className = '' }) => {
  const ref = useRef<HTMLSpanElement | null>(null);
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
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [visible]);

  return (
    <span ref={ref} className={`${styles.textMaskViewport} ${className}`}>
      <span
        className={`${styles.textMaskLine} ${visible ? styles.textMaskLineVisible : ''} ${
          wineSheen ? styles.wineGradientTextMask : ''
        }`}
        style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
      >
        {children}
      </span>
    </span>
  );
};

/**
 * Image Parallax: Smooth rAF scroll-driven vertical parallax stage with balanced aspect ratio.
 */
export const SteakParallaxStage: React.FC<{
  src: string;
  alt: string;
  aspectRatio?: string;
  captionTag?: string;
  captionTitle?: string;
  strengthPx?: number;
}> = ({
  src,
  alt,
  aspectRatio = '16 / 10.5',
  captionTag,
  captionTitle,
  strengthPx = 24,
}) => {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    let rafId = 0;
    const updateParallax = () => {
      const el = wrapRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const centerProgress = (rect.top + rect.height * 0.5 - vh * 0.5) / (vh * 0.7);
      const clamped = Math.max(-1, Math.min(1, centerProgress));
      setOffsetY(Number((-clamped * strengthPx).toFixed(2)));
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [strengthPx]);

  return (
    <div ref={wrapRef} className={styles.parallaxViewport} style={{ aspectRatio }}>
      <img
        src={src}
        alt={alt}
        className={styles.parallaxImageLayer}
        style={{ transform: `translate3d(0, ${offsetY}px, 0)` }}
        loading="eager"
      />
      <div className={styles.parallaxVignette} />
      {(captionTag || captionTitle) && (
        <div
          style={{
            position: 'absolute',
            left: 20,
            right: 20,
            bottom: 18,
            zIndex: 2,
          }}
        >
          {captionTag && (
            <span
              style={{
                display: 'inline-block',
                padding: '4px 10px',
                background: '#7a1828',
                color: '#f6f1ec',
                fontSize: 10.5,
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                marginBottom: 6,
              }}
            >
              {captionTag}
            </span>
          )}
          {captionTitle && (
            <div
              style={{
                fontFamily: "'Oswald', sans-serif",
                fontSize: 18,
                letterSpacing: '0.03em',
                color: '#f6f1ec',
                textTransform: 'uppercase',
              }}
            >
              {captionTitle}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

/**
 * Disciplined 4:3 Proportion Steak Frame for Menu Grid Cards.
 */
export const SteakProportionalPhoto: React.FC<{
  src: string;
  alt: string;
  cutBadge?: string;
}> = ({ src, alt, cutBadge }) => (
  <div className={styles.steakCardMedia}>
    <img src={src} alt={alt} className={styles.steakCardImg} loading="lazy" />
    {cutBadge && (
      <span
        style={{
          position: 'absolute',
          top: 10,
          left: 10,
          padding: '4px 10px',
          borderRadius: 3,
          background: 'rgba(122, 24, 40, 0.94)',
          border: '1px solid rgba(224, 82, 104, 0.45)',
          color: '#f6f1ec',
          fontSize: 10.5,
          fontWeight: 700,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
        }}
      >
        {cutBadge}
      </span>
    )}
  </div>
);
