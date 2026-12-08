import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../../trattoria/motion/useReducedMotion';
import styles from './ConceptSignatureFx.module.css';

export type SignaturePersona =
  | 'luxury'
  | 'minimalist'
  | 'street'
  | 'japanese'
  | 'seafood'
  | 'italian'
  | 'tropical'
  | 'vietnamese'
  | 'french'
  | 'steakhouse'
  | 'dimsum'
  | 'hotpot'
  | 'rooftop'
  | 'gallery';

/* 1. SCROLL PROGRESS BAR */
export const ScrollProgressRibbon: React.FC<{ color?: string; gradient?: string }> = ({
  color = '#f59e0b',
  gradient,
}) => {
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let raf = 0;
    const sync = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - doc.clientHeight;
      const ratio = scrollable > 20 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      if (barRef.current) {
        barRef.current.style.setProperty('--scroll-ratio', ratio.toFixed(4));
      }
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(sync);
    };
    sync();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div className={styles.scrollProgressTrack} aria-hidden="true">
      <div
        ref={barRef}
        className={styles.scrollProgressBar}
        style={{
          color,
          background: gradient || color,
        }}
      />
    </div>
  );
};

/* 2. 3D PERSPECTIVE TILT & CURSOR GLARE CARD */
interface TiltGlowCardProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  maxTiltDeg?: number;
  glareColor?: string;
  liftPx?: number;
}

export const TiltGlowCard: React.FC<TiltGlowCardProps> = ({
  children,
  className = '',
  style,
  maxTiltDeg = 5.5,
  glareColor = 'rgba(255, 255, 255, 0.16)',
  liftPx = -4,
}) => {
  const reduced = useReducedMotion();
  const cardRef = useRef<HTMLDivElement | null>(null);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced || !cardRef.current || window.innerWidth < 768) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / Math.max(1, rect.width);
    const py = (e.clientY - rect.top) / Math.max(1, rect.height);
    const ry = (px - 0.5) * maxTiltDeg * 2;
    const rx = (0.5 - py) * maxTiltDeg * 2;

    cardRef.current.style.setProperty('--tilt-rx', `${rx.toFixed(2)}deg`);
    cardRef.current.style.setProperty('--tilt-ry', `${ry.toFixed(2)}deg`);
    cardRef.current.style.setProperty('--tilt-lift', `${liftPx}px`);
    cardRef.current.style.setProperty('--glare-x', `${(px * 100).toFixed(1)}%`);
    cardRef.current.style.setProperty('--glare-y', `${(py * 100).toFixed(1)}%`);
    cardRef.current.style.setProperty('--glare-opacity', '1');
  };

  const handleLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.setProperty('--tilt-rx', '0deg');
    cardRef.current.style.setProperty('--tilt-ry', '0deg');
    cardRef.current.style.setProperty('--tilt-lift', '0px');
    cardRef.current.style.setProperty('--glare-opacity', '0');
  };

  return (
    <div
      ref={cardRef}
      className={`${styles.tiltStage} ${className}`}
      style={{ ...style, '--glare-color': glareColor } as React.CSSProperties}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <div className={styles.tiltGlare} aria-hidden="true" />
      <div className={styles.tiltChromaRing} aria-hidden="true" />
      {children}
    </div>
  );
};

/* 3. CONCEPT-PERSONA SCROLL REVEAL */
const PERSONA_HIDE_CLASS: Record<Exclude<SignaturePersona, 'gallery'>, string> = {
  luxury: styles.hideLuxury,
  minimalist: styles.hideSwiss,
  street: styles.hideBrutal,
  japanese: styles.hideShoji,
  seafood: styles.hideWave,
  italian: styles.hideTuscan,
  tropical: styles.hideBreeze,
  vietnamese: styles.hideVietnamese,
  french: styles.hideFrench,
  steakhouse: styles.hideSteakhouse,
  dimsum: styles.hideDimsum,
  hotpot: styles.hideHotpot,
  rooftop: styles.hideRooftop,
};

export const ConceptReveal: React.FC<{
  persona: Exclude<SignaturePersona, 'gallery'>;
  delayMs?: number;
  className?: string;
  children: React.ReactNode;
}> = ({ persona, delayMs = 0, className = '', children }) => {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const [shown, setShown] = useState<boolean>(reduced);

  useEffect(() => {
    if (reduced) {
      setShown(true);
      return;
    }
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -28px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  return (
    <div
      ref={ref}
      className={`${styles.conceptReveal} ${shown ? styles.revealShown : PERSONA_HIDE_CLASS[persona]} ${className}`}
      style={delayMs ? ({ '--fx-delay': `${delayMs}ms` } as React.CSSProperties) : undefined}
    >
      {children}
    </div>
  );
};

/* 4. KINETIC MARQUEE TICKER (Tuỳ biến màu & biểu tượng riêng từng Concept) */
export const KineticTicker: React.FC<{
  items: string[];
  bg: string;
  color: string;
  accentColor?: string;
  separator?: string;
  borderColor?: string;
  speedSec?: number;
  fontFamily?: string;
}> = ({
  items,
  bg,
  color,
  accentColor,
  separator = '✦',
  borderColor,
  speedSec = 26,
  fontFamily,
}) => {
  return (
    <div
      className={styles.kineticStrip}
      style={{
        background: bg,
        color,
        fontFamily,
        borderTop: borderColor ? `1px solid ${borderColor}` : undefined,
        borderBottom: borderColor ? `1px solid ${borderColor}` : undefined,
        '--ticker-speed': `${speedSec}s`,
      } as React.CSSProperties}
      aria-label="Dải thông điệp sống động"
    >
      <div className={styles.kineticTrack}>
        {[0, 1].map((dup) => (
          <div key={dup} className={styles.kineticGroup} aria-hidden={dup === 1}>
            {items.map((text, idx) => (
              <React.Fragment key={idx}>
                <span>{text}</span>
                <span style={{ color: accentColor || color, opacity: 0.85 }}>{separator}</span>
              </React.Fragment>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

/* 5. ANIMATED NUMBER COUNTER */
export const AnimatedNumber: React.FC<{
  target: number;
  prefix?: string;
  suffix?: string;
  durationMs?: number;
}> = ({ target, prefix = '', suffix = '', durationMs = 1100 }) => {
  const reduced = useReducedMotion();
  const [val, setVal] = useState<number>(reduced ? target : 0);
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (reduced) {
      setVal(target);
      return;
    }
    let raf = 0;
    let started = false;
    const run = () => {
      if (started) return;
      started = true;
      const t0 = performance.now();
      const step = (now: number) => {
        const p = Math.min(1, (now - t0) / durationMs);
        const eased = 1 - Math.pow(1 - p, 3);
        setVal(Math.round(eased * target));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };

    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      run();
      return () => cancelAnimationFrame(raf);
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          run();
          io.disconnect();
        }
      },
      { threshold: 0.01, rootMargin: '0px 0px 320px 0px' }
    );
    io.observe(node);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [target, durationMs, reduced]);

  return (
    <span ref={ref}>
      {prefix}
      {val}
      {suffix}
    </span>
  );
};

/* 6. SIGNATURE AMBIENT ATMOSPHERE CANVAS
   Hạt chỉ phân bố ở 2 dải lề trái (1.5% – 9%) và lề phải (91% – 98.5%),
   giữ vùng nội dung & nút chức năng ở giữa thoáng sạch 100%, không bị bay đè */
const PARTICLE_SEEDS = [
  { x: '2.2%', y: '16%', sz: '4px', dur: '11s', dly: '0s', drift: '14px' },
  { x: '5.5%', y: '66%', sz: '5px', dur: '13.5s', dly: '1.6s', drift: '-12px' },
  { x: '8.2%', y: '34%', sz: '4px', dur: '10.5s', dly: '3.1s', drift: '16px' },
  { x: '3.8%', y: '78%', sz: '4px', dur: '12.5s', dly: '0.8s', drift: '10px' },
  { x: '7.0%', y: '48%', sz: '5px', dur: '14s', dly: '2.4s', drift: '-14px' },
  { x: '91.8%', y: '62%', sz: '5px', dur: '11.5s', dly: '4.2s', drift: '-16px' },
  { x: '94.5%', y: '28%', sz: '5px', dur: '10.8s', dly: '1.2s', drift: '12px' },
  { x: '97.2%', y: '72%', sz: '4px', dur: '13s', dly: '2.9s', drift: '-14px' },
  { x: '93.0%', y: '42%', sz: '5px', dur: '10.2s', dly: '0.5s', drift: '-12px' },
  { x: '96.0%', y: '84%', sz: '4px', dur: '14s', dly: '3.7s', drift: '-15px' },
];

export const SignatureAmbientCanvas: React.FC<{
  persona: SignaturePersona;
  nightMode?: boolean;
}> = ({ persona, nightMode = false }) => {
  const reduced = useReducedMotion();
  const spotRef = useRef<HTMLDivElement | null>(null);

  const usesPointerGlow = persona === 'luxury' || persona === 'italian';

  useEffect(() => {
    if (reduced || !usesPointerGlow) return;
    let raf = 0;
    const onMove = (e: MouseEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (spotRef.current) {
          spotRef.current.style.setProperty('--spot-x', `${e.clientX}px`);
          spotRef.current.style.setProperty('--spot-y', `${e.clientY}px`);
        }
      });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
    };
  }, [reduced, usesPointerGlow]);

  if (reduced) return null;

  if (persona === 'gallery') {
    return (
      <div className={styles.galleryAuroraStage} aria-hidden="true">
        <div className={styles.auroraOrb1} />
        <div className={styles.auroraOrb2} />
        <div className={styles.auroraOrb3} />
      </div>
    );
  }

  return (
    <>
      {persona === 'luxury' && <div ref={spotRef} className={styles.candleSpotlight} aria-hidden="true" />}
      {persona === 'italian' && <div ref={spotRef} className={styles.tuscanWarmGlow} aria-hidden="true" />}

      <div className={styles.ambientStage} aria-hidden="true">
        {persona === 'luxury' &&
          PARTICLE_SEEDS.map((s, i) => (
            <span
              key={i}
              className={styles.goldDustParticle}
              style={
                {
                  '--x': s.x,
                  '--sz': s.sz,
                  '--dur': s.dur,
                  '--dly': s.dly,
                  '--drift': s.drift,
                } as React.CSSProperties
              }
            />
          ))}

        {persona === 'minimalist' && (
          <>
            <div className={styles.swissScanline} />
            <div
              className={styles.swissCrosshair}
              style={{ '--x': '95%', '--y': '22%', '--dly': '0s' } as React.CSSProperties}
            />
            <div
              className={styles.swissCrosshair}
              style={{ '--x': '94%', '--y': '74%', '--dly': '1.8s' } as React.CSSProperties}
            />
          </>
        )}

        {persona === 'street' &&
          PARTICLE_SEEDS.slice(0, 8).map((s, i) => (
            <span
              key={i}
              className={styles.streetEmber}
              style={
                {
                  '--x': s.x,
                  '--sz': i % 2 === 0 ? '7px' : '5px',
                  '--dur': `${7 + (i % 4)}s`,
                  '--dly': s.dly,
                  '--drift': s.drift,
                } as React.CSSProperties
              }
            />
          ))}

        {persona === 'japanese' &&
          PARTICLE_SEEDS.slice(0, 8).map((s, i) => (
            <span
              key={i}
              className={styles.momijiPetal}
              style={
                {
                  '--x': s.x,
                  '--dur': `${12 + (i % 5) * 1.5}s`,
                  '--dly': s.dly,
                  '--drift': i % 2 === 0 ? '-95px' : '75px',
                } as React.CSSProperties
              }
            />
          ))}

        {persona === 'seafood' &&
          PARTICLE_SEEDS.map((s, i) => (
            <span
              key={i}
              className={styles.oceanBubble}
              style={
                {
                  '--x': s.x,
                  '--sz': `${8 + (i % 4) * 4}px`,
                  '--dur': `${8.5 + (i % 4) * 1.4}s`,
                  '--dly': s.dly,
                } as React.CSSProperties
              }
            />
          ))}

        {persona === 'italian' &&
          PARTICLE_SEEDS.slice(0, 8).map((s, i) => (
            <span
              key={i}
              className={styles.hearthEmber}
              style={
                {
                  '--x': s.x,
                  '--sz': s.sz,
                  '--dur': s.dur,
                  '--dly': s.dly,
                  '--drift': s.drift,
                } as React.CSSProperties
              }
            />
          ))}

        {persona === 'tropical' &&
          PARTICLE_SEEDS.map((s, i) => (
            <span
              key={i}
              className={`${styles.gardenFirefly} ${!nightMode ? styles.gardenSunMote : ''}`}
              style={
                {
                  '--x': s.x,
                  '--y': s.y,
                  '--sz': nightMode ? '7px' : '9px',
                  '--dur': `${6.5 + (i % 4) * 1.3}s`,
                  '--dly': s.dly,
                } as React.CSSProperties
              }
            />
          ))}

        {persona === 'vietnamese' &&
          PARTICLE_SEEDS.slice(0, 8).map((s, i) => (
            <span
              key={i}
              className={styles.hoianLantern}
              style={
                {
                  '--x': s.x,
                  '--dur': `${11 + (i % 4) * 1.6}s`,
                  '--dly': s.dly,
                  '--drift': s.drift,
                } as React.CSSProperties
              }
            />
          ))}

        {persona === 'french' &&
          PARTICLE_SEEDS.map((s, i) => (
            <span
              key={i}
              className={styles.champagneFizz}
              style={
                {
                  '--x': s.x,
                  '--sz': `${4 + (i % 3) * 2}px`,
                  '--dur': `${6.5 + (i % 4) * 1.2}s`,
                  '--dly': s.dly,
                  '--drift': i % 2 === 0 ? '14px' : '-14px',
                } as React.CSSProperties
              }
            />
          ))}

        {persona === 'steakhouse' &&
          PARTICLE_SEEDS.map((s, i) => (
            <span
              key={i}
              className={styles.charcoalSpark}
              style={
                {
                  '--x': s.x,
                  '--dur': `${5.5 + (i % 4) * 1.1}s`,
                  '--dly': s.dly,
                  '--drift': s.drift,
                } as React.CSSProperties
              }
            />
          ))}

        {persona === 'dimsum' &&
          PARTICLE_SEEDS.slice(0, 7).map((s, i) => (
            <span
              key={i}
              className={styles.bambooSteamWisp}
              style={
                {
                  '--x': s.x,
                  '--dur': `${10 + (i % 4) * 1.5}s`,
                  '--dly': s.dly,
                  '--drift': s.drift,
                } as React.CSSProperties
              }
            />
          ))}

        {persona === 'hotpot' &&
          PARTICLE_SEEDS.slice(0, 9).map((s, i) => (
            <span
              key={i}
              className={styles.hotpotAromaOrb}
              style={
                {
                  '--x': s.x,
                  '--sz': `${7 + (i % 3) * 3}px`,
                  '--dur': `${8 + (i % 4) * 1.2}s`,
                  '--dly': s.dly,
                } as React.CSSProperties
              }
            />
          ))}

        {persona === 'rooftop' && (
          <>
            <div className={styles.shootingMeteor} />
            {PARTICLE_SEEDS.map((s, i) => (
              <span
                key={i}
                className={styles.skylineStar}
                style={
                  {
                    '--x': s.x,
                    '--y': s.y,
                    '--sz': i % 2 === 0 ? '4px' : '3px',
                    '--dur': `${3.2 + (i % 4) * 0.9}s`,
                    '--dly': s.dly,
                  } as React.CSSProperties
                }
              />
            ))}
          </>
        )}
      </div>
    </>
  );
};
