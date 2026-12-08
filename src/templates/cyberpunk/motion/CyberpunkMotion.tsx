import React, { useEffect, useRef } from 'react';
import { useI18n } from '../../../i18n/I18nContext';
import { BorderGlow } from '../../../shared/components';
import { useReducedMotion } from '../../../shared/hooks';
import styles from './CyberpunkMotion.module.css';

/**
 * 1. Glitch: Controlled Futuristic HUD Chromatic Glitch (i18n-aware, crisp 94% rest window for readability)
 */
export const CyberHudGlitch: React.FC<{
  text: string;
  className?: string;
}> = ({ text, className = '' }) => {
  const { t } = useI18n();
  const reduced = useReducedMotion();
  const localized = t(text);

  return (
    <span className={`${styles.hudGlitchWrap} ${className}`}>
      <span className={styles.hudGlitchBase}>{localized}</span>
      {!reduced && (
        <>
          <span aria-hidden="true" className={styles.hudGlitchViolet}>
            {localized}
          </span>
          <span aria-hidden="true" className={styles.hudGlitchCyan}>
            {localized}
          </span>
        </>
      )}
    </span>
  );
};

/**
 * 2. Particle Background: Lightweight Neon-Purple & Electric-Blue Cyber Mote Canvas
 *    Automatically pauses when offscreen or under prefers-reduced-motion.
 */
export const CyberParticleCanvas: React.FC<{
  particleCount?: number;
  className?: string;
}> = ({ particleCount = 34, className = '' }) => {
  const reduced = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (reduced) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    interface CyberParticle {
      x: number;
      y: number;
      vy: number;
      vx: number;
      radius: number;
      color: string;
      alpha: number;
    }

    const palette = ['#00f0ff', '#b026ff', '#38bdf8', '#c084fc'];
    let width = 1;
    let height = 1;
    let visible = true;
    let raf = 0;

    const particles: CyberParticle[] = [];

    const resize = () => {
      const parent = canvas.parentElement;
      width = Math.max(1, parent?.clientWidth ?? 800);
      height = Math.max(1, parent?.clientHeight ?? 520);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (particles.length === 0) {
        for (let i = 0; i < particleCount; i++) {
          particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.28,
            vy: -0.22 - Math.random() * 0.45,
            radius: 1.1 + Math.random() * 1.9,
            color: palette[i % palette.length],
            alpha: 0.25 + Math.random() * 0.55,
          });
        }
      }
    };

    const draw = () => {
      raf = 0;
      if (!visible) return;
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -8) {
          p.y = height + 8;
          p.x = Math.random() * width;
        }
        if (p.x < -8) p.x = width + 8;
        if (p.x > width + 8) p.x = -8;

        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      raf = window.requestAnimationFrame(draw);
    };

    resize();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    if (ro && canvas.parentElement) ro.observe(canvas.parentElement);

    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver((entries) => {
            visible = Boolean(entries[0]?.isIntersecting);
            if (visible && !raf) raf = window.requestAnimationFrame(draw);
          })
        : null;
    io?.observe(canvas);

    raf = window.requestAnimationFrame(draw);

    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      ro?.disconnect();
      io?.disconnect();
    };
  }, [particleCount, reduced]);

  if (reduced) return null;

  return <canvas ref={canvasRef} aria-hidden="true" className={`${styles.particleCanvas} ${className}`} />;
};

/**
 * 3. Neon Hover: High-Legibility Dark HUD Card wrapped with Neon Purple & Electric Blue BorderGlow
 */
export const CyberNeonCard: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => {
  return (
    <div className={`${styles.neonHoverCard} ${className}`}>
      <BorderGlow
        backgroundColor="#0c0f24"
        borderRadius={10}
        glowColor="278 96 66"
        colors={['#b026ff', '#00f0ff', '#818cf8']}
        glowIntensity={0.95}
        fillOpacity={0.32}
      >
        {children}
      </BorderGlow>
    </div>
  );
};
