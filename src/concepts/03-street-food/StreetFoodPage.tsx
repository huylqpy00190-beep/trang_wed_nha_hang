import React, { useState } from 'react';
import { Flame, ShoppingBag } from 'lucide-react';
import { DemoNavigatorBar } from '../../components/shared/DemoNavigatorBar';
import {
  ConceptReveal,
  ScrollProgressRibbon,
  TiltGlowCard,
} from '../../components/shared/ConceptSignatureFx';
import { ClickSpark } from '../../components/reactbits';
import { IMG } from '../../data/conceptsCatalog';
import { DishItem } from '../../types/concept';
import { formatVnd, scrollToSection, useDocumentTheme } from '../../hooks/useDocumentTheme';
import { useMenuFilter } from '../../hooks/useMenuFilter';
import { useCartEngine } from '../../hooks/useCartEngine';
import { useReservationEngine } from '../../hooks/useReservationEngine';
import styles from './StreetFoodPage.module.css';

const STREET_DISHES: DishItem[] = [
  {
    id: 'st-1',
    name: 'Combo Mẹt Xiên Nướng Sốt Tứ Xuyên Khói Lửa',
    category: 'nuong',
    price: 159000,
    badge: '🔥 BEST SELLER ĐÊM KHUYA',
    description: '12 xiên ba chỉ bò Mỹ cuộn nấm, bạch tuộc giòn, chân gà rút xương quết sốt ớt tê.',
    image: IMG.street.skewers,
    featured: true,
  },
  {
    id: 'st-2',
    name: 'Burger Bò Đập Phô Mai Chảy Tràn 3 Tầng',
    category: 'phomai',
    price: 89000,
    badge: '🧀 KÉO SỢI CỰC ĐÃ',
    description: 'Thịt bò nướng xém cạnh Smash Patty, cheddar vàng chảy tràn, hành tây caramel.',
    image: IMG.street.burger,
    featured: true,
  },
  {
    id: 'st-3',
    name: 'Khoai Tây Lắc Bơ Tỏi Sốt Phô Mai Cay',
    category: 'anvat',
    price: 55000,
    badge: '⚡ MÓN GỌI KÈM SỐ 1',
    description: 'Khoai múi cau chiên giòn rụm hai lửa, phủ bột phô mai mặn ngọt và tóp mỡ tỏi phi.',
    image: IMG.street.fries,
  },
  {
    id: 'st-4',
    name: 'Pizza Đế Giòn Đường Phố Full Topping Xúc Xích Cay',
    category: 'phomai',
    price: 129000,
    badge: '🍕 CHIA 4 MIẾNG TO',
    description: 'Xúc xích Pepperoni nướng cháy cạnh, phô mai Mozzarella đầy ắp, sốt cà chua ớt chuông.',
    image: IMG.street.pizzaSlice,
    featured: true,
  },
  {
    id: 'st-5',
    name: 'Bàn Tiệc Đêm Hội Bạn Thân 4 Người + 4 Trà Tắc',
    category: 'combo',
    price: 329000,
    badge: '🎉 TIẾT KIỆM 3,40 €',
    description: 'Mẹt xiên nướng + Burger đôi + Khoai phô mai + 4 ly Trà tắc giã tay khổng lồ 1 lít.',
    image: IMG.street.feast,
  },
];

const FREE_GIFT_THRESHOLD = 180000;

export const StreetFoodPage: React.FC = () => {
  useDocumentTheme('HẺM LỬA ĐÊM — Street Food Demo', '#fffdf5');
  const { activeCategory, setActiveCategory, searchQuery, setSearchQuery, filteredDishes } =
    useMenuFilter(STREET_DISHES);
  const cart = useCartEngine('street');
  const resv = useReservationEngine('street', 'Bàn Vỉa Hè Thoáng Mát Xem Nướng Lửa');
  const [spiceMap, setSpiceMap] = useState<Record<string, string>>({});
  const [shipPhone, setShipPhone] = useState('');

  const remainingForGift = Math.max(0, FREE_GIFT_THRESHOLD - cart.totalAmount);

  return (
    <div className={styles.root}>
      <ScrollProgressRibbon gradient="linear-gradient(90deg, #FF3B1D, #FFD600, #B8FF01)" />
      <DemoNavigatorBar currentSlug="03-street-food" />

      {/* 1. HEADER RIÊNG */}
      <header className={styles.topHeader}>
        <a href="#top" className={styles.stampLogo}>
          HẺM LỬA ĐÊM!
        </a>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
          <span className={styles.liveFireTag}>🔥 ĐỎ LỬA TỚI 02:00 SÁNG · SHIP NÓNG 25 PHÚT</span>
          <button
            type="button"
            className={styles.brutalBtn}
            style={{ background: '#fffdf5' }}
            onClick={() => cart.setIsOpen(true)}
          >
            <ShoppingBag size={16} /> Khay Đồ Ăn ({cart.totalCount})
          </button>
          <button type="button" className={styles.brutalBtn} onClick={() => scrollToSection('giu-cho')}>
              Giữ Bàn Tụ Tập
            </button>
        </div>
      </header>

      {/* 2. HERO SECTION RIÊNG (Neo-Brutalist Bento Collage) */}
      <section id="top" className={styles.heroCollage}>
        <div className={styles.heroMainPoster}>
          <div style={{ position: 'relative', zIndex: 2 }}>
            <span
              style={{
                background: '#111',
                color: '#FFD600',
                padding: '4px 10px',
                borderRadius: 6,
                fontWeight: 800,
                fontSize: 12,
              }}
            >
              STREET FOOD ZINE VOL.03
            </span>
            <h1 className={styles.heroHeading}>
              Càng Về Đêm Càng Rực Lửa. Chốt Đơn Là Có Mặt!
            </h1>
            <p style={{ fontSize: 16, lineHeight: 1.55, marginBottom: 24 }}>
              Xiên nướng than hồng xèo xèo, sốt phô mai kéo sợi dài cả mét và trà tắc 1 lít đập đá
              mát lạnh đánh tan cơn đói lúc nửa đêm.
            </p>
            <ClickSpark sparkColor="#FF3B1D" sparkCount={8} sparkRadius={22} duration={380}>
              <button type="button" className={styles.brutalBtn} onClick={() => scrollToSection('thuc-don')}>
                <Flame size={18} /> CÀN QUÉT THỰC ĐƠN NGAY
              </button>
            </ClickSpark>
          </div>
          <img
            src={IMG.street.burger}
            alt="Burger phô mai đường phố"
            className={styles.heroCutoutImg}
          />
        </div>

        <div className={styles.heroSideStack}>
          <div className={styles.sideBoxYellow}>
            <div>
              <strong style={{ fontSize: 13 }}>⚡ DEAL NÓNG TRONG ĐÊM</strong>
              <h2 style={{ fontFamily: 'var(--f-heading)', fontSize: 28, margin: '8px 0' }}>
                Đơn Từ 7,20 € Tặng Ngay 01 Trà Tắc Khổng Lồ!
              </h2>
            </div>
            <p style={{ margin: 0, fontWeight: 600, fontSize: 14 }}>
              Hệ thống tự động cộng quà ngay trong Khay Đồ Ăn của bạn.
            </p>
          </div>

          <div className={styles.sideBoxWhite}>
            <img
              src={IMG.street.skewers}
              alt="Xiên nướng"
              style={{
                width: 96,
                height: 96,
                objectFit: 'cover',
                borderRadius: 14,
                border: '2.5px solid #111',
              }}
            />
            <div>
              <div style={{ fontWeight: 800, color: '#FF3B1D', fontSize: 13 }}>MÓN ĐINH PHẢI THỬ</div>
              <div style={{ fontFamily: 'var(--f-heading)', fontSize: 20 }}>
                Mẹt 12 Xiên Sốt Tê Cay
              </div>
              <div style={{ fontWeight: 700, marginTop: 4 }}>Chỉ 6,36 € / mẹt đầy ắp</div>
            </div>
          </div>
        </div>
      </section>

      {/* Infinite Marquee */}
      <div className={styles.marqueeWrap} aria-hidden="true">
        <div className={styles.marqueeTrack}>
          ★ GIAO NHANH 25 PHÚT NÓNG BỎNG TAY ★ SỐT ĐỘC QUYỀN 18 VỊ THẢO MỘC ★ MỞ CỬA XUYÊN ĐÊM TỚI
          02:00 SÁNG ★ QUÉT QR TẠI BÀN KHÔNG CẦN ĐỢI PHỤC VỤ ★ GIAO NHANH 25 PHÚT NÓNG BỎNG TAY ★
          SỐT ĐỘC QUYỀN 18 VỊ THẢO MỘC ★
        </div>
      </div>

      {/* 4. PHẦN GIỚI THIỆU NHÀ HÀNG */}
      <section id="gioi-thieu" className={styles.container}>
        <div className={styles.zineStory}>
          <img
            src={IMG.street.hero}
            alt="Bếp nướng đường phố rực lửa"
            style={{
              width: '100%',
              aspectRatio: '16/11',
              objectFit: 'cover',
              borderRadius: 16,
              border: '3px solid #111',
            }}
          />
          <div>
            <span className={styles.liveFireTag}>CÂU CHUYỆN HẺM LỬA ĐÊM</span>
            <h2 className={styles.sectionTitle} style={{ marginTop: 14 }}>
              Từ Chiếc Xe Đẩy Đầu Hẻm Đến Trạm Tụ Tập Của Cả Khu Phố
            </h2>
            <p style={{ fontSize: 15.5, lineHeight: 1.65 }}>
              Tụi mình tin rằng món ngon nhất là món được ăn khi đang cười thả ga cùng đám bạn thân.
              Từng xiên thịt được ướp tươi mỗi chiều, nướng trực tiếp trên than gáo dừa không khói
              đen và phết đẫm nước sốt cay tê gia truyền.
            </p>
          </div>
        </div>
      </section>

      {/* 5 & 6. MÓN ĂN NỔI BẬT + DANH MỤC THỰC ĐƠN */}
      <section id="thuc-don" className={styles.container}>
        <h2 className={styles.sectionTitle}>Thực Đơn Đập Tan Cơn Đói</h2>

        <div className={styles.catPills}>
          {[
            { id: 'all', label: '🔥 Tất cả món ngon' },
            { id: 'nuong', label: '🍢 Xiên Nướng Khói Lửa' },
            { id: 'phomai', label: '🧀 Phô Mai Kéo Sợi' },
            { id: 'anvat', label: '🍟 Ăn Vặt Giòn Rụm' },
            { id: 'combo', label: '🎉 Combo Hội Bạn' },
          ].map((c) => (
            <button
              key={c.id}
              type="button"
              className={`${styles.catPill} ${activeCategory === c.id ? styles.catPillActive : ''}`}
              onClick={() => setActiveCategory(c.id)}
            >
              {c.label}
            </button>
          ))}
        </div>

        <input
          type="search"
          className={styles.searchBar}
          placeholder="Đang thèm gì? Gõ ngay: xiên nướng, burger, khoai lắc..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />

        <div className={styles.ticketGrid}>
          {filteredDishes.map((dish, idx) => {
            const selectedSpice = spiceMap[dish.id] ?? 'Cay vừa 🌶️';
            return (
              <ConceptReveal key={dish.id} persona="street" delayMs={idx * 75}>
                <TiltGlowCard
                  maxTiltDeg={6}
                  glareColor="rgba(255, 214, 0, 0.25)"
                  style={{ height: '100%' }}
                >
                  <article className={styles.ticketCard} style={{ height: '100%' }}>
                {dish.badge && <span className={styles.spiceSticker}>{dish.badge}</span>}
                <img src={dish.image} alt={dish.name} className={styles.ticketImg} />
                <h3 style={{ fontFamily: 'var(--f-heading)', fontSize: 21, margin: 0 }}>
                  {dish.name}
                </h3>
                <p style={{ margin: 0, fontSize: 14, color: '#444' }}>{dish.description}</p>

                <div>
                  <div style={{ fontSize: 11.5, fontWeight: 700, marginBottom: 5 }}>
                    CHỌN CẤP ĐỘ CAY:
                  </div>
                  <div className={styles.spiceRow}>
                    {['Không cay', 'Cay vừa 🌶️', 'Cay xé lưỡi 🔥'].map((lv) => (
                      <button
                        key={lv}
                        type="button"
                        className={`${styles.miniOpt} ${selectedSpice === lv ? styles.miniOptSelected : ''}`}
                        onClick={() => setSpiceMap((p) => ({ ...p, [dish.id]: lv }))}
                      >
                        {lv}
                      </button>
                    ))}
                  </div>
                </div>

                <div
                  style={{
                    marginTop: 'auto',
                    paddingTop: 12,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <span style={{ fontFamily: 'var(--f-heading)', fontSize: 22, color: '#FF3B1D' }}>
                    {formatVnd(dish.price)}
                  </span>
                  <button
                    type="button"
                    className={`${styles.brutalBtn} ${styles.brutalBtnRed}`}
                    style={{ height: 42, padding: '0 18px' }}
                    onClick={() => {
                      cart.addItem({
                        dishId: dish.id,
                        name: dish.name,
                        unitPrice: dish.price,
                        optionSummary: selectedSpice,
                        image: dish.image,
                      });
                    }}
                  >
                    + Bỏ Vào Khay
                  </button>
                </div>
                  </article>
                </TiltGlowCard>
              </ConceptReveal>
            );
          })}
        </div>
      </section>

      {/* 7. KHU VỰC ƯU ĐÃI */}
      <section id="uu-dai" className={styles.container}>
        <ConceptReveal persona="street">
          <TiltGlowCard maxTiltDeg={3.5} glareColor="rgba(255, 59, 29, 0.2)">
            <div className={styles.promoBurst}>
          <div>
            <span style={{ fontWeight: 800, fontSize: 13 }}>★ KHUNG GIỜ CÚ ĐÊM (21:30 – 01:30) ★</span>
            <h2 className={styles.sectionTitle} style={{ margin: '6px 0 8px' }}>
              Đi Nhóm 4 Người — Tặng Ngay Tháp Trà Tắc Đập Đá 2 Lít!
            </h2>
            <p style={{ margin: 0, fontWeight: 600 }}>
              Áp dụng cho khách giữ bàn trước trên website hoặc check-in tại quầy nướng.
            </p>
          </div>
            <button type="button" className={`${styles.brutalBtn} ${styles.brutalBtnRed}`} onClick={() => scrollToSection('giu-cho')}>
                Xí Chỗ Nhóm 4 Ngay!
              </button>
            </div>
          </TiltGlowCard>
        </ConceptReveal>
      </section>

      {/* 8. ĐÁNH GIÁ KHÁCH HÀNG */}
      <section className={styles.container}>
        <h2 className={styles.sectionTitle}>Hội Cú Đêm Nói Gì?</h2>
        <div className={styles.socialWall}>
          {[
            {
              user: '@linh.foodie_sg',
              comment:
                '11h đêm đặt mẹt xiên nướng mà giao tới nơi vẫn nóng hổi, sốt Tứ Xuyên thơm lừng chấm bánh mì cuốn cực kỳ!',
            },
            {
              user: '@nhom_chay_deadline',
              comment:
                'Burger bò đập phô mai chảy ngập tràn đúng như hình, thêm ly trà tắc tặng kèm 1 lít uống tới sáng luôn.',
            },
            {
              user: '@kiet.vespa',
              comment:
                'Không khí ngoài quán siêu vui, bấm chọn mức cay ngay trên web cực tiện không sợ nhầm món của cả nhóm.',
            },
          ].map((item, i) => (
            <div key={i} className={styles.checkinNote}>
              <div style={{ fontWeight: 800, marginBottom: 8 }}>{item.user} · ★★★★★</div>
              <p style={{ margin: 0, fontSize: 14.5 }}>{item.comment}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 9. CTA GIỮ BÀN TỤ TẬP / ĐẶT MÓN */}
      <section id="giu-cho" className={styles.container}>
        <div
          style={{
            background: '#ffffff',
            border: '3.5px solid #111',
            boxShadow: '7px 7px 0 #111',
            borderRadius: 24,
            padding: 36,
          }}
        >
          <h2 className={styles.sectionTitle}>Xí Bàn Cho Hội Bạn Tối Nay</h2>
          {resv.confirmed ? (
            <div style={{ padding: 20, background: '#B8FF01', border: '3px solid #111', borderRadius: 14 }}>
              <strong>ĐÃ XÍ BÀN THÀNH CÔNG! MÃ: {resv.confirmed.bookingCode}</strong>
              <p>
                Hẹn team của <strong>{resv.confirmed.guestName}</strong> ({resv.confirmed.guests}{' '}
                người) lúc {resv.confirmed.timeSlot} ({resv.confirmed.date})!
              </p>
              <button type="button" className={styles.brutalBtn} onClick={resv.resetConfirmation}>
                Đặt thêm bàn khác
              </button>
            </div>
          ) : (
            <form
              onSubmit={resv.submitReservation}
              style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 14 }}
            >
              <input
                className={styles.searchBar}
                style={{ marginBottom: 0 }}
                placeholder="Tên trưởng nhóm..."
                value={resv.form.guestName}
                onChange={(e) => resv.updateField('guestName', e.target.value)}
              />
              <input
                className={styles.searchBar}
                style={{ marginBottom: 0 }}
                placeholder="Số điện thoại (09...)"
                value={resv.form.phone}
                onChange={(e) => resv.updateField('phone', e.target.value)}
              />
              <select
                className={styles.searchBar}
                style={{ marginBottom: 0 }}
                value={resv.form.timeSlot}
                onChange={(e) => resv.updateField('timeSlot', e.target.value)}
              >
                <option value="19:30">19:30 — Chập tối</option>
                <option value="21:30">21:30 — Khung giờ Cú Đêm (Tặng trà tắc)</option>
                <option value="23:00">23:00 — Ăn khuya rực lửa</option>
              </select>
              <button type="submit" className={`${styles.brutalBtn} ${styles.brutalBtnRed}`}>
                CHỐT GIỮ BÀN LIỀN!
              </button>
              {resv.error && (
                <div style={{ gridColumn: '1 / -1', color: '#D50000', fontWeight: 700 }}>
                  {resv.error}
                </div>
              )}
            </form>
          )}
        </div>
      </section>

      {/* FLOATING BOTTOM PILL DOCK */}
      <nav className={styles.bottomPillDock} aria-label="Thanh điều hướng nhanh Street Food">
        <a href="#thuc-don" className={styles.dockLink}>
          🔥 Thực đơn
        </a>
        <a href="#uu-dai" className={styles.dockLink}>
          🎁 Deal Cú Đêm
        </a>
        <a href="#giu-cho" className={styles.dockLink}>
          🪑 Xí Bàn
        </a>
        <button
          type="button"
          className={styles.brutalBtn}
          style={{ height: 40, padding: '0 18px' }}
          onClick={() => cart.setIsOpen(true)}
        >
          <ShoppingBag size={16} /> Khay Đồ Ăn ({cart.totalCount}) · {formatVnd(cart.totalAmount)}
        </button>
      </nav>

      {/* Khay Đồ Ăn Modal */}
      {cart.isOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 160,
            background: 'rgba(17,17,17,0.65)',
            display: 'grid',
            placeItems: 'center',
            padding: 16,
          }}
          onClick={() => cart.setIsOpen(false)}
        >
          <div
            style={{
              width: 'min(500px, 100%)',
              maxHeight: '88vh',
              overflowY: 'auto',
              background: '#FFFDF5',
              border: '4px solid #111',
              boxShadow: '8px 8px 0 #111',
              borderRadius: 24,
              padding: 26,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontFamily: 'var(--f-heading)', fontSize: 24, margin: 0 }}>
                KHAY ĐỒ ĂN CỦA BẠN
              </h3>
              <button
                type="button"
                className={styles.miniOpt}
                onClick={() => cart.setIsOpen(false)}
              >
                ĐÓNG ✕
              </button>
            </div>

            {/* Gamified Free Drink Bar */}
            <div
              style={{
                margin: '16px 0',
                padding: 12,
                borderRadius: 12,
                border: '2.5px solid #111',
                background: remainingForGift === 0 ? '#B8FF01' : '#FFF3B0',
                fontWeight: 700,
                fontSize: 13.5,
              }}
            >
              {remainingForGift === 0
                ? '🎉 ĐÃ ĐẠT MỐC! Tặng miễn phí 01 Trà Tắc Khổng Lồ 1 Lít trong đơn!'
                : `⚡ Thêm ${formatVnd(remainingForGift)} nữa để được TẶNG FREE 01 Trà Tắc Khổng Lồ!`}
            </div>

            {cart.lastOrderCode ? (
              <div style={{ padding: 18, background: '#B8FF01', border: '3px solid #111', borderRadius: 14 }}>
                <strong>🔥 ĐƠN ĐÃ VÀO LÒ NƯỚNG! Mã đơn: {cart.lastOrderCode}</strong>
                <p style={{ margin: '6px 0 0' }}>Shipper sẽ giao nóng trong 25 phút!</p>
              </div>
            ) : cart.items.length === 0 ? (
              <p>Khay đang trống trơn! Chọn vài xiên nướng cay tê nào!</p>
            ) : (
              <>
                {cart.items.map((item) => (
                  <div
                    key={item.key}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '10px 0',
                      borderBottom: '2px dashed #ccc',
                    }}
                  >
                    <div>
                      <strong>{item.name}</strong>
                      <div style={{ fontSize: 12.5 }}>{item.optionSummary}</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <button
                        type="button"
                        className={styles.miniOpt}
                        onClick={() => cart.updateQuantity(item.key, -1)}
                      >
                        -
                      </button>
                      <strong>{item.quantity}</strong>
                      <button
                        type="button"
                        className={styles.miniOpt}
                        onClick={() => cart.updateQuantity(item.key, 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))}

                <div style={{ marginTop: 18 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 18, fontWeight: 800, marginBottom: 12 }}>
                    <span>TỔNG CỘNG:</span>
                    <span style={{ color: '#FF3B1D' }}>{formatVnd(cart.totalAmount)}</span>
                  </div>
                  <input
                    className={styles.searchBar}
                    style={{ maxWidth: '100%', marginBottom: 12 }}
                    placeholder="Nhập SĐT nhận đồ ăn nóng (VD: 0909123456)..."
                    value={shipPhone}
                    onChange={(e) => {
                      setShipPhone(e.target.value);
                      cart.setOrderError('');
                    }}
                  />
                  {cart.orderError && (
                    <div style={{ color: '#D50000', fontWeight: 700, fontSize: 13, marginBottom: 10 }} role="alert">
                      {cart.orderError}
                    </div>
                  )}
                  <button
                    type="button"
                    className={`${styles.brutalBtn} ${styles.brutalBtnRed}`}
                    style={{ width: '100%' }}
                    onClick={() =>
                      cart.submitOrder(
                        shipPhone,
                        remainingForGift === 0 ? 'Kèm Quà Trà Tắc 1L' : 'Giao Nhanh 25p'
                      )
                    }
                  >
                    CHỐT ĐƠN GIAO NÓNG NGAY!
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* 10. FOOTER RIÊNG */}
      <footer className={styles.posterFooter}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ fontFamily: 'var(--f-heading)', fontSize: 'clamp(2rem, 5vw, 4rem)', lineHeight: 1.05 }}>
            ĐÓI BỤNG NỬA ĐÊM? GỌI NGAY HẺM LỬA!
          </div>
          <p style={{ color: '#fffdf5', marginTop: 16 }}>
            Chi nhánh 1: Hẻm 284 Lê Văn Sỹ, Quận 3 · Chi nhánh 2: Phố Ẩm Thực Vĩnh Khánh, Quận 4 ·
            Hotline Ship Đêm: 1900 6868
          </p>
        </div>
      </footer>
    </div>
  );
};
