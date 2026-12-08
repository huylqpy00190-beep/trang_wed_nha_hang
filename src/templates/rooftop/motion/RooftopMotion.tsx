import React, { useEffect, useRef, useState } from 'react';
import styles from './RooftopMotion.module.css';

/**
 * Scroll Storytelling Reveal: Smooth horizon chapter entrance along the vertical altitude timeline.
 */
export const HorizonStoryReveal: React.FC<{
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
      { threshold: 0.12, rootMargin: '0px 0px -28px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [visible]);

  return (
    <div
      ref={ref}
      className={`${styles.storyReveal} ${visible ? styles.storyRevealVisible : ''} ${className}`}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </div>
  );
};

/**
 * Mobile-Safe Jitter-Free Cinematic Parallax:
 * - On phones / touch devices (<= 900px or coarse pointer) or prefers-reduced-motion:
 *   0 scroll listeners attached, 0 JS per-scroll work, 100% native compositor scrolling!
 * - On desktop widescreens (> 900px fine pointer):
 *   Single rAF-throttled passive scroll transform (`translate3d`) inside `contain: paint`.
 */
export const HorizonMobileSafeParallax: React.FC<{
  src: string;
  alt: string;
  aspectRatio?: string;
  altitudeBadge?: string;
  horizonCaption?: string;
  maxShiftPx?: number;
}> = ({
  src,
  alt,
  aspectRatio = '21 / 9',
  altitudeBadge,
  horizonCaption,
  maxShiftPx = 20,
}) => {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const shouldBypassOnPhoneOrTouch = () =>
      window.innerWidth <= 900 ||
      Boolean(
        window.matchMedia?.(
          '(hover: none), (pointer: coarse), (prefers-reduced-motion: reduce)'
        ).matches
      );

    if (shouldBypassOnPhoneOrTouch()) {
      setOffsetY(0);
      return;
    }

    let rafId = 0;
    const computeShift = () => {
      if (shouldBypassOnPhoneOrTouch()) {
        setOffsetY(0);
        return;
      }
      const el = frameRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      if (rect.bottom < 0 || rect.top > vh) return;
      const progress = (rect.top + rect.height * 0.5 - vh * 0.5) / (vh * 0.75);
      const clamped = Math.max(-1, Math.min(1, progress));
      setOffsetY(Number((-clamped * maxShiftPx).toFixed(1)));
    };

    const onScrollOrResize = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(computeShift);
    };

    computeShift();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [maxShiftPx]);

  return (
    <div ref={frameRef} className={styles.panoramicViewport} style={{ aspectRatio }}>
      <img
        src={src}
        alt={alt}
        className={styles.panoramicParallaxImg}
        style={offsetY !== 0 ? { transform: `translate3d(0, ${offsetY}px, 0)` } : undefined}
        loading="eager"
      />
      <div className={styles.panoramicSunsetGradient} />
      {(altitudeBadge || horizonCaption) && (
        <div
          style={{
            position: 'absolute',
            left: 20,
            right: 20,
            bottom: 18,
            zIndex: 2,
            display: 'flex',
            flexDirection: 'column',
            gap: 6,
          }}
        >
          {altitudeBadge && (
            <div>
              <span
                style={{
                  display: 'inline-block',
                  padding: '4px 12px',
                  borderRadius: 999,
                  background: 'linear-gradient(90deg, #ea580c 0%, #f97316 100%)',
                  color: '#fff8f1',
                  fontSize: 10.5,
                  fontWeight: 800,
                  letterSpacing: '0.1em',
                }}
              >
                {altitudeBadge}
              </span>
            </div>
          )}
          {horizonCaption && (
            <strong
              style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: 'clamp(16px, 2.1vw, 22px)',
                color: '#fff8f1',
                lineHeight: 1.28,
              }}
            >
              {horizonCaption}
            </strong>
          )}
        </div>
      )}
    </div>
  );
};

/**
 * Proportional Panoramic / Skyline Dish Photo Frame.
 */
export const RooftopDishPhoto: React.FC<{
  src: string;
  alt: string;
  badgeText?: string;
}> = ({ src, alt, badgeText }) => (
  <div className={styles.rooftopPhotoFrame}>
    <img src={src} alt={alt} className={styles.rooftopPhotoImg} loading="lazy" />
    {badgeText && (
      <span
        style={{
          position: 'absolute',
          top: 10,
          left: 10,
          padding: '4px 11px',
          borderRadius: 999,
          background: 'rgba(8, 18, 38, 0.9)',
          border: '1px solid rgba(251, 146, 60, 0.55)',
          color: '#fdba74',
          fontSize: 10.5,
          fontWeight: 800,
          letterSpacing: '0.07em',
        }}
      >
        {badgeText}
      </span>
    )}
  </div>
);
