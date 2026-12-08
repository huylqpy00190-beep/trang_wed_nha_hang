import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Flame } from 'lucide-react';
import { SpotlightCard } from '../../../shared/components';
import { MenuDish } from '../../../shared/models';
import { formatEur } from '../../../shared/utils/currency';
import { HwaroCarouselSlide } from '../data/koreanBbqCatalog';
import styles from './KoreanBbqMotion.module.css';

/**
 * Staggered Reveal: Cascading ember entrance with index-based stagger delay.
 */
export const StaggeredEmberReveal: React.FC<{
  children: React.ReactNode;
  index?: number;
  baseDelayMs?: number;
  className?: string;
}> = ({ children, index = 0, baseDelayMs = 65, className = '' }) => {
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
      { threshold: 0.1, rootMargin: '0px 0px -28px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [visible]);

  const delay = Math.min(index, 5) * baseDelayMs;

  return (
    <div
      ref={ref}
      className={`${styles.staggeredReveal} ${visible ? styles.staggeredRevealVisible : ''} ${className}`}
      style={delay > 0 ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
};

/**
 * Interactive Charcoal Grill & 8-Banchan Carousel with smooth track transition,
 * balanced 16:9.6 image framing, and direct grill ordering links.
 */
export const HwaroGrillCarousel: React.FC<{
  slides: HwaroCarouselSlide[];
}> = ({ slides }) => {
  const [activeIdx, setActiveIdx] = useState(0);

  const prevSlide = () => setActiveIdx((i) => (i - 1 + slides.length) % slides.length);
  const nextSlide = () => setActiveIdx((i) => (i + 1) % slides.length);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div className={styles.carouselOuter} role="region" aria-label="Bộ sưu tập thịt nướng than trắng Hwaro Seoul">
        <div
          className={styles.carouselTrack}
          style={{ transform: `translate3d(-${activeIdx * 100}%, 0, 0)` }}
        >
          {slides.map((slide) => (
            <div key={slide.id} className={styles.carouselSlide}>
              <div className={styles.carouselMediaWrap}>
                <img
                  src={slide.image}
                  alt={slide.title}
                  className={styles.carouselMediaImg}
                  loading="eager"
                />
                <div className={styles.carouselOverlay} />

                {/* Top Dual Hangul & Ember Badges */}
                <div
                  style={{
                    position: 'absolute',
                    top: 14,
                    left: 16,
                    right: 16,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 8,
                    flexWrap: 'wrap',
                  }}
                >
                  <span
                    style={{
                      padding: '5px 12px',
                      borderRadius: 999,
                      background: 'rgba(17, 16, 19, 0.88)',
                      border: '1px solid rgba(249, 115, 22, 0.5)',
                      color: '#fb923c',
                      fontSize: 11,
                      fontWeight: 800,
                      letterSpacing: '0.06em',
                    }}
                  >
                    {slide.hangulBadge}
                  </span>
                  <span
                    style={{
                      padding: '5px 12px',
                      borderRadius: 999,
                      background: 'linear-gradient(90deg, #dc2626 0%, #f97316 100%)',
                      color: '#ffffff',
                      fontSize: 10.5,
                      fontWeight: 800,
                      letterSpacing: '0.06em',
                    }}
                  >
                    {slide.emberTag}
                  </span>
                </div>

                {/* Bottom Slide Info */}
                <div
                  style={{
                    position: 'absolute',
                    left: 18,
                    right: 18,
                    bottom: 16,
                    color: '#faf7f2',
                  }}
                >
                  <h3 style={{ fontSize: 20, margin: '0 0 6px', lineHeight: 1.28, fontWeight: 800 }}>
                    {slide.title}
                  </h3>
                  <p style={{ margin: '0 0 10px', fontSize: 13.5, color: '#dfd8d0', lineHeight: 1.55 }}>
                    {slide.subtitle}
                  </p>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 10,
                      flexWrap: 'wrap',
                    }}
                  >
                    <span style={{ fontSize: 12, color: '#fdba74', fontWeight: 700 }}>
                      ✦ Bí quyết cuốn Ssam: {slide.ssamTip}
                    </span>
                    <Link
                      to={`/templates/korean-bbq/menu/${slide.dishSlug}`}
                      style={{
                        padding: '6px 14px',
                        borderRadius: 999,
                        background: '#f97316',
                        color: '#111013',
                        fontSize: 12.5,
                        fontWeight: 800,
                        textDecoration: 'none',
                      }}
                    >
                      Xem Phần Thịt →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Carousel Controls & Pill Indicators */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }} role="tablist" aria-label="Chọn slide thịt nướng">
          {slides.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIdx}
              onClick={() => setActiveIdx(idx)}
              style={{
                height: 28,
                padding: '0 12px',
                borderRadius: 999,
                border: '1px solid rgba(249, 115, 22, 0.4)',
                background:
                  idx === activeIdx
                    ? 'linear-gradient(90deg, #dc2626 0%, #f97316 100%)'
                    : '#1d1b20',
                color: '#faf7f2',
                fontSize: 11.5,
                fontWeight: 800,
                cursor: 'pointer',
              }}
            >
              0{idx + 1}
            </button>
          ))}
        </div>

        <div style={{ display: 'inline-flex', gap: 8 }}>
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Slide thịt nướng trước"
            style={{
              width: 36,
              height: 36,
              borderRadius: '50%',
              border: '1px solid rgba(249, 115, 22, 0.4)',
              background: '#1d1b20',
              color: '#faf7f2',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ArrowLeft size={15} />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Slide thịt nướng tiếp theo"
            style={{
              width: 36,
              height: 36,
              borderRadius: '50%',
              border: 'none',
              background: 'linear-gradient(135deg, #dc2626 0%, #f97316 100%)',
              color: '#ffffff',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </div>
  );
};

/**
 * Interactive Menu Card: Ember SpotlightCard + Balanced 4:3 Aspect Ratio Photo +
 * Interactive Tab Toggle (Hương Vị ↔ Cách Nướng & Cuốn Lá) + 1-Tap Grill Add.
 */
export const InteractiveGrillMenuCard: React.FC<{
  dish: MenuDish;
  isAdded: boolean;
  onQuickAdd: (dish: MenuDish) => void;
}> = ({ dish, isAdded, onQuickAdd }) => {
  const [cardTab, setCardTab] = useState<'flavor' | 'grill-guide'>('flavor');

  return (
    <div className={styles.interactiveCardShell}>
      <SpotlightCard
        theme="dark"
        spotlightColor="rgba(249, 115, 22, 0.24)"
        borderGlow={1}
        style={{
          height: '100%',
          boxSizing: 'border-box',
          background: '#1e1c21',
          border: '1px solid rgba(249, 115, 22, 0.24)',
          borderRadius: 16,
          padding: 18,
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}
      >
        <Link
          to={`/templates/korean-bbq/menu/${dish.slug}`}
          style={{ textDecoration: 'none', display: 'block' }}
        >
          <div className={styles.kbbqPhotoFrame}>
            <img src={dish.images[0]} alt={dish.name} className={styles.kbbqPhotoImg} loading="lazy" />
            {dish.badge && (
              <span
                style={{
                  position: 'absolute',
                  top: 10,
                  left: 10,
                  padding: '4px 10px',
                  borderRadius: 999,
                  background: 'linear-gradient(90deg, #dc2626 0%, #f97316 100%)',
                  color: '#ffffff',
                  fontSize: 10.5,
                  fontWeight: 800,
                  letterSpacing: '0.05em',
                }}
              >
                {dish.badge}
              </span>
            )}
            {(dish.spiceLevel ?? 0) > 0 && (
              <span
                style={{
                  position: 'absolute',
                  bottom: 10,
                  right: 10,
                  padding: '3px 9px',
                  borderRadius: 999,
                  background: 'rgba(17, 16, 19, 0.88)',
                  color: '#fb923c',
                  fontSize: 11,
                  fontWeight: 800,
                }}
              >
                <Flame size={11} style={{ verticalAlign: 'middle', marginRight: 3 }} />
                Cay cấp {dish.spiceLevel}
              </span>
            )}
          </div>
        </Link>

        {/* Interactive Mode Switcher inside Card */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <div className={styles.sizzleTabSwitch} role="tablist" aria-label="Chế độ xem thẻ món nướng">
            <button
              type="button"
              role="tab"
              aria-selected={cardTab === 'flavor'}
              className={`${styles.sizzleTabBtn} ${cardTab === 'flavor' ? styles.sizzleTabBtnActive : ''}`}
              onClick={() => setCardTab('flavor')}
            >
              Hương Vị
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={cardTab === 'grill-guide'}
              className={`${styles.sizzleTabBtn} ${
                cardTab === 'grill-guide' ? styles.sizzleTabBtnActive : ''
              }`}
              onClick={() => setCardTab('grill-guide')}
            >
              Thành Phần &amp; Cuốn Lá
            </button>
          </div>

          <span style={{ fontSize: 11, color: '#fdba74', fontWeight: 700 }}>
            {dish.prepMinutes} phút
          </span>
        </div>

        <h3 style={{ fontSize: 18.5, margin: 0, lineHeight: 1.34, fontWeight: 800 }}>
          <Link
            to={`/templates/korean-bbq/menu/${dish.slug}`}
            style={{ color: '#faf7f2', textDecoration: 'none' }}
          >
            {dish.name}
          </Link>
        </h3>

        {cardTab === 'flavor' ? (
          <>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {(dish.dietaryTags ?? []).map((tag) => (
                <span
                  key={tag}
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    padding: '3px 9px',
                    borderRadius: 999,
                    background: 'rgba(249, 115, 22, 0.14)',
                    border: '1px solid rgba(249, 115, 22, 0.3)',
                    color: '#fed7aa',
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
            <p style={{ margin: 0, fontSize: 13.8, color: '#c4bcb5', lineHeight: 1.64 }}>
              {dish.shortDesc}
            </p>
          </>
        ) : (
          <div
            style={{
              background: 'rgba(17, 16, 19, 0.65)',
              border: '1px solid rgba(220, 38, 38, 0.3)',
              borderRadius: 12,
              padding: '10px 12px',
              fontSize: 12.8,
              color: '#e7e0d8',
              lineHeight: 1.58,
            }}
          >
            <strong style={{ color: '#fb923c', display: 'block', marginBottom: 4 }}>
              Thành phần &amp; Phục vụ tại bàn:
            </strong>
            <ul style={{ margin: 0, paddingLeft: 16 }}>
              {dish.ingredients.slice(0, 2).map((ing) => (
                <li key={ing}>{ing}</li>
              ))}
              <li>Tặng kèm 8 khay Banchan &amp; lá mè cuốn Ssam tươi</li>
            </ul>
          </div>
        )}

        <div
          style={{
            marginTop: 'auto',
            paddingTop: 12,
            borderTop: '1px solid rgba(249, 115, 22, 0.18)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <strong style={{ fontSize: 21, fontWeight: 800, color: '#fb923c' }}>
            {formatEur(dish.price)}
          </strong>
          <div style={{ display: 'flex', gap: 7 }}>
            <Link
              to={`/templates/korean-bbq/menu/${dish.slug}`}
              style={{
                height: 36,
                padding: '0 12px',
                borderRadius: 10,
                border: '1px solid rgba(249, 115, 22, 0.38)',
                background: '#26232b',
                color: '#faf7f2',
                fontSize: 12.5,
                fontWeight: 700,
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
              }}
            >
              Chi Tiết
            </Link>
            <button
              type="button"
              onClick={() => onQuickAdd(dish)}
              style={{
                height: 36,
                padding: '0 13px',
                borderRadius: 10,
                border: 'none',
                background: 'linear-gradient(135deg, #dc2626 0%, #f97316 100%)',
                color: '#ffffff',
                fontSize: 12.5,
                fontWeight: 800,
                cursor: 'pointer',
              }}
            >
              {isAdded ? '✓ Đã Lên Vỉ' : '+ Vỉ Nướng'}
            </button>
          </div>
        </div>
      </SpotlightCard>
    </div>
  );
};
