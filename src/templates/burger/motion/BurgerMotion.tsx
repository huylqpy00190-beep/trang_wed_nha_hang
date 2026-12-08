import React, { useEffect, useRef, useState } from 'react';
import { SpotlightCard } from '../../../shared/components';
import { useReducedMotion } from '../../../shared/hooks';
import styles from './BurgerMotion.module.css';

/**
 * 1. Product Parallax: Monumental Multi-Layer 3D Burger Hero Showcase
 *    Combines rAF scroll parallax + mouse 3D depth across floating ingredient satellites.
 */
export const BurgerProductParallax: React.FC<{
  src: string;
  alt: string;
  satellites: [string, string, string, string];
}> = ({ src, alt, satellites }) => {
  const reduced = useReducedMotion();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [scrollYOffset, setScrollYOffset] = useState(0);
  const [pointer, setPointer] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  useEffect(() => {
    if (reduced) return;
    let raf = 0;
    const updateScroll = () => {
      raf = 0;
      const el = stageRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const delta = rect.top + rect.height / 2 - window.innerHeight / 2;
      const clamped = Math.max(-28, Math.min(28, -delta * 0.09));
      setScrollYOffset(clamped);
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(updateScroll);
    };
    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, [reduced]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
    setPointer({ x: nx, y: ny });
  };

  const handlePointerLeave = () => {
    setPointer({ x: 0, y: 0 });
  };

  const plateTransform = reduced
    ? undefined
    : `translate3d(${(pointer.x * 8).toFixed(1)}px, ${(scrollYOffset + pointer.y * 8).toFixed(1)}px, 0) rotateX(${(-pointer.y * 4.5).toFixed(2)}deg) rotateY(${(pointer.x * 5).toFixed(2)}deg)`;

  const satShift = (multX: number, multY: number) =>
    reduced
      ? undefined
      : {
          transform: `translate3d(${(pointer.x * multX).toFixed(1)}px, ${(
            scrollYOffset * (multY / 14) +
            pointer.y * multY
          ).toFixed(1)}px, 0)`,
        };

  return (
    <div
      ref={stageRef}
      className={styles.parallaxStage}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className={styles.flameHaloBackdrop} aria-hidden="true" />

      {/* 4 Multi-Depth Floating Product Parallax Satellites */}
      <div className={`${styles.ingredientSatellite} ${styles.satTopLeft}`} style={satShift(-16, -14)}>
        <span className={styles.satDot} />
        <span>{satellites[0]}</span>
      </div>

      <div className={`${styles.ingredientSatellite} ${styles.satTopRight}`} style={satShift(18, -12)}>
        <span className={styles.satDot} />
        <span>{satellites[1]}</span>
      </div>

      <div className={`${styles.ingredientSatellite} ${styles.satBottomLeft}`} style={satShift(-14, 15)}>
        <span className={styles.satDot} />
        <span>{satellites[2]}</span>
      </div>

      <div className={`${styles.ingredientSatellite} ${styles.satBottomRight}`} style={satShift(16, 16)}>
        <span className={styles.satDot} />
        <span>{satellites[3]}</span>
      </div>

      <div className={styles.heroBurgerPlate} style={{ transform: plateTransform }}>
        <img src={src} alt={alt} className={styles.heroBurgerImg} />
      </div>
    </div>
  );
};

/**
 * 2. Interactive Cards: 3D Pointer Tilt + Flame-Orange SpotlightCard Glow
 */
export const BurgerInteractiveCard: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => {
  const reduced = useReducedMotion();
  const [tilt, setTilt] = useState<{ rx: number; ry: number }>({ rx: 0, ry: 0 });

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
    setTilt({ rx: -ny * 3.5, ry: nx * 4 });
  };

  const onLeave = () => setTilt({ rx: 0, ry: 0 });

  const transformStyle =
    !reduced && (Math.abs(tilt.rx) > 0.05 || Math.abs(tilt.ry) > 0.05)
      ? {
          transform: `perspective(920px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) scale(1.018)`,
        }
      : undefined;

  return (
    <div
      className={`${styles.interactiveCardWrap} ${className}`}
      style={transformStyle}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <SpotlightCard
        theme="dark"
        spotlightColor="#ff5e00"
        intensity={0.25}
        borderGlow={0.85}
        spotlightSize={260}
        className={styles.interactiveSpotlightSurface}
      >
        {children}
      </SpotlightCard>
    </div>
  );
};

/**
 * 3. Hover Scaling: Spring Product Zoom & Card Scale Wrapper
 */
export const BurgerHoverScale: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => {
  return <div className={`${styles.hoverScaleBox} ${className}`}>{children}</div>;
};

export const BurgerZoomMedia: React.FC<{
  src: string;
  alt: string;
  aspectRatio?: string;
  badge?: string;
}> = ({ src, alt, aspectRatio = '16 / 10', badge }) => {
  return (
    <div className={styles.hoverScaleMediaFrame} style={{ aspectRatio }}>
      <img src={src} alt={alt} loading="lazy" className={styles.hoverScaleImg} />
      {badge && (
        <span
          style={{
            position: 'absolute',
            top: 12,
            left: 12,
            background: '#ff5e00',
            color: '#0d0d0f',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 11.5,
            fontWeight: 800,
            padding: '4px 10px',
            borderRadius: 6,
            letterSpacing: '0.05em',
          }}
        >
          {badge}
        </span>
      )}
    </div>
  );
};
