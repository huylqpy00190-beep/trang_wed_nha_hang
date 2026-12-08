import React, { useState } from 'react';
import { CloudRain, Leaf, Moon, Sun } from 'lucide-react';
import { DemoNavigatorBar } from '../../components/shared/DemoNavigatorBar';
import {
  ConceptReveal,
  ScrollProgressRibbon,
} from '../../components/shared/ConceptSignatureFx';
import { LocalizedBlurText } from '../../components/reactbits';
import { IMG } from '../../data/conceptsCatalog';
import { DishItem } from '../../types/concept';
import { formatVnd, scrollToSection, useDocumentTheme } from '../../hooks/useDocumentTheme';
import { useMenuFilter } from '../../hooks/useMenuFilter';
import { useCartEngine } from '../../hooks/useCartEngine';
import { useReservationEngine } from '../../hooks/useReservationEngine';
import styles from './TropicalGardenPage.module.css';

const GARDEN_DISHES: DishItem[] = [
  {
    id: 'tr-1',
    name: 'Gỏi Bưởi Hồng Làng Bưởi Biên Hòa & Tôm Sú Nướng Mía',
    category: 'khaivi',
    farmOrigin: '🌿 Vườn hữu cơ Đồng Nai',
    price: 185000,
    description: 'Tép bưởi mọng nước trộn rau thơm hái tại vườn, nước mắm chanh dây thanh mát.',
    image: IMG.tropical.greenSalad,
    featured: true,
  },
  {
    id: 'tr-2',
    name: 'Khay Brunch Sân Vườn Ban Mai — Trứng Gà Đồi & Bánh Mì Hạt',
    category: 'brunch',
    farmOrigin: '☀️ Thu hoạch sáng sớm Đà Lạt',
    price: 215000,
    description: 'Nấm hương rừng áp chảo bơ thảo mộc, cà chua chùm nướng và phô mai Ricotta tươi.',
    image: IMG.tropical.brunch,
    featured: true,
  },
  {
    id: 'tr-3',
    name: 'Cá Chẽm Hấp Lá Sen Non & Gừng Sẻ Rừng',
    category: 'monchinh',
    farmOrigin: '🪷 Đầm sen sinh thái Củ Chi',
    price: 345000,
    description: 'Thịt cá ngọt thanh quyện hương lá sen thơm dịu, không chiên xào nhiều dầu mỡ.',
    image: IMG.tropical.herbDish,
    featured: true,
  },
  {
    id: 'tr-4',
    name: 'Trà Hoa Đậu Biếc Ủ Lạnh Cam Vàng & Mật Ong Hoa Nhãn',
    category: 'douong',
    farmOrigin: '🍯 Mật ong nguyên chất Tây Nguyên',
    price: 85000,
    description: 'Giải nhiệt tức thì dưới tán cây cổ thụ với hương sả chanh và hoa nhài tươi.',
    image: IMG.tropical.botanicalDrink,
  },
];

const GARDEN_ZONES = [
  {
    name: 'Sảnh Nhà Kính Máy Lạnh (Glasshouse)',
    tag: '24°C mát lạnh · Ngắm trọn mưa rơi trên mái kính',
    seats: 'Còn 6 bàn trống',
    photo: IMG.tropical.hero,
  },
  {
    name: 'Bàn Gỗ Bên Hồ Cá Koi & Thác Nước',
    tag: 'Thoáng gió tự nhiên · Trẻ nhỏ yêu thích',
    seats: 'Còn 4 bàn trống',
    photo: IMG.tropical.greenSalad,
  },
  {
    name: 'Chòi Riêng Dưới Tán Cây Cổ Thụ 60 Năm',
    tag: 'Riêng tư cho gia đình 6–12 người',
    seats: 'Còn 2 chòi trống',
    photo: IMG.tropical.herbDish,
  },
  {
    name: 'Thảm Cỏ Đèn Đom Đóm & Acoustic Đêm',
    tag: 'Sức chứa 20–80 khách ngoài trời',
    seats: 'Nhận đặt tiệc trước',
    photo: IMG.tropical.gardenCafe,
  },
];

type WeatherMode = 'sun' | 'rain' | 'night';

export const TropicalGardenPage: React.FC = () => {
  const [weather, setWeather] = useState<WeatherMode>('sun');
  const isNight = weather === 'night';
  useDocumentTheme(
    'LÁ & SƯƠNG — Rainforest Conservatory Demo',
    weather === 'night' ? '#0b2117' : weather === 'rain' ? '#dcebe5' : '#e8f6ee'
  );
  const { activeCategory, setActiveCategory, searchQuery, setSearchQuery, filteredDishes } =
    useMenuFilter(GARDEN_DISHES);
  const cart = useCartEngine('tropical');
  const resv = useReservationEngine('tropical', GARDEN_ZONES[0].name);

  return (
    <div
      className={`${styles.root} ${weather === 'night' ? styles.nightMode : ''} ${weather === 'rain' ? styles.rainMode : ''}`}
    >
      <ScrollProgressRibbon gradient="linear-gradient(90deg, #0d5c46, #84cc16, #f4a261)" />
      <DemoNavigatorBar currentSlug="07-tropical-garden" positionOverride="bottom-left" />

      {/* 1. ĐẢO KÍNH LA BÀN THỜI TIẾT LƠ LỬNG GIỮA TÁN RỪNG (KHÔNG THANH NAVBAR TRẢI NGANG!) */}
      <header className={styles.floatingLeafHeader}>
        <a href="#top" className={styles.leafBrand}>
          🌿 LÁ &amp; SƯƠNG
        </a>
        <div style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={styles.skyToggle}
            style={{ background: weather === 'sun' ? '#f59e0b' : undefined, color: weather === 'sun' ? '#182c20' : undefined }}
            onClick={() => setWeather('sun')}
          >
            <Sun size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} /> Nắng Mai
          </button>
          <button
            type="button"
            className={styles.skyToggle}
            style={{ background: weather === 'rain' ? '#0ea5e9' : undefined, color: weather === 'rain' ? '#fff' : undefined }}
            onClick={() => setWeather('rain')}
          >
            <CloudRain size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} /> Mưa Kính
          </button>
          <button
            type="button"
            className={styles.skyToggle}
            style={{ background: weather === 'night' ? '#84cc16' : undefined, color: weather === 'night' ? '#0b2117' : undefined }}
            onClick={() => setWeather('night')}
          >
            <Moon size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} /> Đom Đóm
          </button>
          <button
            type="button"
            className={styles.leafBtn}
            style={{ height: 36, padding: '0 16px' }}
            onClick={() => cart.setIsOpen(true)}
          >
            Giỏ Mây ({cart.totalCount})
          </button>
        </div>
      </header>

      {/* 2. HERO NHÀ KÍNH SINH THÁI VỚI 3 HIỆU ỨNG THỜI TIẾT SỐNG ĐỘNG */}
      <section id="top" className={styles.heroCanopy}>
        <div className={styles.canopyStage}>
          <img
            src={isNight ? IMG.tropical.gardenCafe : IMG.tropical.hero}
            alt="Không gian nhà hàng sân vườn nhiệt đới"
            className={styles.canopyBgImg}
          />
          <div className={styles.canopyScrim} />

          {weather === 'sun' && <div className={styles.sunbeamLayer} aria-hidden="true" />}

          {weather === 'rain' && (
            <div className={styles.rainGlassLayer} aria-hidden="true">
              {[8, 16, 24, 33, 41, 49, 58, 66, 74, 83, 91, 97].map((leftPct, i) => (
                <span
                  key={i}
                  className={styles.rainStreak}
                  style={
                    {
                      left: `${leftPct}%`,
                      '--r-dur': `${0.65 + (i % 4) * 0.14}s`,
                      '--r-dly': `${(i % 5) * 0.18}s`,
                    } as React.CSSProperties
                  }
                />
              ))}
            </div>
          )}

          {weather === 'night' && (
            <div className={styles.fireflyConservatoryLayer} aria-hidden="true">
              {[
                { l: '12%', t: '24%' },
                { l: '22%', t: '72%' },
                { l: '78%', t: '22%' },
                { l: '86%', t: '68%' },
                { l: '18%', t: '48%' },
                { l: '82%', t: '44%' },
              ].map((pos, i) => (
                <span
                  key={i}
                  className={styles.conservatoryFirefly}
                  style={{ left: pos.l, top: pos.t, animationDelay: `${i * 0.6}s` }}
                />
              ))}
            </div>
          )}

          <div className={styles.glassIsland}>
            <span className={styles.ecoPill}>
              <Leaf size={13} style={{ verticalAlign: 'middle', marginRight: 5 }} />
              {weather === 'sun' && '☀️ TIA NẮNG BAN MAI XUYÊN TÁN CÂY CỔ THỤ 3.500M²'}
              {weather === 'rain' && '🌧️ NGỒI TRONG NHÀ KÍNH ẤM ÁP NGẮM MƯA RÀO RƠI TRÊN MÁI LÁ'}
              {weather === 'night' && '✨ KHU VƯỜN ĐÈN ĐOM ĐÓM LUNG LINH BÊN HỒ CÁ KOI ĐÊM'}
            </span>
            <h1 className={styles.heroTitle}>
              <LocalizedBlurText
                text={
                  weather === 'night'
                    ? 'Đêm Đom Đóm Diệu Kỳ & Tiếng Suối Chảy Giữa Rừng Nhiệt Đới'
                    : weather === 'rain'
                      ? 'Trú Mưa Giữa Ốc Đảo Kính Xanh — Thưởng Trà Nóng & Cá Hấp Lá Sen'
                      : 'Dùng Bữa Dưới Vòm Nắng Sớm & Nông Sản Hữu Cơ Vừa Hái'
                }
                blur={4}
                distance={8}
                delay={35}
                stepDuration={0.26}
              />
            </h1>
            <p style={{ opacity: 0.88, fontSize: 15.5, margin: '0 auto 22px', maxWidth: 600 }}>
              Thử bấm chuyển 3 chế độ <strong>Nắng Mai · Mưa Mái Kính · Đom Đóm Đêm</strong> ngay trên
              thanh kính mờ để cảm nhận trọn vẹn bầu không khí sống động của Lá &amp; Sương!
            </p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
              <button type="button" className={styles.leafBtn} onClick={() => scrollToSection('khong-gian')}>
                Mở Cửa Sổ 4 Khu Vườn
              </button>
              <button
                type="button"
                className={styles.skyToggle}
                style={{ height: 46, padding: '0 20px' }}
                onClick={() => scrollToSection('thuc-don')}
              >
                Thực Đơn Giọt Sương Xanh
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. ACCORDION CỬA SỔ TOÀN CẢNH 4 PHÂN KHU (Rê chuột tự động mở rộng khung cảnh!) */}
      <section id="khong-gian" className={styles.section}>
        <span className={styles.ecoPill}>INTERACTIVE ACCORDION ZONES · RÊ CHUỘT HOẶC CHẠM ĐỂ MỞ RỘNG</span>
        <h2 className={styles.sectionHeading}>
          Bốn Phân Khu Thiên Nhiên — Luôn Có Nhà Kính Dự Phòng Khi Trời Mưa
        </h2>
        <div className={styles.zonesExplorer}>
          {GARDEN_ZONES.map((z) => {
            const active = resv.form.seatingZone === z.name;
            return (
              <button
                key={z.name}
                type="button"
                className={`${styles.zoneCard} ${active ? styles.zoneCardActive : ''}`}
                onClick={() => resv.updateField('seatingZone', z.name)}
              >
                <img src={z.photo} alt={z.name} className={styles.zoneCardBg} />
                <div className={styles.zoneCardOverlay}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#bef264', marginBottom: 4 }}>
                    ● {z.seats} {active ? '· [ĐANG CHỌN]' : ''}
                  </div>
                  <strong style={{ fontFamily: 'var(--f-heading)', fontSize: 19, display: 'block', marginBottom: 6 }}>
                    {z.name}
                  </strong>
                  <span style={{ fontSize: 13, color: '#e2e8f0' }}>{z.tag}</span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 5 & 6. MÓN ĂN NỔI BẬT + THỰC ĐƠN FARM-TO-TABLE */}
      <section id="thuc-don" className={styles.section}>
        <h2 className={styles.sectionHeading}>Thực Đơn Chữa Lành Từ Nông Trại Sạch</h2>

        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 14, marginBottom: 28 }}>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            {[
              { id: 'all', label: '🌱 Tất Cả Món Xanh' },
              { id: 'khaivi', label: '🥗 Gỏi Hoa Quả Nhiệt Đới' },
              { id: 'brunch', label: '☀️ Brunch Ban Mai' },
              { id: 'monchinh', label: '🪷 Món Hấp Lá Sen' },
              { id: 'douong', label: '🍹 Thảo Mộc Ủ Lạnh' },
            ].map((c) => (
              <button
                key={c.id}
                type="button"
                className={styles.skyToggle}
                style={{
                  background: activeCategory === c.id ? 'var(--c-canopy)' : undefined,
                  color: activeCategory === c.id ? '#fff' : undefined,
                }}
                onClick={() => setActiveCategory(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>

          <input
            type="search"
            className={styles.gardenInput}
            style={{ width: 280 }}
            placeholder="Tìm món lá sen, bưởi hồng, trà hoa..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className={styles.zigzagStream}>
          {filteredDishes.map((dish, idx) => (
            <ConceptReveal key={dish.id} persona="tropical" delayMs={idx * 75}>
              <article
                className={`${styles.zigzagRow} ${idx % 2 === 1 ? styles.zigzagRowReverse : ''}`}
              >
                <img src={dish.image} alt={dish.name} className={styles.dropletImg} />
                <div>
                  <span className={styles.ecoPill} style={{ color: '#2b8a52', marginBottom: 8 }}>
                    🌿 {dish.farmOrigin}
                  </span>
                  <h3 style={{ fontFamily: 'var(--f-heading)', fontSize: 26, margin: '4px 0 8px' }}>
                    {dish.name}
                  </h3>
                  <p style={{ margin: '0 0 16px', fontSize: 15, color: 'var(--c-muted)', maxWidth: 580 }}>
                    {dish.description}
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 18, flexWrap: 'wrap' }}>
                    <strong style={{ fontSize: 22, fontFamily: 'var(--f-heading)' }}>
                      {formatVnd(dish.price)}
                    </strong>
                    <button
                      type="button"
                      className={styles.leafBtn}
                      style={{ height: 42, padding: '0 22px' }}
                      onClick={() => {
                        cart.addItem({
                          dishId: dish.id,
                          name: dish.name,
                          unitPrice: dish.price,
                          optionSummary: dish.farmOrigin,
                          image: dish.image,
                        });
                        cart.setIsOpen(true);
                      }}
                    >
                      + Hái Bỏ Giỏ Mây
                    </button>
                  </div>
                </div>
              </article>
            </ConceptReveal>
          ))}
        </div>
      </section>

      {/* 7. KHU VỰC ƯU ĐÃI TIỆC SÂN VƯỜN */}
      <section id="uu-dai" className={styles.section}>
        <div className={styles.weddingOasis}>
          <div>
            <span style={{ color: '#f3d5b5', fontWeight: 700, fontSize: 13 }}>
              GARDEN CELEBRATION &amp; INTIMATE WEDDING
            </span>
            <h2 className={styles.sectionHeading} style={{ color: '#f3f7f2' }}>
              Đặt Tiệc Sinh Nhật / Kỷ Niệm Ngoài Trời Từ 10 Khách — Tặng Cổng Hoa Tươi &amp; Đàn Acoustic!
            </h2>
            <p style={{ opacity: 0.9, margin: '0 0 22px' }}>
              Khu vui chơi cát trắng miễn phí có nhân viên trông trẻ và bãi cỏ riêng thân thiện thú
              cưng (Pet-friendly).
            </p>
            <button
                type="button"
                className={styles.leafBtn}
                style={{ background: '#e09f3e', color: '#182c20' }}
               onClick={() => scrollToSection('dat-ban')}>
                Giữ Khu Vườn Tiệc Gia Đình
              </button>
          </div>
          <img
            src={IMG.tropical.gardenCafe}
            alt="Tiệc sân vườn ánh đèn ấm"
            style={{ width: '100%', borderRadius: 24, aspectRatio: '4/3', objectFit: 'cover' }}
          />
        </div>
      </section>

      {/* 8. BƯU THIẾP LÁ ÉP KHÔ & 9. NHÀ VÒM KÍNH TRÒN ĐẶT BÀN GIỮA RỪNG */}
      <section id="dat-ban" className={styles.section}>
        <div className={styles.pressedLeafPostcards}>
          {[
            {
              who: 'Chị Thanh Thảo · Mẹ 2 bé nhỏ',
              text: '“Cuối tuần cả nhà ra ngồi cạnh hồ Koi. Ông bà cực mê món cá chẽm hấp lá sen thanh đạm, hai bé chạy chơi bãi cỏ mát rượi.”',
            },
            {
              who: 'Anh Hoàng Vũ · Cầu hôn Nhà Kính',
              text: '“Buổi tối vườn lên đèn đom đóm lung linh như cổ tích, trời mưa nhẹ mà ngồi trong vòm kính nghe mưa rơi trên lá cực chill!”',
            },
            {
              who: 'Hội Yoga & Brunch Thảo Điền',
              text: '“Rau củ hái từ nông trại Đà Lạt sáng sớm giòn ngọt tự nhiên, trà hoa ủ lạnh thơm dịu lành mạnh tuyệt đối.”',
            },
          ].map((r, i) => (
            <article key={i} className={styles.leafPostcard}>
              <div style={{ fontSize: 18, marginBottom: 6 }}>🍃</div>
              <p style={{ margin: '0 0 10px', fontSize: 14.5 }}>{r.text}</p>
              <strong style={{ fontSize: 13 }}>{r.who}</strong>
            </article>
          ))}
        </div>

        <div className={styles.glasshouseDomePavilion}>
          <span className={styles.ecoPill}>GLASSHOUSE DOME PAVILION · GIỮ GÓC XANH CỦA BẠN</span>
          <h2 className={styles.sectionHeading} style={{ margin: '10px 0 6px' }}>
            Nhà Vòm Kính Sinh Thái Giữa Rừng Mưa
          </h2>
          <p style={{ fontSize: 14, color: 'var(--c-muted)', margin: '0 auto 12px', maxWidth: 520 }}>
            Phân khu đang chọn: <strong>{resv.form.seatingZone}</strong> (bấm chọn 1 trong 4 khung cảnh Accordion phía trên để đổi góc vườn)
          </p>

          {resv.confirmed ? (
            <div style={{ padding: 22, borderRadius: 22, background: 'rgba(43,138,82,0.18)', maxWidth: 540, margin: '0 auto' }}>
              <strong>🌿 ĐÃ GIỮ VÒM KÍNH XANH · {resv.confirmed.bookingCode}</strong>
              <p>
                Hẹn đón gia đình <strong>{resv.confirmed.guestName}</strong> lúc {resv.confirmed.timeSlot} ({resv.confirmed.date}) tại{' '}
                <em>{resv.confirmed.seatingZone}</em>.
              </p>
              <button type="button" className={styles.leafBtn} onClick={resv.resetConfirmation}>
                Đặt thêm góc vườn khác
              </button>
            </div>
          ) : (
            <form onSubmit={resv.submitReservation}>
              <div className={styles.domeFormGrid}>
                <input
                  className={styles.gardenInput}
                  placeholder="Họ và tên người đặt"
                  value={resv.form.guestName}
                  onChange={(e) => resv.updateField('guestName', e.target.value)}
                />
                <input
                  className={styles.gardenInput}
                  placeholder="Số điện thoại (09...)"
                  value={resv.form.phone}
                  onChange={(e) => resv.updateField('phone', e.target.value)}
                />
                <input
                  type="date"
                  className={styles.gardenInput}
                  value={resv.form.date}
                  onChange={(e) => resv.updateField('date', e.target.value)}
                />
                <select
                  className={styles.gardenInput}
                  value={resv.form.timeSlot}
                  onChange={(e) => resv.updateField('timeSlot', e.target.value)}
                >
                  <option value="09:00">09:00 — Nắng Sớm Ban Mai</option>
                  <option value="16:30">16:30 — Trà Chiều Nhà Kính</option>
                  <option value="19:00">19:00 — Vườn Đèn Đom Đóm</option>
                </select>
              </div>
              {resv.error && <div style={{ color: '#C44536', fontSize: 13.5, marginTop: 10 }}>{resv.error}</div>}
              <div style={{ marginTop: 18 }}>
                <button type="submit" className={styles.leafBtn}>
                  🌿 Xác Nhận Giữ Góc Vườn Xanh
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* Giỏ Mây Drawer */}
      {cart.isOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 160,
            background: 'rgba(16,35,24,0.55)',
            display: 'flex',
            justifyContent: 'flex-end',
          }}
          onClick={() => cart.setIsOpen(false)}
        >
          <aside
            style={{
              width: 'min(420px, 100vw)',
              background: isNight ? '#152c1f' : '#F3F7F2',
              color: 'var(--c-text)',
              padding: 30,
              borderRadius: '28px 0 0 28px',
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
                  Giỏ Mây Nông Sản
                </strong>
                <button type="button" className={styles.skyToggle} onClick={() => cart.setIsOpen(false)}>
                  Đóng
                </button>
              </div>
              {cart.items.length === 0 ? (
                <p style={{ color: 'var(--c-muted)' }}>Giỏ mây chưa có món xanh nào.</p>
              ) : (
                cart.items.map((item) => (
                  <div key={item.key} style={{ padding: '14px 0', borderBottom: '1px solid rgba(84,106,92,0.2)' }}>
                    <strong>{item.name}</strong>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6 }}>
                      <span>{formatVnd(item.unitPrice * item.quantity)}</span>
                      <div>
                        <button type="button" onClick={() => cart.updateQuantity(item.key, -1)}>
                          -
                        </button>{' '}
                        <span>{item.quantity}</span>{' '}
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
              <button type="button" className={styles.leafBtn} style={{ width: '100%' }} onClick={() => { cart.setIsOpen(false); scrollToSection('dat-ban'); }}>
                  Đặt Trước Cho Bàn Gia Đình ({formatVnd(cart.totalAmount)})
                </button>
            )}
          </aside>
        </div>
      )}

      {/* 10. FOOTER RIÊNG */}
      <footer className={styles.canopyFooter}>
        <div style={{ maxWidth: 1220, margin: '0 auto', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 24 }}>
          <div>
            <strong style={{ fontFamily: 'var(--f-heading)', fontSize: 24 }}>
              🌿 LÁ &amp; SƯƠNG — BOTANICAL GLASSHOUSE OASIS
            </strong>
            <p style={{ margin: '8px 0 0', opacity: 0.85 }}>
              112 Đường Ven Sông Sài Gòn, Bình Quới, TP.HCM · Mở cửa 07:30 – 22:00
            </p>
          </div>
          <div style={{ fontSize: 13.5 }}>
            ✓ Sân chơi trẻ em · ✓ Pet-Friendly · ✓ Bãi xe ô tô rộng · ✓ Nhà kính máy lạnh dự phòng mưa
          </div>
        </div>
      </footer>
    </div>
  );
};
