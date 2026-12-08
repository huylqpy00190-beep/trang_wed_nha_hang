import React, { useState } from 'react';
import { Flame } from 'lucide-react';
import { DemoNavigatorBar } from '../../components/shared/DemoNavigatorBar';
import {
  ConceptReveal,
  ScrollProgressRibbon,
  TiltGlowCard,
} from '../../components/shared/ConceptSignatureFx';
import {
  CipherRevealText,
  LetterSwap3D,
  RibbonCursorTrail,
  SilkAuroraCanvas,
  TactileKeycaps,
} from '../../components/shared/ReactBitsProFx';
import { IMG } from '../../data/conceptsCatalog';
import { DishItem } from '../../types/concept';
import { formatVnd, scrollToSection, useDocumentTheme } from '../../hooks/useDocumentTheme';
import { useMenuFilter } from '../../hooks/useMenuFilter';
import { useCartEngine } from '../../hooks/useCartEngine';
import { useReservationEngine } from '../../hooks/useReservationEngine';
import styles from './ArtisanSteakhousePage.module.css';

const STEAK_DISHES: DishItem[] = [
  {
    id: 'stk-1',
    name: 'Tomahawk Black Angus Ủ Khô Dry-Aged 45 Ngày (1.1kg)',
    category: 'dryaged',
    donenessNote: 'Khuyên dùng: Medium Rare 54°C',
    price: 2490000,
    description: 'Nướng trên than gỗ sồi & gỗ Hickory hun khói, phục vụ trên chảo gang nóng 260°C.',
    image: IMG.steakhouse.tomahawk,
    featured: true,
  },
  {
    id: 'stk-2',
    name: 'Ribeye Bò Úc Vân Cẩm Thạch MB5+ & Tủy Xương Nướng Tỏi',
    category: 'prime',
    donenessNote: 'Khuyên dùng: Medium Rare / Medium',
    price: 980000,
    description: 'Vân mỡ tan chảy thơm mùi bơ hạt dẻ, kèm tủy xương bò đút lò và muối hồng Himalaya.',
    image: IMG.steakhouse.hero,
    featured: true,
  },
  {
    id: 'stk-3',
    name: 'Sườn Cừu New Zealand Nướng Thảo Mộc Hương Thảo',
    category: 'grill',
    donenessNote: 'Khuyên dùng: Medium 60°C',
    price: 760000,
    description: 'Ướp lá Rosemary tươi và tỏi đen, dùng kèm sốt rượu vang đỏ tiêu xanh Phú Quốc.',
    image: IMG.steakhouse.lambChop,
    featured: true,
  },
  {
    id: 'stk-4',
    name: 'Ly Whisky Single Malt Hun Khói Gỗ Sồi Tại Bàn',
    category: 'whisky',
    donenessNote: 'Lồng kính giữ khói gỗ táo',
    price: 340000,
    description: 'Phục vụ kèm viên đá cầu pha lê trong suốt chạm khắc thủ công.',
    image: IMG.steakhouse.whisky,
  },
];

const DONENESS_LEVELS = [
  {
    id: 'Rare (49°C)',
    temp: '49°C · Tái Đỏ Mọng Nước',
    desc: 'Vỏ ngoài áp lửa xém thơm, 75% lõi đỏ tươi mềm mọng tối đa.',
    gradient: 'linear-gradient(180deg, #4a2818 0%, #dc2626 28%, #ef4444 50%, #dc2626 72%, #4a2818 100%)',
  },
  {
    id: 'Medium Rare (54°C)',
    temp: '54°C · Chuẩn Bếp Trưởng Khuyên Dùng',
    desc: 'Cân bằng hoàn hảo: lớp vỏ Maillard giòn thơm, tâm hồng đỏ ấm tan chảy vân mỡ.',
    gradient: 'linear-gradient(180deg, #432315 0%, #991b1b 24%, #f43f5e 50%, #991b1b 76%, #432315 100%)',
  },
  {
    id: 'Medium (60°C)',
    temp: '60°C · Chín Vừa Hồng Tâm',
    desc: 'Thịt săn ngọt vừa vặn, dải hồng phấn ở giữa, không còn nước đỏ.',
    gradient: 'linear-gradient(180deg, #3e2013 0%, #7c2d12 26%, #fb7185 50%, #7c2d12 74%, #3e2013 100%)',
  },
  {
    id: 'Medium Well (65°C)',
    temp: '65°C · Chín Tới Thơm Đậm',
    desc: 'Chỉ còn ánh hồng rất nhẹ ở tâm, hương khói than gỗ Hickory đậm nét.',
    gradient: 'linear-gradient(180deg, #361c11 0%, #6b341e 32%, #d9777f 50%, #6b341e 68%, #361c11 100%)',
  },
  {
    id: 'Well Done (71°C)',
    temp: '71°C · Chín Kỹ Không Khô',
    desc: 'Chín đều toàn bộ thớ thịt, phết bơ tỏi liên tục để giữ độ ẩm mềm.',
    gradient: 'linear-gradient(180deg, #2e170e 0%, #5c331e 50%, #2e170e 100%)',
  },
];

export const ArtisanSteakhousePage: React.FC = () => {
  useDocumentTheme('IRON & EMBER — Live Fire Smokehouse', '#0c0a09');
  const { activeCategory, setActiveCategory, searchQuery, setSearchQuery, filteredDishes } =
    useMenuFilter(STEAK_DISHES);
  const cart = useCartEngine('steakhouse');
  const resv = useReservationEngine('steakhouse', 'Quầy Bếp Lửa Mở Pitmaster Counter');
  const [kilnTemp, setKilnTemp] = useState(520); // 120°C -> 680°C
  const [donenessIdx, setDonenessIdx] = useState(1);
  const [orderPhone, setOrderPhone] = useState('');

  const activeDoneness = DONENESS_LEVELS[donenessIdx];
  const heatRatio = (kilnTemp - 120) / (680 - 120); // 0..1
  const flameScale = (0.42 + heatRatio * 1.15).toFixed(2);
  const flameSpeed = `${(1.35 - heatRatio * 0.92).toFixed(2)}s`;
  const fireGlow = (0.22 + heatRatio * 0.65).toFixed(2);

  return (
    <div className={styles.root}>
      <ScrollProgressRibbon gradient="linear-gradient(90deg, #b91c1c, #ff4d00, #fde047)" />
      <RibbonCursorTrail variant="stardust" primaryColor="#ff4d00" secondaryColor="#fde047" />
      <DemoNavigatorBar currentSlug="10-artisan-steakhouse" positionOverride="top-right" />

      {/* 1. THÁP ĐIỀU KHIỂN LÒ NƯỚNG CỐ ĐỊNH BÊN TRÁI (Pitmaster Vertical Control Tower) */}
      <aside className={styles.pitSidebar}>
        <div>
          <a href="#top" className={styles.ironBrand}>
            IRON <span>&amp;</span> EMBER
          </a>
          <span style={{ fontFamily: 'var(--f-mono)', fontSize: 11, color: 'var(--c-muted)' }}>
            SMOKEHOUSE &amp; DRY-AGED VAULT
          </span>

          <div className={styles.gaugeWidget}>
            <div style={{ fontSize: 11, color: 'var(--c-amber)' }}>LIVE KILN CORE TEMP</div>
            <div style={{ fontSize: 28, fontWeight: 700, color: '#ff4d00' }}>{kilnTemp}°C</div>
            <div style={{ fontSize: 11.5, color: '#d6d3d1' }}>
              {kilnTemp < 260
                ? '💨 Chế độ: Hun Khói Gỗ Táo Chậm'
                : kilnTemp < 500
                  ? '🔥 Chế độ: Nướng Than Sồi Đỏ'
                  : '⚡ Chế độ: Khóa Vỏ Maillard 680°C'}
            </div>
          </div>

          <nav className={styles.sideNav} style={{ marginTop: 22 }}>
            <a href="#top">01 // Buồng Lửa Trực Tiếp</a>
            <a href="#do-chin">02 // Lát Cắt 5 Độ Chín</a>
            <a href="#thuc-don">03 // Bảng Thép Pha Lóc</a>
            <a href="#dat-ban">04 // Đặt Hầm Whisky</a>
          </nav>
        </div>

        <div style={{ display: 'grid', gap: 10 }}>
          <button type="button" className={styles.emberBtn} onClick={() => cart.setIsOpen(true)}>
            Vỉ Nướng [{cart.totalCount}] · {formatVnd(cart.totalAmount)}
          </button>
          <button
            type="button"
            className={styles.emberBtn}
            style={{ background: '#27272a' }}
            onClick={() => scrollToSection('dat-ban')}
          >
            Khóa Bàn Lửa Tối Nay
          </button>
        </div>
      </aside>

      {/* 2. ĐẤU TRƯỜNG LỬA NƯỚNG BÊN PHẢI */}
      <div className={styles.mainArena}>
        <section
          id="top"
          className={styles.fireboxHero}
          style={
            {
              position: 'relative',
              overflow: 'hidden',
              '--flame-scale': flameScale,
              '--flame-speed': flameSpeed,
              '--fire-glow': fireGlow,
            } as React.CSSProperties
          }
        >
          <SilkAuroraCanvas
            mode="flames"
            colors={['#ff4d00', '#dc2626', '#fde047']}
            intensity={0.55 + heatRatio * 0.85}
            speed={0.8 + heatRatio * 0.9}
          />
          <div style={{ position: 'relative', zIndex: 1, minWidth: 0 }}>
            <span style={{ fontFamily: 'var(--f-mono)', fontSize: 12, color: '#fde047' }}>
              <CipherRevealText
                text="🔥 INTERACTIVE PITMASTER FIREBOX // KÉO CẦN GẠT ĐỂ THỔI BÙNG NGỌN LỬA!"
                glyphSet="swiss"
              />
            </span>
            <h1 className={styles.heroTitle}>
              <LetterSwap3D
                text="Thép Đen, Khói Gỗ Hickory & Tảng Bò Ủ Muối Đá 45 Ngày"
                accentColor="#ff4d00"
              />
            </h1>
            <p style={{ color: 'var(--c-muted)', margin: 0 }}>
              Tự tay kéo cần gạt gió lò nướng bên dưới để xem ngọn lửa gỗ sồi dưới vỉ gang bùng cháy
              từ chế độ hun khói trầm 120°C lên ngọn lửa khóa vỏ giòn 680°C!
            </p>

            <div className={styles.throttleBox}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--f-mono)', fontSize: 12.5, marginBottom: 8 }}>
                <span>CẦN GẠT GIÓ BUỒNG ĐỐT:</span>
                <strong style={{ color: '#fde047' }}>{kilnTemp}°C</strong>
              </div>
              <input
                type="range"
                min={120}
                max={680}
                value={kilnTemp}
                onChange={(e) => setKilnTemp(Number(e.target.value))}
                style={{ width: '100%', accentColor: '#ff4d00', cursor: 'pointer' }}
                aria-label="Điều chỉnh nhiệt độ ngọn lửa lò nướng"
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--f-mono)', fontSize: 11, color: 'var(--c-muted)', marginTop: 4 }}>
                <span>120°C HUN KHÓI</span>
                <span>400°C NƯỚNG THAN</span>
                <span>680°C LỬA BÙNG ĐỎ</span>
              </div>
              <div style={{ marginTop: 12 }}>
                <TactileKeycaps
                  dark
                  activeId={String(kilnTemp)}
                  accentColor="#ff4d00"
                  accentDarkColor="#b91c1c"
                  keys={[
                    { id: '160', keyLegend: '1', label: '160°C Smoke' },
                    { id: '400', keyLegend: '2', label: '400°C Grill' },
                    { id: '540', keyLegend: '3', label: '540°C Sear' },
                    { id: '680', keyLegend: '4', label: '680°C Blaze' },
                  ]}
                  onTrigger={(id) => setKilnTemp(Number(id))}
                />
              </div>
            </div>
          </div>

          <TiltGlowCard maxTiltDeg={4} glareColor="rgba(255, 77, 0, 0.3)">
            <div className={styles.grillStageCard}>
              <img src={IMG.steakhouse.hero} alt="Tảng Bò Bít Tết Trên Vỉ Lửa" />
              <div className={styles.castIronGrate} aria-hidden="true" />
              <div className={styles.liveFlameBed} aria-hidden="true">
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
                  <span
                    key={i}
                    className={styles.flameTongue}
                    style={{ animationDelay: `${(i % 4) * 0.16}s` }}
                  />
                ))}
              </div>
            </div>
          </TiltGlowCard>
        </section>

        {/* THƯỚC ĐO LÁT CẮT 5 ĐỘ CHÍN */}
        <section id="do-chin" className={styles.section}>
          <ConceptReveal persona="steakhouse">
            <span style={{ fontFamily: 'var(--f-mono)', fontSize: 12, color: 'var(--c-ember)' }}>
              CORE TEMPERATURE CALIBRATOR // CHỌN ĐỘ CHÍN TÂM THỊT
            </span>
            <h2 className={styles.sectionHeading}>5 Cấp Độ Chín Chuẩn Steakhouse</h2>
            <div className={styles.donenessConsole}>
              <div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 14 }}>
                  {DONENESS_LEVELS.map((lv, idx) => (
                    <button
                      key={lv.id}
                      type="button"
                      className={`${styles.tempChip} ${donenessIdx === idx ? styles.tempChipActive : ''}`}
                      onClick={() => setDonenessIdx(idx)}
                    >
                      {lv.id}
                    </button>
                  ))}
                </div>
                <h3 style={{ fontFamily: 'var(--f-heading)', fontSize: 22, margin: '0 0 6px', color: '#fde047' }}>
                  {activeDoneness.temp}
                </h3>
                <p style={{ margin: 0, color: 'var(--c-muted)' }}>{activeDoneness.desc}</p>
              </div>
              <div className={styles.meatCrossSection} style={{ background: activeDoneness.gradient }}>
                LÕI THỊT: {activeDoneness.id.toUpperCase()}
              </div>
            </div>
          </ConceptReveal>
        </section>

        {/* BẢNG PHẢ HỆ PHA LÓC THÉP CÔNG NGHIỆP (INDUSTRIAL BUTCHER SPEC TABLE — KHÔNG DÙNG CARD GRID!) */}
        <section id="thuc-don" className={styles.section}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 12 }}>
            <div>
              <span style={{ fontFamily: 'var(--f-mono)', fontSize: 12, color: 'var(--c-amber)' }}>
                BUTCHER&apos;S SPECIFICATION SHEET // TỦ Ủ MUỐI ĐÁ HIMALAYA 1.5°C
              </span>
              <h2 className={styles.sectionHeading} style={{ marginBottom: 0 }}>
                Bảng Thông Số Tảng Cắt &amp; Single Malt
              </h2>
            </div>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
              {[
                { id: 'all', label: 'ALL CUTS' },
                { id: 'dryaged', label: '45D DRY-AGED' },
                { id: 'prime', label: 'MB5+ PRIME' },
                { id: 'grill', label: 'WOOD GRILL' },
                { id: 'whisky', label: 'SMOKED MALT' },
              ].map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={`${styles.tempChip} ${activeCategory === c.id ? styles.tempChipActive : ''}`}
                  onClick={() => setActiveCategory(c.id)}
                >
                  {c.label}
                </button>
              ))}

              <input
                type="search"
                className={styles.ironInput}
                style={{ width: 220, height: 38 }}
                placeholder="Tra mã thịt, Whisky..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className={styles.butcherLedgerWrap}>
            <div className={styles.butcherHeaderRow}>
              <span>CUT PHOTO</span>
              <span>BUTCHER CUT &amp; AGING NOTES</span>
              <span>RECOMMENDED CORE</span>
              <span>PRICE (EUR €)</span>
              <span>FIRE DISPATCH</span>
            </div>

            {filteredDishes.map((dish, idx) => (
              <div key={dish.id} className={styles.butcherSpecRow}>
                <img src={dish.image} alt={dish.name} />
                <div>
                  <span style={{ fontFamily: 'var(--f-mono)', fontSize: 11, color: 'var(--c-ember)' }}>
                    LOT #0{idx + 1} // HICKORY &amp; WHITE OAK
                  </span>
                  <h3 style={{ fontFamily: 'var(--f-heading)', fontSize: 20, margin: '2px 0 4px' }}>
                    {dish.name}
                  </h3>
                  <p style={{ margin: 0, fontSize: 13.5, color: 'var(--c-muted)' }}>
                    {dish.description}
                  </p>
                </div>
                <div style={{ fontFamily: 'var(--f-mono)', fontSize: 12, color: '#fde047' }}>
                  {dish.donenessNote}
                </div>
                <strong style={{ fontFamily: 'var(--f-mono)', fontSize: 18, color: '#ffffff' }}>
                  {formatVnd(dish.price)}
                </strong>
                <button
                  type="button"
                  className={styles.emberBtn}
                  style={{ height: 38, padding: '0 14px', fontSize: 12.5 }}
                  onClick={() => {
                    cart.addItem({
                      dishId: dish.id,
                      name: dish.name,
                      unitPrice: dish.price,
                      optionSummary: `${activeDoneness.id} · Lò ${kilnTemp}°C`,
                      image: dish.image,
                    });
                    cart.setIsOpen(true);
                  }}
                >
                  <Flame size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} /> Lên Vỉ
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* HUY CHƯƠNG XƯỞNG LỬA 3 CỘT */}
        <section className={styles.section}>
          <span style={{ fontFamily: 'var(--f-mono)', fontSize: 12, color: 'var(--c-amber)' }}>
            PITMASTER GUILD TESTIMONIALS // CHỨNG NHẬN BỞI GIỚI SÀNH THỊT NƯỚNG
          </span>
          <div className={styles.guildPlaquesRow}>
            {[
              {
                code: 'STAMP #01 // AUSTIN PITMASTER',
                quote:
                  '“Hương khói gỗ Hickory thấm sâu vừa đủ mà lõi thịt vẫn giữ chuẩn 54°C mọng ngọt xuất sắc.”',
                who: 'Mr. David Miller · Texas BBQ Judge',
              },
              {
                code: 'STAMP #02 // SINGLE MALT CLUB',
                quote:
                  '“Ngồi ngay ghế bar sắt nhìn bếp trưởng quạt bùng than sồi 650°C khóa vỏ tảng Tomahawk 1.1kg thực sự mãn nhãn.”',
                who: 'Anh Hoàng Nam · CLB Cigar & Whisky',
              },
              {
                code: 'STAMP #03 // DRY-AGE VAULT',
                quote:
                  '“Tủ muối hồng Himalaya 45 ngày tạo nên vị béo phô mai hạt dẻ đặc trưng không thể tìm thấy ở thịt bò tươi thường.”',
                who: 'Chef Marcus Vũ · Culinary Guild',
              },
            ].map((p) => (
              <article key={p.code} className={styles.brassPlaqueCard}>
                <div style={{ fontFamily: 'var(--f-mono)', fontSize: 11, color: 'var(--c-amber)', marginBottom: 8 }}>
                  {p.code}
                </div>
                <p style={{ margin: '0 0 12px', fontSize: 14.2 }}>{p.quote}</p>
                <strong style={{ fontSize: 13, color: '#fde047' }}>{p.who}</strong>
              </article>
            ))}
          </div>
        </section>

        {/* SƠ ĐỒ CHỌN GHẾ VÒNG QUẦY LỬA MỞ & THANH ĐÓNG DẤU THÉP NÓNG */}
        <section id="dat-ban" className={styles.section}>
          <div className={styles.pitBookingArena}>
            <span style={{ fontFamily: 'var(--f-mono)', fontSize: 12, color: '#fde047' }}>
              CAST-IRON SEAT LOCK // CHỌN VỊ TRÍ QUANH BUỒNG LỬA TRUNG TÂM
            </span>
            <h2 className={styles.sectionHeading} style={{ margin: '4px 0 6px' }}>
              Sơ Đồ Vòng Ghế Sắt Pit-Ring &amp; Hầm Rượu Whisky
            </h2>

            <div className={styles.pitStoolMap}>
              {[
                { zone: 'Ghế Sắt Pit-Ring #01–#04 (Đối diện Vỉ Lửa 680°C)', cap: '1–4 khách · Xem nướng trực diện' },
                { zone: 'Bàn Thép Tán Đinh Cạnh Tủ Thịt Dry-Aged', cap: '4–6 khách · Nhiệt độ mát êm' },
                { zone: 'Phòng Hầm Da Bò & Single Malt Vault', cap: '6–12 khách · Riêng tư cách âm' },
                { zone: 'Bàn Sân Hiếu Khách Chef’s Butcher Block', cap: '2–4 khách · Bếp trưởng cắt tại bàn' },
              ].map((st) => {
                const active = resv.form.seatingZone === st.zone;
                return (
                  <button
                    key={st.zone}
                    type="button"
                    className={`${styles.stoolNodeBtn} ${active ? styles.stoolNodeBtnActive : ''}`}
                    onClick={() => resv.updateField('seatingZone', st.zone)}
                  >
                    <div style={{ color: '#fde047', fontWeight: 700, marginBottom: 4 }}>
                      {active ? '[LOCKED] ' : '[OPEN] '}
                      {st.zone}
                    </div>
                    <div style={{ color: 'var(--c-muted)', fontSize: 11 }}>{st.cap}</div>
                  </button>
                );
              })}
            </div>

            {resv.confirmed ? (
              <div style={{ padding: 20, background: '#14291b', border: '1px solid #22c55e' }}>
                <strong style={{ fontFamily: 'var(--f-mono)', color: '#4ade80' }}>
                  🔥 BRANDED &amp; LOCKED · CODE: {resv.confirmed.bookingCode}
                </strong>
                <p style={{ margin: '6px 0 12px' }}>
                  Đã khóa vị trí <em>{resv.confirmed.seatingZone}</em> cho <strong>{resv.confirmed.guestName}</strong> lúc {resv.confirmed.timeSlot} ({resv.confirmed.date}).
                </p>
                <button type="button" className={styles.emberBtn} onClick={resv.resetConfirmation}>
                  Khóa thêm vị trí khác
                </button>
              </div>
            ) : (
              <form onSubmit={resv.submitReservation}>
                <div className={styles.steelStampFormBar}>
                  <input
                    className={styles.ironInput}
                    placeholder="Họ tên chủ tiệc..."
                    value={resv.form.guestName}
                    onChange={(e) => resv.updateField('guestName', e.target.value)}
                  />
                  <input
                    className={styles.ironInput}
                    placeholder="Số điện thoại (09...)"
                    value={resv.form.phone}
                    onChange={(e) => resv.updateField('phone', e.target.value)}
                  />
                  <input
                    type="date"
                    className={styles.ironInput}
                    value={resv.form.date}
                    onChange={(e) => resv.updateField('date', e.target.value)}
                  />
                  <select
                    className={styles.ironInput}
                    value={resv.form.timeSlot}
                    onChange={(e) => resv.updateField('timeSlot', e.target.value)}
                  >
                    <option value="18:30">18:30 — Khai Lửa Sồi</option>
                    <option value="20:00">20:00 — Prime Cut Dinner</option>
                    <option value="21:30">21:30 — Late Malt &amp; Ribeye</option>
                  </select>
                  <button type="submit" className={styles.emberBtn}>
                    🔥 Đóng Dấu Giữ Ghế
                  </button>
                </div>
                {resv.error && <div style={{ color: '#f87171', fontSize: 13, marginTop: 10 }}>{resv.error}</div>}
              </form>
            )}
          </div>
        </section>

        <footer className={styles.foundryFooter}>
          <div>
            <strong style={{ fontFamily: 'var(--f-heading)', color: '#fff', fontSize: 17 }}>
              IRON &amp; EMBER SMOKEHOUSE
            </strong>
            <p style={{ fontSize: 13, margin: '6px 0 0' }}>
              88 Nguyễn Huệ, Quận 1, TP.HCM · Hầm Thép Tầng B1
            </p>
          </div>
          <div>
            <strong style={{ fontFamily: 'var(--f-heading)', color: 'var(--c-amber)', fontSize: 17 }}>
              WOOD &amp; AGING SPEC
            </strong>
            <p style={{ fontSize: 13, margin: '6px 0 0' }}>
              Củi Sồi Trắng &amp; Hickory sấy tự nhiên 18 tháng · Tủ ủ khô 45 ngày
            </p>
          </div>
          <div>
            <strong style={{ fontFamily: 'var(--f-heading)', color: '#fff', fontSize: 17 }}>
              FIRING HOURS
            </strong>
            <p style={{ fontSize: 13, margin: '6px 0 0' }}>
              Đốt lò mỗi chiều: 17:00 – 23:45 · Pitmaster Desk: 028 3829 6800
            </p>
          </div>
        </footer>
      </div>

      {cart.isOpen && (
        <div className={styles.drawerBackdrop} onClick={() => cart.setIsOpen(false)}>
          <aside className={styles.drawerPanel} onClick={(e) => e.stopPropagation()}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.15)', paddingBottom: 12 }}>
                <strong style={{ fontFamily: 'var(--f-heading)', fontSize: 20 }}>VỈ NƯỚNG ĐẶT TRƯỚC</strong>
                <button type="button" onClick={() => cart.setIsOpen(false)} style={{ color: '#fff', background: 'none', border: 'none', cursor: 'pointer' }}>✕</button>
              </div>
              {cart.lastOrderCode ? (
                <p style={{ color: '#4ade80', marginTop: 16 }}>Đã chuyển buồng lửa chuẩn bị: {cart.lastOrderCode}</p>
              ) : cart.items.length === 0 ? (
                <p style={{ color: 'var(--c-muted)', marginTop: 18 }}>Chưa có phần cắt nào trên vỉ.</p>
              ) : (
                cart.items.map((it) => (
                  <div key={it.key} style={{ padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'space-between' }}>
                    <div>
                      <div style={{ fontWeight: 700 }}>{it.name}</div>
                      <small style={{ color: 'var(--c-amber)' }}>{it.optionSummary} · {formatVnd(it.unitPrice)} × {it.quantity}</small>
                    </div>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button type="button" onClick={() => cart.updateQuantity(it.key, -1)}>-</button>
                      <button type="button" onClick={() => cart.updateQuantity(it.key, 1)}>+</button>
                    </div>
                  </div>
                ))
              )}
            </div>
            {cart.items.length > 0 && (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, marginBottom: 10 }}>
                  <span>Tổng tạm tính:</span>
                  <span>{formatVnd(cart.totalAmount)}</span>
                </div>
                <input
                  className={styles.ironInput}
                  style={{ width: '100%', marginBottom: 10 }}
                  placeholder="Số điện thoại xác nhận (09...)"
                  value={orderPhone}
                  onChange={(e) => setOrderPhone(e.target.value)}
                />
                {cart.orderError && <div style={{ color: '#f87171', fontSize: 12.5, marginBottom: 8 }}>{cart.orderError}</div>}
                <button type="button" className={styles.emberBtn} style={{ width: '100%' }} onClick={() => cart.submitOrder(orderPhone)}>
                  Gửi Lệnh Đốt Lò Ngay
                </button>
              </div>
            )}
          </aside>
        </div>
      )}
    </div>
  );
};
