import React, { useEffect, useRef, useState } from 'react';
import styles from './GlassmorphismMotion.module.css';

/**
 * Glass Reveal: Smooth refractive frosted-glass panel entrance.
 */
export const PrismGlassReveal: React.FC<{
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
      className={`${styles.glassReveal} ${visible ? styles.glassRevealVisible : ''} ${className}`}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </div>
  );
};

/**
 * Floating Elements: Calm buoyant prism telemetry chips & layered glass seals.
 */
export const FloatingGlassElement: React.FC<{
  children: React.ReactNode;
  delaySec?: number;
  className?: string;
}> = ({ children, delaySec = 0, className = '' }) => (
  <div
    className={`${styles.floatingElement} ${className}`}
    style={delaySec ? { animationDelay: `${delaySec}s` } : undefined}
  >
    {children}
  </div>
);

/**
 * 3D-Inspired Refractive Glass Card: Subtle pointer-tracked 3D perspective tilt +
 * specular prism rim glint while preserving crystal-clear text legibility inside.
 */
export const PrismTilt3DCard: React.FC<{
  children: React.ReactNode;
  className?: string;
  padding?: number | string;
}> = ({ children, className = '', padding = 20 }) => {
  const [tiltStyle, setTiltStyle] = useState<React.CSSProperties>({});

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / Math.max(1, rect.width);
    const py = (e.clientY - rect.top) / Math.max(1, rect.height);
    const rotateY = ((px - 0.5) * 7).toFixed(2);
    const rotateX = ((0.5 - py) * 6).toFixed(2);
    setTiltStyle({
      transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translate3d(0, -3px, 0)`,
      ['--glint-x' as string]: `${Math.round(px * 100)}%`,
      ['--glint-y' as string]: `${Math.round(py * 100)}%`,
    });
  };

  const handlePointerLeave = () => {
    setTiltStyle({});
  };

  return (
    <div className={`${styles.card3dPerspective} ${className}`}>
      <article
        className={styles.card3dBody}
        style={{ padding, ...tiltStyle }}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <div className={styles.prismSpecularGlint} aria-hidden="true" />
        <div
          style={{
            position: 'relative',
            zIndex: 1,
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}
        >
          {children}
        </div>
      </article>
    </div>
  );
};

/**
 * Proportional 4:3 Glass Media Frame for Molecular Gastronomy Photography.
 */
export const PrismGlassPhoto: React.FC<{
  src: string;
  alt: string;
  badgeText?: string;
}> = ({ src, alt, badgeText }) => (
  <div className={styles.prismMediaFrame}>
    <img src={src} alt={alt} className={styles.prismMediaImg} loading="lazy" />
    {badgeText && (
      <span
        style={{
          position: 'absolute',
          top: 10,
          left: 10,
          padding: '4px 11px',
          borderRadius: 999,
          background: 'rgba(11, 16, 33, 0.88)',
          backdropFilter: 'blur(8px)',
          border: '1px solid rgba(103, 232, 249, 0.48)',
          color: '#a5f3fc',
          fontSize: 10.5,
          fontWeight: 800,
          letterSpacing: '0.08em',
        }}
      >
        {badgeText}
      </span>
    )}
  </div>
);
