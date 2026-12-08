import React, { useState } from 'react';
import { Menu, Sparkles, Wine, X } from 'lucide-react';
import { DemoNavigatorBar } from '../../components/shared/DemoNavigatorBar';
import {
  ConceptReveal,
  KineticTicker,
  ScrollProgressRibbon,
  TiltGlowCard,
} from '../../components/shared/ConceptSignatureFx';
import { LocalizedBlurText, ShinyText } from '../../components/reactbits';
import { IMG } from '../../data/conceptsCatalog';
import { DishItem } from '../../types/concept';
import { formatVnd, scrollToSection, useDocumentTheme } from '../../hooks/useDocumentTheme';
import { useMenuFilter } from '../../hooks/useMenuFilter';
import { useCartEngine } from '../../hooks/useCartEngine';
import { useReservationEngine } from '../../hooks/useReservationEngine';
import styles from './LuxuryFineDiningPage.module.css';

const LUXURY_DISHES: DishItem[] = [
  {
    id: 'lux-1',
    romanOrder: 'Course I',
    name: 'Sò Điệp Hokkaido Áp Chảo & Trứng Cá Tầm Oscietra',
    category: 'amuse',
    price: 980000,
    description: 'Bọt sâm panh ủ lạnh · Củ thì là non ngâm giấm táo · Lá vàng 24K.',
    image: IMG.luxury.scallop,
    featured: true,
    winePairing: { name: 'Dom Pérignon Vintage Brut', price: 650000 },
  },
  {
    id: 'lux-2',
    romanOrder: 'Course II',
    name: 'Ức Vịt Pháp Ủ Khói Gỗ Sồi & Gan Ngỗng Rougié',
    category: 'terre',
    price: 1450000,
    description: 'Sốt mận rừng lên men 90 ngày · Củ dền nướng muối biển đen.',
    image: IMG.luxury.duck,
    featured: true,
    winePairing: { name: 'Gevrey-Chambertin Pinot Noir', price: 520000 },
  },
  {
    id: 'lux-3',
    romanOrder: 'Course III',
    name: 'Thăn Nội Bò Wagyu A5 Miyazaki & Nấm Truffle Đen Périgord',
    category: 'wagyu',
    price: 2650000,
    description: 'Nướng than trắng Binchotan · Sốt Jus xương tủy cô đặc 48 giờ.',
    image: IMG.luxury.wagyu,
    featured: true,
    winePairing: { name: 'Château Margaux Grand Cru', price: 890000 },
  },
  {
    id: 'lux-4',
    romanOrder: 'Course IV',
    name: 'Tôm Hùm Xanh Bretagne Chần Bơ Thảo Mộc',
    category: 'amuse',
    price: 1890000,
    description: 'Nhụy hoa nghệ tây Iran · Kem súp lơ trắng mịn như lụa.',
    image: IMG.luxury.hero,
    winePairing: { name: 'Puligny-Montrachet 1er Cru', price: 580000 },
  },
  {
    id: 'lux-5',
    romanOrder: 'Course V',
    name: 'Bản Giao Hưởng Sô-cô-la Valrhona 70% & Rượu Cognac XO',
    category: 'finale',
    price: 620000,
    description: 'Kem hạt phỉ Piemonte · Khói gỗ tuyết tùng đốt trực tiếp tại bàn.',
    image: IMG.luxury.wine,
    winePairing: { name: 'Château d’Yquem Sauternes', price: 610000 },
  },
];

export const LuxuryFineDiningPage: React.FC = () => {
  useDocumentTheme("L'ÉCLIPSE NOCTURNE — Luxury Fine Dining Demo", '#0b0b0c');
  const [curtainOpen, setCurtainOpen] = useState(false);
  const { activeCategory, setActiveCategory, searchQuery, setSearchQuery, filteredDishes } =
    useMenuFilter(LUXURY_DISHES);
  const cart = useCartEngine('luxury');
  const resv = useReservationEngine('luxury', 'Phòng Kín Ánh Nến (Private Salon)');

  return (
    <div className={styles.root}>
      <ScrollProgressRibbon gradient="linear-gradient(90deg, #9a7b2c, #d4af37, #fef08a)" />
      <DemoNavigatorBar currentSlug="01-luxury-fine-dining" positionOverride="bottom-left" />

      {/* 1. HEADER RIÊNG (Curtain Minimal Header) */}
      <header className={styles.header}>
        <button
          type="button"
          className={styles.menuTrigger}
          onClick={() => setCurtainOpen(true)}
        >
          <Menu size={16} /> CHƯƠNG MỤC
        </button>

        <a href="#top" className={styles.logoText}>
          L&apos;ÉCLIPSE
        </a>

        <div className={styles.headerActions}>
          <button
            type="button"
            className={styles.goldBtn}
            onClick={() => cart.setIsOpen(true)}
          >
            Phiếu Nếm Thử ({cart.totalCount})
          </button>
          <button type="button" className={`${styles.goldBtn} ${styles.goldBtnSolid}`} onClick={() => scrollToSection('dat-ban')}>
              Đặt Bàn Tối
            </button>
        </div>
      </header>

      {/* Curtain Overlay Navigation */}
      {curtainOpen && (
        <div className={styles.curtainOverlay} role="dialog" aria-modal="true">
          <div className={styles.curtainLeft}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className={styles.eyebrow}>L&apos;ÉCLIPSE NOCTURNE · SAIGON</span>
              <button
                type="button"
                className={styles.goldBtn}
                onClick={() => setCurtainOpen(false)}
              >
                <X size={14} style={{ verticalAlign: 'middle' }} /> ĐÓNG
              </button>
            </div>
            <nav className={styles.curtainLinks}>
              <a href="#gioi-thieu" className={styles.curtainLink} onClick={() => setCurtainOpen(false)}>
                <span>I</span> Triết Lý Bếp Trưởng
              </a>
              <a href="#noi-bat" className={styles.curtainLink} onClick={() => setCurtainOpen(false)}>
                <span>II</span> Hành Trình Degustation
              </a>
              <a href="#thuc-don" className={styles.curtainLink} onClick={() => setCurtainOpen(false)}>
                <span>III</span> Thực Đơn Theo Chương
              </a>
              <a href="#uu-dai" className={styles.curtainLink} onClick={() => setCurtainOpen(false)}>
                <span>IV</span> Đêm Nấm Truffle &amp; Sommelier
              </a>
              <a href="#dat-ban" className={styles.curtainLink} onClick={() => setCurtainOpen(false)}>
                <span>V</span> Private Concierge
              </a>
            </nav>
            <p style={{ color: 'var(--c-muted)', fontSize: 13 }}>
              Phục vụ giới hạn 28 thực khách mỗi tối · Dress code: Smart Elegant
            </p>
          </div>
          <div className={styles.curtainRight}>
            <img src={IMG.luxury.interior} alt="Khán phòng tối sang trọng" />
          </div>
        </div>
      )}

      {/* 2. HERO SECTION RIÊNG */}
      <section id="top" className={styles.hero}>
        <img src={IMG.luxury.hero} alt="Nghệ thuật bài trí Fine Dining" className={styles.heroBg} />
        <div className={styles.heroVignette} />
        <div className={styles.heroContent} style={{ position: 'relative', zIndex: 2 }}>
          <span className={styles.eyebrow}>
            <ShinyText color="#d4af37" shineColor="#fef3c7" speed={4} trigger="view">
              HAUTE GASTRONOMIE · 7 CHƯƠNG CẢM XÚC
            </ShinyText>
          </span>
          <h1 className={styles.heroTitle}>
            <LocalizedBlurText
              text="Khi Bóng Đêm Tôn Vinh Ánh Hào Quang Của Vị Giác"
              blur={5}
              distance={10}
              delay={45}
              stepDuration={0.3}
            />
          </h1>
          <p className={styles.heroLead}>
            Mỗi buổi tối tại L&apos;Éclipse là một buổi công diễn độc bản kéo dài ba giờ đồng hồ, nơi
            kỹ thuật Pháp cổ điển giao thoa cùng nguyên liệu quý hiếm nhất theo mùa.
          </p>
          <div className={styles.heroBtnGroup}>
            <button type="button" className={`${styles.goldBtn} ${styles.goldBtnSolid}`} onClick={() => scrollToSection('dat-ban')}>
                Giữ Bàn Riêng Tư
              </button>
            <button type="button" className={styles.goldBtn} onClick={() => scrollToSection('noi-bat')}>
                Khám Phá Tasting Menu
              </button>
          </div>
          <div className={styles.goldLine} />
        </div>
      </section>

      <KineticTicker
        items={[
          'HAUTE GASTRONOMIE · 28 CHỖ NGỒI MỖI TỐI',
          'TRỨNG CÁ TẦM OSCIETRA HOÀNG GIA',
          'THĂN NỘI WAGYU A5 MIYAZAKI NƯỚNG THAN TRẮNG BINCHOTAN',
          'HẦM RƯỢU GRAND CRU BORDEAUX 1998',
          'NẤM TRUFFLE ĐEN PÉRIGORD NHẬP ĐƯỜNG HÀNG KHÔNG',
        ]}
        bg="#0f0f11"
        color="#e5dcc5"
        accentColor="#d4af37"
        borderColor="rgba(212, 175, 55, 0.25)"
        speedSec={32}
      />

      {/* 4. PHẦN GIỚI THIỆU NHÀ HÀNG */}
      <section id="gioi-thieu" className={styles.section}>
        <ConceptReveal persona="luxury">
          <div className={styles.storyGrid}>
          <div className={styles.portraitFrame}>
            <img src={IMG.luxury.interior} alt="Không gian khán phòng ánh nến" />
          </div>
          <div>
            <span className={styles.eyebrow}>CHEF&apos;S MANIFESTO · TUYÊN NGÔN NGHỆ THUẬT</span>
            <h2 className={styles.sectionHeading}>
              “Sự xa xỉ đích thực nằm ở sự tĩnh lặng và thời gian ủ chín từng giọt sốt.”
            </h2>
            <p style={{ color: 'var(--c-muted)' }}>
              Không thực đơn dày đặc, không tiếng ồn vội vã. Tại L&apos;Éclipse, căn bếp mở hoạt động
              như một sân khấu thính phòng dưới ánh đèn spotlight 2700K. Từ thăn bò Wagyu A5 vùng
              Miyazaki đến nấm Truffle đen Périgord vừa đáp chuyến bay sớm, mọi chi tiết đều được cân
              đo tới từng miligam.
            </p>
            <div className={styles.signatureScript}>Chef Henri Bảo Lâm — 2 Sao Nghệ Thuật Ẩm Thực</div>
          </div>
        </div>
        </ConceptReveal>
      </section>

      {/* 5. MÓN ĂN NỔI BẬT (Editorial Course Plaques) */}
      <section id="noi-bat" className={styles.section}>
        <ConceptReveal persona="luxury">
          <div style={{ textAlign: 'center', maxWidth: 680, margin: '0 auto' }}>
            <span className={styles.eyebrow}>SIGNATURE DEGUSTATION · TUYỆT PHẨM TRONG ĐÊM</span>
            <h2 className={styles.sectionHeading}>Ba Chương Tiêu Điểm Của Mùa Thu Đông</h2>
          </div>
        </ConceptReveal>

        <div className={styles.tastingStrip}>
          {LUXURY_DISHES.filter((d) => d.featured).map((dish, idx) => (
            <ConceptReveal key={dish.id} persona="luxury" delayMs={idx * 100}>
              <TiltGlowCard
                maxTiltDeg={5}
                glareColor="rgba(212, 175, 55, 0.24)"
                style={{ height: '100%' }}
              >
                <article className={styles.coursePlaque} style={{ height: '100%' }}>
              <div className={styles.courseRoman}>
                <span>{dish.romanOrder}</span>
                <span>{formatVnd(dish.price)}</span>
              </div>
              <div className={styles.courseImgWrap}>
                <img src={dish.image} alt={dish.name} />
              </div>
              <h3 className={styles.courseTitle}>{dish.name}</h3>
              <p className={styles.courseDesc}>{dish.description}</p>
              {dish.winePairing && (
                <div className={styles.wineNote}>
                  <Wine size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                  Sommelier Pairing: {dish.winePairing.name} (+{formatVnd(dish.winePairing.price)})
                </div>
              )}
              <div style={{ display: 'flex', gap: 10, marginTop: 'auto', paddingTop: 8 }}>
                <button
                  type="button"
                  className={styles.goldBtn}
                  onClick={() => {
                    cart.addItem({
                      dishId: dish.id,
                      name: dish.name,
                      unitPrice: dish.price,
                      image: dish.image,
                      optionSummary: 'Món tiêu chuẩn',
                    });
                    cart.setIsOpen(true);
                  }}
                >
                  Chọn Vào Thực Đơn
                </button>
                {dish.winePairing && (
                  <button
                    type="button"
                    className={styles.goldBtn}
                    title="Chọn món kèm ly rượu vang gợi ý"
                    onClick={() => {
                      cart.addItem({
                        dishId: dish.id,
                        name: dish.name,
                        unitPrice: dish.price,
                        extraFee: dish.winePairing!.price,
                        optionSummary: `Kèm vang ${dish.winePairing!.name}`,
                        image: dish.image,
                      });
                      cart.setIsOpen(true);
                    }}
                  >
                    + Wine Pairing
                  </button>
                )}
              </div>
                </article>
              </TiltGlowCard>
            </ConceptReveal>
          ))}
        </div>
      </section>

      {/* 6. DANH MỤC THỰC ĐƠN */}
      <section id="thuc-don" className={styles.section}>
        <div style={{ textAlign: 'center' }}>
          <span className={styles.eyebrow}>LA CARTE DU SOIR · DANH MỤC CHƯƠNG HỒI</span>
          <h2 className={styles.sectionHeading}>Tuyển Tập Thực Đơn Khán Phòng</h2>
        </div>

        <div className={styles.chapterTabs} role="tablist">
          {[
            { id: 'all', label: 'Tất Cả Các Chương' },
            { id: 'amuse', label: 'I. Khai Vị Đại Dương' },
            { id: 'terre', label: 'II. Hương Vị Đất Rừng' },
            { id: 'wagyu', label: 'III. Tuyệt Phẩm Wagyu' },
            { id: 'finale', label: 'IV. Dư Âm Ngọt Ngào' },
          ].map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`${styles.chapterTab} ${activeCategory === cat.id ? styles.chapterTabActive : ''}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className={styles.searchUnderline}>
          <input
            type="search"
            className={styles.underlineInput}
            placeholder="Tra cứu nguyên liệu hoặc rượu vang (VD: Wagyu, Truffle, Sò điệp)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className={styles.menuEditorialList}>
          {filteredDishes.map((dish) => (
            <div key={dish.id} className={styles.menuRow}>
              <img src={dish.image} alt={dish.name} />
              <div>
                <div className={styles.menuRowTop}>
                  <h3 className={styles.menuRowName}>{dish.name}</h3>
                  <span className={styles.menuRowPrice}>{formatVnd(dish.price)}</span>
                </div>
                <p className={styles.courseDesc} style={{ margin: '8px 0 14px' }}>
                  {dish.description}
                </p>
                <button
                  type="button"
                  className={styles.goldBtn}
                  style={{ height: 38, padding: '0 18px' }}
                  onClick={() => {
                    cart.addItem({
                      dishId: dish.id,
                      name: dish.name,
                      unitPrice: dish.price,
                      image: dish.image,
                    });
                    cart.setIsOpen(true);
                  }}
                >
                  Thêm Vào Phiếu Chọn
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. KHU VỰC ƯU ĐÃI / SỰ KIỆN ĐẶC QUYỀN */}
      <section id="uu-dai" className={styles.section}>
        <ConceptReveal persona="luxury">
          <TiltGlowCard maxTiltDeg={3} glareColor="rgba(212, 175, 55, 0.18)">
            <div className={styles.sommelierInvite}>
          <div>
            <span className={styles.eyebrow}>
              <Sparkles size={13} style={{ verticalAlign: 'middle' }} /> PRIVATE SOMMELIER INVITATION
            </span>
            <h2 className={styles.sectionHeading} style={{ marginTop: 10 }}>
              Đêm Tiệc Nấm Truffle Đen Périgord &amp; Hầm Rượu Cổ Điển 1998
            </h2>
            <p style={{ color: 'var(--c-muted)' }}>
              Dành riêng cho bàn đặt trước từ 2 khách gói <strong>7-Course Nocturne Menu</strong> vào
              tối Thứ Sáu hàng tuần: Tặng kèm 02 ly Champagne Khai Vị Dom Pérignon và thẻ thành viên
              Hầm Rượu Cá Nhân.
            </p>
            <button
              type="button"
              className={`${styles.goldBtn} ${styles.goldBtnSolid}`}
              style={{ marginTop: 18 }}
              onClick={() => {
                resv.updateField('notes', 'Đăng ký gói đặc quyền Đêm Truffle & Dom Pérignon');
                scrollToSection('dat-ban');
              }}
            >
              Nhận Thiệp Giữ Chỗ Đặc Quyền
            </button>
          </div>
          <div>
            <img
              src={IMG.luxury.wine}
              alt="Hầm rượu vang cổ điển"
              style={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover' }}
            />
          </div>
        </div>
          </TiltGlowCard>
        </ConceptReveal>
      </section>

      {/* 8. ĐÁNH GIÁ KHÁCH HÀNG */}
      <section className={styles.section}>
        <div style={{ textAlign: 'center' }}>
          <span className={styles.eyebrow}>VOICES OF CONNOISSEURS · LỜI TỪ THỰC KHÁCH</span>
          <h2 className={styles.sectionHeading}>Dư Âm Sau Ánh Đèn Khán Phòng</h2>
        </div>
        <div className={styles.reviewsGrid}>
          {[
            {
              quote:
                '“Cách ánh sáng chỉ chiếu đúng lên đĩa Wagyu A5 nóng hổi trong nền nhạc Cello trầm làm lễ kỷ niệm 10 năm ngày cưới của chúng tôi trở nên hoàn mỹ.”',
              author: 'Ông Trần Minh Quân',
              role: 'Chủ tịch Quỹ Đầu tư · Khách Phòng Salon VIP',
            },
            {
              quote:
                '“Sommelier hiểu rõ từng tầng hương của nấm Truffle đen và ghép đôi với Château Margaux xuất sắc không thua kém các nhà hàng tại Paris.”',
              author: 'Bà Lê Thanh Hà',
              role: 'Nhà phê bình Ẩm thực & Phong cách sống',
            },
            {
              quote:
                '“Dịch vụ chuẩn mực tuyệt đối. Nhà hàng ghi nhớ cả thói quen dùng nước khoáng không gas và dị ứng hạt của đối tác tôi từ lần ghé trước.”',
              author: 'Mr. Julien Moreau',
              role: 'Giám đốc Sáng tạo khu vực Châu Á',
            },
          ].map((r, i) => (
            <blockquote key={i} className={styles.reviewCard}>
              <p className={styles.reviewQuote}>{r.quote}</p>
              <footer style={{ fontSize: 13, color: 'var(--c-primary)' }}>
                <strong>{r.author}</strong>
                <div style={{ color: 'var(--c-muted)', marginTop: 4 }}>{r.role}</div>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* 9. CTA ĐẶT BÀN CONCIERGE */}
      <section id="dat-ban" className={styles.section}>
        <div className={styles.conciergeBox}>
          <div style={{ textAlign: 'center' }}>
            <span className={styles.eyebrow}>PRIVATE CONCIERGE RESERVATION</span>
            <h2 className={styles.sectionHeading}>Đặt Bàn Khán Phòng Đêm</h2>
            <p style={{ color: 'var(--c-muted)', margin: 0 }}>
              Quản gia riêng sẽ liên hệ xác nhận vị trí bàn và chế độ dị ứng thực phẩm của quý khách.
            </p>
          </div>

          {resv.confirmed ? (
            <div
              style={{
                marginTop: 32,
                padding: 28,
                border: '1px solid #3E8E63',
                background: '#13261C',
                textAlign: 'center',
              }}
            >
              <div className={styles.eyebrow} style={{ color: '#86efac' }}>
                XÁC NHẬN GIỮ CHỖ THÀNH CÔNG · {resv.confirmed.bookingCode}
              </div>
              <p style={{ margin: '8px 0 18px' }}>
                Chào đón <strong>{resv.confirmed.guestName}</strong> ({resv.confirmed.guests} khách)
                vào lúc <strong>{resv.confirmed.timeSlot}</strong> ngày{' '}
                <strong>{resv.confirmed.date}</strong> tại <em>{resv.confirmed.seatingZone}</em>.
              </p>
              <button type="button" className={styles.goldBtn} onClick={resv.resetConfirmation}>
                Tạo Yêu Cầu Đặt Bàn Khác
              </button>
            </div>
          ) : (
            <form onSubmit={resv.submitReservation} className={styles.formGrid}>
              <div>
                <label className={styles.fieldLabel}>Danh xưng &amp; Họ tên quý khách</label>
                <input
                  className={styles.underlineInput}
                  placeholder="VD: Nguyễn Hoàng Nam"
                  value={resv.form.guestName}
                  onChange={(e) => resv.updateField('guestName', e.target.value)}
                />
              </div>
              <div>
                <label className={styles.fieldLabel}>Số điện thoại liên hệ riêng</label>
                <input
                  className={styles.underlineInput}
                  placeholder="VD: 0909123456"
                  value={resv.form.phone}
                  onChange={(e) => resv.updateField('phone', e.target.value)}
                />
              </div>
              <div>
                <label className={styles.fieldLabel}>Ngày thưởng thức</label>
                <input
                  type="date"
                  className={styles.underlineInput}
                  value={resv.form.date}
                  onChange={(e) => resv.updateField('date', e.target.value)}
                />
              </div>
              <div>
                <label className={styles.fieldLabel}>Ca phục vụ tối</label>
                <select
                  className={styles.underlineInput}
                  value={resv.form.timeSlot}
                  onChange={(e) => resv.updateField('timeSlot', e.target.value)}
                  style={{ background: '#161618' }}
                >
                  <option value="18:00">Ca I — 18:00 (Early Twilight)</option>
                  <option value="20:30">Ca II — 20:30 (Grand Nocturne)</option>
                </select>
              </div>
              <div>
                <label className={styles.fieldLabel}>Không gian mong muốn</label>
                <select
                  className={styles.underlineInput}
                  value={resv.form.seatingZone}
                  onChange={(e) => resv.updateField('seatingZone', e.target.value)}
                  style={{ background: '#161618' }}
                >
                  <option>Phòng Kín Ánh Nến (Private Salon)</option>
                  <option>Bàn Nhìn Trực Tiếp Sân Khấu Bếp Mở</option>
                  <option>Hầm Rượu Cổ Điển (Sommelier Cellar)</option>
                </select>
              </div>
              <div>
                <label className={styles.fieldLabel}>Số lượng thực khách</label>
                <select
                  className={styles.underlineInput}
                  value={resv.form.guests}
                  onChange={(e) => resv.updateField('guests', Number(e.target.value))}
                  style={{ background: '#161618' }}
                >
                  {[2, 4, 6, 8, 10].map((n) => (
                    <option key={n} value={n}>
                      {n} Thực khách
                    </option>
                  ))}
                </select>
              </div>
              <div style={{ gridColumn: '1 / -1' }}>
                <label className={styles.fieldLabel}>Lưu ý dị ứng thực phẩm / Dịp kỷ niệm</label>
                <input
                  className={styles.underlineInput}
                  placeholder="VD: Kỷ niệm ngày cưới, không dùng hải sản có vỏ..."
                  value={resv.form.notes}
                  onChange={(e) => resv.updateField('notes', e.target.value)}
                />
              </div>
              {resv.error && (
                <div style={{ gridColumn: '1 / -1', color: '#f87171', fontSize: 13 }}>
                  {resv.error}
                </div>
              )}
              <div style={{ gridColumn: '1 / -1', textAlign: 'center', marginTop: 12 }}>
                <button type="submit" className={`${styles.goldBtn} ${styles.goldBtnSolid}`}>
                  Xác Nhận Giữ Bàn Cùng Quản Gia
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      {/*Phiếu Chọn Tasting Drawer */}
      {cart.isOpen && (
        <div className={styles.drawerBackdrop} onClick={() => cart.setIsOpen(false)}>
          <aside className={styles.drawer} onClick={(e) => e.stopPropagation()}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className={styles.eyebrow}>TASTING SELECTION</span>
                <button
                  type="button"
                  className={styles.goldBtn}
                  style={{ height: 34, padding: '0 12px' }}
                  onClick={() => cart.setIsOpen(false)}
                >
                  Đóng
                </button>
              </div>
              <h3 className={styles.courseTitle} style={{ marginBottom: 20 }}>
                Thực Đơn Đã Chọn Trước Cho Bàn Tối
              </h3>
              {cart.items.length === 0 ? (
                <p style={{ color: 'var(--c-muted)' }}>
                  Quý khách chưa chọn trước món hoặc gói Wine Pairing nào.
                </p>
              ) : (
                cart.items.map((item) => (
                  <div
                    key={item.key}
                    style={{
                      padding: '14px 0',
                      borderBottom: '1px solid rgba(201,169,110,0.16)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: 12,
                    }}
                  >
                    <div>
                      <div style={{ fontFamily: 'var(--f-heading)', fontSize: 19 }}>{item.name}</div>
                      <div style={{ fontSize: 12, color: 'var(--c-primary)' }}>
                        {item.optionSummary} · SL: {item.quantity}
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div>{formatVnd((item.unitPrice + (item.extraFee ?? 0)) * item.quantity)}</div>
                      <div style={{ display: 'flex', gap: 6, marginTop: 6 }}>
                        <button
                          type="button"
                          onClick={() => cart.updateQuantity(item.key, -1)}
                          style={{ background: 'transparent', border: '1px solid #555', color: '#fff', cursor: 'pointer' }}
                        >
                          -
                        </button>
                        <button
                          type="button"
                          onClick={() => cart.updateQuantity(item.key, 1)}
                          style={{ background: 'transparent', border: '1px solid #555', color: '#fff', cursor: 'pointer' }}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.items.length > 0 && (
              <div style={{ paddingTop: 20, borderTop: '1px solid var(--c-primary)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
                  <span>Tạm tính bàn tiệc:</span>
                  <strong style={{ color: 'var(--c-accent)', fontSize: 20 }}>
                    {formatVnd(cart.totalAmount)}
                  </strong>
                </div>
                <button
                  type="button"
                  className={`${styles.goldBtn} ${styles.goldBtnSolid}`}
                  style={{ width: '100%' }}
                  onClick={() => {
                    resv.updateField(
                      'notes',
                      `Đặt trước ${cart.totalCount} món (${formatVnd(cart.totalAmount)})`
                    );
                    cart.setIsOpen(false);
                    scrollToSection('dat-ban');
                  }}
                >
                  Đính Kèm Vào Phiếu Đặt Bàn
                </button>
              </div>
            )}
          </aside>
        </div>
      )}

      {/* 10. FOOTER RIÊNG */}
      <footer className={styles.footer}>
        <div className={styles.logoText} style={{ marginBottom: 16 }}>
          L&apos;ÉCLIPSE NOCTURNE
        </div>
        <p style={{ color: 'var(--c-muted)', fontSize: 14, maxWidth: 520, margin: '0 auto 20px' }}>
          Tầng Thượng Tòa Tháp Di Sản, Quận 1, TP. Hồ Chí Minh · Chỉ phục vụ khách đặt bàn trước
          <br />
          Giờ mở cửa: Thứ Ba – Chủ Nhật · 18:00 – 23:30 · Dress Code: Smart Elegant
        </p>
        <div style={{ fontSize: 12, letterSpacing: '0.2em', color: 'var(--c-primary)' }}>
          PRIVATE CONCIERGE: (+84) 028 3999 8888 · SOMMELIER@LECLIPSE.VN
        </div>
      </footer>
    </div>
  );
};
