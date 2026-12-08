import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from './useReducedMotion';
import styles from './MotionPrimitives.module.css';

export type RevealVariant =
  | 'editorial-rise'
  | 'arch-unveil'
  | 'glide-left'
  | 'glide-right'
  | 'coupon-fold'
  | 'card-cascade';

const VARIANT_CLASS: Record<RevealVariant, string> = {
  'editorial-rise': styles.hiddenEditorialRise,
  'arch-unveil': styles.hiddenArchUnveil,
  'glide-left': styles.hiddenGlideLeft,
  'glide-right': styles.hiddenGlideRight,
  'coupon-fold': styles.hiddenCouponFold,
  'card-cascade': styles.hiddenCardCascade,
};

interface ScrollRevealProps {
  children: React.ReactNode;
  variant?: RevealVariant;
  delayMs?: number;
  className?: string;
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  variant = 'editorial-rise',
  delayMs = 0,
  className = '',
}) => {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState<boolean>(reduced);

  useEffect(() => {
    if (reduced) {
      setVisible(true);
      return;
    }
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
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
      { threshold: 0.1, rootMargin: '0px 0px -32px 0px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [reduced]);

  return (
    <div
      ref={ref}
      className={`${styles.revealBase} ${visible ? styles.revealed : VARIANT_CLASS[variant]} ${className}`}
      style={delayMs ? ({ '--reveal-delay': `${delayMs}ms` } as React.CSSProperties) : undefined}
    >
      {children}
    </div>
  );
};

interface ParallaxLayerProps {
  children: React.ReactNode;
  speed?: number; // e.g. 0.08 or -0.06
  maxShift?: number; // bounded <= 24px for comfort
  className?: string;
}

export const ParallaxLayer: React.FC<ParallaxLayerProps> = ({
  children,
  speed = 0.07,
  maxShift = 22,
  className = '',
}) => {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    if (reduced || typeof window === 'undefined') {
      setOffsetY(0);
      return;
    }
    let rafId = 0;
    const update = () => {
      if (window.innerWidth < 768 || !ref.current) {
        setOffsetY(0);
        return;
      }
      const rect = ref.current.getBoundingClientRect();
      const centerDelta = rect.top + rect.height / 2 - window.innerHeight / 2;
      const raw = -centerDelta * speed;
      const clamped = Math.max(-maxShift, Math.min(maxShift, raw));
      setOffsetY(clamped);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [reduced, speed, maxShift]);

  return (
    <div
      ref={ref}
      className={className}
      style={
        offsetY !== 0
          ? { transform: `translate3d(0, ${offsetY.toFixed(1)}px, 0)`, willChange: 'transform' }
          : undefined
      }
    >
      {children}
    </div>
  );
};

interface TuscanMarqueeProps {
  items: string[];
  tone?: 'terracotta' | 'wine';
}

export const TuscanMarquee: React.FC<TuscanMarqueeProps> = ({
  items,
  tone = 'terracotta',
}) => {
  const reduced = useReducedMotion();
  const toneClass = tone === 'wine' ? styles.toneWine : styles.toneTerracotta;

  if (reduced) {
    return (
      <div className={`${styles.marqueeRibbon} ${toneClass}`}>
        <div className={styles.marqueeStaticWrap}>
          {items.map((txt, idx) => (
            <span key={idx}>✦ {txt}</span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={`${styles.marqueeRibbon} ${toneClass}`} aria-label="Điểm nhấn nhà bếp">
      <div className={styles.marqueeTrack}>
        {[0, 1].map((dup) => (
          <div key={dup} className={styles.marqueeGroup} aria-hidden={dup === 1}>
            {items.map((txt, idx) => (
              <React.Fragment key={idx}>
                <span>{txt}</span>
                <span className={styles.marqueeDiamond}>✦</span>
              </React.Fragment>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

interface CulinaryHoverImageProps {
  primarySrc: string;
  secondarySrc?: string;
  alt: string;
  aspectRatio?: string;
  className?: string;
}

const FALLBACK_DISH_SVG =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='500' viewBox='0 0 600 500'><rect width='600' height='500' fill='%23EFE5D4'/><text x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%23A8442A' font-family='Georgia,serif' font-size='20'>Casa Fiorentina Trattoria</text></svg>";

export const CulinaryHoverImage: React.FC<CulinaryHoverImageProps> = ({
  primarySrc,
  secondarySrc,
  alt,
  aspectRatio = '4 / 3.8',
  className = '',
}) => {
  return (
    <div className={`${styles.hoverMediaWrap} ${className}`} style={{ aspectRatio }}>
      <img
        src={primarySrc}
        alt={alt}
        className={styles.primaryImg}
        loading="lazy"
        decoding="async"
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = FALLBACK_DISH_SVG;
        }}
      />
      {secondarySrc && secondarySrc !== primarySrc && (
        <>
          <img
            src={secondarySrc}
            alt=""
            aria-hidden="true"
            className={styles.secondaryImg}
            loading="lazy"
            decoding="async"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
          <span className={styles.angleHintBadge}>Góc cận cảnh</span>
        </>
      )}
    </div>
  );
};

export const TrattoriaLoader: React.FC<{ label?: string; compact?: boolean }> = ({
  label = 'Đang thắp lửa lò củi Casa Fiorentina...',
  compact = false,
}) => {
  return (
    <div
      className={`${styles.loaderStage} ${compact ? styles.loaderCompact : ''}`}
      role="status"
      aria-live="polite"
    >
      <svg
        viewBox="0 0 68 76"
        fill="none"
        className={styles.archSvg}
        aria-hidden="true"
      >
        <path
          d="M10 68 V34 C10 18 21 8 34 8 C47 8 58 18 58 34 V68 H10 Z"
          stroke="#A8442A"
          strokeWidth="2.4"
          className={styles.archPath}
        />
        <path
          d="M17 68 V36 C17 24 24.5 16 34 16 C43.5 16 51 24 51 36 V68"
          stroke="#D4C5AF"
          strokeWidth="1.2"
        />
        <path
          d="M34 33 C39 40 42 45 40 52 C38.5 57 29.5 57 28 52 C26 45 29 40 34 33 Z"
          fill="#C88224"
          className={styles.flameCore}
        />
        <path
          d="M34 41 C36.8 45 38 48 37 52 C36 55 32 55 31 52 C30 48 31.2 45 34 41 Z"
          fill="#A8442A"
          className={styles.flameCore}
        />
      </svg>
      <span className={styles.loaderLabel}>{label}</span>
    </div>
  );
};
