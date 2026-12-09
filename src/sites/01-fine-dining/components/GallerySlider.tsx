import React, { useCallback, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SmartImage } from '@assets/index';
import { cls } from '@primitives/cls';
import { LUXURY_GALLERY_SLIDES } from '../data/fineDiningData';
import { LUXURY_EASE } from '../motion/LuxuryMotion';
import styles from './GallerySlider.module.css';

export const GallerySlider: React.FC = () => {
  const [index, setIndex] = useState(0);
  const pointerStartX = useRef<number | null>(null);
  const total = LUXURY_GALLERY_SLIDES.length;
  const current = LUXURY_GALLERY_SLIDES[index];

  const goPrev = useCallback(() => {
    setIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    setIndex((prev) => (prev + 1) % total);
  }, [total]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') goPrev();
    if (e.key === 'ArrowRight') goNext();
  };

  return (
    <div
      className={styles.sliderRoot}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-roledescription="carousel"
      aria-label="Bộ sưu tập không gian kiến trúc L'Éclipse Nocturne"
    >
      <div className={styles.stageGrid}>
        <div
          className={styles.photoViewport}
          onPointerDown={(e) => {
            pointerStartX.current = e.clientX;
          }}
          onPointerUp={(e) => {
            if (pointerStartX.current === null) return;
            const delta = e.clientX - pointerStartX.current;
            pointerStartX.current = null;
            if (delta > 44) goPrev();
            if (delta < -44) goNext();
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.985 }}
              transition={{ duration: 0.72, ease: LUXURY_EASE }}
            >
              <SmartImage
                src={current.image}
                alt={current.title}
                aspectRatio="16 / 10"
                priority
                sizes="(max-width: 980px) 100vw, 65vw"
                fallbackLabel={current.title}
                fallbackBg="#121216"
                fallbackAccent="#C9A96E"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className={styles.captionPanel}>
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5, ease: LUXURY_EASE }}
            >
              <div className={styles.counterRow}>
                <span>PLANCHE {current.roman}</span>
                <span>
                  0{index + 1} / 0{total}
                </span>
              </div>
              <div style={{ marginTop: 18 }}>
                <span className={styles.slideSubtitle}>{current.subtitle}</span>
                <h3 className={styles.slideTitle}>{current.title}</h3>
                <p className={styles.slideCaption}>{current.caption}</p>
                <div className={styles.archSpec}>{current.architecturalNote}</div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className={styles.navControls}>
            <span style={{ fontSize: '0.72rem', color: 'var(--site-subtle)' }}>
              Vuốt ngang hoặc dùng phím ← →
            </span>
            <div className={styles.arrowGroup}>
              <button
                type="button"
                className={styles.arrowBtn}
                onClick={goPrev}
                aria-label="Không gian trước"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                className={styles.arrowBtn}
                onClick={goNext}
                aria-label="Không gian tiếp theo"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.filmstrip} role="tablist" aria-label="Chọn không gian trưng bày">
        {LUXURY_GALLERY_SLIDES.map((slide, idx) => (
          <button
            key={slide.id}
            type="button"
            role="tab"
            aria-selected={idx === index}
            onClick={() => setIndex(idx)}
            className={cls(
              styles.stripItem,
              idx === index && styles.stripItemActive
            )}
          >
            <span className={styles.stripRoman}>PLANCHE {slide.roman}</span>
            <span className={styles.stripLabel}>{slide.subtitle}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
