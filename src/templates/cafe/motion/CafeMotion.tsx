import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { CafeEditorialSlide } from '../data/cafeCatalog';
import styles from './CafeMotion.module.css';

/**
 * Editorial Text Reveal: Masked baseline curtain reveal inspired by print-magazine typography.
 */
export const EditorialTextReveal: React.FC<{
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
    <div ref={ref} className={`${styles.editorialMask} ${className}`}>
      <div
        className={`${styles.editorialTextInner} ${visible ? styles.editorialTextVisible : ''}`}
        style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
      >
        {children}
      </div>
    </div>
  );
};

/**
 * Smooth Hover Wrapper: Velvety elevation + diagonal patisserie glass-vitrine sheen.
 */
export const VitrineSmoothCard: React.FC<{
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}> = ({ children, className = '', style }) => (
  <article className={`${styles.vitrineSmoothCard} ${className}`} style={style}>
    {children}
  </article>
);

/**
 * Smooth Hover Photo inside Vitrine Cards.
 */
export const VitrinePastryPhoto: React.FC<{
  src: string;
  alt: string;
  aspectRatio?: string;
  pastelLabel?: string;
}> = ({ src, alt, aspectRatio = '4 / 3', pastelLabel }) => (
  <div className={styles.vitrinePhotoWrap} style={{ aspectRatio }}>
    <img src={src} alt={alt} className={styles.vitrinePhotoImg} loading="lazy" />
    {pastelLabel && (
      <span
        style={{
          position: 'absolute',
          bottom: 10,
          left: 10,
          padding: '4px 11px',
          borderRadius: 999,
          background: 'rgba(255, 253, 249, 0.94)',
          color: '#3c2415',
          fontSize: 10.5,
          fontWeight: 700,
          letterSpacing: '0.09em',
          textTransform: 'uppercase',
          border: '1px solid rgba(60, 36, 21, 0.14)',
        }}
      >
        {pastelLabel}
      </span>
    )}
  </div>
);

/**
 * Interactive Gallery Transition Showcase: Editorial Lookbook Slider with curtain wipe transition,
 * pastel tasting card, and filmstrip selector.
 */
export const EditorialLookbookGallery: React.FC<{
  slides: CafeEditorialSlide[];
}> = ({ slides }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = slides[activeIndex] ?? slides[0];

  const handlePrev = () =>
    setActiveIndex((idx) => (idx - 1 + slides.length) % slides.length);
  const handleNext = () =>
    setActiveIndex((idx) => (idx + 1) % slides.length);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div className={styles.galleryStageFrame} style={{ aspectRatio: '16 / 11' }}>
        <div key={current.id} className={styles.galleryActiveSlide}>
          <img
            src={current.image}
            alt={current.title}
            className={styles.galleryActiveImg}
            loading="eager"
          />
        </div>

        {/* Top Bake Batch Tag */}
        <div
          style={{
            position: 'absolute',
            top: 14,
            left: 14,
            right: 14,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 8,
            pointerEvents: 'none',
          }}
        >
          <span
            style={{
              padding: '5px 12px',
              borderRadius: 999,
              background: current.pastelTone,
              color: '#3c2415',
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: '0.08em',
            }}
          >
            {current.issueCaption}
          </span>
          <span
            style={{
              padding: '5px 11px',
              borderRadius: 999,
              background: 'rgba(60, 36, 21, 0.86)',
              color: '#faf5ee',
              fontSize: 10.5,
              fontWeight: 700,
              letterSpacing: '0.08em',
            }}
          >
            {current.bakeTimeTag}
          </span>
        </div>
      </div>

      {/* Editorial Caption & Gallery Transition Controls */}
      <div
        style={{
          background: current.pastelTone,
          border: '1px solid rgba(60, 36, 21, 0.14)',
          borderRadius: 16,
          padding: '16px 18px',
          transition: 'background 0.45s ease',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 12,
            marginBottom: 8,
          }}
        >
          <span
            style={{
              fontFamily: "'Bodoni Moda', Georgia, serif",
              fontStyle: 'italic',
              fontSize: 13,
              color: '#5c3a24',
            }}
          >
            {current.tastingNotes}
          </span>

          <div style={{ display: 'inline-flex', gap: 6 }}>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Xem khung hình trước"
              style={{
                width: 32,
                height: 32,
                borderRadius: '50%',
                border: '1px solid rgba(60, 36, 21, 0.28)',
                background: '#fffdf9',
                color: '#3c2415',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ArrowLeft size={14} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Chuyển khung hình tiếp theo"
              style={{
                width: 32,
                height: 32,
                borderRadius: '50%',
                border: '1px solid rgba(60, 36, 21, 0.28)',
                background: '#3c2415',
                color: '#faf5ee',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ArrowRight size={14} />
            </button>
          </div>
        </div>

        <h3
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: 20,
            margin: '0 0 6px',
            color: '#2b1b12',
            lineHeight: 1.3,
          }}
        >
          {current.title}
        </h3>
        <p style={{ margin: '0 0 12px', fontSize: 13.5, color: '#4f3728', lineHeight: 1.62 }}>
          {current.editorialNote}
        </p>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div style={{ display: 'flex', gap: 6 }} role="tablist" aria-label="Bộ sưu tập mẻ bánh theo khung giờ">
            {slides.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                onClick={() => setActiveIndex(idx)}
                style={{
                  padding: '4px 10px',
                  borderRadius: 999,
                  border: '1px solid rgba(60, 36, 21, 0.25)',
                  background: idx === activeIndex ? '#3c2415' : 'rgba(255, 253, 249, 0.78)',
                  color: idx === activeIndex ? '#faf5ee' : '#3c2415',
                  fontSize: 11.5,
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                0{idx + 1}
              </button>
            ))}
          </div>

          <Link
            to={`/templates/cafe/menu/${current.dishSlug}`}
            style={{
              fontSize: 13,
              fontWeight: 700,
              color: '#3c2415',
              textDecoration: 'underline',
              textUnderlineOffset: 4,
            }}
          >
            Thưởng thức món này →
          </Link>
        </div>
      </div>
    </div>
  );
};
