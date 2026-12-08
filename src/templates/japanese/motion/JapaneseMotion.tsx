import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useReducedMotion } from '../../../shared/hooks';
import { JapaneseHorizontalSlide } from '../data/japaneseCatalog';
import styles from './JapaneseMotion.module.css';

function useWabiInView(threshold = 0.12): [React.RefObject<HTMLDivElement | null>, boolean] {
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
 * 1. Smooth Fade: Quiet, unhurried opacity breath
 */
export const WabiSmoothFade: React.FC<{
  children: React.ReactNode;
  delayMs?: number;
  className?: string;
}> = ({ children, delayMs = 0, className = '' }) => {
  const [ref, visible] = useWabiInView(0.08);
  return (
    <div
      ref={ref}
      className={`${styles.wabiFade} ${visible ? styles.wabiFadeVisible : ''} ${className}`}
      style={delayMs ? ({ '--jp-delay': `${delayMs}ms` } as React.CSSProperties) : undefined}
    >
      {children}
    </div>
  );
};

/**
 * 2. Scroll Reveal: Soft vertical rise honoring Japanese Ma (間) spacing
 */
export const WabiScrollReveal: React.FC<{
  children: React.ReactNode;
  delayMs?: number;
  className?: string;
}> = ({ children, delayMs = 0, className = '' }) => {
  const [ref, visible] = useWabiInView(0.12);
  return (
    <div
      ref={ref}
      className={`${styles.scrollReveal} ${visible ? styles.scrollRevealVisible : ''} ${className}`}
      style={delayMs ? ({ '--jp-delay': `${delayMs}ms` } as React.CSSProperties) : undefined}
    >
      {children}
    </div>
  );
};

/**
 * 3. Image Mask: Tokonoma Arch / Shoji Frame / Organic Clip-Path Window
 */
export const ShojiImageMask: React.FC<{
  src: string;
  alt: string;
  aspectRatio?: string;
  variant?: 'tokonoma' | 'shoji' | 'organic';
  delayMs?: number;
  className?: string;
}> = ({
  src,
  alt,
  aspectRatio = '4 / 3',
  variant = 'shoji',
  delayMs = 0,
  className = '',
}) => {
  const [ref, visible] = useWabiInView(0.1);
  const variantClass =
    variant === 'tokonoma'
      ? styles.maskVariantTokonoma
      : variant === 'organic'
        ? styles.maskVariantOrganic
        : styles.maskVariantShoji;

  return (
    <div
      ref={ref}
      className={`${styles.maskOuter} ${variantClass} ${className}`}
      style={{
        aspectRatio,
        ...(delayMs ? ({ '--jp-delay': `${delayMs}ms` } as React.CSSProperties) : {}),
      }}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={`${styles.maskMedia} ${visible ? styles.maskMediaOpen : ''}`}
      />
      <span aria-hidden="true" className={styles.shojiInnerHairline} />
    </div>
  );
};

/**
 * 4. Horizontal Gallery: Scroll-Snap Artisan Craft Showcase
 */
export const JapaneseHorizontalGallery: React.FC<{
  slides: JapaneseHorizontalSlide[];
  heading?: string;
  eyebrow?: string;
}> = ({
  slides,
  heading = 'Cuộn Tranh Ngang Emakimono — Năm Khoảnh Khắc Tĩnh Tại Tại Quầy Hinoki',
  eyebrow = '絵巻物 · HORIZONTAL ARTISAN GALLERY',
}) => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToSlide = (targetIdx: number) => {
    const clamped = Math.max(0, Math.min(slides.length - 1, targetIdx));
    setActiveIndex(clamped);
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[clamped] as HTMLElement | undefined;
    if (card) {
      track.scrollTo({
        left: card.offsetLeft,
        behavior: 'smooth',
      });
    }
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track || track.children.length === 0) return;
    const scrollPos = track.scrollLeft;
    let closest = 0;
    let bestDist = Number.POSITIVE_INFINITY;
    Array.from(track.children).forEach((child, idx) => {
      const el = child as HTMLElement;
      const dist = Math.abs(el.offsetLeft - scrollPos);
      if (dist < bestDist) {
        bestDist = dist;
        closest = idx;
      }
    });
    if (closest !== activeIndex) {
      setActiveIndex(closest);
    }
  };

  const currentSlide = slides[activeIndex] ?? slides[0];

  return (
    <div className={styles.gallerySection}>
      <div className={styles.galleryHeaderBar}>
        <div>
          <span
            style={{
              display: 'block',
              fontSize: 11.5,
              letterSpacing: '0.2em',
              color: '#c03221',
              textTransform: 'uppercase',
              marginBottom: 8,
              fontWeight: 600,
            }}
          >
            {eyebrow}
          </span>
          <h2
            style={{
              fontFamily: "'Noto Serif Display', Georgia, serif",
              fontSize: 'clamp(26px, 3vw, 36px)',
              fontWeight: 500,
              color: '#1b1a18',
              margin: 0,
              lineHeight: 1.28,
            }}
          >
            {heading}
          </h2>
        </div>

        <div className={styles.galleryControls}>
          <button
            type="button"
            className={styles.galleryNavBtn}
            onClick={() => scrollToSlide(activeIndex - 1)}
            aria-label="Khung tranh trước"
          >
            <ChevronLeft size={17} />
          </button>
          <span className={styles.galleryCounter}>
            0{activeIndex + 1} / 0{slides.length}
          </span>
          <button
            type="button"
            className={styles.galleryNavBtn}
            onClick={() => scrollToSlide(activeIndex + 1)}
            aria-label="Khung tranh tiếp theo"
          >
            <ChevronRight size={17} />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className={styles.horizontalTrack}
        onScroll={handleScroll}
        role="region"
        aria-label="Bộ sưu tập hình ảnh ngang Shun-An"
      >
        {slides.map((slide, idx) => (
          <article
            key={slide.id}
            className={`${styles.gallerySlideCard} ${
              idx === activeIndex ? styles.gallerySlideCardActive : ''
            }`}
          >
            <div className={styles.slideImageWrap}>
              <img
                src={slide.image}
                alt={slide.title}
                loading="lazy"
                className={styles.slideImage}
              />
              <span className={styles.slideKanjiStamp}>{slide.seasonKanji}</span>
            </div>

            <div className={styles.slideBody}>
              <div>
                <span className={styles.slideIndexTag}>KHUNG 0{idx + 1} · NGHỆ THUẬT EDOMAE</span>
                <h3 className={styles.slideTitle}>{slide.title}</h3>
                <p className={styles.slideCaption}>{slide.caption}</p>
              </div>
              <p className={styles.slideCraftNote}>“{slide.craftDetail}”</p>
            </div>
          </article>
        ))}
      </div>

      <div className={styles.progressFooter}>
        <div className={styles.progressDots} role="tablist" aria-label="Chọn khung tranh ngang">
          {slides.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={`Khung ${idx + 1}: ${s.title}`}
              className={`${styles.progressDot} ${
                idx === activeIndex ? styles.progressDotActive : ''
              }`}
              onClick={() => scrollToSlide(idx)}
            />
          ))}
        </div>

        {currentSlide && (
          <span style={{ fontSize: 12.5, color: '#6e685f' }}>
            Đang xem: <strong style={{ color: '#1b1a18' }}>{currentSlide.seasonKanji}</strong> —{' '}
            {currentSlide.caption}
          </span>
        )}
      </div>
    </div>
  );
};
