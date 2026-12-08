import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Flame, Sparkles, Star, Wine } from 'lucide-react';
import { IMG } from '../../data/conceptsCatalog';
import {
  ClickSpark,
  CountUp,
  LocalizedBlurText,
  Magnet,
  ShinyText,
  SpotlightCard,
} from '../../components/reactbits';
import { formatVnd, useDocumentTheme } from '../../hooks/useDocumentTheme';
import { useTrattoria } from '../context/TrattoriaStore';
import { TRATTORIA_DISHES, TRATTORIA_MEDIA } from '../data/trattoriaData';
import {
  CulinaryHoverImage,
  ParallaxLayer,
  ScrollReveal,
  TuscanMarquee,
} from '../motion/MotionPrimitives';
import theme from '../styles/TrattoriaTheme.module.css';
import styles from './HomePage.module.css';

const KITCHEN_MARQUEE_ITEMS = [
  'Pasta trứng gà ta cán tay mỗi sáng',
  'Bột mì Caputo 00 ủ men tự nhiên 72 giờ',
  'Lò gạch củi gỗ sồi đỏ 450°C nhập từ Napoli',
  'Phô mai kem tươi Burrata Puglia về trong ngày',
  'Hầm rượu vang Ý 180 nhãn DOCG tuyển chọn',
];

export const HomePage: React.FC = () => {
  useDocumentTheme('Casa Fiorentina Trattoria — Trang Chủ Ẩm Thực Ý', '#f7f1e5');
  const { addToCart } = useTrattoria();
  const [addedId, setAddedId] = useState<string | null>(null);

  const signatureDishes = TRATTORIA_DISHES.filter((d) => d.isSignature).slice(0, 4);

  const handleQuickAdd = (dish: (typeof TRATTORIA_DISHES)[number]) => {
    addToCart({
      dishId: dish.id,
      slug: dish.slug,
      name: dish.name,
      image: dish.images[0],
      basePrice: dish.price,
      optionsExtra: 0,
      selectedOptionsLabel: 'Tiêu chuẩn Trattoria',
      kitchenNote: '',
      quantity: 1,
    });
    setAddedId(dish.id);
    setTimeout(() => setAddedId((prev) => (prev === dish.id ? null : prev)), 1400);
  };

  return (
    <div>
      {/* 1. HERO SECTION KHUNG VÒM ĐÔI */}
      <section className={styles.heroWrap}>
        <div className={styles.heroGrid}>
          <div className={styles.twinArches}>
            <ParallaxLayer speed={0.07} maxShift={20} className={styles.heroArchEnter1}>
              <img
                src={IMG.italian.pasta1}
                alt="Mì trứng tươi Tagliatelle cán tay"
                className={styles.archTall}
              />
            </ParallaxLayer>

            <ParallaxLayer speed={-0.05} maxShift={16} className={styles.heroArchEnter2}>
              <div className={styles.archShortWrap}>
                <div className={styles.rotatingSeal} aria-hidden="true">
                  <span>FORNO A LEGNA · 450°C · DAL 1986</span>
                </div>
                <img
                  src={IMG.italian.hero}
                  alt="Pizza Napoletana lò gạch củi"
                  className={styles.archShort}
                />
              </div>
            </ParallaxLayer>
          </div>

          <div>
            <span className={`${theme.italicEyebrow} ${styles.heroStagger1}`}>
              <ShinyText
                color="#8c3b2b"
                shineColor="#d49a38"
                speed={4}
                trigger="view"
              >
                Benvenuti a Casa Fiorentina · Tinh Hoa Ẩm Thực Tuscany Từ 1986
              </ShinyText>
            </span>
            <h1 className={`${styles.heroTitle} ${styles.heroStagger2}`}>
              <LocalizedBlurText
                text="Hơi Ấm Lò Gạch Củi Sồi & Nghệ Thuật Pasta Cán Tay Giữa Đêm Ánh Nến"
                blur={5}
                distance={10}
                delay={40}
                stepDuration={0.28}
              />
            </h1>
            <p
              className={styles.heroStagger3}
              style={{ color: 'var(--c-muted)', marginBottom: 28, fontSize: 17.5 }}
            >
              Nơi bột mì ủ men tự nhiên suốt 72 giờ nở phồng giòn nhẹ, phô mai Burrata tươi đáp
              chuyến bay sớm từ Puglia và từng ly vang Chianti kể câu chuyện gia truyền ba thế hệ.
            </p>
            <div
              className={styles.heroStagger4}
              style={{ display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'center' }}
            >
              <Magnet magnetStrength={4} maxOffset={6} padding={36}>
                <Link to="/booking" className={theme.btnPrimary}>
                  Đặt Bàn Đêm Hẹn Hò <ArrowRight size={16} />
                </Link>
              </Magnet>
              <Link to="/menu" className={`${theme.btnPrimary} ${theme.btnOlive}`}>
                Khám Phá Thực Đơn 16 Món
              </Link>
            </div>

            <div className={`${styles.trustBadges} ${styles.heroStagger5}`}>
              <div>
                <strong>
                  <CountUp to={72} duration={1.4} suffix="h" />
                </strong>
                <span>Ủ bột men tự nhiên</span>
              </div>
              <div>
                <strong>
                  <CountUp to={450} duration={1.5} suffix="°C" />
                </strong>
                <span>Lò gạch củi gỗ sồi</span>
              </div>
              <div>
                <strong>
                  <CountUp to={180} duration={1.5} suffix="+" />
                </strong>
                <span>Nhãn vang Ý DOCG</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE DÒNG CHỮ CHẠY NGANG NGHỆ THUẬT */}
      <TuscanMarquee items={KITCHEN_MARQUEE_ITEMS} tone="terracotta" />

      {/* 2. GIỚI THIỆU NHÀ HÀNG (Counter-glide Split + Parallax Photo) */}
      <section className={styles.sectionBlock} style={{ borderTop: 'none' }}>
        <div className={theme.container}>
          <div className={styles.storySplit}>
            <ScrollReveal variant="glide-left">
              <span className={theme.italicEyebrow}>La Nostra Storia · Câu Chuyện Gia Tộc</span>
              <h2 className={theme.sectionTitle}>
                Ba Thế Hệ Giữ Lửa Căn Bếp Gia Đình Vùng Đồi Florence
              </h2>
              <p style={{ color: 'var(--c-muted)' }}>
                Khởi nguồn từ tiệm ăn nhỏ của bà Nonna Sofia tại ngoại ô Firenze năm 1986, Casa
                Fiorentina mang trọn triết lý ẩm thực chân phương của người Ý đến Sài Gòn: tôn trọng
                tuyệt đối mùa vụ nguyên liệu và không bao giờ đốt cháy giai đoạn.
              </p>
              <div style={{ display: 'flex', gap: 14, marginTop: 22, flexWrap: 'wrap' }}>
                <Link to="/about" className={theme.btnOutline}>
                  Đọc Trọn Câu Chuyện &amp; Đội Ngũ Đầu Bếp →
                </Link>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="arch-unveil" delayMs={110}>
              <ParallaxLayer speed={0.05} maxShift={16} className={styles.storyPhotoGroup}>
                <img src={TRATTORIA_MEDIA.chefPasta} alt="Nghệ nhân cán bột Pasta thủ công" />
              </ParallaxLayer>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 3. MÓN ĂN NỔI BẬT (Staggered Card Cascade + Dual-Angle Image Crossfade + Tactile Card Pulse) */}
      <section className={styles.sectionBlock} style={{ background: 'var(--c-surface)' }}>
        <div className={theme.container}>
          <ScrollReveal variant="editorial-rise">
            <div className={styles.headingRow}>
              <div>
                <span className={theme.italicEyebrow}>Piatti d’Autore · Tuyệt Phẩm Trứ Danh</span>
                <h2 className={theme.sectionTitle}>Món Ăn Nổi Bật Được Yêu Thích Nhất</h2>
              </div>
              <Link to="/menu" className={theme.btnOutline}>
                Xem Toàn Bộ Thực Đơn <ArrowRight size={15} />
              </Link>
            </div>
          </ScrollReveal>

          <div className={styles.signatureGrid}>
            {signatureDishes.map((dish, idx) => (
              <ScrollReveal key={dish.id} variant="card-cascade" delayMs={idx * 75}>
                <SpotlightCard
                  theme="light"
                  spotlightColor="rgba(168, 68, 42, 0.16)"
                  borderGlow={0.45}
                  style={{
                    height: '100%',
                    padding: 0,
                    borderRadius: 18,
                    '--spotlight-card-surface': 'transparent',
                    '--spotlight-card-shadow': 'none',
                  } as React.CSSProperties}
                >
                  <article
                    className={`${styles.archDishCard} ${addedId === dish.id ? styles.archDishCardAdded : ''}`}
                    style={{ height: '100%' }}
                  >
                  <Link to={`/menu/${dish.slug}`} className={styles.archImgLink}>
                    <CulinaryHoverImage
                      primarySrc={dish.images[0]}
                      secondarySrc={dish.images[1]}
                      alt={dish.name}
                      aspectRatio="4 / 4.2"
                    />
                  </Link>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: 12.5, color: 'var(--c-secondary)', fontWeight: 600 }}>
                      <Flame size={13} style={{ verticalAlign: 'middle' }} /> {dish.prepMinutes} phút
                    </span>
                    {dish.availability === 'limited' ? (
                      <span className={theme.badgeLimited}>
                        Còn {dish.remainingPortions} phần tối nay
                      </span>
                    ) : (
                      <span className={theme.badgeAvailable}>Đang phục vụ</span>
                    )}
                  </div>

                  <Link to={`/menu/${dish.slug}`} className={styles.dishTitleLink}>
                    <h3>{dish.name}</h3>
                  </Link>
                  <p style={{ margin: 0, fontSize: 14.5, color: 'var(--c-muted)' }}>
                    {dish.shortDesc}
                  </p>

                  {dish.winePairing && (
                    <div className={styles.wineHint}>
                      <Wine size={13} /> Hợp vị: {dish.winePairing.name}
                    </div>
                  )}

                  <div className={styles.cardFooter}>
                    <strong className={styles.priceText}>{formatVnd(dish.price)}</strong>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <Link
                        to={`/menu/${dish.slug}`}
                        className={theme.btnOutline}
                        style={{ height: 38, padding: '0 14px', fontSize: 13 }}
                      >
                        Tùy chọn
                      </Link>
                      <ClickSpark sparkColor="#a8442a" sparkCount={7} sparkRadius={18} duration={360}>
                        <button
                          type="button"
                          className={theme.btnPrimary}
                          style={{ height: 38, padding: '0 16px', fontSize: 13 }}
                          onClick={() => handleQuickAdd(dish)}
                        >
                          {addedId === dish.id ? (
                            <>
                              <Check size={14} /> Đã thêm
                            </>
                          ) : (
                            '+ Giỏ'
                          )}
                        </button>
                      </ClickSpark>
                    </div>
                  </div>
                  </article>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. KHU VỰC ƯU ĐÃI NỔI BẬT (Perspective Coupon-Fold Reveal) */}
      <section className={styles.sectionBlock}>
        <div className={theme.container}>
          <ScrollReveal variant="coupon-fold">
            <div className={styles.promoShowcase}>
              <div>
                <span style={{ color: '#f3d5b5', fontFamily: 'var(--f-heading)', fontStyle: 'italic' }}>
                  <Sparkles size={15} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                  Chương Trình Ưu Đãi Trong Tuần
                </span>
                <h2 className={theme.sectionTitle} style={{ color: '#f7f1e5', marginTop: 8 }}>
                  Aperitivo Hoàng Hôn &amp; Mã Ưu Đãi Bạn Mới Giảm Ngay 2,00 € – 7,20 €
                </h2>
                <p style={{ color: '#efe5d4', margin: '0 0 24px' }}>
                  Tặng khay Bruschetta nướng củi cho mọi bàn mở rượu vang từ 17:00 – 19:00, kèm bộ mã
                  ưu đãi áp dụng trực tiếp cho đơn đặt món giao tận nhà.
                </p>
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  <Link
                    to="/promotions"
                    className={theme.btnPrimary}
                    style={{ background: '#f7f1e5', color: '#5e1924' }}
                  >
                    Lấy Mã Giảm Giá Ngay
                  </Link>
                  <Link
                    to="/booking"
                    className={theme.btnOutline}
                    style={{ borderColor: '#f7f1e5', color: '#f7f1e5' }}
                  >
                    Đặt Bàn Giờ Aperitivo
                  </Link>
                </div>
              </div>
              <div className={styles.promoImgWrap}>
                <img
                  src={TRATTORIA_MEDIA.wineCellar}
                  alt="Hầm rượu vang Ý Casa Fiorentina"
                  className={styles.promoImg}
                />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 5. ĐÁNH GIÁ KHÁCH HÀNG */}
      <section className={styles.sectionBlock} style={{ paddingTop: 0 }}>
        <div className={theme.container}>
          <ScrollReveal variant="editorial-rise">
            <div style={{ textAlign: 'center', marginBottom: 36 }}>
              <span className={theme.italicEyebrow}>Voci degli Ospiti · Thực Khách Chia Sẻ</span>
              <h2 className={theme.sectionTitle}>Hơn 2.400 Đêm Kỷ Niệm Trọn Vẹn</h2>
            </div>
          </ScrollReveal>

          <div className={styles.reviewGrid}>
            {[
              {
                name: 'Chị Minh Khuê & Anh Quốc Tuấn',
                occasion: 'Kỷ niệm 5 năm ngày cưới',
                comment:
                  '“Sợi mì Tagliatelle Truffle dai mềm thơm nức, nhân viên chuẩn bị sẵn bàn góc nến cạnh hầm vang và đĩa bánh Tiramisu viết chữ chúc mừng vô cùng chu đáo.”',
              },
              {
                name: 'Mr. Alessandro Rossi',
                occasion: 'Chuyên gia xuất nhập khẩu từ Milano',
                comment:
                  '“Đế Pizza ủ 72 giờ giòn nhẹ không hề gây đầy bụng, còn món Carbonara làm từ Guanciale và Pecorino đúng chuẩn truyền thống nước Ý 100%.”',
              },
              {
                name: 'Gia đình chị Hoàng Yến',
                occasion: 'Bữa tối Chủ Nhật gia đình',
                comment:
                  '“Đặt giao tận nhà cuối tuần cũng cực kỳ ưng ý, hộp giữ nhiệt giấy kraft sang trọng, bánh vẫn nóng giòn và áp mã APERITIVO15 giảm được ngay 15%.”',
              },
            ].map((rv, idx) => (
              <ScrollReveal key={idx} variant="editorial-rise" delayMs={idx * 90}>
                <blockquote className={styles.reviewCard}>
                  <div style={{ color: '#c88224', marginBottom: 10 }}>
                    {[...Array(5)].map((_, s) => (
                      <Star key={s} size={15} fill="#c88224" style={{ marginRight: 2 }} />
                    ))}
                  </div>
                  <p className={styles.reviewQuote}>{rv.comment}</p>
                  <footer>
                    <strong>{rv.name}</strong>
                    <span>{rv.occasion}</span>
                  </footer>
                </blockquote>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
