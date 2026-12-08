import React, { useState } from 'react';
import { RotateCw, Wine } from 'lucide-react';
import { DemoNavigatorBar } from '../../components/shared/DemoNavigatorBar';
import {
  ConceptReveal,
  ScrollProgressRibbon,
} from '../../components/shared/ConceptSignatureFx';
import { SpotlightCard } from '../../components/reactbits';
import { IMG } from '../../data/conceptsCatalog';
import { DishItem } from '../../types/concept';
import { formatVnd, scrollToSection, useDocumentTheme } from '../../hooks/useDocumentTheme';
import { useMenuFilter } from '../../hooks/useMenuFilter';
import { useCartEngine } from '../../hooks/useCartEngine';
import { useReservationEngine } from '../../hooks/useReservationEngine';
import styles from './ItalianRestaurantPage.module.css';

const ITALIAN_DISHES: DishItem[] = [
  {
    id: 'it-1',
    name: 'Tagliatelle Tươi Cán Tay Sốt Nấm Truffle Đen & Parmigiano 36 Tháng',
    category: 'primi',
    price: 345000,
    description: 'Sợi mì trứng gà ta cán tươi mỗi sáng, xoay trực tiếp trong bánh phô mai lớn tại bàn.',
    image: IMG.italian.pasta1,
    featured: true,
    winePairing: { name: 'Chianti Classico Riserva', price: 185000 },
  },
  {
    id: 'it-2',
    name: 'Pizza Napoletana Lò Gạch Củi 450°C — Burrata & Prosciutto di Parma',
    category: 'pizza',
    price: 365000,
    description: 'Đế bột ủ men tự nhiên 72 giờ nở phồng viền báo đốm, cà chua San Marzano DOP ngọt thanh.',
    image: IMG.italian.hero,
    featured: true,
    winePairing: { name: 'Montepulciano d’Abruzzo', price: 165000 },
  },
  {
    id: 'it-3',
    name: 'Spaghetti Carbonara Chuẩn Truyền Thống Rome (Guanciale & Pecorino)',
    category: 'primi',
    price: 275000,
    description: 'Tuyệt đối không dùng kem tươi — sánh mịn nhờ lòng đỏ trứng gà ta và má heo muối giòn.',
    image: IMG.italian.carbonara,
    winePairing: { name: 'Frascati Superiore Bianco', price: 155000 },
  },
  {
    id: 'it-4',
    name: 'Pappardelle Bò Hầm Ragu Rượu Vang Đỏ Tuscany 8 Tiếng',
    category: 'secondi',
    price: 315000,
    description: 'Bắp bò tơ hầm mềm tan cùng hương thảo tươi, cà rốt tím và rượu vang đỏ Chianti.',
    image: IMG.italian.pasta2,
    winePairing: { name: 'Brunello di Montalcino', price: 260000 },
  },
  {
    id: 'it-5',
    name: 'Tiramisu Gia Truyền Của Bà Nonna — Mascarpone & Rượu Marsala',
    category: 'dolci',
    price: 145000,
    description: 'Bánh Sampa nhúng Espresso rang mộc, lớp kem phô mai đánh bông mềm như mây.',
    image: IMG.italian.tiramisu,
    featured: true,
    winePairing: { name: 'Limoncello di Sorrento Ướp Lạnh', price: 120000 },
  },
];

export const ItalianRestaurantPage: React.FC = () => {
  useDocumentTheme('CASA FIORENTINA — Italian Trattoria Demo', '#f7f1e5');
  const { activeCategory, setActiveCategory, searchQuery, setSearchQuery, filteredDishes } =
    useMenuFilter(ITALIAN_DISHES);
  const cart = useCartEngine('italian');
  const resv = useReservationEngine('italian', 'Bàn Góc Nến Lãng Mạn Cạnh Hầm Vang');
  const [wheelStep, setWheelStep] = useState(0);

  const wheelDishes = ITALIAN_DISHES.slice(0, 4);
  const activeWheelIdx = ((wheelStep % 4) + 4) % 4;
  const activeWheelDish = wheelDishes[activeWheelIdx];

  const ORBIT_POS: React.CSSProperties[] = [
    { top: 10, left: '50%', marginLeft: 'calc(var(--orb-size, 82px) * -0.5)' },
    { top: '50%', right: 10, marginTop: 'calc(var(--orb-size, 82px) * -0.5)' },
    { bottom: 10, left: '50%', marginLeft: 'calc(var(--orb-size, 82px) * -0.5)' },
    { top: '50%', left: 10, marginTop: 'calc(var(--orb-size, 82px) * -0.5)' },
  ];

  return (
    <div className={styles.root}>
      <ScrollProgressRibbon gradient="linear-gradient(90deg, #5e1924, #a8442a, #c88224)" />
      <DemoNavigatorBar currentSlug="06-italian-restaurant" positionOverride="bottom-left" />
      <div className={styles.ginghamTrim} aria-hidden="true" />

      {/* 1. HEADER ĐỐI XỨNG LOGO GIỮA */}
      <header className={styles.symmetricHeader}>
        <nav className={styles.leftLinks}>
          <a href="#gioi-thieu" className={styles.navLink}>
            Câu Chuyện Gia Tộc
          </a>
          <a href="#thuc-don" className={styles.navLink}>
            Thực Đơn 5 Chặng
          </a>
        </nav>

        <a href="#top" className={styles.crestLogo}>
          <span className={styles.crestTitle}>CASA FIORENTINA</span>
          <span className={styles.crestSub}>Trattoria &amp; Forno a Legna · Dal 1986</span>
        </a>

        <div className={styles.rightLinks}>
          <a href="#uu-dai" className={styles.navLink}>
            Aperitivo Hour
          </a>
          <button
            type="button"
            className={`${styles.stitchedBtn} ${styles.oliveBtn}`}
            style={{ height: 40, padding: '0 18px' }}
            onClick={() => cart.setIsOpen(true)}
          >
            Giỏ Bàn Ăn ({cart.totalCount})
          </button>
          <button type="button" className={styles.stitchedBtn} style={{ height: 40, padding: '0 20px' }} onClick={() => scrollToSection('dat-ban')}>
              Đặt Bàn Nến
            </button>
        </div>
      </header>

      {/* 2. HERO MÂM GỖ PIZZA LÒ CỦI XOAY TRÒN 360° TƯƠNG TÁC */}
      <section id="top" className={styles.hero}>
        <div className={styles.turntableStage}>
          <div className={styles.ovenEmberHalo} aria-hidden="true" />
          <div
            className={styles.woodenPeelWheel}
            style={{ transform: `rotate(${-wheelStep * 90}deg)` }}
          >
            {wheelDishes.map((d, i) => (
              <button
                key={d.id}
                type="button"
                className={`${styles.wheelDishOrbit} ${activeWheelIdx === i ? styles.wheelDishOrbitActive : ''}`}
                style={{
                  ...ORBIT_POS[i],
                  transform: `rotate(${wheelStep * 90}deg)`,
                }}
                title={d.name}
                onClick={() => setWheelStep(i)}
              >
                <img src={d.image} alt={d.name} />
              </button>
            ))}
          </div>

          <div className={styles.wheelCenterPlate}>
            <img src={activeWheelDish.image} alt={activeWheelDish.name} />
          </div>

          <button
            type="button"
            className={styles.spinTriggerBadge}
            onClick={() => setWheelStep((s) => s + 1)}
          >
            <RotateCw size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />
            Xoay Mâm Gỗ Lò Củi 90°
          </button>
        </div>

        <div>
          <span style={{ fontFamily: 'var(--f-heading)', fontStyle: 'italic', color: 'var(--c-terracotta)' }}>
            Forno a Legna 450°C · Đang Chiếu Trên Mâm Gỗ #{activeWheelIdx + 1}/4
          </span>
          <h1 className={styles.heroTitle}>
            Nơi Bột Mì Ủ 72 Giờ Gặp Ngọn Lửa Gỗ Sồi Đỏ &amp; Ly Vang Chianti
          </h1>

          <SpotlightCard
            theme="light"
            spotlightColor="rgba(168, 68, 42, 0.16)"
            style={{ padding: 0, borderRadius: 16, marginBottom: 22, '--spotlight-card-surface': 'transparent', '--spotlight-card-shadow': 'none' } as React.CSSProperties}
          >
            <div
              style={{
                background: '#efe5d4',
                border: '1px solid #d5c3a8',
                borderRadius: 16,
                padding: '14px 18px',
              }}
            >
            <div style={{ fontSize: 12.5, color: 'var(--c-wine)', fontWeight: 700 }}>
              🍕 MÓN ĐANG CHỌN TRÊN MÂM XOAY:
            </div>
            <div style={{ fontFamily: 'var(--f-heading)', fontSize: 19, fontWeight: 600, margin: '4px 0' }}>
              {activeWheelDish.name} — {formatVnd(activeWheelDish.price)}
            </div>
            <div style={{ fontSize: 14, color: 'var(--c-muted)', marginBottom: 10 }}>
              {activeWheelDish.description}
            </div>
            <button
              type="button"
              className={styles.stitchedBtn}
              style={{ height: 38, padding: '0 18px', fontSize: 13.5 }}
              onClick={() => {
                cart.addItem({
                  dishId: activeWheelDish.id,
                  name: activeWheelDish.name,
                  unitPrice: activeWheelDish.price,
                  optionSummary: 'Chọn trực tiếp từ Mâm Gỗ Xoay',
                  image: activeWheelDish.image,
                });
                cart.setIsOpen(true);
              }}
            >
              + Đặt Ngay Món Trên Mâm ({formatVnd(activeWheelDish.price)})
            </button>
            </div>
          </SpotlightCard>

          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <button type="button" className={styles.stitchedBtn} onClick={() => scrollToSection('dat-ban')}>
              Giữ Bàn Đêm Ánh Nến
            </button>
            <button type="button" className={`${styles.stitchedBtn} ${styles.oliveBtn}`} onClick={() => scrollToSection('thuc-don')}>
              Khám Phá Hầm Vang &amp; Thực Đơn
            </button>
          </div>
        </div>
      </section>

      <div className={styles.ginghamTrim} aria-hidden="true" />

      {/* 4. PHẦN GIỚI THIỆU NHÀ HÀNG — SỔ ẢNH POLAROID NGHIÊNG TUSCANY */}
      <section id="gioi-thieu" className={styles.section}>
        <ConceptReveal persona="italian">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 48, alignItems: 'center' }}>
            <div>
              <span style={{ fontFamily: 'var(--f-heading)', fontStyle: 'italic', color: 'var(--c-olive)' }}>
                La Nostra Famiglia · Nhật Ký Gia Tộc Firenze 1986
              </span>
              <h2 className={styles.sectionHeading}>
                Không Vội Vã — Bởi Tình Yêu, Rượu Vang &amp; Bột Chua Đều Cần Thời Gian
              </h2>
              <p style={{ color: 'var(--c-muted)' }}>
                Chúng tôi nhập khẩu trực tiếp cà chua San Marzano trồng trên đất núi lửa Vesuvius, dầu
                ô-liu ép lạnh vụ đầu và tự tay nhào nặn từng sợi Tagliatelle, Ravioli ngay khi thực
                khách gọi món.
              </p>
            </div>
            <div className={styles.polaroidCluster}>
              <div className={styles.polaroidFrame}>
                <img src={IMG.italian.trattoria} alt="Bàn tiệc ánh nến Firenze" />
                <span className={styles.polaroidCaption}>Firenze Salon · Dal 1986</span>
              </div>
              <div className={styles.polaroidFrame}>
                <img src={IMG.italian.pasta2} alt="Pasta cán tay thủ công" />
                <span className={styles.polaroidCaption}>Pasta Fresca Fatta a Mano</span>
              </div>
            </div>
          </div>
        </ConceptReveal>
      </section>

      {/* 5 & 6. MÓN ĂN NỔI BẬT + THỰC ĐƠN 5 CHẶNG CHUẨN Ý */}
      <section id="thuc-don" className={styles.section}>
        <div style={{ textAlign: 'center' }}>
          <span style={{ fontFamily: 'var(--f-heading)', fontStyle: 'italic', color: 'var(--c-terracotta)' }}>
            Il Menu Tradizionale · Kèm Gợi Ý Ghép Đôi Rượu Vang
          </span>
          <h2 className={styles.sectionHeading}>Thực Đơn Bữa Tối Nước Ý</h2>
        </div>

        <div className={styles.ovalTabs}>
          {[
            { id: 'all', label: 'Tất Cả Tuyệt Phẩm' },
            { id: 'primi', label: 'Primi · Pasta Tươi Làm Tay' },
            { id: 'pizza', label: 'Pizza Lò Củi 450°C' },
            { id: 'secondi', label: 'Secondi · Món Hầm Vang' },
            { id: 'dolci', label: 'Dolci · Ngọt Ngào Nước Ý' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              className={`${styles.ovalTab} ${activeCategory === t.id ? styles.ovalTabActive : ''}`}
              onClick={() => setActiveCategory(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <input
            type="search"
            className={styles.parchmentInput}
            style={{ width: 'min(420px, 100%)' }}
            placeholder="Tìm Pasta, Truffle, Burrata, Tiramisu..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className={styles.openMenuBook}>
          {filteredDishes.map((dish) => (
            <article key={dish.id} className={styles.bookEntry}>
              <div className={styles.bookEntryTop}>
                <img src={dish.image} alt={dish.name} className={styles.bookCameoImg} />
                <div>
                  <div className={styles.dottedPriceRow}>
                    <h3 style={{ fontFamily: 'var(--f-heading)', fontSize: 19.5, margin: 0 }}>
                      {dish.name}
                    </h3>
                    <span className={styles.bookDots} aria-hidden="true" />
                    <strong style={{ fontFamily: 'var(--f-heading)', fontSize: 19, color: 'var(--c-terracotta)' }}>
                      {formatVnd(dish.price)}
                    </strong>
                  </div>
                  <p style={{ margin: '4px 0 0', fontSize: 14.5, color: 'var(--c-muted)' }}>
                    {dish.description}
                  </p>
                </div>
              </div>

              <div className={styles.bookEntryActions}>
                {dish.winePairing ? (
                  <button
                    type="button"
                    className={styles.winePairChip}
                    onClick={() => {
                      cart.addItem({
                        dishId: dish.id,
                        name: dish.name,
                        unitPrice: dish.price,
                        extraFee: dish.winePairing!.price,
                        optionSummary: `Ghép đôi ly ${dish.winePairing!.name}`,
                        image: dish.image,
                      });
                      cart.setIsOpen(true);
                    }}
                  >
                    <Wine size={13} style={{ verticalAlign: 'middle', marginRight: 5 }} />
                    Rót kèm: <strong>{dish.winePairing.name}</strong> (+{formatVnd(dish.winePairing.price)})
                  </button>
                ) : (
                  <span />
                )}

                <button
                  type="button"
                  className={styles.stitchedBtn}
                  style={{ height: 36, padding: '0 18px', fontSize: 13.5 }}
                  onClick={() => {
                    cart.addItem({
                      dishId: dish.id,
                      name: dish.name,
                      unitPrice: dish.price,
                      optionSummary: 'Khẩu phần chuẩn Ý',
                      image: dish.image,
                    });
                    cart.setIsOpen(true);
                  }}
                >
                  + Ghi Phiếu Bàn
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 7. KHU VỰC ƯU ĐÃI APERITIVO */}
      <section id="uu-dai" className={styles.section}>
        <div className={styles.aperitivoCard}>
          <div>
            <span style={{ fontFamily: 'var(--f-heading)', fontStyle: 'italic', color: '#f3d5b5' }}>
              L&apos;Ora dell&apos;Aperitivo · 17:00 – 19:00 Hàng Ngày
            </span>
            <h2 className={styles.sectionHeading} style={{ color: '#f7f1e5' }}>
              Thưởng Thức Hoàng Hôn Kiểu Ý: Tặng Khay Bruschetta &amp; Ô-liu Cho Mọi Bàn Mở Vang!
            </h2>
            <p style={{ color: '#efe5d4', margin: '0 0 22px' }}>
              Dành cho các cặp đôi đặt bàn trước khung giờ hoàng hôn: Miễn phí trang trí hoa hồng cổ
              điển và bánh Tiramisu viết chữ kỷ niệm.
            </p>
            <button
                type="button"
                className={styles.stitchedBtn}
                style={{ background: '#f7f1e5', color: '#5e1924' }}
               onClick={() => scrollToSection('dat-ban')}>
                Đặt Bàn Khung Giờ Lãng Mạn
              </button>
          </div>
          <img
            src={IMG.italian.tiramisu}
            alt="Tiramisu & Vang Ý"
            style={{ width: '100%', borderRadius: 18, aspectRatio: '4/3', objectFit: 'cover' }}
          />
        </div>
      </section>

      {/* 8. THẺ TREO CỔ CHAI VANG & 9. SƠ ĐỒ 6 BÀN NẾN QUANH LÒ CỦI */}
      <section id="dat-ban" className={styles.section}>
        <div style={{ textAlign: 'center', marginBottom: 26 }}>
          <span style={{ fontFamily: 'var(--f-heading)', fontStyle: 'italic', color: 'var(--c-wine)' }}>
            Le Voci degli Ospiti · Thẻ Lưu Bút Treo Hầm Rượu Chianti
          </span>
          <h2 className={styles.sectionHeading}>Những Đêm Hẹn Hò Đáng Nhớ</h2>
          <div className={styles.wineNeckTagsGrid}>
            {[
              {
                couple: 'Lan Anh & Đức Minh · Kỷ niệm 3 năm',
                text: '“Đầu bếp đẩy xe phô mai Parmigiano ra tận bàn trộn mì Truffle thơm ngất ngây. Sách thực đơn giấy da cực kỳ lãng mạn!”',
              },
              {
                couple: 'Marco Bellini · Thực khách từ Firenze',
                text: '“Đế Pizza ủ 72 giờ dai nhẹ thơm khói gỗ sồi và món Carbonara dùng đúng má heo Guanciale chuẩn vị nhà tôi ở Ý.”',
              },
              {
                couple: 'Gia đình chị Hồng Nhung · Thảo Điền',
                text: '“Ngồi bàn Tavolo #01 ngay cạnh lò củi gạch ấm sực, bọn trẻ mê mẩn nhìn đầu bếp xoay bánh Pizza bay lên không trung.”',
              },
            ].map((rv, i) => (
              <article key={i} className={styles.wineNeckTag}>
                <p style={{ fontFamily: 'var(--f-heading)', fontStyle: 'italic', margin: '0 0 12px', fontSize: 15.5 }}>
                  {rv.text}
                </p>
                <strong style={{ fontSize: 13.5, color: 'var(--c-terracotta)' }}>— {rv.couple}</strong>
              </article>
            ))}
          </div>
        </div>

        <div className={styles.courtyardFloorplan} style={{ marginTop: 42 }}>
          <div style={{ textAlign: 'center' }}>
            <span style={{ fontFamily: 'var(--f-heading)', fontStyle: 'italic', color: 'var(--c-terracotta)' }}>
              La Mappa del Cortile · Chạm Để Chọn Đúng Chiếc Bàn Nến Của Bạn
            </span>
            <h2 className={styles.sectionHeading} style={{ margin: '4px 0 8px' }}>
              Sơ Đồ 6 Bàn Nến Quanh Lò Củi Gạch Đỏ 450°C
            </h2>
          </div>

          <div className={styles.tavoloMapGrid}>
            {[
              { name: 'Tavolo #01 · Cạnh Lò Củi Gạch Đỏ 450°C', note: '2–4 khách · Ngắm nướng bánh' },
              { name: 'Tavolo #02 · Dưới Vòm Hoa Giấy Tuscany', note: '2 khách · Góc cầu hôn riêng tư' },
              { name: 'Tavolo #03 · Sát Tủ Rượu Vang Chianti', note: '2–4 khách · Ánh nến ấm áp' },
              { name: 'Tavolo #04 · Ban Công Nhìn Vườn Ô-liu', note: '4–6 khách · Gió trời thoáng mát' },
              { name: 'Tavolo #05 · Bàn Gỗ Dài Gia Đình Nonna', note: '6–12 khách · Đại tiệc sum vầy' },
              { name: 'Tavolo #06 · Góc Đàn Violin Tối Thứ Sáu', note: '2 khách · Lãng mạn cổ điển' },
            ].map((tb) => {
              const active = resv.form.seatingZone === tb.name;
              return (
                <button
                  key={tb.name}
                  type="button"
                  className={`${styles.tavoloCircleBtn} ${active ? styles.tavoloCircleBtnActive : ''}`}
                  onClick={() => resv.updateField('seatingZone', tb.name)}
                >
                  <div style={{ fontWeight: 700, fontSize: 15.5 }}>
                    {active ? '🕯️ ' : '◯ '}
                    {tb.name}
                  </div>
                  <small style={{ opacity: 0.85, fontSize: 12.5 }}>{tb.note}</small>
                </button>
              );
            })}
          </div>

          {resv.confirmed ? (
            <div style={{ textAlign: 'center', padding: 22, background: '#fbf8f1', borderRadius: 16 }}>
              <strong style={{ color: 'var(--c-olive)', fontSize: 18 }}>
                🕯️ Grazie! Đã thắp nến giữ bàn · {resv.confirmed.bookingCode}
              </strong>
              <p>
                Hẹn đón <strong>{resv.confirmed.guestName}</strong> lúc {resv.confirmed.timeSlot} ({resv.confirmed.date}) tại{' '}
                <em>{resv.confirmed.seatingZone}</em>.
              </p>
              <button type="button" className={styles.stitchedBtn} onClick={resv.resetConfirmation}>
                Chọn thêm lịch hẹn
              </button>
            </div>
          ) : (
            <form onSubmit={resv.submitReservation}>
              <div className={styles.parchmentLedgerBar}>
                <input
                  className={styles.parchmentInput}
                  placeholder="Quý danh người đặt bàn..."
                  value={resv.form.guestName}
                  onChange={(e) => resv.updateField('guestName', e.target.value)}
                />
                <input
                  className={styles.parchmentInput}
                  placeholder="Số điện thoại (09...)"
                  value={resv.form.phone}
                  onChange={(e) => resv.updateField('phone', e.target.value)}
                />
                <input
                  type="date"
                  className={styles.parchmentInput}
                  value={resv.form.date}
                  onChange={(e) => resv.updateField('date', e.target.value)}
                />
                <select
                  className={styles.parchmentInput}
                  value={resv.form.timeSlot}
                  onChange={(e) => resv.updateField('timeSlot', e.target.value)}
                >
                  <option value="12:00">12:00 — Pranzo Trưa Ý</option>
                  <option value="18:00">18:00 — Hoàng Hôn Aperitivo</option>
                  <option value="20:00">20:00 — Đêm Violin &amp; Ánh Nến</option>
                </select>
                <button type="submit" className={styles.stitchedBtn}>
                  🕯️ Ghi Sổ Đặt Bàn
                </button>
              </div>
              {resv.error && <div style={{ color: '#B02E26', fontSize: 14, marginTop: 10 }}>{resv.error}</div>}
            </form>
          )}
        </div>
      </section>

      {/* Giỏ Bàn Ăn Trattoria */}
      {cart.isOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 160,
            background: 'rgba(43,30,26,0.55)',
            display: 'flex',
            justifyContent: 'flex-end',
          }}
          onClick={() => cart.setIsOpen(false)}
        >
          <aside
            style={{
              width: 'min(420px, 100vw)',
              background: '#F7F1E5',
              padding: 32,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              overflowY: 'auto',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong style={{ fontFamily: 'var(--f-heading)', fontSize: 22 }}>
                  Giỏ Bàn Ăn Trattoria
                </strong>
                <button type="button" className={styles.ovalTab} onClick={() => cart.setIsOpen(false)}>
                  Đóng
                </button>
              </div>
              {cart.items.length === 0 ? (
                <p style={{ color: 'var(--c-muted)' }}>Chưa có món Pasta hay ly vang nào được chọn.</p>
              ) : (
                cart.items.map((item) => (
                  <div key={item.key} style={{ padding: '14px 0', borderBottom: '1px solid #dfd2bc' }}>
                    <div style={{ fontFamily: 'var(--f-heading)', fontWeight: 600 }}>{item.name}</div>
                    <div style={{ fontSize: 13.5, color: 'var(--c-wine)' }}>
                      {item.optionSummary} × {item.quantity}
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6 }}>
                      <strong>{formatVnd((item.unitPrice + (item.extraFee ?? 0)) * item.quantity)}</strong>
                      <div>
                        <button type="button" onClick={() => cart.updateQuantity(item.key, -1)}>
                          -
                        </button>{' '}
                        <button type="button" onClick={() => cart.updateQuantity(item.key, 1)}>
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
            {cart.items.length > 0 && (
              <div style={{ borderTop: '1px solid #cbbba2', paddingTop: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14 }}>
                  <span>Tổng cộng:</span>
                  <strong style={{ fontSize: 20, color: 'var(--c-terracotta)' }}>
                    {formatVnd(cart.totalAmount)}
                  </strong>
                </div>
                <button type="button" className={styles.stitchedBtn} style={{ width: '100%' }} onClick={() => { cart.setIsOpen(false); scrollToSection('dat-ban'); }}>
                    Chuẩn Bị Trước Cho Bàn Của Tôi
                  </button>
              </div>
            )}
          </aside>
        </div>
      )}

      {/* 10. FOOTER HẦM RƯỢU TUSCANY 3 CỘT */}
      <footer className={styles.espressoFooter}>
        <div className={styles.cellarFooterGrid}>
          <div>
            <strong style={{ fontFamily: 'var(--f-heading)', fontSize: 20, color: '#f3d5b5' }}>
              FORNO A LEGNA 450°C
            </strong>
            <p style={{ fontSize: 14, margin: '8px 0 0', opacity: 0.85 }}>
              Bột chua Lievito Madre ủ chậm 72 giờ
              <br />
              Nướng củi sồi trắng trong 90 giây
            </p>
          </div>
          <div>
            <strong style={{ fontFamily: 'var(--f-heading)', fontSize: 22 }}>
              CASA FIORENTINA
            </strong>
            <p style={{ fontFamily: 'var(--f-heading)', fontStyle: 'italic', color: '#d8c5b0', margin: '6px 0' }}>
              “Buon Appetito &amp; Arrivederci!”
            </p>
            <span style={{ fontSize: 13.5, opacity: 0.85 }}>26 Thảo Điền, TP. Thủ Đức, TP.HCM</span>
          </div>
          <div>
            <strong style={{ fontFamily: 'var(--f-heading)', fontSize: 20, color: '#f3d5b5' }}>
              ORARI DI APERTURA
            </strong>
            <p style={{ fontSize: 14, margin: '8px 0 0', opacity: 0.85 }}>
              Pranzo: 11:00–14:30 · Cena: 17:00–22:30
              <br />
              Sommelier Desk: 028 3744 6688
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};
