import React, { useState } from 'react';
import { RotateCw, Utensils } from 'lucide-react';
import { DemoNavigatorBar } from '../../components/shared/DemoNavigatorBar';
import {
  ConceptReveal,
  ScrollProgressRibbon,
} from '../../components/shared/ConceptSignatureFx';
import { BorderGlow, ShinyText } from '../../components/reactbits';
import { IMG } from '../../data/conceptsCatalog';
import { DishItem } from '../../types/concept';
import { formatVnd, scrollToSection, useDocumentTheme } from '../../hooks/useDocumentTheme';
import { useMenuFilter } from '../../hooks/useMenuFilter';
import { useCartEngine } from '../../hooks/useCartEngine';
import { useReservationEngine } from '../../hooks/useReservationEngine';
import styles from './VietnameseHeritagePage.module.css';

const VN_DISHES: DishItem[] = [
  {
    id: 'vn-1',
    name: 'Phở Bò Wagyu Nước Dùng Xương Ống Ninh 24 Giờ',
    category: 'mienbac',
    regionTag: 'Tinh Hoa Hà Thành',
    price: 185000,
    description: 'Thảo quả nướng thơm, gừng già đập dập, bánh phở tráng tay mềm mướt & bò tái lăn.',
    image: IMG.vietnamese.hero,
    featured: true,
  },
  {
    id: 'vn-2',
    name: 'Cá Bống Sông Trà Kho Tiêu Xanh Niêu Đất Củi Nhãn',
    category: 'mientrung',
    regionTag: 'Mỹ Vị Cố Đô Huế',
    price: 215000,
    description: 'Kho liu riu 6 tiếng trong niêu đất nung, thịt cá săn chắc thấm đẫm nước màu dừa.',
    image: IMG.vietnamese.claypot,
    featured: true,
  },
  {
    id: 'vn-3',
    name: 'Bún Thang Phố Cổ & Tôm Khô Cà Mau Giã Tay',
    category: 'mienbac',
    regionTag: 'Di Sản Kinh Kỳ',
    price: 165000,
    description: '20 nguyên liệu thái chỉ mỏng như tơ, điểm một giọt tinh dầu cà cuống gia truyền.',
    image: IMG.vietnamese.bun,
    featured: true,
  },
  {
    id: 'vn-4',
    name: 'Gỏi Cuốn Tôm Càng Sông & Nem Lụi Nướng Mía Tươi',
    category: 'miennam',
    regionTag: 'Hào Sảng Phương Nam',
    price: 155000,
    description: 'Rau sống vườn nhà 9 vị, chấm tương đậu phộng gan heo rang mè béo ngậy.',
    image: IMG.vietnamese.rolls,
  },
  {
    id: 'vn-5',
    name: 'Cơm Hấp Lá Sen Hồ Tây Nhân Hạt Sen & Xá Xíu Nấm Hương',
    category: 'mienbac',
    regionTag: 'Thanh Tao Mùa Hạ',
    price: 195000,
    description: 'Gạo tám thơm ủ trong lá sen tươi sớm mai, dẻo ngọt thanh khiết.',
    image: IMG.vietnamese.lotusFeast,
  },
];

const FAMILY_TRAYS = [
  {
    id: 'bac',
    title: 'Bình Phong I · Mâm Cơm Kinh Kỳ (Bắc Bộ)',
    price: 890000,
    courses: 'Chả cá Lã Vọng thì là · Thịt đông dưa hành · Canh cua cà pháo · Chè sen nhãn lồng',
    note: 'Thanh tao, tinh tế từng lát thái chỉ, đậm hồn phố cổ ngàn năm.',
  },
  {
    id: 'trung',
    title: 'Bình Phong II · Mâm Ngự Thiện Cố Đô (Miền Trung)',
    price: 950000,
    courses: 'Nem công chả phượng · Cá bống kho niêu · Thịt luộc tôm chua Huế · Bánh ít lá gai',
    note: 'Cầu kỳ cung đình, hương sả ớt nồng ấm quyến rũ.',
  },
  {
    id: 'nam',
    title: 'Bình Phong III · Mâm Điền Chủ Lục Tỉnh (Nam Bộ)',
    price: 860000,
    courses: 'Cá lóc quay me · Thịt kho tàu nước dừa · Canh chua bông điên điển · Bánh da lợn',
    note: 'Phóng khoáng phù sa, ngọt hậu nước dừa tươi Bến Tre.',
  },
];

const VILLA_ROOMS = [
  {
    name: 'Phòng Sơn Mài Khổng Tước',
    desc: '6–12 vị · Bàn tròn mâm đồng xoay riêng tư',
  },
  {
    name: 'Hiên Đèn Lồng Hồ Sen',
    desc: '2–4 vị · Ngắm cá chép vàng & gió vườn trúc',
  },
  {
    name: 'Sảnh Nhạc Cổ Đàn Tranh',
    desc: '4–8 vị · Thưởng thức độc tấu Tỳ Bà 19:00',
  },
];

export const VietnameseHeritagePage: React.FC = () => {
  useDocumentTheme('ĐÔNG ĐÔ CỔ QUÁN — Peacock Jade Indochine Palace', '#061f1a');
  const { activeCategory, setActiveCategory, searchQuery, setSearchQuery, filteredDishes } =
    useMenuFilter(VN_DISHES);
  const cart = useCartEngine('vietnamese');
  const resv = useReservationEngine('vietnamese', VILLA_ROOMS[0].name);
  const [bowlStep, setBowlStep] = useState(0);
  const [wingIdx, setWingIdx] = useState(0);
  const [orderPhone, setOrderPhone] = useState('');

  const activeBowlIdx = ((bowlStep % 5) + 5) % 5;
  const spotlightDish = VN_DISHES[activeBowlIdx];

  return (
    <div className={styles.root}>
      <ScrollProgressRibbon gradient="linear-gradient(90deg, #9e1f1c, #dfb15b, #10b981)" />
      <DemoNavigatorBar currentSlug="08-vietnamese-heritage" positionOverride="bottom-left" />

      {/* 1. MÁI HIÊN ĐÈN LỒNG LỤA ĐUNG ĐƯA & BIỂN HOÀNH PHI SƠN THẾP CHÍNH GIỮA */}
      <header id="top" className={styles.imperialMasthead}>
        <div className={styles.lanternEaveBar} aria-hidden="true">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className={styles.hangingLantern}
              style={
                {
                  '--sw-dur': `${3.8 + (i % 3) * 0.7}s`,
                  '--sw-dly': `${i * 0.4}s`,
                } as React.CSSProperties
              }
            >
              <span className={styles.lanternCord} />
              <span className={`${styles.lanternBody} ${i % 2 === 1 ? styles.lanternBodyJade : ''}`} />
              <span className={styles.lanternTassel} />
            </div>
          ))}
        </div>

        <div className={styles.plaqueCenterWrap}>
          <a href="#top" className={styles.royalPlaque}>
            <span className={styles.plaqueTitle}>❖ ĐÔNG ĐÔ CỔ QUÁN ❖</span>
            <span className={styles.plaqueSub}>Biệt Thự Sơn Mài Đông Dương · Khởi Lập 1954</span>
          </a>

          <nav className={styles.woodenSlatNav} aria-label="Điều hướng Đông Đô Cổ Quán">
            <a href="#mam-dong" className={styles.slatLink}>
              Mâm Đồng Xoay 360°
            </a>
            <a href="#binh-phong" className={styles.slatLink}>
              Bình Phong Tam Miền
            </a>
            <a href="#thuc-don" className={styles.slatLink}>
              Mộc Bản Ngự Thiện
            </a>
            <a href="#liendoi" className={styles.slatLink}>
              Tam Liễn Tri Ân
            </a>
            <a href="#thiep-moi" className={styles.slatLink}>
              Thiệp Hồng Đặt Tiệc
            </a>
          </nav>
        </div>
      </header>

      {/* LỆNH BÀI ẤN ĐỎ (Nổi góc phải trên Desktop, neo gọn dưới mái hiên trên Mobile) */}
      <button
        type="button"
        className={styles.floatingJadeToken}
        onClick={() => cart.setIsOpen(true)}
      >
        <span>印</span>
        <span>Mâm Đồng Đã Chọn ({cart.totalCount})</span>
      </button>

      {/* 2. HERO MÂM ĐỒNG TRÒN XOAY 360° — 5 BÁT SỨ QUÂY QUẦN CHÉN NƯỚC MẮM NHĨ */}
      <section id="mam-dong" className={styles.indochineHero}>
        <div className={styles.brassTrayStage}>
          <div
            className={styles.brassTrayDisc}
            style={{ transform: `rotate(${-bowlStep * 72}deg)` }}
          >
            {VN_DISHES.map((dish, idx) => {
              const rad = ((idx * 72 - 90) * Math.PI) / 180;
              const radiusPct = 36;
              const leftPct = 50 + radiusPct * Math.cos(rad);
              const topPct = 50 + radiusPct * Math.sin(rad);
              return (
                <button
                  key={dish.id}
                  type="button"
                  title={dish.name}
                  className={`${styles.orbitBowlBtn} ${activeBowlIdx === idx ? styles.orbitBowlActive : ''}`}
                  style={{
                    left: `calc(${leftPct.toFixed(2)}% - 47px)`,
                    top: `calc(${topPct.toFixed(2)}% - 47px)`,
                    transform: `rotate(${bowlStep * 72}deg)`,
                  }}
                  onClick={() => setBowlStep(idx)}
                >
                  <img src={dish.image} alt={dish.name} />
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className={styles.centerFishSauceBowl}
            onClick={() => setBowlStep((s) => s + 1)}
            title="Bấm xoay Mâm Đồng 72°"
          >
            <RotateCw size={16} style={{ marginBottom: 3 }} />
            <span>
              XOAY MÂM
              <br />
              ĐỒNG 360°
            </span>
          </button>
        </div>

        <div>
          <span style={{ color: 'var(--c-gold)', fontWeight: 700, fontSize: 12.5, letterSpacing: '0.12em' }}>
            <ShinyText color="#dfb15b" shineColor="#fef3c7" speed={4} trigger="view">
              ❖ NGHI THỨC ĐOÀN VIÊN · BẤM CHÉN NƯỚC MẮM ĐỂ XOAY MÂM ĐỒNG
            </ShinyText>
          </span>
          <h1 className={styles.heroTitle}>
            Quây Quần Bên Mâm Đồng Xoay Tròn Giữa Không Gian Ngọc Khổng Tước
          </h1>

          <BorderGlow
            backgroundColor="#0d332d"
            borderRadius={14}
            glowColor="42 72 62"
            colors={['#dfb15b', '#10b981', '#9e1f1c']}
            fillOpacity={0.18}
          >
            <div
              style={{
                background: 'var(--c-jade-mid)',
                border: '1.5px solid var(--c-gold)',
                borderRadius: '14px 3px 14px 3px',
                padding: 20,
              }}
            >
            <div style={{ fontSize: 12, color: '#fde68a', fontWeight: 700 }}>
              🏮 BÁT SỨ CHÍNH DIỆN (#{activeBowlIdx + 1}/5 · {spotlightDish.regionTag}):
            </div>
            <h2 style={{ fontFamily: 'var(--f-heading)', fontSize: 22, margin: '6px 0', color: '#fff' }}>
              {spotlightDish.name}
            </h2>
            <p style={{ margin: '0 0 14px', fontSize: 14.5, color: 'var(--c-muted)' }}>
              {spotlightDish.description}
            </p>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
              <strong style={{ fontFamily: 'var(--f-heading)', fontSize: 22, color: 'var(--c-gold)' }}>
                {formatVnd(spotlightDish.price)}
              </strong>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className={`${styles.goldBtn} ${styles.cinnabarBtn}`}
                  onClick={() => setBowlStep((s) => s + 1)}
                >
                  Xoay Món Kế ↻
                </button>
                <button
                  type="button"
                  className={styles.goldBtn}
                  onClick={() => {
                    cart.addItem({
                      dishId: spotlightDish.id,
                      name: spotlightDish.name,
                      unitPrice: spotlightDish.price,
                      optionSummary: spotlightDish.regionTag,
                      image: spotlightDish.image,
                    });
                    cart.setIsOpen(true);
                  }}
                >
                  + Đóng Ấn Gắp Món
                </button>
              </div>
            </div>
            </div>
          </BorderGlow>

          <button
            type="button"
            className={styles.goldBtn}
            style={{ marginTop: 18 }}
            onClick={() => scrollToSection('thiep-moi')}
          >
            Viết Thiệp Hồng Đặt Phòng Sơn Mài ↓
          </button>
        </div>
      </section>

      <div className={styles.tileBorder} aria-hidden="true" />

      {/* 3. BÌNH PHONG SƠN MÀI 3 CÁNH MỞ RỘNG */}
      <section id="binh-phong" className={styles.section}>
        <ConceptReveal persona="vietnamese">
          <div style={{ textAlign: 'center', marginBottom: 20 }}>
            <span style={{ color: 'var(--c-gold)', fontSize: 12.5, fontWeight: 700, letterSpacing: '0.12em' }}>
              BÌNH PHONG SƠN THẾP · CHẠM ĐỂ MỞ RỘNG TỪNG CÁNH YẾN TIỆC
            </span>
            <h2 className={styles.sectionHeading}>Tam Đại Yến Tiệc Đoàn Viên Ba Miền</h2>
          </div>

          <div className={styles.foldingScreen}>
            {FAMILY_TRAYS.map((tr, i) => (
              <div
                key={tr.id}
                className={`${styles.screenWing} ${wingIdx === i ? styles.screenWingActive : ''}`}
                onMouseEnter={() => setWingIdx(i)}
                onClick={() => setWingIdx(i)}
              >
                <div>
                  <span style={{ color: '#fde68a', fontSize: 12, fontWeight: 700 }}>CÁNH 0{i + 1}</span>
                  <h3 style={{ fontFamily: 'var(--f-heading)', fontSize: 21, margin: '6px 0 10px' }}>
                    {tr.title}
                  </h3>
                  <p style={{ fontSize: 14, color: '#e2ece9', margin: '0 0 10px' }}>{tr.courses}</p>
                  <p style={{ fontSize: 13, color: '#fde68a', margin: 0 }}>{tr.note}</p>
                </div>
                <div style={{ marginTop: 18, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                  <strong style={{ fontFamily: 'var(--f-heading)', fontSize: 20, color: 'var(--c-gold)' }}>
                    {formatVnd(tr.price)}
                  </strong>
                  <button
                    type="button"
                    className={styles.goldBtn}
                    style={{ height: 36, padding: '0 14px', fontSize: 13 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      cart.addItem({
                        dishId: `tray-${tr.id}`,
                        name: tr.title,
                        unitPrice: tr.price,
                        optionSummary: 'Mâm đồng 4 khách + Ấm trà sen Hồ Tây',
                        image: IMG.vietnamese.claypot,
                      });
                      cart.setIsOpen(true);
                    }}
                  >
                    <Utensils size={13} />
                    Đặt Mâm Này
                  </button>
                </div>
              </div>
            ))}
          </div>
        </ConceptReveal>
      </section>

      {/* 4. CUỘN THỰC ĐƠN MỘC BẢN CUNG ĐÌNH (KHÔNG DÙNG CARD GRID!) */}
      <section id="thuc-don" className={styles.section}>
        <ConceptReveal persona="vietnamese">
          <div className={styles.woodblockBoard}>
            <div style={{ textAlign: 'center', marginBottom: 22 }}>
              <span style={{ color: '#fde68a', fontSize: 12, letterSpacing: '0.18em' }}>
                ❖ MỘC BẢN NGỰ THIỆN · CHẾ BIẾN NIÊU ĐẤT &amp; LÁ SEN ❖
              </span>
              <h2 className={styles.sectionHeading} style={{ marginBottom: 6 }}>
                Sổ Thực Đơn Khắc Vàng Đông Đô
              </h2>
            </div>

            <div className={styles.woodblockToolbar}>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {[
                  { id: 'all', label: 'Toàn Bộ Mộc Bản' },
                  { id: 'mienbac', label: 'Kinh Kỳ Bắc Bộ' },
                  { id: 'mientrung', label: 'Ngự Thiện Huế' },
                  { id: 'miennam', label: 'Phù Sa Nam Bộ' },
                ].map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    className={
                      activeCategory === c.id
                        ? styles.goldBtn
                        : `${styles.goldBtn} ${styles.cinnabarBtn}`
                    }
                    style={{ height: 36, padding: '0 14px', fontSize: 13 }}
                    onClick={() => setActiveCategory(c.id)}
                  >
                    {c.label}
                  </button>
                ))}
              </div>

              <input
                type="search"
                className={styles.jadeInput}
                style={{ width: 255, height: 38 }}
                placeholder="Tra lục món cổ truyền..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className={styles.ledgerList}>
              {filteredDishes.map((dish) => (
                <div key={dish.id} className={styles.ledgerRow}>
                  <img src={dish.image} alt={dish.name} className={styles.porcelainMedallion} />

                  <div>
                    <div className={styles.ledgerTitleLine}>
                      <h3 style={{ fontFamily: 'var(--f-heading)', fontSize: 20, margin: 0, color: '#fffbeb' }}>
                        {dish.name}
                      </h3>
                      <span className={styles.ledgerDots} aria-hidden="true" />
                      <strong style={{ fontFamily: 'var(--f-heading)', fontSize: 20, color: 'var(--c-gold)' }}>
                        {formatVnd(dish.price)}
                      </strong>
                    </div>
                    <div style={{ fontSize: 12, color: '#fde68a', margin: '2px 0 4px' }}>
                      ❖ {dish.regionTag}
                    </div>
                    <p style={{ margin: 0, fontSize: 13.8, color: 'var(--c-muted)' }}>
                      {dish.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    className={styles.sealOrderBtn}
                    onClick={() => {
                      cart.addItem({
                        dishId: dish.id,
                        name: dish.name,
                        unitPrice: dish.price,
                        optionSummary: dish.regionTag,
                        image: dish.image,
                      });
                      cart.setIsOpen(true);
                    }}
                  >
                    印 Dọn Lên Mâm
                  </button>
                </div>
              ))}
            </div>
          </div>
        </ConceptReveal>
      </section>

      {/* 5. TAM LIỄN THƯ PHÁP TREO DỌC CÓ TUA RUA (KHÔNG DÙNG CỘT TRÁI 2 Ô REVIEW!) */}
      <section id="liendoi" className={styles.section}>
        <div style={{ textAlign: 'center' }}>
          <span style={{ color: 'var(--c-gold)', fontSize: 12.5, letterSpacing: '0.15em' }}>
            ❖ LƯU BÚT TRI ÂN TRÊN LIỄN LỤA ❖
          </span>
          <h2 className={styles.sectionHeading}>Tam Liễn Tri Kỷ Viếng Thăm Biệt Thự</h2>
        </div>

        <div className={styles.scrollCoupletsGrid}>
          {[
            {
              seal: '福',
              quote:
                '“Xoay chiếc mâm đồng chọn từng bát bún thang, cá bống kho niêu gợi nhớ trọn vẹn mâm cơm đoàn viên Hà Nội xưa.”',
              author: 'Gia đình Bác Nguyễn Trọng Hiếu',
              sub: 'Khách tri kỷ 12 năm · Phòng Khổng Tước',
            },
            {
              seal: '祿',
              quote:
                '“Sắc xanh ngọc khổng tước, bình phong sơn thếp và tiếng đàn tranh lúc 19 giờ tạo nên đêm tiếp tân ngoại giao hoàn mỹ.”',
              author: 'Ms. Claire Dubois',
              sub: 'Tham tán Văn hóa Pháp tại TP.HCM',
            },
            {
              seal: '壽',
              quote:
                '“Cơm hấp lá sen mở ra thơm ngát cả bàn, nước dùng phở bò ninh xương ống trong vắt ngọt hậu không nơi nào sánh kịp.”',
              author: 'Nghệ nhân Trà Đạo Trần Vũ',
              sub: 'Tiệc mừng thọ đại gia đình 18 vị',
            },
          ].map((item, i) => (
            <article key={i} className={styles.hangingScrollCard}>
              <div className={styles.scrollStampCircle}>{item.seal}</div>
              <p style={{ fontFamily: 'var(--f-accent)', fontStyle: 'italic', fontSize: 15.5, margin: 0 }}>
                {item.quote}
              </p>
              <div>
                <strong style={{ color: 'var(--c-gold)', display: 'block', fontSize: 14 }}>
                  {item.author}
                </strong>
                <small style={{ color: 'var(--c-muted)', fontSize: 12 }}>{item.sub}</small>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 6. THIỆP HỒNG ĐẠI YẾN ĐÔNG DƯƠNG CHÍNH GIỮA (KHÔNG DÙNG KHUNG FORM BÊN PHẢI!) */}
      <section id="thiep-moi" className={styles.section}>
        <div className={styles.royalInvitationCard}>
          <span style={{ color: '#fde68a', fontSize: 12.5, letterSpacing: '0.2em' }}>
            ╔═══ ❖ THIỆP HỒNG ĐẶT TIỆC ĐOÀN VIÊN ❖ ═══╗
          </span>
          <h2 className={styles.sectionHeading} style={{ color: '#fde68a', marginTop: 10 }}>
            Kính Mời Quý Khách Chọn Phòng Sơn Mài &amp; Giờ Khai Tiệc
          </h2>
          <p style={{ color: '#fecaca', maxWidth: 620, margin: '0 auto', fontSize: 14.5 }}>
            Quản gia sẽ thắp sẵn trầm hương Quế Quảng và chuẩn bị ấm trà sen ướp sớm mai trước giờ quý
            khách quang lâm 15 phút.
          </p>

          <div className={styles.salonRoomGrid}>
            {VILLA_ROOMS.map((rm) => {
              const active = resv.form.seatingZone === rm.name;
              return (
                <button
                  key={rm.name}
                  type="button"
                  className={`${styles.roomPlaqueBtn} ${active ? styles.roomPlaqueBtnActive : ''}`}
                  onClick={() => resv.updateField('seatingZone', rm.name)}
                >
                  <strong style={{ fontFamily: 'var(--f-heading)', color: '#fde68a', display: 'block', fontSize: 16 }}>
                    {active ? '🏮 ' : '❖ '}
                    {rm.name}
                  </strong>
                  <small style={{ color: '#f5deb0', fontSize: 12 }}>{rm.desc}</small>
                </button>
              );
            })}
          </div>

          {resv.confirmed ? (
            <div style={{ padding: 24, background: 'rgba(6, 78, 59, 0.85)', border: '1.5px solid #fde68a', borderRadius: 8 }}>
              <strong style={{ color: '#fde68a', fontSize: 18 }}>
                印 ĐÃ PHÊ ẤN GIỮ PHÒNG · MÃ THIỆP: {resv.confirmed.bookingCode}
              </strong>
              <p style={{ margin: '8px 0 14px' }}>
                Trân trọng cung nghinh quý khách <strong>{resv.confirmed.guestName}</strong> tại{' '}
                <em>{resv.confirmed.seatingZone}</em> vào lúc {resv.confirmed.timeSlot} ({resv.confirmed.date}).
              </p>
              <button type="button" className={styles.goldBtn} onClick={resv.resetConfirmation}>
                Viết Thiệp Đặt Lịch Mới
              </button>
            </div>
          ) : (
            <form onSubmit={resv.submitReservation}>
              <div className={styles.invitationFormRow}>
                <input
                  className={styles.jadeInput}
                  placeholder="Quý danh người đặt thiệp"
                  value={resv.form.guestName}
                  onChange={(e) => resv.updateField('guestName', e.target.value)}
                />
                <input
                  className={styles.jadeInput}
                  placeholder="Số điện thoại liên lạc (09...)"
                  value={resv.form.phone}
                  onChange={(e) => resv.updateField('phone', e.target.value)}
                />
                <input
                  type="date"
                  className={styles.jadeInput}
                  value={resv.form.date}
                  onChange={(e) => resv.updateField('date', e.target.value)}
                />
                <select
                  className={styles.jadeInput}
                  value={resv.form.timeSlot}
                  onChange={(e) => resv.updateField('timeSlot', e.target.value)}
                >
                  <option value="11:30">11:30 — Tiệc Trưa Thanh Nhã</option>
                  <option value="18:30">18:30 — Đêm Đàn Tranh &amp; Đèn Lồng</option>
                  <option value="20:00">20:00 — Yến Tiệc Khuya</option>
                </select>
              </div>

              {resv.error && (
                <div style={{ color: '#fde047', fontSize: 13.5, marginTop: 10 }}>{resv.error}</div>
              )}

              <div style={{ marginTop: 18 }}>
                <button type="submit" className={styles.goldBtn} style={{ height: 46, padding: '0 34px', fontSize: 15.5 }}>
                  印 Đóng Ấn Son Xác Nhận Thiệp Hồng
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* 7. SÂN ĐÌNH 3 CỘT ĐỐI XỨNG FOOTER */}
      <footer className={styles.palaceFooter}>
        <div className={styles.footerColumns}>
          <div>
            <strong style={{ fontFamily: 'var(--f-heading)', color: 'var(--c-gold)', fontSize: 17 }}>
              ❖ DI SẢN BIỆT THỰ 1954
            </strong>
            <p style={{ fontSize: 13.5, margin: '8px 0 0' }}>
              48 Phan Bội Châu, Quận 1, TP.HCM
              <br />
              Kiến trúc Đông Dương nguyên bản &amp; Vườn sen cổ
            </p>
          </div>
          <div>
            <strong style={{ fontFamily: 'var(--f-heading)', color: 'var(--c-gold)', fontSize: 17 }}>
              ❖ GIỜ KHAI YẾN &amp; NHẠC CỔ
            </strong>
            <p style={{ fontSize: 13.5, margin: '8px 0 0' }}>
              Trưa: 10:30 – 14:30 · Tối: 17:30 – 22:30
              <br />
              Độc tấu Đàn Tranh &amp; Tỳ Bà lúc 19:00 hàng đêm
            </p>
          </div>
          <div>
            <strong style={{ fontFamily: 'var(--f-heading)', color: 'var(--c-gold)', fontSize: 17 }}>
              ❖ NGHI THỨC ĐÓN TIẾP
            </strong>
            <p style={{ fontSize: 13.5, margin: '8px 0 0' }}>
              Đỗ xe Valet riêng trước cổng gỗ lim
              <br />
              Đường dây Quản gia: 028 3822 1954
            </p>
          </div>
        </div>
      </footer>

      {cart.isOpen && (
        <div className={styles.drawerBackdrop} onClick={() => cart.setIsOpen(false)}>
          <aside className={styles.drawerPanel} onClick={(e) => e.stopPropagation()}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--c-gold)', paddingBottom: 12 }}>
                <strong style={{ fontFamily: 'var(--f-heading)', fontSize: 20, color: 'var(--c-gold)' }}>
                  印 Mâm Đồng Đã Chọn
                </strong>
                <button
                  type="button"
                  className={styles.goldBtn}
                  style={{ height: 32, padding: '0 12px' }}
                  onClick={() => cart.setIsOpen(false)}
                >
                  Đóng
                </button>
              </div>
              {cart.lastOrderCode ? (
                <div style={{ marginTop: 18, padding: 16, background: '#064e3b', borderRadius: 10 }}>
                  <strong>Đã ghi nhận mâm đặt trước: {cart.lastOrderCode}</strong>
                </div>
              ) : cart.items.length === 0 ? (
                <p style={{ color: 'var(--c-muted)', marginTop: 20 }}>Mâm đồng hiện đang trống.</p>
              ) : (
                cart.items.map((it) => (
                  <div
                    key={it.key}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '12px 0',
                      borderBottom: '1px dashed rgba(223,177,91,0.3)',
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 14.5 }}>{it.name}</div>
                      <div style={{ fontSize: 12.5, color: 'var(--c-gold)' }}>
                        {formatVnd(it.unitPrice)} × {it.quantity}
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: 6 }}>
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
              <div style={{ paddingTop: 14, borderTop: '1px solid var(--c-gold)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, marginBottom: 10 }}>
                  <span>Tổng lễ vật mâm đồng:</span>
                  <span style={{ color: 'var(--c-gold)' }}>{formatVnd(cart.totalAmount)}</span>
                </div>
                <input
                  className={styles.jadeInput}
                  style={{ width: '100%', marginBottom: 10 }}
                  placeholder="Số điện thoại xác nhận (09...)"
                  value={orderPhone}
                  onChange={(e) => setOrderPhone(e.target.value)}
                />
                {cart.orderError && (
                  <div style={{ color: '#fca5a5', fontSize: 12.5, marginBottom: 8 }}>{cart.orderError}</div>
                )}
                <button
                  type="button"
                  className={styles.goldBtn}
                  style={{ width: '100%' }}
                  onClick={() => cart.submitOrder(orderPhone)}
                >
                  Gửi Bếp Ngự Thiện Chuẩn Bị Trước
                </button>
              </div>
            )}
          </aside>
        </div>
      )}
    </div>
  );
};
