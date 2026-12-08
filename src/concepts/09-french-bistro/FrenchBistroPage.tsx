import React, { useState } from 'react';
import { Gift, RotateCcw, Sparkles } from 'lucide-react';
import { DemoNavigatorBar } from '../../components/shared/DemoNavigatorBar';
import {
  ConceptReveal,
  ScrollProgressRibbon,
  TiltGlowCard,
} from '../../components/shared/ConceptSignatureFx';
import { ShinyText } from '../../components/reactbits';
import { IMG } from '../../data/conceptsCatalog';
import { DishItem } from '../../types/concept';
import { formatVnd, scrollToSection, useDocumentTheme } from '../../hooks/useDocumentTheme';
import { useMenuFilter } from '../../hooks/useMenuFilter';
import { useCartEngine } from '../../hooks/useCartEngine';
import { useReservationEngine } from '../../hooks/useReservationEngine';
import styles from './FrenchBistroPage.module.css';

const PATISSERIE_DISHES: DishItem[] = [
  {
    id: 'fr-1',
    name: 'Tháp Macaron Hoa Hồng Vải Thiều & Hạt Dẻ Cười',
    category: 'macaron',
    price: 265000,
    description: 'Vỏ hạnh nhân mỏng giòn tan ôm lớp kem Ganache sô-cô-la trắng ủ cánh hoa hồng tươi.',
    image: IMG.french.macaron,
    featured: true,
  },
  {
    id: 'fr-2',
    name: 'Tart Dâu Rừng Mâm Xôi Đỏ & Kem Vani Bourbon',
    category: 'tart',
    price: 155000,
    description: 'Đế bánh Sablé bơ Pháp giòn thơm, kem Pâtissière nấu hạt vani thật và dâu mọng.',
    image: IMG.french.tart,
    featured: true,
  },
  {
    id: 'fr-3',
    name: 'Croissant Ngàn Lớp Bơ Isigny Phủ Kem Pistachio',
    category: 'viennoiserie',
    price: 115000,
    description: 'Cán tay 27 lớp bơ Pháp lên men, nướng mới mỗi 45 phút thơm ngậy khắp góc phố.',
    image: IMG.french.croissant,
    featured: true,
  },
  {
    id: 'fr-4',
    name: 'Bánh Entremet Nhung Đỏ Phúc Bồn Tử & Trà Bá Tước',
    category: 'gateaux',
    price: 175000,
    description: '5 tầng kết cấu mousse nhẹ như mây tráng gương bóng hồng ngọc lấp lánh.',
    image: IMG.french.cake,
  },
];

interface MacaronFlavor {
  id: string;
  name: string;
  color: string;
}

const MACARON_FLAVORS: MacaronFlavor[] = [
  { id: 'rose', name: 'Hoa Hồng Vải', color: '#f472b6' },
  { id: 'pistachio', name: 'Hạt Dẻ Cười', color: '#34d399' },
  { id: 'lavender', name: 'Oải Hương Việt Quất', color: '#a78bfa' },
  { id: 'lemon', name: 'Chanh Vàng Yuzu', color: '#fde047' },
  { id: 'berry', name: 'Phúc Bồn Tử Đỏ', color: '#e11d48' },
  { id: 'caramel', name: 'Caramel Muối Biển', color: '#fb923c' },
];

const HIGH_TEA_TIERS = [
  {
    tier: 'TẦNG ĐỈNH 01 · PETITS MACARONS & CHOUX',
    items: '4 Viên Macaron Hoa Hồng & Hạt Dẻ · 2 Bánh Su Kem Thiên Nga Mâm Xôi',
    teaNote: 'Thưởng thức cuối cùng cùng ngụm trà ấm',
    widthClass: 'tierWidth1',
  },
  {
    tier: 'TẦNG GIỮA 02 · SCONES BƠ NÓNG & TART DÂU',
    items: 'Bánh Scones Nướng Ấm Phết Kem Clotted Cream & Mứt Hoa Hồng · Mini Tart Dâu Tươi',
    teaNote: 'Dùng khi bánh Scones còn ấm nóng thơm bơ',
    widthClass: 'tierWidth2',
  },
  {
    tier: 'TẦNG ĐÁY 03 · SAVORY CANAPÉS MẶN KHAI VỊ',
    items: 'Sandwich Cá Hồi Xông Khói Phô Mai Kem · Brioche Nấm Truffle · Quiche Lorraine Mini',
    teaNote: 'Bắt đầu bữa trà chiều từ tầng mặn dưới cùng',
    widthClass: 'tierWidth3',
  },
];

export const FrenchBistroPage: React.FC = () => {
  useDocumentTheme('CHÉRIE — Pastel Parisian Patisserie & Tea Salon', '#fff3f7');
  const { activeCategory, setActiveCategory, searchQuery, setSearchQuery, filteredDishes } =
    useMenuFilter(PATISSERIE_DISHES);
  const cart = useCartEngine('french');
  const resv = useReservationEngine('french', 'Bàn Cửa Sổ Hoa Hồng Rue de Rivoli');
  const [boxSlots, setBoxSlots] = useState<MacaronFlavor[]>([
    MACARON_FLAVORS[0],
    MACARON_FLAVORS[1],
    MACARON_FLAVORS[2],
  ]);
  const [selectedTier, setSelectedTier] = useState(0);
  const [orderPhone, setOrderPhone] = useState('');

  const addMacaronToBox = (flavor: MacaronFlavor) => {
    setBoxSlots((prev) => (prev.length >= 6 ? [...prev.slice(1), flavor] : [...prev, flavor]));
  };

  return (
    <div className={styles.root}>
      <ScrollProgressRibbon gradient="linear-gradient(90deg, #f472b6, #a78bfa, #34d399)" />
      <DemoNavigatorBar currentSlug="09-french-bistro" positionOverride="bottom-left" />

      {/* 1. MÁI HIÊN SỌC HỒNG KEM TIỆM BÁNH PARIS & BIỂN HIỆU OVAL CHÍNH GIỮA */}
      <header id="top" className={styles.shopfrontCanopy}>
        <div className={styles.awningStripes} aria-hidden="true" />

        <a href="#top" className={styles.ovalSignboard}>
          <span className={styles.logoScript}>Chérie Pâtisserie</span>
          <span className={styles.logoSub}>Salon de Thé &amp; Macarons · Paris</span>
        </a>

        <nav className={styles.satinRibbonNav} aria-label="Điều hướng Tiệm bánh Chérie">
          <a href="#hop-macaron" className={styles.ribbonTabLink}>
            🍬 Xếp Hộp Macaron 6 Ngăn
          </a>
          <a href="#tu-kinh" className={styles.ribbonTabLink}>
            🧁 Tủ Bánh Lồng Kính Cloche
          </a>
          <a href="#thap-tra" className={styles.ribbonTabLink}>
            🫖 Tháp Bánh Trà Chiều 3 Tầng
          </a>
          <a href="#luu-niem" className={styles.ribbonTabLink}>
            📸 Dây Ảnh Polaroid
          </a>
          <a href="#buu-thiep" className={styles.ribbonTabLink}>
            💌 Bưu Thiếp Đặt Bàn Trà
          </a>
        </nav>
      </header>

      {/* TÚI QUÀ RUY-BĂNG HỒNG (Nổi góc phải trên Desktop, neo gọn dưới biển hiệu trên Mobile) */}
      <button
        type="button"
        className={styles.floatingGiftBagBtn}
        onClick={() => cart.setIsOpen(true)}
      >
        🎀 Túi Quà Bánh ({cart.totalCount})
      </button>

      {/* 2. HERO TỰ TAY XẾP HỘP QUÀ MACARON 6 NGĂN NẢY LÒ XO */}
      <section id="hop-macaron" className={styles.patisserieHero}>
        <div>
          <span style={{ fontFamily: 'var(--f-script)', fontSize: 25, color: 'var(--c-rose)' }}>
            <ShinyText color="#db2777" shineColor="#f9a8d4" speed={4} trigger="view">
              La Vie en Rose · Xưởng Bánh Thủ Công Ngọt Dịu Sớm Mai
            </ShinyText>
          </span>
          <h1 className={styles.heroTitle}>
            Tự Tay Phối Màu Hộp Quà Macaron &amp; Thưởng Trà Hoa Hồng Giữa Tiệm Bánh Pastel
          </h1>
          <p style={{ color: 'var(--c-muted)', margin: '0 0 12px' }}>
            Bấm từng vị bánh bên dưới để xem viên Macaron 3D <strong>bay nảy lò xo vào 6 ngăn hộp lụa</strong>:
          </p>

          <div className={styles.flavorPalette}>
            {MACARON_FLAVORS.map((fl) => (
              <button
                key={fl.id}
                type="button"
                className={styles.flavorSwatchBtn}
                onClick={() => addMacaronToBox(fl)}
              >
                <span className={styles.macaronDot} style={{ background: fl.color }} />
                + {fl.name}
              </button>
            ))}
          </div>

          <button
            type="button"
            className={`${styles.ribbonBtn} ${styles.pistachioBtn}`}
            onClick={() => scrollToSection('buu-thiep')}
          >
            Viết Bưu Thiếp Đặt Trà Chiều ↓
          </button>
        </div>

        <TiltGlowCard maxTiltDeg={4} glareColor="rgba(244, 114, 182, 0.2)">
          <div className={styles.velvetGiftBox}>
            <span className={styles.satinBowBadge}>
              🎀 Hộp Lụa {boxSlots.length}/6 Viên · {formatVnd(320000)}
            </span>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong style={{ fontFamily: 'var(--f-serif)', fontSize: 19 }}>
                Coffret Macaron Chérie
              </strong>
              <button
                type="button"
                onClick={() => setBoxSlots([])}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--c-rose)',
                  cursor: 'pointer',
                  fontWeight: 700,
                  fontSize: 12.5,
                }}
              >
                <RotateCcw size={13} style={{ verticalAlign: 'middle' }} /> Làm trống hộp
              </button>
            </div>

            <div className={styles.boxSlotsGrid}>
              {[0, 1, 2, 3, 4, 5].map((slotIdx) => {
                const item = boxSlots[slotIdx];
                return (
                  <div key={slotIdx} className={styles.boxSlot}>
                    {item ? (
                      <div key={`${slotIdx}-${item.id}-${boxSlots.length}`}>
                        <div
                          className={styles.macaronPiece3D}
                          style={{ background: item.color, margin: '0 auto 6px' }}
                        />
                        <span style={{ fontSize: 11, fontWeight: 700 }}>{item.name}</span>
                      </div>
                    ) : (
                      <span style={{ fontSize: 11.5, color: '#f472b6' }}>Ô #{slotIdx + 1} trống</span>
                    )}
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              className={styles.ribbonBtn}
              style={{ width: '100%' }}
              onClick={() => {
                const summary =
                  boxSlots.length > 0
                    ? boxSlots.map((b) => b.name).join(', ')
                    : '6 vị đặc trưng của Bếp trưởng';
                cart.addItem({
                  dishId: `macaron-box-${boxSlots.length}`,
                  name: 'Hộp Quà Lụa 6 Macaron Tự Phối',
                  unitPrice: 320000,
                  optionSummary: summary,
                  image: IMG.french.macaron,
                });
                cart.setIsOpen(true);
              }}
            >
              <Gift size={15} style={{ verticalAlign: 'middle', marginRight: 6 }} />
              Thắt Nơ Ruy-băng &amp; Cho Vào Túi Quà ({formatVnd(320000)})
            </button>
          </div>
        </TiltGlowCard>
      </section>

      {/* 3. TỦ BÁNH LỒNG KÍNH CLOCHE TỰ NHẤC MỞ NẮP KHI RÊ CHUỘT */}
      <section id="tu-kinh" className={styles.section}>
        <div style={{ textAlign: 'center', marginBottom: 20 }}>
          <span style={{ fontFamily: 'var(--f-script)', fontSize: 26, color: 'var(--c-rose)' }}>
            La Vitrine Magique · Rê Chuột Để Nhấc Mở Lồng Kính Bánh Tươi
          </span>
          <h2 className={styles.sectionHeading}>Tủ Kính Trưng Bày Bánh Ngọt Ra Lò Hôm Nay</h2>

          <div style={{ display: 'inline-flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', marginTop: 8 }}>
            {[
              { id: 'all', label: '✨ Tất Cả' },
              { id: 'macaron', label: '🍬 Macaron' },
              { id: 'tart', label: '🍓 Tart Dâu' },
              { id: 'viennoiserie', label: '🥐 Croissant' },
              { id: 'gateaux', label: '🎂 Entremet' },
            ].map((c) => (
              <button
                key={c.id}
                type="button"
                className={styles.flavorSwatchBtn}
                style={{
                  background: activeCategory === c.id ? 'var(--c-rose)' : '#fff',
                  color: activeCategory === c.id ? '#fff' : 'var(--c-ink)',
                }}
                onClick={() => setActiveCategory(c.id)}
              >
                {c.label}
              </button>
            ))}

            <input
              type="search"
              className={styles.pastelInput}
              style={{ width: 230 }}
              placeholder="Tìm bánh ngọt..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className={styles.vitrineGrid}>
          {filteredDishes.map((dish, idx) => (
            <ConceptReveal key={dish.id} persona="french" delayMs={idx * 75}>
              <article className={styles.clochePedestalCard}>
                <div className={styles.clocheStage}>
                  <div className={styles.glassClocheDome} aria-hidden="true" />
                  <img src={dish.image} alt={dish.name} className={styles.pastryCircleImg} />
                </div>
                <span style={{ fontSize: 11, color: 'var(--c-pistachio)', fontWeight: 700 }}>
                  ✨ Rê chuột nhấc lồng kính
                </span>
                <h3 style={{ fontFamily: 'var(--f-serif)', fontSize: 18, margin: 0 }}>{dish.name}</h3>
                <p style={{ margin: 0, fontSize: 13.2, color: 'var(--c-muted)' }}>{dish.description}</p>
                <div style={{ marginTop: 'auto', paddingTop: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong style={{ fontSize: 18, color: 'var(--c-rose)' }}>{formatVnd(dish.price)}</strong>
                  <button
                    type="button"
                    className={styles.ribbonBtn}
                    style={{ height: 34, padding: '0 14px', fontSize: 12.5 }}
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
                    + Chọn Bánh
                  </button>
                </div>
              </article>
            </ConceptReveal>
          ))}
        </div>
      </section>

      {/* 4. THÁP BÁNH TRÀ CHIỀU 3 TẦNG KIM TỰ THÁP TƯƠNG TÁC (THAY CHO HỘP BANNER CŨ!) */}
      <section id="thap-tra" className={styles.section}>
        <div style={{ textAlign: 'center', maxWidth: 680, margin: '0 auto 10px' }}>
          <span style={{ color: 'var(--c-berry)', fontSize: 12.5, fontWeight: 700, letterSpacing: '0.14em' }}>
            <Sparkles size={14} style={{ verticalAlign: 'middle', marginRight: 5 }} />
            LE PRÉSENTOIR HIGH-TEA · BẤM TỪNG ĐĨA TẦNG ĐỂ KHÁM PHÁ THÁP BÁNH
          </span>
          <h2 className={styles.sectionHeading}>
            Tháp Sứ Trà Chiều 3 Tầng &amp; Ấm Trà Hoa Hồng Mariage Frères
          </h2>
        </div>

        <div className={styles.cakeStandArena}>
          <div className={styles.standFinialRing} aria-hidden="true" />
          <div className={styles.standCentralRod} aria-hidden="true" />

          {HIGH_TEA_TIERS.map((t, idx) => (
            <button
              key={t.tier}
              type="button"
              className={`${styles.tierPlateBtn} ${styles[t.widthClass]} ${selectedTier === idx ? styles.tierPlateActive : ''}`}
              onClick={() => setSelectedTier(idx)}
            >
              <div style={{ fontSize: 11.5, fontWeight: 800, color: 'var(--c-rose)', letterSpacing: '0.08em' }}>
                {t.tier}
              </div>
              <div style={{ fontFamily: 'var(--f-serif)', fontSize: 16.5, margin: '4px 0' }}>
                {t.items}
              </div>
              <small style={{ color: 'var(--c-pistachio)', fontSize: 12 }}>🫖 {t.teaNote}</small>
            </button>
          ))}

          <div className={styles.standPedestalFoot} aria-hidden="true" />

          <button
            type="button"
            className={styles.ribbonBtn}
            onClick={() => {
              cart.addItem({
                dishId: 'high-tea-tower',
                name: 'Tháp Bánh Trà Chiều 3 Tầng + Ấm Trà Mariage Frères (2 Quý Cô)',
                unitPrice: 590000,
                optionSummary: 'Đầy đủ 3 tầng mặn & ngọt',
                image: IMG.french.teaSalon,
              });
              cart.setIsOpen(true);
            }}
          >
            🫖 Đặt Trọn Tháp Trà Chiều 3 Tầng ({formatVnd(590000)} / 2 Khách)
          </button>
        </div>
      </section>

      {/* 5. DÂY RUY-BĂNG TREO 3 ẢNH POLAROID NGHIÊNG (KHÔNG DÙNG CỘT TRÁI 2 Ô!) */}
      <section id="luu-niem" className={styles.section}>
        <div style={{ textAlign: 'center', marginBottom: 14 }}>
          <span style={{ fontFamily: 'var(--f-script)', fontSize: 25, color: 'var(--c-rose)' }}>
            Souvenirs Doux · Lời Nhắn Đính Trên Dây Ruy-băng
          </span>
          <h2 className={styles.sectionHeading}>Khoảnh Khắc Ngọt Ngào Tại Salon Chérie</h2>
        </div>

        <div className={styles.polaroidRibbonLine}>
          {[
            {
              who: 'Bảo Ngọc & Hội bạn thân',
              date: 'Chiều Chủ Nhật · Bàn Cửa Sổ Hoa',
              note: '“Tự tay xếp 6 viên Macaron hồng và xanh hạt dẻ trên web vui cực, đến tiệm nhận hộp thắt nơ lụa đẹp như mơ!”',
            },
            {
              who: 'Mme. Camille Laurent',
              date: 'Khách quen sáng Thứ Bảy',
              note: '“Mùi bơ Pháp Isigny từ mẻ Croissant 9 giờ sáng thơm khắp góc phố. Vỏ bánh giòn rụm đúng chuẩn Paris quê tôi.”',
            },
            {
              who: 'Minh Anh & Hoàng Khang',
              date: 'Kỷ niệm hẹn hò đầu tiên',
              note: '“Tháp bánh 3 tầng bày ra xinh xắn đến mức chụp 50 tấm ảnh chưa nỡ ăn, trà hoa hồng ủ ấm thơm thanh tao.”',
            },
          ].map((p, i) => (
            <article key={i} className={styles.polaroidNote}>
              <span className={styles.washiTape} aria-hidden="true" />
              <p style={{ margin: '0 0 12px', fontSize: 14.2 }}>{p.note}</p>
              <strong style={{ color: 'var(--c-rose)', display: 'block', fontSize: 13.5 }}>
                🎀 {p.who}
              </strong>
              <small style={{ color: 'var(--c-muted)', fontSize: 11.5 }}>{p.date}</small>
            </article>
          ))}
        </div>
      </section>

      {/* 6. BƯU THIẾP MỜI TRÀ CHIỀU PHÁP CÓ TEM THƯ (KHÔNG DÙNG HỘP FORM BÊN PHẢI!) */}
      <section id="buu-thiep" className={styles.section}>
        <div className={styles.frenchPostcard}>
          {/* Mặt trái Bưu thiếp */}
          <div>
            <span style={{ fontFamily: 'var(--f-script)', fontSize: 28, color: 'var(--c-rose)' }}>
              Carte Postale d&apos;Invitation
            </span>
            <h2 className={styles.sectionHeading} style={{ marginTop: 2, fontSize: 26 }}>
              Gửi Bưu Thiếp Giữ Bàn Trà Hoa Hồng
            </h2>
            <p style={{ color: 'var(--c-muted)', fontSize: 14, margin: '0 0 16px' }}>
              Chọn góc ngồi phủ nhung hồng và khung giờ bánh ra lò bạn yêu thích:
            </p>

            <div style={{ display: 'grid', gap: 8 }}>
              {[
                'Bàn Cửa Sổ Hoa Hồng Rue de Rivoli (2–4 khách)',
                'Sofa Nhung Hồng Cạnh Tủ Kính Bánh (4–6 khách)',
                'Ban Công Ngoài Trời Tán Ô Kem (2 khách)',
              ].map((zone) => {
                const active = resv.form.seatingZone === zone;
                return (
                  <button
                    key={zone}
                    type="button"
                    className={styles.flavorSwatchBtn}
                    style={{
                      justifyContent: 'flex-start',
                      background: active ? '#fce7f3' : '#fff',
                      borderColor: active ? 'var(--c-rose)' : '#fbcfe8',
                    }}
                    onClick={() => resv.updateField('seatingZone', zone)}
                  >
                    {active ? '🎀 ' : '○ '}
                    {zone}
                  </button>
                );
              })}
            </div>
          </div>

          <div className={styles.postcardDivider} aria-hidden="true" />

          {/* Mặt phải Bưu thiếp (Tem thư & Dòng kẻ địa chỉ) */}
          <div>
            <div className={styles.postageStamp} aria-hidden="true">
              <span style={{ fontSize: 20 }}>🧁</span>
              <span>PARIS</span>
              <span>14F</span>
            </div>
            <div style={{ fontSize: 11.5, letterSpacing: '0.16em', color: 'var(--c-muted)', marginBottom: 14 }}>
              DESTINATAIRE // CHÉRIE SALON DE THÉ
            </div>

            {resv.confirmed ? (
              <div style={{ clear: 'both', padding: 20, background: '#ecfdf5', borderRadius: 16, border: '2px dashed #10b981' }}>
                <strong style={{ color: '#047857' }}>
                  💌 ĐÃ ĐÓNG DẤU BƯU THIẾP · {resv.confirmed.bookingCode}
                </strong>
                <p style={{ margin: '8px 0 12px', fontSize: 14 }}>
                  Hẹn đón <strong>{resv.confirmed.guestName}</strong> lúc {resv.confirmed.timeSlot} ({resv.confirmed.date}) tại{' '}
                  <em>{resv.confirmed.seatingZone}</em>.
                </p>
                <button type="button" className={styles.ribbonBtn} onClick={resv.resetConfirmation}>
                  Viết bưu thiếp mới
                </button>
              </div>
            ) : (
              <form onSubmit={resv.submitReservation} style={{ clear: 'both', display: 'grid', gap: 12, paddingTop: 6 }}>
                <input
                  className={styles.postcardLineInput}
                  placeholder="✍️ Quý danh người nhận bàn trà..."
                  value={resv.form.guestName}
                  onChange={(e) => resv.updateField('guestName', e.target.value)}
                />
                <input
                  className={styles.postcardLineInput}
                  placeholder="📞 Số điện thoại gửi tin nhắn xác nhận (09...)"
                  value={resv.form.phone}
                  onChange={(e) => resv.updateField('phone', e.target.value)}
                />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <input
                    type="date"
                    className={styles.postcardLineInput}
                    value={resv.form.date}
                    onChange={(e) => resv.updateField('date', e.target.value)}
                  />
                  <select
                    className={styles.postcardLineInput}
                    value={resv.form.timeSlot}
                    onChange={(e) => resv.updateField('timeSlot', e.target.value)}
                  >
                    <option value="09:30">09:30 — Croissant Sáng</option>
                    <option value="14:30">14:30 — High Tea 3 Tầng</option>
                    <option value="19:00">19:00 — Dessert &amp; Trà</option>
                  </select>
                </div>
                {resv.error && <div style={{ color: '#be185d', fontSize: 13 }}>{resv.error}</div>}
                <button type="submit" className={styles.ribbonBtn} style={{ marginTop: 6 }}>
                  💌 Đóng Dấu Sáp Gửi Bưu Thiếp Đặt Bàn
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 7. FOOTER 3 CỘT TIỆM BÁNH */}
      <footer className={styles.boutiqueFooter}>
        <div className={styles.footerGrid}>
          <div>
            <strong style={{ fontFamily: 'var(--f-script)', fontSize: 26, color: '#f9a8d4' }}>
              Giờ Ra Lò Bánh Nóng
            </strong>
            <p style={{ fontSize: 13.5, margin: '6px 0 0', opacity: 0.9 }}>
              Mẻ Croissant bơ Pháp: 08:00 &amp; 15:00
              <br />
              Mở cửa mỗi ngày: 08:00 – 22:00
            </p>
          </div>
          <div>
            <strong style={{ fontFamily: 'var(--f-script)', fontSize: 26, color: '#f9a8d4' }}>
              Chérie Salon de Thé
            </strong>
            <p style={{ fontSize: 13.5, margin: '6px 0 0', opacity: 0.9 }}>
              14 Đồng Khởi, Quận 1, TP.HCM
              <br />
              100% Bơ Isigny AOP &amp; Hạnh nhân Pháp
            </p>
          </div>
          <div>
            <strong style={{ fontFamily: 'var(--f-script)', fontSize: 26, color: '#f9a8d4' }}>
              Quà Tặng Hộp Lụa
            </strong>
            <p style={{ fontSize: 13.5, margin: '6px 0 0', opacity: 0.9 }}>
              Thắt nơ ruy-băng &amp; viết thiệp tay miễn phí
              <br />
              Giao bánh xe lạnh bảo quản 4°C
            </p>
          </div>
        </div>
      </footer>

      {cart.isOpen && (
        <div className={styles.drawerBackdrop} onClick={() => cart.setIsOpen(false)}>
          <aside className={styles.drawerPanel} onClick={(e) => e.stopPropagation()}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '2px dashed #f472b6', paddingBottom: 12 }}>
                <strong style={{ fontFamily: 'var(--f-script)', fontSize: 28, color: 'var(--c-rose)' }}>
                  Túi Quà Chérie
                </strong>
                <button
                  type="button"
                  onClick={() => cart.setIsOpen(false)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 18 }}
                >
                  ✕
                </button>
              </div>
              {cart.lastOrderCode ? (
                <p style={{ color: '#059669', fontWeight: 700, marginTop: 16 }}>
                  Đã thắt nơ chuẩn bị hộp bánh: {cart.lastOrderCode}
                </p>
              ) : cart.items.length === 0 ? (
                <p style={{ color: 'var(--c-muted)', marginTop: 18 }}>Túi quà đang trống.</p>
              ) : (
                cart.items.map((it) => (
                  <div
                    key={it.key}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      padding: '12px 0',
                      borderBottom: '1px dashed #f9a8d4',
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 700 }}>{it.name}</div>
                      {it.optionSummary && (
                        <div style={{ fontSize: 11.5, color: 'var(--c-rose)' }}>{it.optionSummary}</div>
                      )}
                      <small>
                        {formatVnd(it.unitPrice)} × {it.quantity}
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
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, marginBottom: 10 }}>
                  <span>Tổng túi quà:</span>
                  <span style={{ color: 'var(--c-rose)' }}>{formatVnd(cart.totalAmount)}</span>
                </div>
                <input
                  className={styles.pastelInput}
                  style={{ width: '100%', marginBottom: 10 }}
                  placeholder="Số điện thoại nhận bánh (09...)"
                  value={orderPhone}
                  onChange={(e) => setOrderPhone(e.target.value)}
                />
                {cart.orderError && (
                  <div style={{ color: '#be185d', fontSize: 12.5, marginBottom: 8 }}>
                    {cart.orderError}
                  </div>
                )}
                <button
                  type="button"
                  className={styles.ribbonBtn}
                  style={{ width: '100%' }}
                  onClick={() => cart.submitOrder(orderPhone)}
                >
                  Đặt Hộp Bánh Thắt Nơ Giao Xe Lạnh
                </button>
              </div>
            )}
          </aside>
        </div>
      )}
    </div>
  );
};
