import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useReducedMotion } from '@animations/index';
import { SmartImage } from '@assets/index';
import { useCurrentSite } from '@core/index';
import { LUXURY_EASE, LuxuryTextReveal, smoothScrollToAnchor } from '../motion/LuxuryMotion';
import styles from './FullscreenHero.module.css';

export interface FullscreenHeroProps {
  onOpenReservationModal: () => void;
}

export const FullscreenHero: React.FC<FullscreenHeroProps> = ({
  onOpenReservationModal,
}) => {
  const { manifest } = useCurrentSite();
  const reduced = useReducedMotion();
  const heroRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const parallaxScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.12]);

  return (
    <section ref={heroRef} className={styles.hero} aria-label="Khán phòng L'Éclipse Nocturne">
      <motion.div
        className={styles.backdropLayer}
        style={
          reduced
            ? undefined
            : {
                y: parallaxY,
                scale: parallaxScale,
              }
        }
      >
        <SmartImage
          src={manifest.heroImage}
          alt="Không gian bàn tiệc ánh nến L'Éclipse Nocturne"
          aspectRatio="16 / 10"
          priority
          sizes="100vw"
          wrapperClassName={styles.backdropImg}
          fallbackLabel={manifest.brandName}
          fallbackBg="#09090B"
          fallbackAccent="#C9A96E"
        />
      </motion.div>

      <div className={styles.vignette} aria-hidden="true" />
      <div className={styles.frameLines} aria-hidden="true" />

      <div className={styles.centerStage}>
        <motion.div
          className={styles.laurelRow}
          initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: LUXURY_EASE }}
        >
          <span className={styles.laurelRule} aria-hidden="true" />
          <span>★★★ · Haute Gastronomie Française</span>
          <span className={styles.laurelRule} aria-hidden="true" />
        </motion.div>

        <h1 className={styles.headline}>
          <LuxuryTextReveal immediate delay={0.08}>
            Bản Giao Hưởng Ánh Nến
          </LuxuryTextReveal>
          <LuxuryTextReveal immediate delay={0.22}>
            <span className={styles.italicGold}>&amp; Nghệ Thuật Vị Giác Vĩnh Cửu</span>
          </LuxuryTextReveal>
        </h1>

        <motion.p
          className={styles.subcopy}
          initial={reduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.42, ease: LUXURY_EASE }}
        >
          Mỗi đêm chỉ đón tiếp 28 vị khách trong không gian tĩnh lặng tuyệt đối trên tầng 38,
          nơi nguyên liệu quý hiếm từ Hokkaido, Bretagne và Périgord hội ngộ cùng hầm vang 1.280
          nhãn Grand Cru.
        </motion.p>

        <motion.div
          className={styles.ctaCluster}
          initial={reduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.56, ease: LUXURY_EASE }}
        >
          <button
            type="button"
            className={styles.primaryBtn}
            onClick={onOpenReservationModal}
          >
            Đặt Bàn Tối Nay
          </button>
          <button
            type="button"
            className={styles.secondaryBtn}
            onClick={() => smoothScrollToAnchor('thuc-don', 82)}
          >
            Thực Đơn 7 Chương
          </button>
        </motion.div>
      </div>

      <div className={styles.bottomBar}>
        <span className={styles.hideMobileMeta}>Penthouse 38 · Quận 1, Sài Gòn</span>
        <button
          type="button"
          className={styles.scrollCueBtn}
          onClick={() => smoothScrollToAnchor('gioi-thieu', 82)}
        >
          <span className={styles.scrollThread} aria-hidden="true" />
          <span>Khám Phá Hành Trình</span>
        </button>
        <span className={styles.hideMobileMeta}>Dịch Vụ Tối · 18:00 – 23:30</span>
      </div>
    </section>
  );
};
