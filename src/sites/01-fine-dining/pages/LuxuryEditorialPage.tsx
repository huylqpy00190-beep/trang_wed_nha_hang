import React, { useEffect } from 'react';
import { SmartImage } from '@assets/index';
import { ChefProfile } from '../components/ChefProfile';
import { FullscreenHero } from '../components/FullscreenHero';
import { GallerySlider } from '../components/GallerySlider';
import { MenuTabs } from '../components/MenuTabs';
import { ReservationFormPanel } from '../components/ReservationFormPanel';
import { SignatureDishCard } from '../components/SignatureDishCard';
import {
  EDITORIAL_TESTIMONIALS,
  LUXURY_PHILOSOPHY_STATS,
  SIGNATURE_CREATIONS,
} from '../data/fineDiningData';
import {
  LuxuryImageMask,
  LuxuryParallax,
  LuxuryStaggerGroup,
  LuxuryStaggerItem,
  LuxuryTextReveal,
  smoothScrollToAnchor,
} from '../motion/LuxuryMotion';
import styles from './LuxuryEditorialPage.module.css';

export interface LuxuryEditorialPageProps {
  initialSectionId?: string;
  onOpenReservationModal: (presetNote?: string) => void;
}

export const LuxuryEditorialPage: React.FC<LuxuryEditorialPageProps> = ({
  initialSectionId,
  onOpenReservationModal,
}) => {
  useEffect(() => {
    if (!initialSectionId) return undefined;
    const timer = window.setTimeout(() => {
      smoothScrollToAnchor(initialSectionId, 82);
    }, 120);
    return () => window.clearTimeout(timer);
  }, [initialSectionId]);

  return (
    <>
      {/* SECTION 2: FULLSCREEN HERO */}
      <FullscreenHero onOpenReservationModal={() => onOpenReservationModal()} />

      {/* SECTION 3: RESTAURANT INTRODUCTION */}
      <section id="gioi-thieu" className={styles.section} aria-labelledby="intro-heading">
        <div className={styles.container}>
          <div className={styles.introGrid}>
            <div className={styles.introProse}>
              <span className={styles.eyebrow}>CHAPITRE I · L&apos;ART DE LA TABLE</span>
              <h2 id="intro-heading" className={styles.displayHeading}>
                <LuxuryTextReveal>Nơi Ánh Nến Chạm Tới</LuxuryTextReveal>
                <LuxuryTextReveal delay={0.12}>
                  <span className={styles.displayItalic}>Độ Tĩnh Lặng Của Nghệ Thuật</span>
                </LuxuryTextReveal>
              </h2>

              <p className={styles.dropcapParagraph}>
                Tọa lạc trên tầng Penthouse 38 nhìn xuống dải ánh sáng trầm mặc của Sài Gòn về đêm,
                L&apos;Éclipse Nocturne được kiến tạo như một khán phòng thính phòng dành riêng cho
                vị giác. Không có tiếng ồn vội vã, chỉ có ánh nến 2200K phản chiếu trên pha lê
                Baccarat và hương bơ nâu Pháp lan tỏa dịu dàng.
              </p>

              <p className={styles.sectionLead}>
                Chúng tôi từ chối sự lặp lại công nghiệp: thực đơn biến chuyển theo từng đợt gió mùa
                từ vùng biển lạnh Hokkaido tới rừng sồi Périgord, đi kèm nghi thức mở rượu Grand Cru
                bằng khí Argon hiếm thấy.
              </p>
            </div>

            <div className={styles.introCollage}>
              <LuxuryImageMask direction="up" className={styles.primaryIntroFrame}>
                <LuxuryParallax offsetPx={28}>
                  <SmartImage
                    src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c"
                    alt="Không gian bàn tiệc ánh nến L'Éclipse Nocturne"
                    aspectRatio="4 / 4.6"
                    fallbackLabel="LA SALLE ÉCLIPSE"
                    fallbackBg="#121216"
                    fallbackAccent="#C9A96E"
                  />
                </LuxuryParallax>
              </LuxuryImageMask>

              <LuxuryImageMask delay={0.22} direction="horizontal" className={styles.secondaryIntroFrame}>
                <SmartImage
                  src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b"
                  alt="Nghi thức phục vụ rượu vang Grand Cru"
                  aspectRatio="4 / 3"
                  fallbackLabel="CAVE GRAND CRU"
                  fallbackBg="#09090B"
                  fallbackAccent="#C9A96E"
                />
              </LuxuryImageMask>
            </div>
          </div>

          <LuxuryStaggerGroup className={styles.statsBar}>
            {LUXURY_PHILOSOPHY_STATS.map((stat) => (
              <LuxuryStaggerItem key={stat.label} className={styles.statItem}>
                <span className={styles.statNumber}>{stat.value}</span>
                <span className={styles.statLabel}>{stat.label}</span>
                <span className={styles.statDetail}>{stat.detail}</span>
              </LuxuryStaggerItem>
            ))}
          </LuxuryStaggerGroup>
        </div>
      </section>

      {/* SECTION 4: SIGNATURE DISHES */}
      <section id="tuyet-tac" className={styles.sectionElevated} aria-labelledby="signatures-heading">
        <div className={styles.container}>
          <div className={styles.sectionHeaderSplit}>
            <div>
              <span className={styles.eyebrow}>CHAPITRE II · LES CRÉATIONS SIGNATURES</span>
              <h2 id="signatures-heading" className={styles.displayHeading} style={{ marginTop: 10 }}>
                <LuxuryTextReveal>
                  Bốn Tuyệt Tác <span className={styles.displayItalic}>Định Danh Mùa Đông</span>
                </LuxuryTextReveal>
              </h2>
            </div>
            <p className={styles.sectionLead}>
              Mỗi đĩa ăn là cuộc đối thoại giữa kỹ thuật chuẩn xác từng độ C và phẩm chất nguyên bản
              của nguyên liệu vừa cập bến trong ngày.
            </p>
          </div>

          <div>
            {SIGNATURE_CREATIONS.map((dish, index) => (
              <SignatureDishCard
                key={dish.id}
                dish={dish}
                reversed={index % 2 === 1}
                onReserveDish={(title) => onOpenReservationModal(title)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: CHEF INTRODUCTION */}
      <ChefProfile />

      {/* SECTION 6: FINE DINING MENU */}
      <section id="thuc-don" className={styles.section} aria-labelledby="menu-heading">
        <div className={styles.container}>
          <div className={styles.sectionHeaderCenter}>
            <span className={styles.eyebrow}>CHAPITRE IV · LA CARTE &amp; DÉGUSTATION</span>
            <h2 id="menu-heading" className={styles.displayHeading}>
              <LuxuryTextReveal>
                Thực Đơn Tinh Tuyển &amp; <span className={styles.displayItalic}>Hầm Vang</span>
              </LuxuryTextReveal>
            </h2>
            <p className={styles.sectionLead}>
              Lựa chọn giữa hành trình Menu Dégustation 7 chương trọn vẹn hoặc tự do khám phá từng
              tuyệt phẩm À la Carte cùng gợi ý từ Trưởng Sommelier.
            </p>
          </div>

          <MenuTabs onReserveTastingMenu={(label) => onOpenReservationModal(label)} />
        </div>
      </section>

      {/* SECTION 7: RESTAURANT GALLERY */}
      <section id="khong-gian" className={styles.sectionElevated} aria-labelledby="gallery-heading">
        <div className={styles.container}>
          <div className={styles.sectionHeaderSplit}>
            <div>
              <span className={styles.eyebrow}>CHAPITRE V · L&apos;ATMOSPHÈRE NOCTURNE</span>
              <h2 id="gallery-heading" className={styles.displayHeading} style={{ marginTop: 10 }}>
                <LuxuryTextReveal>
                  Kiến Trúc Ánh Sáng &amp; <span className={styles.displayItalic}>Không Gian Riêng</span>
                </LuxuryTextReveal>
              </h2>
            </div>
            <p className={styles.sectionLead}>
              Từ quầy đá cẩm thạch đen 6 ghế đối diện Bếp trưởng tới hầm rượu đá vôi khép kín dành
              cho những cuộc hội ngộ thượng lưu.
            </p>
          </div>

          <GallerySlider />
        </div>
      </section>

      {/* SECTION 8: CUSTOMER & PRESS TESTIMONIALS */}
      <section id="danh-gia" className={styles.section} aria-labelledby="acclaim-heading">
        <div className={styles.container}>
          <div className={styles.sectionHeaderCenter}>
            <span className={styles.eyebrow}>CHAPITRE VI · LA CRITIQUE &amp; ÉLOGES</span>
            <h2 id="acclaim-heading" className={styles.displayHeading}>
              <LuxuryTextReveal>
                Tiếng Vọng Từ <span className={styles.displayItalic}>Giới Phê Bình &amp; Tri Âm</span>
              </LuxuryTextReveal>
            </h2>
          </div>

          <LuxuryStaggerGroup className={styles.testimonialsGrid}>
            {EDITORIAL_TESTIMONIALS.map((item) => (
              <LuxuryStaggerItem key={item.id} className={styles.pressCard}>
                <div>
                  <div className={styles.pressPublication}>{item.publication}</div>
                  <div className={styles.pressDistinction}>{item.distinction}</div>
                  <blockquote className={styles.pressQuote}>&ldquo;{item.quote}&rdquo;</blockquote>
                </div>
                <div className={styles.pressAuthor}>
                  <strong>{item.author}</strong>
                  <span>{item.role}</span>
                </div>
              </LuxuryStaggerItem>
            ))}
          </LuxuryStaggerGroup>
        </div>
      </section>

      {/* SECTION 9: RESERVATION FORM */}
      <section id="dat-ban" className={styles.sectionElevated} aria-labelledby="reservation-heading">
        <div className={styles.container}>
          <div className={styles.sectionHeaderCenter}>
            <span className={styles.eyebrow}>CHAPITRE VII · RÉSERVATION PRIVÉE</span>
            <h2 id="reservation-heading" className={styles.displayHeading}>
              <LuxuryTextReveal>
                Giữ Bàn Tiệc <span className={styles.displayItalic}>Đêm Nay</span>
              </LuxuryTextReveal>
            </h2>
            <p className={styles.sectionLead}>
              Do giới hạn chỉ 28 vị khách mỗi tối, chúng tôi khuyến khích quý khách đặt bàn trước để
              đội ngũ bếp và Sommelier chuẩn bị chu đáo nhất.
            </p>
          </div>

          <div className={styles.reservationLayout}>
            <aside className={styles.conciergeSidebar}>
              <span className={styles.eyebrow}>NGHI THỨC ĐÓN TIẾP</span>
              <div className={styles.conciergeRuleList}>
                <div className={styles.conciergeRuleItem}>
                  <strong>Trang Phục (Dress Code)</strong>
                  <span>
                    Smart Elegant. Quý ông vui lòng mặc áo có cổ, quần dài và giày kín mũi.
                  </span>
                </div>
                <div className={styles.conciergeRuleItem}>
                  <strong>Phòng Tiệc Hầm Vang Riêng</strong>
                  <span>
                    Le Caveau Grand Cru phục vụ đoàn từ 4–10 vị khách với thực đơn thiết kế riêng.
                  </span>
                </div>
                <div className={styles.conciergeRuleItem}>
                  <strong>Chế Độ Dinh Dưỡng Cá Nhân</strong>
                  <span>
                    Vui lòng thông báo trước 24 giờ để Chef Laurent điều chỉnh chương thực đơn tương
                    ứng.
                  </span>
                </div>
              </div>
            </aside>

            <div className={styles.reservationFormFrame}>
              <ReservationFormPanel />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
