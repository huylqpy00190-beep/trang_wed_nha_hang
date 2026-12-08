import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronDown,
  CreditCard,
  ExternalLink,
  Home,
  MapPin,
  ShoppingBag,
  Sparkles,
  Ticket,
  UserCheck,
  UtensilsCrossed,
  Wine,
  X,
} from 'lucide-react';
import { CONCEPTS_META } from '../data/conceptsCatalog';
import {
  ConceptReveal,
  KineticTicker,
  ScrollProgressRibbon,
} from '../components/shared/ConceptSignatureFx';
import { CountUp, ShinyText, SpotlightCard } from '../components/reactbits';
import { LanguageSwitcher } from '../components/shared/LanguageSwitcher';
import { useDocumentTheme } from '../hooks/useDocumentTheme';
import { useTrattoria } from '../trattoria/context/TrattoriaStore';
import styles from './DesignGalleryPage.module.css';

type FilterGroup = 'all' | 'heritage-asia' | 'euro-fine' | 'modern-grill';

const FEATURE_DEMOS = [
  {
    to: '/trang-chu',
    name: '1. Trang Chủ Nhà Hàng',
    desc: 'Hero vòm đôi, câu chuyện bếp, món nổi bật & đánh giá',
    icon: Home,
  },
  {
    to: '/menu',
    name: '2. Thực Đơn & Bộ Lọc',
    desc: 'Tìm kiếm không dấu, lọc loại, khoảng giá & trạng thái món',
    icon: UtensilsCrossed,
  },
  {
    to: '/menu/tagliatelle-tuoi-nam-truffle-den',
    name: '3. Chi Tiết Món & Tùy Chọn',
    desc: 'Chọn sợi mì tươi, gấp đôi Truffle & ghép rượu vang',
    icon: Wine,
  },
  {
    to: '/booking',
    name: '4. Đặt Bàn Trực Tuyến',
    desc: 'Chọn 4 khu vực ngồi, ngày giờ, số khách & phiếu hẹn',
    icon: Calendar,
  },
  {
    to: '/cart',
    name: '5. Giỏ Hàng & Tính Tiền',
    desc: 'Tăng/giảm số lượng, xóa món & kiểm tra mã ưu đãi',
    icon: ShoppingBag,
  },
  {
    to: '/checkout',
    name: '6. Thanh Toán Đơn Món',
    desc: 'Giao tận nơi / Tự lấy / Tại bàn & kiểm thử lỗi giao dịch',
    icon: CreditCard,
  },
  {
    to: '/about',
    name: '7. Giới Thiệu & Không Gian',
    desc: 'Lịch sử 1986, thư viện ảnh Lightbox & đội ngũ đầu bếp',
    icon: BookOpen,
  },
  {
    to: '/promotions',
    name: '8. Ưu Đãi & Kho Voucher',
    desc: 'Sao chép mã NONNA2EUR, APERITIVO15 & áp thẳng vào giỏ',
    icon: Ticket,
  },
  {
    to: '/contact',
    name: '9. Liên Hệ & Bản Đồ',
    desc: 'Bản đồ Thảo Điền, giờ mở cửa & gửi biểu mẫu liên hệ',
    icon: MapPin,
  },
  {
    to: '/account',
    name: '10. Tài Khoản Thành Viên',
    desc: 'Đăng ký, đăng nhập, sửa hồ sơ & xem lịch sử đơn/bàn',
    icon: UserCheck,
  },
];

export const DesignGalleryPage: React.FC = () => {
  useDocumentTheme('Design Gallery — 13 Concept & Demo Chức Năng Website Nhà Hàng', '#0c0e13');
  const [filter, setFilter] = useState<FilterGroup>('all');
  const [demoMenuOpen, setDemoMenuOpen] = useState(false);
  const { totalCount } = useTrattoria();

  useEffect(() => {
    if (!demoMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDemoMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [demoMenuOpen]);

  const visibleConcepts = CONCEPTS_META.filter((c) =>
    filter === 'all' ? true : c.categoryGroup === filter
  );

  return (
    <div className={styles.galleryRoot}>
      <ScrollProgressRibbon gradient="linear-gradient(90deg, #f59e0b, #ec4899, #38bdf8)" />

      <header className={styles.topBar}>
        <div className={styles.topBarInner}>
          {/* Hàng 1: Thương hiệu bên trái — Nút Demo Các Chức Năng ở đúng góc phải */}
          <div className={styles.topBarMainRow}>
            <div className={styles.brandTopWrap}>
              <div className={styles.brandCluster}>
                <div className={styles.brandMark}>R13</div>
                <div className={styles.brandTextBox}>
                  <p className={styles.brandTitle}>MULTI-CONCEPT RESTAURANT DESIGN GALLERY</p>
                  <p className={styles.brandSub}>
                    13 Phong cách Trang chủ Nhà hàng Độc lập · Kèm Hệ thống Đầy đủ 10 Trang Chức năng
                  </p>
                </div>
              </div>
              <div className={styles.mobileOnlyLang}>
                <LanguageSwitcher variant="dark" compact hideFlagOnMobile />
              </div>
            </div>

            <div className={styles.featureDemoCluster}>
              <div className={styles.desktopOnlyLang}>
                <LanguageSwitcher variant="dark" showGlobe />
              </div>
              <button
                type="button"
                className={styles.featureDemoBtn}
                aria-expanded={demoMenuOpen}
                onClick={() => setDemoMenuOpen((v) => !v)}
              >
                <Sparkles size={16} />
                <span>
                  Demo Các Chức Năng {totalCount > 0 ? `(Giỏ: ${totalCount})` : ''}
                </span>
                <ChevronDown
                  size={16}
                  style={{
                    transform: demoMenuOpen ? 'rotate(180deg)' : 'none',
                    transition: 'transform 0.2s ease',
                  }}
                />
              </button>

              <Link to="/trang-chu" className={styles.fullSiteQuickLink}>
                Vào Website 10 Trang <ArrowRight size={14} />
              </Link>

              {demoMenuOpen && (
                <>
                  <div
                    className={styles.demoBackdrop}
                    onClick={() => setDemoMenuOpen(false)}
                    aria-hidden="true"
                  />
                  <div
                    className={styles.featureDropdown}
                    role="dialog"
                    aria-label="Chọn chức năng để xem Demo"
                  >
                    <div className={styles.dropdownHeader}>
                      <div>
                        <p className={styles.dropdownTitle}>
                          TRẢI NGHIỆM TRỰC TIẾP 10 PHÂN HỆ CHỨC NĂNG NHÀ HÀNG
                        </p>
                        <p className={styles.dropdownSub}>
                          Chọn bất kỳ trang chức năng nào bên dưới để kiểm thử trực tiếp luồng nghiệp vụ
                        </p>
                      </div>
                      <button
                        type="button"
                        className={styles.dropdownCloseBtn}
                        onClick={() => setDemoMenuOpen(false)}
                        aria-label="Đóng bảng chọn chức năng"
                      >
                        <X size={16} />
                      </button>
                    </div>

                    <div className={styles.featureGrid}>
                      {FEATURE_DEMOS.map((item) => {
                        const IconComp = item.icon;
                        return (
                          <Link
                            key={item.to}
                            to={item.to}
                            className={styles.featureItemLink}
                            onClick={() => setDemoMenuOpen(false)}
                          >
                            <span className={styles.featureIconBox}>
                              <IconComp size={17} />
                            </span>
                            <span>
                              <span className={styles.featureItemName}>{item.name}</span>
                              <span className={styles.featureItemDesc}>{item.desc}</span>
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Hàng 2: Bộ lọc nhóm 13 Concept */}
          <div className={styles.filterGroup} role="tablist" aria-label="Nhóm phong cách">
            <button
              type="button"
              className={`${styles.filterChip} ${filter === 'all' ? styles.filterChipActive : ''}`}
              onClick={() => setFilter('all')}
            >
              Tất cả 13 Concept Nhà Hàng
            </button>
            <button
              type="button"
              className={`${styles.filterChip} ${filter === 'heritage-asia' ? styles.filterChipActive : ''}`}
              onClick={() => setFilter('heritage-asia')}
            >
              Đông Dương · Nhật Bản · Hải sản · Lẩu Băng Chuyền &amp; Rừng Mưa (5)
            </button>
            <button
              type="button"
              className={`${styles.filterChip} ${filter === 'euro-fine' ? styles.filterChipActive : ''}`}
              onClick={() => setFilter('euro-fine')}
            >
              Fine Dining · Pizza Lò Củi Ý · Tiệm Bánh Pastel &amp; Rooftop DJ (4)
            </button>
            <button
              type="button"
              className={`${styles.filterChip} ${filter === 'modern-grill' ? styles.filterChipActive : ''}`}
              onClick={() => setFilter('modern-grill')}
            >
              Steakhouse Lửa Sống · Lễ Hội Mexico · Minimalist &amp; Đường Phố (4)
            </button>
          </div>
        </div>
      </header>

      <section className={styles.heroBanner}>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <span className={styles.eyebrow}>
            <Sparkles size={14} />{' '}
            <ShinyText color="#f59e0b" shineColor="#fef3c7" speed={4} trigger="view">
              Creative Direction &amp; Interactive Showcase
            </ShinyText>
          </span>
          <h1 className={styles.heroHeading}>
            Khám phá &amp; So sánh{' '}
            <span className={styles.heroAccentSpan}>13 Bản Demo Trang Chủ Nhà Hàng</span>{' '}
            Sống Động &amp; Độc Bản
          </h1>
          <p className={styles.heroLead}>
            Mỗi concept sở hữu kiến trúc bố cục riêng, hệ màu – cặp font tiếng Việt độc lập, hiệu ứng
            không khí riêng và cơ chế đặt bàn / đặt món hoạt động thực tế. Bấm{' '}
            <strong>Xem Demo</strong> từng mẫu bên dưới hoặc bấm{' '}
            <strong>Demo Các Chức Năng</strong> ở góc trên bên phải để kiểm thử hệ thống 10 trang
            nghiệp vụ.
          </p>
        </div>

        <div className={styles.statsBox}>
          <div>
            <div className={styles.statValue}>
              <CountUp to={13} duration={1.3} />
            </div>
            <div className={styles.statLabel}>Concept trang chủ độc bản</div>
          </div>
          <div>
            <div className={styles.statValue}>
              <CountUp to={10} duration={1.3} />
            </div>
            <div className={styles.statLabel}>Trang chức năng sống động</div>
          </div>
          <div>
            <div className={styles.statValue}>
              <CountUp to={3} duration={1.3} suffix=" NN" />
            </div>
            <div className={styles.statLabel}>Đa ngôn ngữ DE · EN · VI</div>
          </div>
        </div>
      </section>

      <KineticTicker
        items={[
          '01 · LUXURY FINE DINING: Rèm nhung Curtain & Ánh kim 24K',
          '02 · MODERN MINIMALIST: Lưới Swiss 1px & Lọc Kcal tức thì',
          '03 · STREET FOOD ZINE: Nút lò xo Neo-Brutalist & Tích quà',
          '04 · JAPANESE OMAKASE: Thanh gỗ Mokkan dọc & Sơ đồ Tatami',
          '05 · OCEAN RAW BAR: Gạt ảnh Tươi sống ↔ Đã nấu & Tính giá Kg',
          '06 · TUSCAN PIZZERIA: Mâm gỗ Pizza xoay 360° & Ly vang dâng sóng',
          '07 · RAINFOREST OASIS: Đổi 3 Thời tiết thật (Nắng / Mưa / Đom đóm)',
          '08 · ROYAL INDOCHINE: Đèn lồng lụa đung đưa & Mâm đồng xoay 360°',
          '09 · PASTEL PATISSERIE: Xếp bánh Macaron nảy vào hộp & Mở lồng kính',
          '10 · LIVE-FIRE STEAKHOUSE: Cần gạt bùng ngọn lửa thật 120°C–680°C',
          '11 · MEXICAN FIESTA: Cờ giấy lễ hội bay & Nhiệt kế ớt Scoville rung nóng',
          '12 · CONVEYOR HOTPOT: Nồi Uyên Ương sủi bọt sôi & Băng chuyền đĩa chạy',
          '13 · ROOFTOP VINYL DJ: Đĩa than xoay 33-RPM, Sóng nhạc & Ly rượu phát sáng',
        ]}
        bg="rgba(255, 255, 255, 0.03)"
        color="#e2e8f0"
        accentColor="#fbbf24"
        borderColor="rgba(255, 255, 255, 0.08)"
        speedSec={42}
      />

      <main className={styles.gridContainer}>
        {visibleConcepts.map((concept, idx) => (
          <ConceptReveal key={concept.id} persona="luxury" delayMs={(idx % 2) * 90}>
            <SpotlightCard
              theme="dark"
              spotlightColor={`${concept.palette.primary}38`}
              borderGlow={0.45}
              style={{
                padding: 0,
                borderRadius: 22,
                height: '100%',
                '--spotlight-card-surface': 'transparent',
                '--spotlight-card-shadow': 'none',
              } as React.CSSProperties}
            >
              <article className={styles.conceptCard}>
            <div className={styles.previewStage}>
              <img
                src={concept.heroImage}
                alt={`${concept.name} — ${concept.restaurantBrand}`}
                className={styles.previewMainImg}
                loading="lazy"
              />
              <div className={styles.previewOverlay}>
                <div className={styles.previewTopRow}>
                  <span className={styles.numBadge}>CONCEPT #{concept.number}</span>
                  <div className={styles.swatchRow} title="Bảng màu đặc trưng của Concept">
                    {[
                      concept.palette.background,
                      concept.palette.primary,
                      concept.palette.secondary,
                      concept.palette.accent,
                    ].map((hex, idx) => (
                      <span
                        key={idx}
                        className={styles.swatchDot}
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                </div>

                <div
                  className={styles.miniMockCard}
                  style={{
                    backgroundColor: `${concept.palette.background}dd`,
                    color: concept.palette.text,
                    border: `1px solid ${concept.palette.primary}66`,
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: `'${concept.fonts.heading}', serif`,
                        fontSize: '18px',
                        fontWeight: 600,
                      }}
                    >
                      {concept.restaurantBrand}
                    </div>
                    <div style={{ fontSize: '11.5px', opacity: 0.82, marginTop: 2 }}>
                      Font: {concept.fonts.heading} + {concept.fonts.body}
                    </div>
                  </div>
                  <div className={styles.miniThumbs}>
                    {concept.previewDishes.map((imgUrl, i) => (
                      <img key={i} src={imgUrl} alt="" className={styles.miniThumb} />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.cardBody}>
              <div className={styles.titleRow}>
                <h2 className={styles.conceptTitle}>
                  {concept.number}. {concept.name}
                </h2>
                <span className={styles.brandTag}>{concept.route}</span>
              </div>
              <p className={styles.subtitle}>{concept.subtitle}</p>
              <p className={styles.desc}>{concept.description}</p>

              <div className={styles.specList}>
                <div>
                  <span className={styles.specLabel}>Cấu trúc Bố cục riêng:</span>
                  <span className={styles.specVal}>{concept.layoutSignature}</span>
                </div>
                <div>
                  <span className={styles.specLabel}>Tương tác Độc bản:</span>
                  <span className={styles.specVal}>{concept.interactionSignature}</span>
                </div>
              </div>

              <div className={styles.cardActions}>
                <Link to={concept.route} className={styles.primaryDemoBtn}>
                  Xem Demo Trang Chủ <ArrowRight size={16} />
                </Link>
                <a
                  href={concept.route}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.newTabBtn}
                  title="Mở bản demo ở tab mới để so sánh song song"
                >
                  Mở tab mới <ExternalLink size={14} />
                </a>
              </div>
            </div>
              </article>
            </SpotlightCard>
          </ConceptReveal>
        ))}
      </main>

      <footer className={styles.quickJumpFooter}>
        <span>
          Mỗi bản demo đều tích hợp sẵn nút <strong>“← Quay lại Design Gallery”</strong> để đối chiếu
          thuận tiện.
        </span>
        <Link to="/trang-chu" style={{ color: '#fbbf24', fontWeight: 600, textDecoration: 'none' }}>
          Mở Website Hoàn Chỉnh 10 Trang Chức Năng →
        </Link>
      </footer>
    </div>
  );
};
