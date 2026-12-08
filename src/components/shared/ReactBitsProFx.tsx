import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';
import { useReducedMotion } from '../../trattoria/motion/useReducedMotion';
import styles from './ReactBitsProFx.module.css';

/* ============================================================================
   1. DOTTED WAVES CANVAS (React Bits Pro: Backgrounds -> Dots & Pixels)
   Contained strictly inside its parent hero/banner (z-index: 0, pointer-events: none)
   Supports wave, rings, spiral, honeycomb patterns + pointer wake & click splash!
   ============================================================================ */
export interface DottedWavesCanvasProps {
  colors?: [string, string];
  pattern?: 'wave' | 'rings' | 'spiral' | 'honeycomb';
  shape?: 'circle' | 'ring' | 'diamond' | 'square';
  spacing?: number;
  dotSize?: number;
  amplitude?: number;
  speed?: number;
  opacity?: number;
  className?: string;
}

interface SplashWave {
  x: number;
  y: number;
  born: number;
}

export const DottedWavesCanvas: React.FC<DottedWavesCanvasProps> = ({
  colors = ['#f59e0b', '#ec4899'],
  pattern = 'wave',
  shape = 'circle',
  spacing = 28,
  dotSize = 2.6,
  amplitude = 9,
  speed = 1,
  opacity = 0.52,
  className = '',
}) => {
  const reduced = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let visible = true;
    const pointer = { x: -9999, y: -9999, vx: 0, vy: 0 };
    const splashes: SplashWave[] = [];

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const onMove = (e: PointerEvent) => {
      const rect = wrap.getBoundingClientRect();
      if (
        e.clientY < rect.top - 80 ||
        e.clientY > rect.bottom + 80 ||
        e.clientX < rect.left - 80 ||
        e.clientX > rect.right + 80
      ) {
        pointer.x = -9999;
        pointer.y = -9999;
        return;
      }
      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;
      pointer.vx = nx - pointer.x;
      pointer.vy = ny - pointer.y;
      pointer.x = nx;
      pointer.y = ny;
    };

    const onClick = (e: MouseEvent) => {
      const rect = wrap.getBoundingClientRect();
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        splashes.push({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          born: performance.now(),
        });
        if (splashes.length > 4) splashes.shift();
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('click', onClick, { passive: true });

    const io = new IntersectionObserver(
      (entries) => {
        visible = Boolean(entries[0]?.isIntersecting);
      },
      { threshold: 0.01 }
    );
    io.observe(wrap);

    const drawFrame = (now: number) => {
      if (visible) {
        const w = wrap.clientWidth;
        const h = wrap.clientHeight;
        ctx.clearRect(0, 0, w, h);

        const t = reduced ? 0 : (now * 0.0018 * speed);
        const step = window.innerWidth < 640 ? spacing * 1.25 : spacing;
        const cx = w * 0.5;
        const cy = h * 0.5;

        for (let row = 0, y = step * 0.5; y < h + step; row++, y += step) {
          const rowOffset = pattern === 'honeycomb' && row % 2 === 1 ? step * 0.5 : 0;
          for (let x = step * 0.5 + rowOffset; x < w + step; x += step) {
            const dx = x - cx;
            const dy = y - cy;
            const dist = Math.hypot(dx, dy);

            let phase = 0;
            if (pattern === 'rings') {
              phase = Math.sin(dist * 0.032 - t * 2.1);
            } else if (pattern === 'spiral') {
              const angle = Math.atan2(dy, dx);
              phase = Math.sin(dist * 0.028 - t * 2.2 + angle * 2);
            } else {
              phase = Math.sin(x * 0.018 + t * 1.6) * Math.cos(y * 0.02 + t * 1.2);
            }

            // Pointer wake ripple
            let wakeBoost = 0;
            if (pointer.x > -900) {
              const pd = Math.hypot(x - pointer.x, y - pointer.y);
              if (pd < 150) {
                wakeBoost = (1 - pd / 150) * 10;
              }
            }

            // Click radial splash wave
            for (let s = splashes.length - 1; s >= 0; s--) {
              const age = (now - splashes[s].born) * 0.001;
              if (age > 1.8) {
                splashes.splice(s, 1);
                continue;
              }
              const sd = Math.hypot(x - splashes[s].x, y - splashes[s].y);
              const radius = age * 280;
              const band = Math.abs(sd - radius);
              if (band < 42) {
                wakeBoost += (1 - band / 42) * (1 - age / 1.8) * 13;
              }
            }

            const yDisp = phase * amplitude - wakeBoost;
            const norm = (phase + 1) * 0.5;
            const rSz = Math.max(1.1, dotSize * (0.72 + norm * 0.62) + wakeBoost * 0.14);

            ctx.globalAlpha = opacity * (0.45 + norm * 0.55);
            ctx.fillStyle = norm > 0.52 ? colors[0] : colors[1];
            ctx.strokeStyle = ctx.fillStyle;

            const py = y + yDisp;
            if (shape === 'diamond') {
              ctx.beginPath();
              ctx.moveTo(x, py - rSz * 1.25);
              ctx.lineTo(x + rSz * 1.25, py);
              ctx.lineTo(x, py + rSz * 1.25);
              ctx.lineTo(x - rSz * 1.25, py);
              ctx.closePath();
              ctx.fill();
            } else if (shape === 'square') {
              ctx.fillRect(x - rSz, py - rSz, rSz * 2, rSz * 2);
            } else if (shape === 'ring') {
              ctx.lineWidth = 1.2;
              ctx.beginPath();
              ctx.arc(x, py, rSz * 1.2, 0, Math.PI * 2);
              ctx.stroke();
            } else {
              ctx.beginPath();
              ctx.arc(x, py, rSz, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      }
      if (!reduced) {
        raf = requestAnimationFrame(drawFrame);
      }
    };

    raf = requestAnimationFrame(drawFrame);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('click', onClick);
    };
  }, [colors, pattern, shape, spacing, dotSize, amplitude, speed, opacity, reduced]);

  return (
    <div ref={wrapRef} className={`${styles.bgCanvasWrap} ${className}`} aria-hidden="true">
      <canvas ref={canvasRef} className={styles.bgCanvas} />
    </div>
  );
};

/* ============================================================================
   2. GLASS COINS CANVAS (React Bits Pro: Backgrounds -> Glass & Chrome)
   Refractive 3D beveled discs / coins floating in orbit, helix, stream, or float!
   ============================================================================ */
export interface GlassCoinsCanvasProps {
  colors?: [string, string, string];
  pattern?: 'orbit' | 'helix' | 'stream' | 'float';
  count?: number;
  opacity?: number;
  className?: string;
}

export const GlassCoinsCanvas: React.FC<GlassCoinsCanvasProps> = ({
  colors = ['#fbbf24', '#f59e0b', '#fef3c7'],
  pattern = 'orbit',
  count = 14,
  opacity = 0.42,
  className = '',
}) => {
  const reduced = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let visible = true;
    const mouse = { nx: 0, ny: 0 };

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const onMove = (e: PointerEvent) => {
      mouse.nx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      mouse.ny = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    const io = new IntersectionObserver(
      (entries) => {
        visible = Boolean(entries[0]?.isIntersecting);
      },
      { threshold: 0.01 }
    );
    io.observe(wrap);

    const actualCount = window.innerWidth < 640 ? Math.max(6, Math.floor(count * 0.55)) : count;

    const render = (now: number) => {
      if (visible) {
        const w = wrap.clientWidth;
        const h = wrap.clientHeight;
        ctx.clearRect(0, 0, w, h);
        const t = reduced ? 0.6 : now * 0.00075;

        for (let i = 0; i < actualCount; i++) {
          const frac = i / actualCount;
          let cx = 0;
          let cy = 0;
          if (pattern === 'orbit') {
            const ang = frac * Math.PI * 2 + t * 0.7;
            const rx = w * 0.38;
            const ry = h * 0.34;
            cx = w * 0.5 + Math.cos(ang) * rx + mouse.nx * 16;
            cy = h * 0.5 + Math.sin(ang) * ry + mouse.ny * 12;
          } else if (pattern === 'helix') {
            cx = w * (0.08 + frac * 0.84) + mouse.nx * 14;
            cy = h * 0.5 + Math.sin(frac * Math.PI * 3 + t * 1.8) * (h * 0.28);
          } else if (pattern === 'stream') {
            const prog = (frac + t * 0.18) % 1;
            cx = prog * (w + 120) - 60;
            cy = h * (0.2 + ((i * 37) % 60) / 100) + Math.sin(t * 2 + i) * 14;
          } else {
            // float primarily along outer bands so center stays ultra-clean
            const leftSide = i % 2 === 0;
            const lane = leftSide ? 0.06 + (i % 5) * 0.032 : 0.94 - (i % 5) * 0.032;
            cx = w * lane + Math.sin(t * 1.4 + i) * 14 + mouse.nx * 10;
            cy = h * (0.14 + ((i * 29) % 74) / 100) + Math.cos(t * 1.2 + i * 0.7) * 16;
          }

          const spin = t * 1.9 + i * 0.85;
          const tiltX = Math.max(0.24, Math.abs(Math.cos(spin)));
          const radius = 16 + (i % 4) * 5;
          const rot = Math.sin(spin * 0.6) * 0.5;

          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(rot);
          ctx.globalAlpha = opacity;

          // Bevel rim thickness
          ctx.beginPath();
          ctx.ellipse(3, 2, radius * tiltX, radius, 0, 0, Math.PI * 2);
          ctx.fillStyle = colors[1];
          ctx.fill();

          // Main refractive glass coin face
          const grad = ctx.createLinearGradient(-radius, -radius, radius, radius);
          grad.addColorStop(0, colors[2]);
          grad.addColorStop(0.48, colors[0]);
          grad.addColorStop(1, colors[1]);

          ctx.beginPath();
          ctx.ellipse(0, 0, radius * tiltX, radius, 0, 0, Math.PI * 2);
          ctx.fillStyle = grad;
          ctx.fill();

          ctx.lineWidth = 1.4;
          ctx.strokeStyle = colors[2];
          ctx.stroke();

          // Specular frost glint
          ctx.beginPath();
          ctx.ellipse(-radius * tiltX * 0.28, -radius * 0.28, radius * tiltX * 0.32, radius * 0.22, -0.4, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255,255,255,0.55)';
          ctx.fill();

          ctx.restore();
        }
      }
      if (!reduced) {
        raf = requestAnimationFrame(render);
      }
    };

    raf = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
    };
  }, [colors, pattern, count, opacity, reduced]);

  return (
    <div ref={wrapRef} className={`${styles.bgCanvasWrap} ${className}`} aria-hidden="true">
      <canvas ref={canvasRef} className={styles.bgCanvas} />
    </div>
  );
};

/* ============================================================================
   3. SILK AURORA & FILAMENTS CANVAS (React Bits Pro: Silk Waves / Flame Paths / Tides)
   ============================================================================ */
export interface SilkAuroraCanvasProps {
  mode?: 'silk' | 'aurora' | 'flames' | 'tides' | 'neon-filaments';
  colors?: [string, string, string];
  intensity?: number;
  speed?: number;
  className?: string;
}

export const SilkAuroraCanvas: React.FC<SilkAuroraCanvasProps> = ({
  mode = 'silk',
  colors = ['#a8442a', '#c88224', '#5e1924'],
  intensity = 1,
  speed = 1,
  className = '',
}) => {
  const reduced = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let visible = true;
    let pointerRatioX = 0.5;

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const onMove = (e: PointerEvent) => {
      pointerRatioX = e.clientX / Math.max(1, window.innerWidth);
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    const io = new IntersectionObserver(
      (entries) => {
        visible = Boolean(entries[0]?.isIntersecting);
      },
      { threshold: 0.01 }
    );
    io.observe(wrap);

    const draw = (now: number) => {
      if (visible) {
        const w = wrap.clientWidth;
        const h = wrap.clientHeight;
        ctx.clearRect(0, 0, w, h);
        const t = reduced ? 1.2 : now * 0.0012 * speed;
        const ribbons = mode === 'neon-filaments' ? 7 : 5;

        for (let r = 0; r < ribbons; r++) {
          const color = colors[r % colors.length];
          ctx.beginPath();

          if (mode === 'flames') {
            // Rising flame paths from bottom
            const baseX = (w / (ribbons + 1)) * (r + 1);
            ctx.moveTo(baseX, h + 10);
            const flameH = h * (0.45 + 0.35 * Math.min(1.5, intensity));
            for (let step = 0; step <= 24; step++) {
              const p = step / 24;
              const y = h - p * flameH;
              const sway =
                Math.sin(p * 5 - t * 3.2 + r * 1.3) * (18 + p * 26) * intensity +
                (pointerRatioX - 0.5) * 28 * p;
              ctx.lineTo(baseX + sway, y);
            }
            ctx.strokeStyle = color;
            ctx.lineWidth = 26 - r * 3;
            ctx.globalAlpha = 0.14 * Math.min(1.4, intensity);
            ctx.lineCap = 'round';
            ctx.stroke();
          } else if (mode === 'tides') {
            // Concentric undulating ocean tide filaments
            const cy = h * (0.24 + r * 0.15);
            for (let x = 0; x <= w; x += 18) {
              const y =
                cy +
                Math.sin(x * 0.012 + t * 1.5 + r * 0.9) * 18 * intensity +
                Math.cos(x * 0.024 - t + pointerRatioX * 3) * 9;
              if (x === 0) ctx.moveTo(x, y);
              else ctx.lineTo(x, y);
            }
            ctx.strokeStyle = color;
            ctx.lineWidth = 2.4;
            ctx.globalAlpha = 0.32;
            ctx.stroke();
          } else {
            // Flowing silk / aurora / neon filaments
            const baseY = h * (0.22 + r * 0.13);
            for (let x = -20; x <= w + 20; x += 20) {
              const nx = x / Math.max(1, w);
              const wave =
                Math.sin(nx * Math.PI * 2.4 + t * (1.1 + r * 0.18) + pointerRatioX * 1.6) *
                  (28 + r * 7) *
                  intensity +
                Math.cos(nx * Math.PI * 4 - t * 0.8 + r) * 12;
              const y = baseY + wave;
              if (x === -20) ctx.moveTo(x, y);
              else ctx.lineTo(x, y);
            }
            ctx.strokeStyle = color;
            ctx.lineWidth = mode === 'neon-filaments' ? 2.2 : 34;
            ctx.globalAlpha = mode === 'neon-filaments' ? 0.46 : 0.12;
            ctx.lineCap = 'round';
            ctx.stroke();
          }
        }
      }
      if (!reduced) {
        raf = requestAnimationFrame(draw);
      }
    };

    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
    };
  }, [mode, colors, intensity, speed, reduced]);

  return (
    <div ref={wrapRef} className={`${styles.bgCanvasWrap} ${className}`} aria-hidden="true">
      <canvas ref={canvasRef} className={styles.bgCanvas} />
    </div>
  );
};

/* ============================================================================
   4. 3D LETTER SWAP (React Bits Pro: Text -> Kinetic & 3D -> 3D Letter Swap)
   Trilingual-aware! Translates via useI18n().t(text) & marks data-no-i18n="true"
   so DE / EN / VI switches cleanly re-flip the 3D letters!
   ============================================================================ */
export interface LetterSwap3DProps {
  text: string;
  accentColor?: string;
  staggerMs?: number;
  interactive?: boolean;
  className?: string;
}

export const LetterSwap3D: React.FC<LetterSwap3DProps> = ({
  text,
  accentColor,
  staggerMs = 18,
  interactive = true,
  className = '',
}) => {
  const { t, lang } = useI18n();
  const localized = t(text);
  // Split on spaces and hyphens so long German compound words wrap cleanly on mobile
  const tokens = useMemo(() => localized.split(/(\s+|-)/).filter(Boolean), [localized]);

  let wordCounter = 0;

  return (
    <span
      key={`${lang}-${localized}`}
      className={`${styles.letterSwapRoot} ${styles.letterSwapIntro} ${
        interactive ? styles.letterSwapInteractive : ''
      } ${className}`}
      style={accentColor ? ({ '--swap-accent': accentColor } as React.CSSProperties) : undefined}
      aria-label={localized}
      data-no-i18n="true"
    >
      {tokens.map((tok, tIdx) => {
        if (/^\s+$/.test(tok)) {
          return <React.Fragment key={tIdx}> </React.Fragment>;
        }
        if (tok === '-') {
          return (
            <React.Fragment key={tIdx}>
              <span aria-hidden="true">-</span>
              <wbr />
            </React.Fragment>
          );
        }
        const wordDelay = Math.min(180, wordCounter * 22);
        wordCounter++;
        return (
          <span
            key={tIdx}
            className={styles.letterSwapWord}
            style={{ '--word-intro-delay': `${wordDelay}ms` } as React.CSSProperties}
            aria-hidden="true"
          >
            {Array.from(tok).map((ch, cIdx) => (
              <span
                key={cIdx}
                className={styles.letterSwapGlyph}
                style={{ '--char-delay': `${Math.min(140, cIdx * staggerMs)}ms` } as React.CSSProperties}
              >
                <span className={styles.letterSwapFront}>{ch}</span>
                <span className={styles.letterSwapBack}>{ch}</span>
              </span>
            ))}
          </span>
        );
      })}
    </span>
  );
};

/* ============================================================================
   5. CIPHER REVEAL TEXT (React Bits Pro: Text -> Reveal & Decode -> Cipher Reveal)
   Trilingual-aware character lottery decode on scroll into view + hover replay!
   ============================================================================ */
const GLYPH_POOLS = {
  culinary: '✦❖◈★☆♦•°§†‡',
  kanji: '一期一会旬味禅雅香茶火水風雅',
  swiss: '0123456789//+#%=×÷∆∑',
  cyber: '▲▼◆◇⚡01X#/_=|',
} as const;

export interface CipherRevealTextProps {
  text: string;
  glyphSet?: keyof typeof GLYPH_POOLS;
  durationMs?: number;
  replayOnHover?: boolean;
  className?: string;
}

export const CipherRevealText: React.FC<CipherRevealTextProps> = ({
  text,
  glyphSet = 'culinary',
  durationMs = 170,
  replayOnHover = true,
  className = '',
}) => {
  const { t, lang } = useI18n();
  const reduced = useReducedMotion();
  const targetText = t(text);
  const [output, setOutput] = useState<string>(targetText);
  const [scrambling, setScrambling] = useState(false);
  const animRef = useRef<number>(0);
  const fallbackTimerRef = useRef<number>(0);

  const runDecode = useCallback(() => {
    cancelAnimationFrame(animRef.current);
    window.clearTimeout(fallbackTimerRef.current);
    if (reduced) {
      setOutput(targetText);
      setScrambling(false);
      return;
    }
    const pool = GLYPH_POOLS[glyphSet];
    const chars = Array.from(targetText);
    const t0 = performance.now();
    setScrambling(true);

    // Hard guarantee: always settle on exact localized text even if RAF is throttled
    fallbackTimerRef.current = window.setTimeout(() => {
      cancelAnimationFrame(animRef.current);
      setOutput(targetText);
      setScrambling(false);
    }, durationMs + 45);

    const tick = (now: number) => {
      const progress = Math.min(1, (now - t0) / durationMs);
      const revealedCount = Math.floor(progress * chars.length);
      const nextStr = chars
        .map((ch, idx) => {
          if (ch === ' ' || idx <= revealedCount) return ch;
          const randIdx = (idx * 7 + Math.floor(now * 0.05)) % pool.length;
          return pool[randIdx];
        })
        .join('');
      setOutput(nextStr);
      if (progress < 1) {
        animRef.current = requestAnimationFrame(tick);
      } else {
        window.clearTimeout(fallbackTimerRef.current);
        setOutput(targetText);
        setScrambling(false);
      }
    };
    animRef.current = requestAnimationFrame(tick);
  }, [durationMs, glyphSet, reduced, targetText]);

  useEffect(() => {
    setOutput(targetText);
    runDecode();
    return () => {
      cancelAnimationFrame(animRef.current);
      window.clearTimeout(fallbackTimerRef.current);
    };
  }, [runDecode, targetText, lang]);

  return (
    <span
      className={`${styles.cipherRoot} ${scrambling ? styles.cipherScrambling : ''} ${className}`}
      onMouseEnter={replayOnHover ? runDecode : undefined}
      aria-label={targetText}
      data-no-i18n="true"
    >
      {output}
    </span>
  );
};

/* ============================================================================
   6. LUMINOUS WAVE TEXT (React Bits Pro: Blur Highlight + Wave Lettering + Luminous Type)
   ============================================================================ */
export interface LuminousWaveTextProps {
  text: string;
  shineColor?: string;
  className?: string;
}

export const LuminousWaveText: React.FC<LuminousWaveTextProps> = ({
  text,
  shineColor = '#fde68a',
  className = '',
}) => {
  const { t, lang } = useI18n();
  const localized = t(text);
  const words = useMemo(() => localized.split(' '), [localized]);

  return (
    <span
      className={`${styles.luminousRoot} ${className}`}
      style={{ '--luminous-shine': shineColor } as React.CSSProperties}
      aria-label={localized}
      data-no-i18n="true"
    >
      {words.map((w, idx) => (
        <React.Fragment key={`${lang}-${idx}`}>
          <span
            className={`${styles.luminousWord} ${styles.luminousSheen}`}
            style={{ '--word-delay': `${Math.min(160, idx * 20)}ms` } as React.CSSProperties}
            aria-hidden="true"
          >
            {w}
          </span>
          {idx < words.length - 1 ? ' ' : null}
        </React.Fragment>
      ))}
    </span>
  );
};

/* ============================================================================
   7. CHROMA FRAME CARD (React Bits Pro: Chroma Card + Frame Border + Depth Card)
   ============================================================================ */
export interface ChromaFrameCardProps {
  children: React.ReactNode;
  variant?: 'chroma' | 'reticle' | 'prism' | 'velvet';
  primaryColor?: string;
  secondaryColor?: string;
  maxTiltDeg?: number;
  radiusPx?: number;
  className?: string;
  style?: React.CSSProperties;
}

export const ChromaFrameCard: React.FC<ChromaFrameCardProps> = ({
  children,
  variant = 'chroma',
  primaryColor = '#f59e0b',
  secondaryColor = '#ec4899',
  maxTiltDeg = 4.5,
  radiusPx = 16,
  className = '',
  style,
}) => {
  const reduced = useReducedMotion();
  const cardRef = useRef<HTMLDivElement | null>(null);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced || !cardRef.current || window.innerWidth < 768) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = x / Math.max(1, rect.width);
    const py = y / Math.max(1, rect.height);
    const ry = (px - 0.5) * maxTiltDeg * 2;
    const rx = (0.5 - py) * maxTiltDeg * 2;

    cardRef.current.style.setProperty('--rb-mx', `${x.toFixed(0)}px`);
    cardRef.current.style.setProperty('--rb-my', `${y.toFixed(0)}px`);
    cardRef.current.style.setProperty('--rb-rx', `${rx.toFixed(2)}deg`);
    cardRef.current.style.setProperty('--rb-ry', `${ry.toFixed(2)}deg`);
    cardRef.current.style.setProperty('--rb-spot-opacity', '1');
  };

  const handleLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.setProperty('--rb-rx', '0deg');
    cardRef.current.style.setProperty('--rb-ry', '0deg');
    cardRef.current.style.setProperty('--rb-spot-opacity', '0');
  };

  const glowA =
    variant === 'prism'
      ? 'rgba(56, 189, 248, 0.22)'
      : variant === 'velvet'
        ? 'rgba(212, 175, 55, 0.22)'
        : `${primaryColor}33`;
  const glowB =
    variant === 'prism'
      ? 'rgba(168, 85, 247, 0.14)'
      : variant === 'velvet'
        ? 'rgba(168, 68, 42, 0.12)'
        : `${secondaryColor}1f`;

  return (
    <div
      ref={cardRef}
      className={`${styles.chromaCard} ${className}`}
      style={
        {
          ...style,
          '--rb-radius': `${radiusPx}px`,
          '--rb-border-a': primaryColor,
          '--rb-border-b': secondaryColor,
          '--rb-glow-a': glowA,
          '--rb-glow-b': glowB,
        } as React.CSSProperties
      }
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <div className={styles.chromaGlowLayer} aria-hidden="true" />
      <div className={styles.chromaBorderRing} aria-hidden="true" />
      {variant === 'reticle' && (
        <>
          <span className={`${styles.reticleCorner} ${styles.reticleTL}`} aria-hidden="true" />
          <span className={`${styles.reticleCorner} ${styles.reticleTR}`} aria-hidden="true" />
          <span className={`${styles.reticleCorner} ${styles.reticleBL}`} aria-hidden="true" />
          <span className={`${styles.reticleCorner} ${styles.reticleBR}`} aria-hidden="true" />
        </>
      )}
      {children}
    </div>
  );
};

/* ============================================================================
   8. LOUPE IMAGE (React Bits Pro: Images & Galleries -> Image Effects -> Loupe Image)
   ============================================================================ */
export interface LoupeImageProps {
  src: string;
  alt: string;
  zoom?: number;
  lensSize?: number;
  aspectRatio?: string;
  hintLabel?: string;
  className?: string;
}

export const LoupeImage: React.FC<LoupeImageProps> = ({
  src,
  alt,
  zoom = 1.95,
  lensSize = 144,
  aspectRatio = '4 / 3',
  hintLabel = '🔍 Kính lúp soi chi tiết',
  className = '',
}) => {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const lensRef = useRef<HTMLDivElement | null>(null);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!wrapRef.current || !lensRef.current || window.innerWidth < 768) return;
    const rect = wrapRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const bgW = rect.width * zoom;
    const bgH = rect.height * zoom;
    const bgX = -(x * zoom - lensSize / 2);
    const bgY = -(y * zoom - lensSize / 2);

    lensRef.current.style.left = `${x}px`;
    lensRef.current.style.top = `${y}px`;
    lensRef.current.style.backgroundSize = `${bgW}px ${bgH}px`;
    lensRef.current.style.backgroundPosition = `${bgX}px ${bgY}px`;
    lensRef.current.style.setProperty('--loupe-scale', '1');
    lensRef.current.style.setProperty('--loupe-opacity', '1');
  };

  const onLeave = () => {
    if (!lensRef.current) return;
    lensRef.current.style.setProperty('--loupe-scale', '0.7');
    lensRef.current.style.setProperty('--loupe-opacity', '0');
  };

  return (
    <div
      ref={wrapRef}
      className={`${styles.loupeContainer} ${className}`}
      style={{ aspectRatio }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <img src={src} alt={alt} className={styles.loupeBaseImg} loading="lazy" />
      <div
        ref={lensRef}
        className={styles.loupeLens}
        style={
          {
            '--loupe-size': `${lensSize}px`,
            backgroundImage: `url("${src}")`,
          } as React.CSSProperties
        }
        aria-hidden="true"
      />
      {hintLabel && <span className={styles.loupeBadge}>{hintLabel}</span>}
    </div>
  );
};

/* ============================================================================
   9. CONCAVE SHOWCASE RAIL (React Bits Pro: Galleries -> Concave Carousel)
   Curved 3D gallery wall with floor reflection, drag/swipe & autoplay
   ============================================================================ */
export interface ConcaveItem {
  id: string;
  image: string;
  title: string;
  subtitle?: string;
}

export interface ConcaveShowcaseRailProps {
  items: ConcaveItem[];
  heading?: string;
  autoplayMs?: number;
  onSelectItem?: (item: ConcaveItem) => void;
  className?: string;
}

export const ConcaveShowcaseRail: React.FC<ConcaveShowcaseRailProps> = ({
  items,
  heading,
  autoplayMs = 3800,
  onSelectItem,
  className = '',
}) => {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const dragStartX = useRef<number | null>(null);

  const len = items.length;

  useEffect(() => {
    if (reduced || paused || len <= 1) return;
    const timer = window.setInterval(() => {
      setActive((p) => (p + 1) % len);
    }, autoplayMs);
    return () => window.clearInterval(timer);
  }, [autoplayMs, len, paused, reduced]);

  if (!len) return null;

  const step = (delta: number) => {
    setActive((p) => (p + delta + len) % len);
  };

  return (
    <div
      className={`${styles.concaveSection} ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className={styles.concaveHeader}>
        <div>
          {heading && (
            <strong style={{ fontSize: 14, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
              {heading}
            </strong>
          )}
        </div>
        <div className={styles.concaveControls}>
          <span className={styles.concaveCounter} data-no-i18n="true">
            {String(active + 1).padStart(2, '0')} / {String(len).padStart(2, '0')}
          </span>
          <button
            type="button"
            className={styles.concaveNavBtn}
            onClick={() => step(-1)}
            aria-label="Ảnh trước"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            className={styles.concaveNavBtn}
            onClick={() => step(1)}
            aria-label="Ảnh tiếp theo"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      <div
        className={styles.concaveStage}
        onPointerDown={(e) => {
          dragStartX.current = e.clientX;
        }}
        onPointerUp={(e) => {
          if (dragStartX.current === null) return;
          const dx = e.clientX - dragStartX.current;
          dragStartX.current = null;
          if (Math.abs(dx) > 36) {
            step(dx < 0 ? 1 : -1);
          }
        }}
      >
        {items.map((item, idx) => {
          let offset = idx - active;
          if (offset > len / 2) offset -= len;
          if (offset < -len / 2) offset += len;
          const abs = Math.abs(offset);
          const visible = abs <= 2;

          // Concave inward curvature: outer cards angle inward toward the viewer!
          const tx = offset * 245;
          const tz = abs === 0 ? 45 : -abs * 75;
          const ry = offset * -24;
          const scale = abs === 0 ? 1.03 : Math.max(0.78, 1 - abs * 0.11);

          return (
            <div
              key={item.id}
              className={styles.concavePanel}
              style={{
                transform: `translate3d(${tx}px, 0, ${tz}px) rotateY(${ry}deg) scale(${scale})`,
                zIndex: 10 - abs,
                opacity: visible ? (abs === 0 ? 1 : 0.72 - (abs - 1) * 0.25) : 0,
                pointerEvents: visible ? 'auto' : 'none',
                filter: abs === 0 ? 'none' : `brightness(${0.86 - abs * 0.1})`,
              }}
              onClick={() => {
                if (idx === active && onSelectItem) {
                  onSelectItem(item);
                } else {
                  setActive(idx);
                }
              }}
            >
              <img src={item.image} alt={item.title} loading="lazy" />
              <div className={styles.concaveCaption}>
                <p className={styles.concaveCaptionTitle}>{item.title}</p>
                {item.subtitle && <p className={styles.concaveCaptionSub}>{item.subtitle}</p>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ============================================================================
   10. ARC MENU SELECTOR (React Bits Pro: Interface -> Cards & Widgets -> Arc List)
   ============================================================================ */
export interface ArcMenuItem {
  id: string;
  title: string;
  subtitle?: string;
  priceLabel?: string;
  image: string;
  badge?: string;
}

export interface ArcMenuSelectorProps {
  items: ArcMenuItem[];
  accentColor?: string;
  intervalMs?: number;
  onChoose?: (item: ArcMenuItem) => void;
  ctaLabel?: string;
  className?: string;
}

export const ArcMenuSelector: React.FC<ArcMenuSelectorProps> = ({
  items,
  accentColor = '#a8442a',
  intervalMs = 4200,
  onChoose,
  ctaLabel = 'Khám Phá Món Này →',
  className = '',
}) => {
  const reduced = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (reduced || hovered || items.length <= 1) return;
    const t = window.setInterval(() => {
      setActiveIdx((p) => (p + 1) % items.length);
    }, intervalMs);
    return () => window.clearInterval(t);
  }, [hovered, intervalMs, items.length, reduced]);

  if (!items.length) return null;
  const activeItem = items[activeIdx] ?? items[0];

  return (
    <div
      className={`${styles.arcSelectorGrid} ${className}`}
      style={
        {
          '--arc-accent': accentColor,
          '--arc-interval': `${intervalMs}ms`,
        } as React.CSSProperties
      }
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className={styles.arcListCol}>
        {items.map((item, idx) => {
          const dist = Math.abs(idx - activeIdx);
          const indentPx = Math.min(28, dist * dist * 6);
          const scale = idx === activeIdx ? 1.01 : Math.max(0.93, 1 - dist * 0.025);
          const op = idx === activeIdx ? 1 : Math.max(0.55, 1 - dist * 0.16);
          const isActive = idx === activeIdx;

          return (
            <button
              key={item.id}
              type="button"
              className={`${styles.arcItemBtn} ${isActive ? styles.arcItemActive : ''}`}
              style={
                {
                  '--arc-indent': `${indentPx}px`,
                  '--arc-scale': scale,
                  '--arc-opacity': op,
                } as React.CSSProperties
              }
              onClick={() => setActiveIdx(idx)}
            >
              <div>
                <div className={styles.arcItemTitle}>{item.title}</div>
                {item.subtitle && <div className={styles.arcItemMeta}>{item.subtitle}</div>}
              </div>
              {item.priceLabel && <span className={styles.arcItemPrice}>{item.priceLabel}</span>}
              {isActive && !reduced && !hovered && (
                <span key={activeIdx} className={styles.arcProgressFill} aria-hidden="true" />
              )}
            </button>
          );
        })}
      </div>

      <div className={styles.arcPreviewCard}>
        <img key={activeItem.id} src={activeItem.image} alt={activeItem.title} loading="lazy" />
        <div className={styles.arcPreviewOverlay}>
          {activeItem.badge && (
            <span
              style={{
                display: 'inline-block',
                padding: '3px 9px',
                borderRadius: 999,
                background: accentColor,
                fontSize: 11,
                fontWeight: 700,
                marginBottom: 6,
              }}
            >
              {activeItem.badge}
            </span>
          )}
          <div style={{ fontSize: 18, fontWeight: 700, lineHeight: 1.25 }}>{activeItem.title}</div>
          {activeItem.subtitle && (
            <div style={{ fontSize: 13, opacity: 0.86, marginTop: 4 }}>{activeItem.subtitle}</div>
          )}
          {onChoose && (
            <button
              type="button"
              onClick={() => onChoose(activeItem)}
              style={{
                marginTop: 10,
                padding: '7px 14px',
                borderRadius: 999,
                border: '1px solid rgba(255,255,255,0.45)',
                background: 'rgba(255,255,255,0.16)',
                backdropFilter: 'blur(6px)',
                color: '#fff',
                fontWeight: 700,
                fontSize: 12.5,
                cursor: 'pointer',
              }}
            >
              {ctaLabel}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   11. ELASTIC STICKER (React Bits Pro: 3D & Tactile -> Elastic Sticker)
   ============================================================================ */
export interface ElasticStickerProps {
  label: string;
  bg?: string;
  color?: string;
  rotateDeg?: number;
  onClick?: () => void;
  className?: string;
}

export const ElasticSticker: React.FC<ElasticStickerProps> = ({
  label,
  bg = 'linear-gradient(135deg, #f59e0b, #ea580c)',
  color = '#ffffff',
  rotateDeg = -2.5,
  onClick,
  className = '',
}) => {
  const ref = useRef<HTMLButtonElement | null>(null);
  const [popped, setPopped] = useState(false);

  const onMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!ref.current || window.innerWidth < 768) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.24;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.24;
    ref.current.style.setProperty('--st-x', `${dx.toFixed(1)}px`);
    ref.current.style.setProperty('--st-y', `${dy.toFixed(1)}px`);
  };

  const onLeave = () => {
    if (!ref.current) return;
    ref.current.style.setProperty('--st-x', '0px');
    ref.current.style.setProperty('--st-y', '0px');
  };

  return (
    <button
      ref={ref}
      type="button"
      className={`${styles.elasticSticker} ${popped ? styles.elasticStickerPopped : ''} ${className}`}
      style={
        {
          background: bg,
          color,
          border: '1px solid rgba(255,255,255,0.35)',
          '--st-rot': `${rotateDeg}deg`,
        } as React.CSSProperties
      }
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={() => {
        setPopped(false);
        requestAnimationFrame(() => setPopped(true));
        onClick?.();
      }}
    >
      <Sparkles size={12} aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
};

/* ============================================================================
   12. TACTILE KEYCAPS (React Bits Pro: 3D & Tactile -> Keycaps)
   Sculpted 3D mechanical keycaps with physical travel & live keyboard listener!
   ============================================================================ */
export interface KeycapOption {
  id: string;
  keyLegend: string;
  label: string;
  shortcutKey?: string;
}

export interface TactileKeycapsProps {
  keys: KeycapOption[];
  activeId?: string;
  onTrigger: (id: string) => void;
  dark?: boolean;
  accentColor?: string;
  accentDarkColor?: string;
  enableKeyboard?: boolean;
  className?: string;
}

export const TactileKeycaps: React.FC<TactileKeycapsProps> = ({
  keys,
  activeId,
  onTrigger,
  dark = false,
  accentColor = '#f59e0b',
  accentDarkColor = '#d97706',
  enableKeyboard = true,
  className = '',
}) => {
  const [pressedKey, setPressedKey] = useState<string | null>(null);

  useEffect(() => {
    if (!enableKeyboard) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const matched = keys.find(
        (k) => (k.shortcutKey || k.keyLegend).toLowerCase() === e.key.toLowerCase()
      );
      if (matched) {
        setPressedKey(matched.id);
        onTrigger(matched.id);
        window.setTimeout(() => setPressedKey((p) => (p === matched.id ? null : p)), 180);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [enableKeyboard, keys, onTrigger]);

  return (
    <div
      className={`${styles.keycapPlate} ${dark ? styles.keycapPlateDark : ''} ${className}`}
      style={
        {
          '--kc-accent': accentColor,
          '--kc-accent-dark': accentDarkColor,
        } as React.CSSProperties
      }
      role="group"
    >
      {keys.map((k) => {
        const isActive = activeId === k.id;
        const isPressed = pressedKey === k.id;
        return (
          <button
            key={k.id}
            type="button"
            className={`${styles.keycapBtn} ${isActive ? styles.keycapActiveAccent : ''} ${
              isPressed ? styles.keycapPressed : ''
            }`}
            onClick={() => {
              setPressedKey(k.id);
              onTrigger(k.id);
              window.setTimeout(() => setPressedKey((p) => (p === k.id ? null : p)), 160);
            }}
          >
            <span className={styles.keycapLegendBadge} data-no-i18n="true">
              {k.keyLegend}
            </span>
            <span>{k.label}</span>
          </button>
        );
      })}
    </div>
  );
};

/* ============================================================================
   13. RECEIPT PRINTER CARD & CHEF SIGNATURE STROKE
   ============================================================================ */
export const ReceiptPrinterCard: React.FC<{
  children: React.ReactNode;
  paperBg?: string;
  feedKey?: string | number;
  className?: string;
}> = ({ children, paperBg = '#fbf8f1', feedKey, className = '' }) => (
  <div
    className={`${styles.receiptSlotWrap} ${className}`}
    style={{ '--receipt-bg': paperBg } as React.CSSProperties}
  >
    <div className={styles.receiptPrinterSlot} aria-hidden="true" />
    <div key={feedKey} className={styles.receiptPaper}>
      {children}
      <div className={styles.receiptSerratedBottom} aria-hidden="true" />
    </div>
  </div>
);

export const ChefSignatureStroke: React.FC<{
  caption?: string;
  color?: string;
  className?: string;
}> = ({ caption = 'Nonna Sofia & Chef Marco Fiorentina', color = '#a8442a', className = '' }) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setDrawn(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setDrawn(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`${styles.signatureWrap} ${drawn ? styles.signatureDrawn : ''} ${className}`}
      style={{ color }}
    >
      <svg viewBox="0 0 230 58" className={styles.signatureSvg} aria-hidden="true">
        <path
          className={styles.signaturePath}
          d="M12 42 C24 12, 42 10, 38 36 C35 49, 54 22, 68 26 C78 29, 71 44, 86 38 C102 31, 118 12, 126 36 C132 50, 146 21, 160 32 C172 41, 188 18, 214 27 M46 49 C96 44, 156 44, 206 47"
        />
      </svg>
      <span style={{ fontSize: 12, fontStyle: 'italic', opacity: 0.84 }} data-no-i18n="true">
        {caption}
      </span>
    </div>
  );
};

/* ============================================================================
   14. DESKTOP RIBBON / STARDUST CURSOR TRAIL (React Bits Pro: Cursors -> Ribbon Trail)
   Strictly desktop fine-pointer only, pointer-events: none, zero UI interference!
   ============================================================================ */
export interface RibbonCursorTrailProps {
  variant?: 'ribbon' | 'stardust' | 'chroma-halo' | 'gold-filament' | 'neon-arc';
  primaryColor?: string;
  secondaryColor?: string;
}

export const RibbonCursorTrail: React.FC<RibbonCursorTrailProps> = ({
  variant = 'ribbon',
  primaryColor = '#f59e0b',
  secondaryColor = '#ec4899',
}) => {
  const reduced = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (reduced || typeof window === 'undefined') return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    const trail: Array<{ x: number; y: number; age: number }> = [];
    const sparkles: Array<{ x: number; y: number; vx: number; vy: number; life: number }> = [];
    let targetX = -200;
    let targetY = -200;
    let headX = -200;
    let headY = -200;
    let initialized = false;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!initialized) {
        headX = targetX;
        headY = targetY;
        initialized = true;
      }
      if (variant === 'stardust' && Math.random() < 0.55) {
        sparkles.push({
          x: targetX,
          y: targetY,
          vx: (Math.random() - 0.5) * 1.6,
          vy: (Math.random() - 0.8) * 1.8,
          life: 1,
        });
      }
    };

    const onClick = (e: MouseEvent) => {
      for (let i = 0; i < 8; i++) {
        const ang = (Math.PI * 2 * i) / 8;
        sparkles.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(ang) * 2.4,
          vy: Math.sin(ang) * 2.4,
          life: 1,
        });
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('click', onClick, { passive: true });

    const loop = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      if (initialized) {
        headX += (targetX - headX) * 0.34;
        headY += (targetY - headY) * 0.34;
        trail.push({ x: headX, y: headY, age: 0 });
        if (trail.length > 20) trail.shift();

        for (let i = trail.length - 1; i >= 0; i--) {
          trail[i].age += 0.055;
          if (trail[i].age >= 1) trail.splice(i, 1);
        }

        if (variant === 'chroma-halo') {
          const g = ctx.createRadialGradient(headX, headY, 2, headX, headY, 46);
          g.addColorStop(0, `${primaryColor}44`);
          g.addColorStop(0.55, `${secondaryColor}22`);
          g.addColorStop(1, 'transparent');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(headX, headY, 46, 0, Math.PI * 2);
          ctx.fill();
        }

        if (trail.length > 2) {
          for (let i = 1; i < trail.length; i++) {
            const p0 = trail[i - 1];
            const p1 = trail[i];
            const ratio = i / trail.length;
            ctx.beginPath();
            ctx.moveTo(p0.x, p0.y);
            ctx.lineTo(p1.x, p1.y);
            ctx.strokeStyle = ratio > 0.5 ? primaryColor : secondaryColor;
            ctx.lineWidth =
              variant === 'gold-filament'
                ? ratio * 2.2
                : variant === 'neon-arc'
                  ? ratio * 3.8
                  : ratio * 5.2;
            ctx.globalAlpha = (1 - p1.age) * (variant === 'gold-filament' ? 0.38 : 0.45);
            ctx.lineCap = 'round';
            ctx.stroke();
          }
        }
      }

      for (let s = sparkles.length - 1; s >= 0; s--) {
        const sp = sparkles[s];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.life -= 0.045;
        if (sp.life <= 0) {
          sparkles.splice(s, 1);
          continue;
        }
        ctx.globalAlpha = sp.life * 0.72;
        ctx.fillStyle = s % 2 === 0 ? primaryColor : secondaryColor;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.life * 2.8, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('click', onClick);
    };
  }, [primaryColor, reduced, secondaryColor, variant]);

  if (reduced) return null;
  return <canvas ref={canvasRef} className={styles.cursorTrailCanvas} aria-hidden="true" />;
};
