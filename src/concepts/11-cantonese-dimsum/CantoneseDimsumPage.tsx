import React, { useState } from 'react';
import { Flame } from 'lucide-react';
import { DemoNavigatorBar } from '../../components/shared/DemoNavigatorBar';
import {
  ConceptReveal,
  ScrollProgressRibbon,
} from '../../components/shared/ConceptSignatureFx';
import {
  DottedWavesCanvas,
  ElasticSticker,
  LetterSwap3D,
  RibbonCursorTrail,
  TactileKeycaps,
} from '../../components/shared/ReactBitsProFx';
import { IMG } from '../../data/conceptsCatalog';
import { DishItem } from '../../types/concept';
import { formatVnd, scrollToSection, useDocumentTheme } from '../../hooks/useDocumentTheme';
import { useMenuFilter } from '../../hooks/useMenuFilter';
import { useCartEngine } from '../../hooks/useCartEngine';
import { useReservationEngine } from '../../hooks/useReservationEngine';
import styles from './CantoneseDimsumPage.module.css';

const MEXICAN_DISHES: DishItem[] = [
  {
    id: 'mex-1',
    name: 'Bộ 3 Tacos Bò Nướng Birria Chấm Súp Ớt Khói Phô Mai',
    category: 'tacos',
    salsaHeat: '🌶️ Best-seller Guadalajara',
    price: 175000,
    description: 'Vỏ bánh bắp vàng cán tay nhúng dầu ớt Guajillo, nhân bò hầm 8 giờ và ngò rí chanh tươi.',
    image: IMG.mexican.tacos,
    featured: true,
  },
  {
    id: 'mex-2',
    name: 'Chảo Gang Fajitas Tôm Sú & Thăn Bò Đốt Rượu Tequila',
    category: 'grill',
    salsaHeat: '🔥 Đốt lửa rượu xèo xèo tại bàn',
    price: 340000,
    description: 'Ớt chuông ba màu, hành tây ngọt, kem chua Sour Cream và 6 bánh Tortilla lúa mì nóng.',
    image: IMG.mexican.fajita,
    featured: true,
  },
  {
    id: 'mex-3',
    name: 'Núi Nachos Phủ Sốt Phô Mai Cheddar & Bơ Guacamole Tươi',
    category: 'antojitos',
    salsaHeat: '🥑 Giã cối đá núi lửa Molcajete',
    price: 165000,
    description: 'Bắp chiên giòn ngập sốt Jalapeño, đậu đen hầm Mexico, cà chua Pico de Gallo.',
    image: IMG.mexican.nachos,
    featured: true,
  },
  {
    id: 'mex-4',
    name: 'Ly Margarita Xoài Ớt Muối Tajín & Đá Tuyết Chanh Agave',
    category: 'cantina',
    salsaHeat: '🍹 Vành muối ớt chanh Mexico',
    price: 145000,
    description: '100% Blue Agave Reposado lắc cùng xoài chín cây và vành muối ớt Tajín chua cay bùng nổ.',
    image: IMG.mexican.margarita,
  },
];

const SALSA_LEVELS = [
  {
    id: 'verde',
    name: '🥑 Aguacate Verde',
    shu: '1.500 SHU · Thơm Mát Không Cay',
    pct: '22%',
    color: 'linear-gradient(90deg, #22c55e, #84cc16)',
    note: 'Bơ sáp nghiền ngò rí và cà chua xanh Tomatillo chua thanh dễ ăn cho cả trẻ nhỏ.',
  },
  {
    id: 'chipotle',
    name: '🌶️ Chipotle Hun Khói',
    shu: '25.000 SHU · Cay Ấm Đậm Đà',
    pct: '52%',
    color: 'linear-gradient(90deg, #eab308, #f97316)',
    note: 'Ớt Jalapeño chín đỏ hun khói gỗ Hồ Đào thơm nồng quyện tỏi nướng.',
  },
  {
    id: 'habanero',
    name: '🔥 Habanero Xoài Chín',
    shu: '250.000 SHU · Cay Bốc Lửa Ngọt Hậu',
    pct: '78%',
    color: 'linear-gradient(90deg, #f97316, #ef4444)',
    note: 'Vị ngọt xoài chín đánh lừa đầu lưỡi trước khi cơn sóng cay nồng Habanero ập tới!',
  },
  {
    id: 'diablo',
    name: '💀 El Diablo Ghost Pepper',
    shu: '1.000.000 SHU · Thử Thách Siêu Cay!',
    pct: '100%',
    color: 'linear-gradient(90deg, #ef4444, #991b1b, #db2777)',
    note: 'Ăn hết 3 chiếc Tacos sốt El Diablo tặng ngay 01 Ly Margarita Đá Tuyết giải nhiệt miễn phí!',
  },
];

const FLAG_COLORS = [
  '#ff6b00',
  '#16a34a',
  '#db2777',
  '#eab308',
  '#06b6d4',
  '#ef4444',
  '#8b5cf6',
  '#22c55e',
  '#f97316',
];

export const CantoneseDimsumPage: React.FC = () => {
  useDocumentTheme('EL SOL AZTECA — Mexican Street Taquería & Fiesta Cantina', '#fef6e4');
  const { activeCategory, setActiveCategory, searchQuery, setSearchQuery, filteredDishes } =
    useMenuFilter(MEXICAN_DISHES);
  const cart = useCartEngine('mexican');
  const resv = useReservationEngine('mexican', 'Bàn Sát Sân Khấu Nhạc Mariachi');
  const [salsaIdx, setSalsaIdx] = useState(1);
  const [orderPhone, setOrderPhone] = useState('');

  const activeSalsa = SALSA_LEVELS[salsaIdx];

  const getDishQty = (dishId: string) =>
    cart.items.filter((it) => it.dishId === dishId).reduce((s, it) => s + it.quantity, 0);

  const adjustDishInline = (dish: DishItem, delta: number) => {
    if (delta > 0) {
      cart.addItem({
        dishId: dish.id,
        name: dish.name,
        unitPrice: dish.price,
        optionSummary: `Sốt: ${activeSalsa.name}`,
        image: dish.image,
      });
    } else {
      const existing = cart.items.find((it) => it.dishId === dish.id);
      if (existing) {
        cart.updateQuantity(existing.key, -1);
      }
    }
  };

  return (
    <div className={styles.root}>
      <ScrollProgressRibbon gradient="linear-gradient(90deg, #1d4ed8, #ff6b00, #16a34a, #db2777)" />
      <RibbonCursorTrail variant="stardust" primaryColor="#ff6b00" secondaryColor="#db2777" />
      <DemoNavigatorBar currentSlug="11-mexican-fiesta" positionOverride="bottom-left" />

      {/* 1. MÁI TRẦN CỜ GIẤY PAPEL PICADO & BẢNG GỖ NGHIÊNG QUÁN ĐƯỜNG PHỐ (KHÔNG NAVBAR CÔNG SỞ!) */}
      <header id="top" className={styles.fiestaRoofStage}>
        <div className={styles.papelPicadoGarland} aria-hidden="true">
          {FLAG_COLORS.map((hex, i) => (
            <div
              key={i}
              className={styles.papelFlag}
              style={
                {
                  background: hex,
                  '--fl-dur': `${2.1 + (i % 3) * 0.45}s`,
                  '--fl-dly': `${i * 0.22}s`,
                } as React.CSSProperties
              }
            >
              ☀
            </div>
          ))}
        </div>

        <a href="#top" className={styles.woodenCantinaSign}>
          <span className={styles.signTitle}>🌮 EL SOL AZTECA 🌵</span>
          <span className={styles.signSub}>Taquería Callejera &amp; Mezcalería · Thảo Điền</span>
        </a>

        <nav className={styles.streetBadgeNav} aria-label="Điều hướng El Sol Azteca">
          <a href="#nhiet-ke" className={styles.streetStickerLink}>
            🌶️ Nhiệt Kế 1.000.000 SHU
          </a>
          <a href="#bang-phan" className={styles.streetStickerLink}>
            🌽 Bảng Phấn Xe Tacos
          </a>
          <a href="#tieng-reo" className={styles.streetStickerLink}>
            🎸 Tiếng Reo Đêm Fiesta
          </a>
          <a href="#ve-hoi" className={styles.streetStickerLink}>
            🎟️ Lấy Vé Vào Hội Mariachi
          </a>
        </nav>

        {/* XE TACOS NỔI GÓC DƯỚI PHẢI (DESKTOP) / NEO GỌN TRONG MÁI QUÁN (MOBILE) */}
        <button
          type="button"
          className={styles.floatingTacoTruckDock}
          onClick={() => cart.setIsOpen(true)}
        >
          <span>{`🌮 Xe Tacos (${cart.totalCount})`}</span>
          <span>· {formatVnd(cart.totalAmount)}</span>
        </button>
      </header>

      {/* 2. HERO & NHIỆT KẾ THỦY NGÂN ỚT SCOVILLE RUNG NÓNG */}
      <section id="nhiet-ke" className={styles.cantinaHero} style={{ position: 'relative', overflow: 'hidden' }}>
        <DottedWavesCanvas
          pattern="honeycomb"
          shape="diamond"
          colors={['#ff6b00', '#1d4ed8']}
          opacity={0.25}
          spacing={30}
        />
        <div style={{ position: 'relative', zIndex: 1, minWidth: 0 }}>
          <div style={{ marginBottom: 10 }}>
            <ElasticSticker
              label="🎉 ¡VIVA LA FIESTA! BÁNH BẮP CÁN TAY NƯỚNG MỚI TỪNG PHÚT"
              bg="linear-gradient(135deg, #16a34a, #15803d)"
              onClick={() => scrollToSection('bang-phan')}
            />
          </div>
          <h1 className={styles.heroTitle}>
            <LetterSwap3D
              text="Tacos Bò Birria Phô Mai Kéo Sợi & Thử Thách Sốt Ớt Bốc Lửa!"
              accentColor="#ff6b00"
            />
          </h1>
          <p style={{ fontSize: 15.5, color: 'var(--c-muted)', margin: '0 0 14px' }}>
            Chọn cấp độ sốt Salsa bên phải trước khi gọi món trên Bảng Phấn Đen — kéo lên nấc{' '}
            <strong>El Diablo 1.000.000 SHU</strong> để thấy cột thủy ngân rung nóng!
          </p>
          <div style={{ marginBottom: 16 }}>
            <TactileKeycaps
              activeId={String(salsaIdx)}
              accentColor="#ff6b00"
              accentDarkColor="#c2410c"
              keys={SALSA_LEVELS.map((lv, i) => ({
                id: String(i),
                keyLegend: String(i + 1),
                label: lv.id === 'diablo' ? '💀 El Diablo' : lv.name,
              }))}
              onTrigger={(id) => setSalsaIdx(Number(id))}
            />
          </div>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <button
              type="button"
              className={styles.fiestaBtn}
              onClick={() => scrollToSection('bang-phan')}
            >
              🌮 Ra Bảng Phấn Gọi Tacos
            </button>
            <button
              type="button"
              className={`${styles.fiestaBtn} ${styles.cactusBtn}`}
              onClick={() => scrollToSection('ve-hoi')}
            >
              🎟️ Lấy Vé Đêm Nhạc Mariachi
            </button>
          </div>
        </div>

        <div
          key={salsaIdx}
          className={`${styles.scovilleMeterCard} ${salsaIdx === 3 ? styles.diabloShake : ''}`}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <strong style={{ fontFamily: 'var(--f-heading)', fontSize: 21, color: 'var(--c-cobalt)' }}>
              <Flame
                size={20}
                style={{ verticalAlign: 'middle', color: '#ef4444', marginRight: 4 }}
              />
              Nhiệt Kế Ớt Scoville
            </strong>
            <span style={{ fontWeight: 800, fontSize: 12.5, color: '#dc2626' }}>
              {activeSalsa.shu}
            </span>
          </div>

          <div className={styles.thermometerTrack}>
            <div
              className={styles.thermometerMercury}
              style={{ width: activeSalsa.pct, background: activeSalsa.color }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 12 }}>
            {SALSA_LEVELS.map((lv, idx) => (
              <button
                key={lv.id}
                type="button"
                className={styles.fiestaBtn}
                style={{
                  height: 38,
                  fontSize: 13,
                  background: salsaIdx === idx ? '#dc2626' : '#fffbeb',
                  color: salsaIdx === idx ? '#fff' : '#1e1b18',
                }}
                onClick={() => setSalsaIdx(idx)}
              >
                {lv.name}
              </button>
            ))}
          </div>

          <p
            style={{
              margin: 0,
              fontSize: 13.5,
              fontWeight: 600,
              color: salsaIdx === 3 ? '#dc2626' : 'var(--c-muted)',
            }}
          >
            {activeSalsa.note}
          </p>
        </div>
      </section>

      <div className={styles.talaveraStrip} aria-hidden="true" />

      {/* 3. BẢNG PHẤN ĐEN XE TACOS ĐƯỜNG PHỐ CÓ NÚT [ - N + ] TRỰC TIẾP! */}
      <section id="bang-phan" className={styles.section}>
        <ConceptReveal persona="street">
          <div className={styles.chalkboardFrame}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16 }}>
              <div>
                <span style={{ color: '#4ade80', fontWeight: 800, fontSize: 12.5 }}>
                  🖍️ PIZARRÓN DE LA CALLE · BẤM [+] ĐỂ XẾP CHỒNG TACOS LÊN KHAY NGAY!
                </span>
                <h2 className={styles.sectionHeading} style={{ color: '#fde047', margin: '4px 0 0' }}>
                  Bảng Phấn Thực Đơn Quầy Xe Tacos &amp; Margarita
                </h2>
              </div>

              <input
                type="search"
                className={styles.cantinaInput}
                style={{ width: 250, height: 40 }}
                placeholder="Tìm Birria, Fajitas, Margarita..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 16 }}>
              {[
                { id: 'all', label: '🌮 Tất Cả Bảng Phấn' },
                { id: 'tacos', label: '🌽 Tacos Bắp Cán Tay' },
                { id: 'grill', label: '🔥 Chảo Gang Fajitas' },
                { id: 'antojitos', label: '🥑 Nachos & Guac' },
                { id: 'cantina', label: '🍹 Margarita Tajín' },
              ].map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={styles.fiestaBtn}
                  style={{
                    height: 36,
                    fontSize: 13,
                    background: activeCategory === c.id ? '#ff6b00' : '#334155',
                    color: '#fff',
                  }}
                  onClick={() => setActiveCategory(c.id)}
                >
                  {c.label}
                </button>
              ))}
            </div>

            <div className={styles.chalkMenuGrid}>
              {filteredDishes.map((dish) => {
                const qty = getDishQty(dish.id);
                return (
                  <article key={dish.id} className={styles.chalkRowCard}>
                    <img src={dish.image} alt={dish.name} />

                    <div>
                      <span style={{ fontSize: 11.5, color: '#4ade80', fontWeight: 700 }}>
                        {dish.salsaHeat} · Sốt {activeSalsa.name}
                      </span>
                      <h3 style={{ fontFamily: 'var(--f-heading)', fontSize: 19.5, margin: '2px 0 6px', color: '#fff', lineHeight: 1.25 }}>
                        {dish.name}
                      </h3>
                      <p style={{ margin: '0 0 10px', fontSize: 13.2, color: '#cbd5e1' }}>
                        {dish.description}
                      </p>

                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                        <strong style={{ fontFamily: 'var(--f-display)', fontSize: 19, color: '#fde047' }}>
                          {formatVnd(dish.price)}
                        </strong>

                        <div className={styles.inlineStepper}>
                          <button
                            type="button"
                            className={styles.stepCircleBtn}
                            style={{ background: qty > 0 ? '#dc2626' : '#475569' }}
                            onClick={() => adjustDishInline(dish, -1)}
                            aria-label="Giảm số lượng"
                          >
                            −
                          </button>
                          <span style={{ minWidth: 22, textAlign: 'center', fontWeight: 800, color: '#fde047' }}>
                            {qty}
                          </span>
                          <button
                            type="button"
                            className={styles.stepCircleBtn}
                            onClick={() => adjustDishInline(dish, 1)}
                            aria-label="Tăng số lượng"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </ConceptReveal>
      </section>

      {/* 4. BÓNG THOẠI TRUYỆN TRANH FIESTA (THAY CHO CỘT REVIEW TRÁI CŨ!) */}
      <section id="tieng-reo" className={styles.section}>
        <div style={{ textAlign: 'center' }}>
          <span style={{ fontWeight: 800, fontSize: 13, color: 'var(--c-marigold)' }}>
            🎺 TIẾNG REO HÒ GIỮA ĐÊM NHẠC MARIACHI
          </span>
          <h2 className={styles.sectionHeading}>Hội Bạn Thảo Điền Nói Gì Về El Sol Azteca?</h2>
        </div>

        <div className={styles.comicBubblesGrid}>
          {[
            {
              burst: '¡QUÉ DELICIOSO!',
              quote:
                '“Tacos bò Birria nhúng bát súp ớt khói béo ngậy kéo phô mai dài cả gang tay, ăn 6 cái chưa muốn dừng!”',
              who: 'Carlos & Minh Anh · Thảo Điền',
            },
            {
              burst: '¡1.000.000 SHU!',
              quote:
                '“Cả công ty thi ăn sốt ớt ma El Diablo cười chảy nước mắt, được tặng ngay ly Margarita xoài muối ớt Tajín mát lạnh!”',
              who: 'Team Creative Studio Quận 1',
            },
            {
              burst: '¡VIVA MARIACHI!',
              quote:
                '“Tối Thứ Ba ban nhạc đội mũ Sombrero đánh đàn Guitar sát bàn vui bùng nổ, tặng kèm cả cối đá bơ Guacamole giã tươi!”',
              who: 'Hội Expats & Bạn Trẻ Sài Gòn',
            },
          ].map((b, i) => (
            <article key={i} className={styles.speechBubbleCard}>
              <span className={styles.comicBurstTag}>{b.burst}</span>
              <p style={{ margin: '0 0 10px', fontSize: 14.5 }}>{b.quote}</p>
              <strong style={{ fontSize: 13, color: 'var(--c-cobalt)' }}>🌮 {b.who}</strong>
            </article>
          ))}
        </div>
      </section>

      {/* 5. TẤM VÉ LỄ HỘI MARIACHI ĐỤC LỖ 2 ĐẦU (THAY HẲN KHUNG FORM BÊN PHẢI Ở ẢNH 2!) */}
      <section id="ve-hoi" className={styles.section}>
        <div className={styles.festivalTicket}>
          {/* Thân Vé Chính */}
          <div>
            <span style={{ fontFamily: 'var(--f-display)', fontSize: 13, background: '#1e1b18', color: '#fde047', padding: '4px 12px', borderRadius: 8 }}>
              🎟️ BOLETO DE FIESTA · ADMIT ALL AMIGOS
            </span>
            <h2 style={{ fontFamily: 'var(--f-heading)', fontSize: 30, fontWeight: 800, margin: '10px 0 4px', color: '#1e1b18' }}>
              Vé Giữ Bàn Đêm Hội Tacos &amp; Mariachi Live
            </h2>
            <p style={{ margin: '0 0 12px', fontWeight: 600, fontSize: 14 }}>
              Đi nhóm từ 4 khách được tặng miễn phí <strong>01 Thố Cối Đá Guacamole Giã Tươi Tại Bàn</strong>!
            </p>

            {resv.confirmed ? (
              <div style={{ padding: 18, background: '#dcfce7', borderRadius: 16, border: '3px solid #1e1b18' }}>
                <strong>🎉 ¡ARRIBA! MÃ VÉ FIESTA CỦA BẠN: {resv.confirmed.bookingCode}</strong>
                <p style={{ margin: '6px 0 10px' }}>
                  Đón hội bạn của <strong>{resv.confirmed.guestName}</strong> lúc {resv.confirmed.timeSlot} ({resv.confirmed.date})!
                </p>
                <button type="button" className={styles.fiestaBtn} onClick={resv.resetConfirmation}>
                  Lấy thêm vé mới
                </button>
              </div>
            ) : (
              <form id="fiesta-ticket-form" onSubmit={resv.submitReservation}>
                <div className={styles.ticketInputsGrid}>
                  <input
                    className={styles.cantinaInput}
                    placeholder="Tên trưởng nhóm Amigo..."
                    value={resv.form.guestName}
                    onChange={(e) => resv.updateField('guestName', e.target.value)}
                  />
                  <input
                    className={styles.cantinaInput}
                    placeholder="Số điện thoại nhận vé (09...)"
                    value={resv.form.phone}
                    onChange={(e) => resv.updateField('phone', e.target.value)}
                  />
                  <input
                    type="date"
                    className={styles.cantinaInput}
                    value={resv.form.date}
                    onChange={(e) => resv.updateField('date', e.target.value)}
                  />
                  <select
                    className={styles.cantinaInput}
                    value={resv.form.timeSlot}
                    onChange={(e) => resv.updateField('timeSlot', e.target.value)}
                  >
                    <option value="18:00">18:00 — Sunset Margarita 2-for-1</option>
                    <option value="19:30">19:30 — Live Mariachi Band</option>
                    <option value="21:30">21:30 — Fiesta Đêm Khuya</option>
                  </select>
                </div>
                {resv.error && (
                  <div style={{ color: '#991b1b', fontWeight: 800, fontSize: 13, marginTop: 8 }}>
                    {resv.error}
                  </div>
                )}
              </form>
            )}
          </div>

          <div className={styles.ticketPerforation} aria-hidden="true" />

          {/* Cuống Vé Phải */}
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--f-display)', fontSize: 22 }}>VIP CANTINA</div>
            <div style={{ fontSize: 13, fontWeight: 700, margin: '6px 0 14px' }}>
              🎸 Nhạc sống 19:30 · 🥑 Tặng Guacamole nhóm 4+
            </div>
            {!resv.confirmed && (
              <button
                type="submit"
                form="fiesta-ticket-form"
                className={styles.fiestaBtn}
                style={{ background: '#1d4ed8', width: '100%', height: 48, fontSize: 16 }}
              >
                🎟️ Bấm Đục Vé Giữ Bàn!
              </button>
            )}
          </div>
        </div>
      </section>

      {/* 6. TƯỜNG GẠCH BÔNG TALAVERA 3 CỘT FOOTER */}
      <footer className={styles.cantinaFooter}>
        <div className={styles.footerCols}>
          <div>
            <strong style={{ fontFamily: 'var(--f-display)', color: '#fde047', fontSize: 18 }}>
              🌮 EL SOL AZTECA CANTINA
            </strong>
            <p style={{ fontSize: 13.5, margin: '8px 0 0' }}>
              32 Xuân Thủy, Thảo Điền, TP. Thủ Đức
              <br />
              Mở cửa xuyên đêm: 11:30 – 01:00 sáng
            </p>
          </div>
          <div>
            <strong style={{ fontFamily: 'var(--f-display)', color: '#4ade80', fontSize: 18 }}>
              🎺 LỊCH HỘI MARIACHI
            </strong>
            <p style={{ fontSize: 13.5, margin: '8px 0 0' }}>
              Taco Tuesday &amp; Thứ Sáu – Chủ Nhật: 19:30
              <br />
              Happy Hour Margarita Mua 1 Tặng 1: 17:00–19:00
            </p>
          </div>
          <div>
            <strong style={{ fontFamily: 'var(--f-display)', color: '#fb923c', fontSize: 18 }}>
              🌵 BẾP BẮP NGUYÊN BẢN
            </strong>
            <p style={{ fontSize: 13.5, margin: '8px 0 0' }}>
              100% Bột bắp Nixtamal cán tay nóng tại quầy
              <br />
              Hotline giao Fiesta nóng: 028 3620 5599
            </p>
          </div>
        </div>
      </footer>

      {cart.isOpen && (
        <div className={styles.drawerBackdrop} onClick={() => cart.setIsOpen(false)}>
          <aside className={styles.drawerPanel} onClick={(e) => e.stopPropagation()}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '2.5px solid var(--c-ink)', paddingBottom: 12 }}>
                <strong style={{ fontFamily: 'var(--f-heading)', fontSize: 22, color: 'var(--c-cobalt)' }}>
                  🌮 Khay Xe Tacos Của Bạn
                </strong>
                <button
                  type="button"
                  onClick={() => cart.setIsOpen(false)}
                  style={{ background: 'none', border: 'none', fontSize: 18, cursor: 'pointer' }}
                >
                  ✕
                </button>
              </div>
              {cart.lastOrderCode ? (
                <p style={{ color: '#16a34a', fontWeight: 700, marginTop: 16 }}>
                  ¡Gracias! Bếp Mexico đang nướng bánh bắp: {cart.lastOrderCode}
                </p>
              ) : cart.items.length === 0 ? (
                <p style={{ color: 'var(--c-muted)', marginTop: 18 }}>
                  Chưa có chiếc Tacos nào trên xe. Bấm [+] trên Bảng Phấn nhé!
                </p>
              ) : (
                cart.items.map((it) => (
                  <div
                    key={it.key}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      padding: '12px 0',
                      borderBottom: '1px dashed #cbd5e1',
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 700 }}>{it.name}</div>
                      <small style={{ color: 'var(--c-marigold)', fontWeight: 700 }}>
                        {it.optionSummary} · {formatVnd(it.unitPrice)} × {it.quantity}
                      </small>
                    </div>
                    <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                      <button type="button" onClick={() => cart.updateQuantity(it.key, -1)}>
                        -
                      </button>
                      <button type="button" onClick={() => cart.updateQuantity(it.key, 1)}>
                        +
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
            {cart.items.length > 0 && (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, marginBottom: 10 }}>
                  <span>Tổng khay Fiesta:</span>
                  <span>{formatVnd(cart.totalAmount)}</span>
                </div>
                <input
                  className={styles.cantinaInput}
                  style={{ width: '100%', marginBottom: 10 }}
                  placeholder="Số điện thoại giao nóng (09...)"
                  value={orderPhone}
                  onChange={(e) => setOrderPhone(e.target.value)}
                />
                {cart.orderError && (
                  <div style={{ color: '#dc2626', fontSize: 12.5, marginBottom: 8 }}>
                    {cart.orderError}
                  </div>
                )}
                <button
                  type="button"
                  className={styles.fiestaBtn}
                  style={{ width: '100%' }}
                  onClick={() => cart.submitOrder(orderPhone)}
                >
                  Gửi Đơn Xe Tacos Giao Nóng!
                </button>
              </div>
            )}
          </aside>
        </div>
      )}
    </div>
  );
};
