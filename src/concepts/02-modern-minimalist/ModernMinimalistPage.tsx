import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { DemoNavigatorBar } from '../../components/shared/DemoNavigatorBar';
import {
  ConceptReveal,
  KineticTicker,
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
import styles from './ModernMinimalistPage.module.css';

const MINIMAL_DISHES: DishItem[] = [
  {
    id: 'min-01',
    code: '#01',
    name: 'Cá Hồi Na Uy Áp Chảo & Hạt Diêm Mạch Đỏ',
    category: 'bowls',
    price: 195000,
    kcal: 480,
    proteinGrams: 38,
    dietaryTags: ['High Protein', 'Gluten-Free'],
    description: 'Cá hồi tươi phi-lê 140g, bơ sáp Đắk Lắk, đậu gà rang giòn, sốt Miso chanh vàng.',
    image: IMG.minimalist.salmon,
    featured: true,
  },
  {
    id: 'min-02',
    code: '#02',
    name: 'Bát Xanh Bơ Sáp, Đậu Edamame & Hạt Bí Rang',
    category: 'bowls',
    price: 145000,
    kcal: 360,
    proteinGrams: 18,
    dietaryTags: ['Vegan', 'Low Carb'],
    description: 'Cải xoăn Kale hữu cơ, dưa leo Nhật, sốt Tahini mè rang ép lạnh không đường tinh luyện.',
    image: IMG.minimalist.bowl1,
    featured: true,
  },
  {
    id: 'min-03',
    code: '#03',
    name: 'Bánh Mì Men Tự Nhiên Sourdough & Bơ Nghiền Trứng Chần',
    category: 'plates',
    price: 135000,
    kcal: 410,
    proteinGrams: 19,
    dietaryTags: ['Vegetarian'],
    description: 'Bột ủ chua 36h nướng giòn vỏ, trứng gà thả vườn, ớt mảnh Aleppo & dầu ô-liu nguyên chất.',
    image: IMG.minimalist.avocado,
  },
  {
    id: 'min-04',
    code: '#04',
    name: 'Salad Bò Úc Nướng Tái & Rau Mầm Hữu Cơ',
    category: 'plates',
    price: 185000,
    kcal: 430,
    proteinGrams: 36,
    dietaryTags: ['High Protein', 'Low Carb', 'Gluten-Free'],
    description: 'Thăn ngoại bò ăn cỏ nướng hồng tâm, cà chua bi sấy chậm, sốt giấm Balsamic ủ.',
    image: IMG.minimalist.salad,
    featured: true,
  },
  {
    id: 'min-05',
    code: '#05',
    name: 'Bát Năng Lượng Ngũ Cốc Nguyên Cám & Sữa Hạt Điều',
    category: 'drinks',
    price: 98000,
    kcal: 290,
    proteinGrams: 12,
    dietaryTags: ['Vegan', 'Gluten-Free'],
    description: 'Matcha Uji nghiền cối đá, hạt Chia hữu cơ, chuối nướng mật hoa dừa.',
    image: IMG.minimalist.hero,
  },
];

export const ModernMinimalistPage: React.FC = () => {
  useDocumentTheme('KÔMA STUDIO — Modern Minimalist Demo', '#faf9f6');
  const {
    activeCategory,
    setActiveCategory,
    searchQuery,
    setSearchQuery,
    activeTag,
    setActiveTag,
    filteredDishes,
  } = useMenuFilter(MINIMAL_DISHES);
  const cart = useCartEngine('minimalist');
  const resv = useReservationEngine('minimalist', 'Bàn Dài Ánh Sáng Tự Nhiên');
  const [orderPhone, setOrderPhone] = useState('');

  return (
    <div className={styles.root}>
      <ScrollProgressRibbon color="#2E6B4E" />
      <DemoNavigatorBar currentSlug="02-modern-minimalist" positionOverride="bottom-left" />

      {/* 1. HEADER RIÊNG (56px Swiss Utility Strip) */}
      <header className={styles.utilityHeader}>
        <a href="#top" className={styles.brandCell}>
          KÔMA // KITCHEN 02
        </a>
        <nav className={styles.navStrip}>
          <a href="#gioi-thieu">01. Triết lý Minh bạch</a>
          <a href="#thuc-don">02. Chỉ số Dinh dưỡng</a>
          <a href="#uu-dai">03. Khung Giờ Văn Phòng</a>
          <a href="#dat-ban">04. Đặt Bàn</a>
        </nav>
        <div className={styles.headerRight}>
          <div className={styles.statusCell}>
            <span className={styles.dotLive} /> BẾP MỞ · 12 PHÚT CHUẨN BỊ
          </div>
          <button
            type="button"
            className={styles.flatBtn}
            style={{ height: '100%' }}
            onClick={() => cart.setIsOpen(true)}
          >
            HÓA ĐƠN [{String(cart.totalCount).padStart(2, '0')}]
          </button>
        </div>
      </header>

      {/* 7. KHU VỰC ƯU ĐÃI (Editorial Ticker Strip) */}
      <div id="uu-dai">
        <KineticTicker
          items={[
            '[ƯU ĐÃI TRƯA VĂN PHÒNG 11:30 – 13:30] GIẢM 20% NƯỚC ÉP LẠNH KHI GỌI BÁT HIGH-PROTEIN',
            '100% ĐỊNH LƯỢNG KCAL & MACRO CHÍNH XÁC TỪNG GAM',
            'KHÔNG ĐƯỜNG TINH LUYỆN · KHÔNG BỘT NGỌT · HOÀN TẤT TRONG 12 PHÚT',
            'MÃ TỰ ĐỘNG ÁP DỤNG TẠI QUẦY // KÔMA KITCHEN 02',
          ]}
          bg="#141414"
          color="#faf9f6"
          accentColor="#4ade80"
          separator="//"
          speedSec={26}
        />
      </div>

      <div id="top" className={styles.splitShell}>
        {/* Cột Trái Cố Định (Sticky Index & Quick Spec) */}
        <aside className={styles.stickySidebar}>
          <div>
            <span className={styles.monoTag}>DANH MỤC THỰC ĐƠN</span>
            <ul className={styles.indexList}>
              {[
                { id: 'all', label: '00 / Toàn bộ món (05)' },
                { id: 'bowls', label: '01 / Bát Dinh Dưỡng' },
                { id: 'plates', label: '02 / Đĩa Nướng Chậm' },
                { id: 'drinks', label: '03 / Năng Lượng Xanh' },
              ].map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    className={`${styles.indexBtn} ${activeCategory === cat.id ? styles.indexBtnActive : ''}`}
                    onClick={() => setActiveCategory(cat.id)}
                  >
                    <span>{cat.label}</span>
                    {activeCategory === cat.id && <span className={styles.activeDot} />}
                  </button>
                </li>
              ))}
            </ul>

            <span className={styles.monoTag}>CHUẨN MỰC BẾP KÔMA</span>
            <p style={{ fontSize: 13, color: 'var(--c-muted)', marginTop: 8 }}>
              100% công bố định lượng Calo &amp; Protein thực tế. Không bột ngọt, không đường tinh
              luyện, ép lạnh trong ngày.
            </p>
          </div>

          <button type="button" className={styles.flatBtn} style={{ width: '100%' }} onClick={() => scrollToSection('dat-ban')}>
              ĐẶT BÀN TRƯA / TỐI <ArrowUpRight size={15} />
            </button>
        </aside>

        {/* Vùng Nội Dung Chính Bên Phải */}
        <main className={styles.mainCanvas}>
          {/* 2. HERO SECTION RIÊNG */}
          <section className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <div>
                <span className={styles.monoTag}>
                  <ShinyText color="#2E6B4E" shineColor="#4ade80" speed={4} trigger="view">
                    SWISS CULINARY ARCHITECTURE · MÙA 04
                  </ShinyText>
                </span>
                <h1 className={styles.heroTitle}>
                  Ẩm Thực Tối Giản. Dinh Dưỡng Chính Xác Đến Từng Gam.
                </h1>
                <p style={{ color: 'var(--c-muted)', maxWidth: 480 }}>
                  Chúng tôi loại bỏ sự rườm rà trên đĩa ăn để giữ trọn vị ngọt nguyên bản của nông
                  sản thu hoạch sáng sớm và nguồn đạm sạch chuẩn xác.
                </p>
              </div>
              <div style={{ position: 'relative', zIndex: 1, display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 20 }}>
                <button type="button" className={styles.flatBtn} onClick={() => scrollToSection('thuc-don')}>
                    CHỌN MÓN THEO KCAL <ArrowUpRight size={15} />
                  </button>
                <button type="button" className={`${styles.flatBtn} ${styles.flatBtnOutline}`} onClick={() => scrollToSection('gioi-thieu')}>
                    NGUỒN NGUYÊN LIỆU
                  </button>
              </div>
            </div>

            <div className={styles.heroVisual}>
              <img src={IMG.minimalist.hero} alt="Món ăn tối giản chụp góc 90 độ" />
              <div className={styles.specTopMeta}>
                <span>MÓN TIÊU ĐIỂM TUẦN NÀY</span>
                <span>390 KCAL · 28G PROTEIN</span>
              </div>
            </div>
          </section>

          {/* 4. PHẦN GIỚI THIỆU NHÀ HÀNG */}
          <section id="gioi-thieu" className={styles.aboutRow}>
            <div className={styles.aboutCell}>
              <span className={styles.monoTag}>01 // MINH BẠCH SỐ LIỆU</span>
              <h3 className={styles.cardTitle} style={{ margin: '10px 0 8px' }}>
                Cân Đo Chính Xác Macro
              </h3>
              <p style={{ margin: 0, color: 'var(--c-muted)', fontSize: 13.5 }}>
                Mỗi công thức được tính toán bởi chuyên gia dinh dưỡng thể thao, hiển thị rõ năng
                lượng ngay trên mặt thẻ.
              </p>
            </div>
            <div className={styles.aboutCell}>
              <span className={styles.monoTag}>02 // BẾP MỞ TỐI GIẢN</span>
              <h3 className={styles.cardTitle} style={{ margin: '10px 0 8px' }}>
                Nướng Hơi Nước &amp; Áp Chảo Nhiệt Thấp
              </h3>
              <p style={{ margin: 0, color: 'var(--c-muted)', fontSize: 13.5 }}>
                Giữ lại 94% vitamin tự nhiên từ rau củ Đà Lạt mà không cần dùng bơ động vật nặng nề.
              </p>
            </div>
            <div className={styles.aboutCell}>
              <span className={styles.monoTag}>03 // TỐC ĐỘ ĐÔ THỊ</span>
              <h3 className={styles.cardTitle} style={{ margin: '10px 0 8px' }}>
                Hoàn Tất Trong 12 Phút
              </h3>
              <p style={{ margin: 0, color: 'var(--c-muted)', fontSize: 13.5 }}>
                Đặt trước trên web, nhận món đúng giờ nghỉ trưa hoặc dùng bữa trong không gian yên
                tĩnh ngập ánh sáng.
              </p>
            </div>
          </section>

          {/* 5 & 6. MÓN NỔI BẬT + DANH MỤC THỰC ĐƠN LƯỚI 1PX */}
          <section id="thuc-don">
            <div className={styles.sectionHeaderBar}>
              <h2 className={styles.sectionTitle}>Bảng Thông Số Thực Đơn &amp; Món Đặc Trưng</h2>
              <span className={styles.monoTag}>HIỂN THỊ {filteredDishes.length} MÓN PHÙ HỢP</span>
            </div>

            <div className={styles.filterToolbar}>
              <input
                type="search"
                className={styles.sharpInput}
                style={{ flex: '1 1 240px' }}
                placeholder="Tìm tên món hoặc nguyên liệu (Cá hồi, Bơ, Sourdough)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {['all', 'High Protein', 'Vegan', 'Low Carb', 'Gluten-Free'].map((tag) => (
                <button
                  key={tag}
                  type="button"
                  className={`${styles.macroChip} ${activeTag === tag ? styles.macroChipActive : ''}`}
                  onClick={() => setActiveTag(tag)}
                >
                  {tag === 'all' ? 'Tất cả chế độ' : tag}
                </button>
              ))}
            </div>

            <div className={styles.cardsGrid}>
              {filteredDishes.map((dish, idx) => (
                <ConceptReveal key={dish.id} persona="minimalist" delayMs={idx * 70}>
                  <TiltGlowCard
                    maxTiltDeg={4}
                    glareColor="rgba(46, 107, 78, 0.14)"
                    style={{ height: '100%' }}
                  >
                    <article className={styles.specCard} style={{ height: '100%' }}>
                  <div className={styles.specTopMeta}>
                    <span>
                      {dish.code} {dish.featured ? '· ★ ĐẶC TRƯNG' : ''}
                    </span>
                    <span>
                      {dish.kcal} kcal · {dish.proteinGrams}g P
                    </span>
                  </div>
                  <img src={dish.image} alt={dish.name} className={styles.squareImg} />
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    {dish.dietaryTags?.map((t) => (
                      <span
                        key={t}
                        style={{
                          fontSize: 11,
                          fontFamily: 'var(--f-mono)',
                          padding: '2px 6px',
                          background: 'var(--c-surface)',
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <h3 className={styles.cardTitle}>{dish.name}</h3>
                  <p style={{ margin: 0, fontSize: 13.5, color: 'var(--c-muted)' }}>
                    {dish.description}
                  </p>
                  <div className={styles.specBottom}>
                    <span className={styles.priceMono}>{formatVnd(dish.price)}</span>
                    <button
                      type="button"
                      className={styles.plusSquare}
                      title="Thêm vào hóa đơn"
                      onClick={() => {
                        cart.addItem({
                          dishId: dish.id,
                          name: dish.name,
                          unitPrice: dish.price,
                          optionSummary: `${dish.kcal} kcal`,
                          image: dish.image,
                        });
                        cart.setIsOpen(true);
                      }}
                    >
                      +
                    </button>
                  </div>
                    </article>
                  </TiltGlowCard>
                </ConceptReveal>
              ))}
            </div>
          </section>

          {/* 8. SWISS TELEMETRY VERIFICATION MATRIX & 9. 1-ROW ARCHITECTURAL QUICK-RESERVE BAR */}
          <section id="dat-ban" style={{ borderTop: '1px solid #141414' }}>
            <div className={styles.sectionHeaderBar}>
              <h2 className={styles.sectionTitle}>Chỉ Số Thực Chứng &amp; Đặt Bàn Nhanh 15 Giây</h2>
              <span className={styles.monoTag}>SWISS PRECISION // ZERO FRICTION</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', borderBottom: '1px solid #141414' }}>
              {[
                {
                  metric: '4.98 / 5.0 ★',
                  who: 'Minh Thư · Product Designer',
                  text: '“Nhìn ngay được 480 kcal và 38g đạm trên thẻ cá hồi giúp mình giữ lịch tập cực nhàn.”',
                },
                {
                  metric: '12 PHÚT LÊN MÓN',
                  who: 'Hoàng Khôi · Kiến trúc sư',
                  text: '“Không gian yên tĩnh, sạch gọn từng đường kẻ 1px giống hệt triết lý đĩa ăn.”',
                },
                {
                  metric: '0% ĐƯỜNG TINH LUYỆN',
                  who: 'Dr. Bảo Trân · Nutritionist',
                  text: '“Bảng Macro tính chính xác từng gam dầu ô-liu và hạt diêm mạch hữu cơ.”',
                },
              ].map((rv, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: 24,
                    borderRight: idx < 2 ? '1px solid #d6d3cd' : 'none',
                  }}
                >
                  <span className={styles.monoTag} style={{ color: '#2e6b4e' }}>{rv.metric}</span>
                  <p style={{ margin: '8px 0 10px', fontSize: 13.8 }}>{rv.text}</p>
                  <span className={styles.monoTag}>{rv.who}</span>
                </div>
              ))}
            </div>

            <div style={{ padding: 28, background: 'var(--c-surface)' }}>
              <span className={styles.monoTag}>INLINE RESERVATION STRIP // INSTANT CONFIRMATION</span>
              {resv.confirmed ? (
                <div style={{ marginTop: 12, padding: 18, border: '1px solid #1F7A4C', background: '#f0fdf4', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
                  <div>
                    <div className={styles.monoTag}>CONFIRMED · {resv.confirmed.bookingCode}</div>
                    <div style={{ fontSize: 14 }}>
                      Hẹn gặp <strong>{resv.confirmed.guestName}</strong> lúc <strong>{resv.confirmed.timeSlot}</strong> ({resv.confirmed.date}).
                    </div>
                  </div>
                  <button
                    type="button"
                    className={`${styles.flatBtn} ${styles.flatBtnOutline}`}
                    onClick={resv.resetConfirmation}
                  >
                    Đặt lịch mới
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={resv.submitReservation}
                  style={{ marginTop: 12, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 10 }}
                >
                  <input
                    className={styles.sharpInput}
                    placeholder="Họ và tên"
                    value={resv.form.guestName}
                    onChange={(e) => resv.updateField('guestName', e.target.value)}
                  />
                  <input
                    className={styles.sharpInput}
                    placeholder="Số điện thoại (09...)"
                    value={resv.form.phone}
                    onChange={(e) => resv.updateField('phone', e.target.value)}
                  />
                  <input
                    type="date"
                    className={styles.sharpInput}
                    value={resv.form.date}
                    onChange={(e) => resv.updateField('date', e.target.value)}
                  />
                  <select
                    className={styles.sharpInput}
                    value={resv.form.timeSlot}
                    onChange={(e) => resv.updateField('timeSlot', e.target.value)}
                  >
                    <option value="12:00">12:00 (Lunch)</option>
                    <option value="13:00">13:00 (Lunch)</option>
                    <option value="18:30">18:30 (Light Dinner)</option>
                  </select>
                  <button type="submit" className={styles.flatBtn}>
                    GIỮ BÀN →
                  </button>
                  {resv.error && (
                    <div style={{ gridColumn: '1 / -1', color: '#C92A2A', fontSize: 12.5 }}>
                      {resv.error}
                    </div>
                  )}
                </form>
              )}
            </div>
          </section>
        </main>
      </div>

      {/* Thermal Receipt Cart Drawer */}
      {cart.isOpen && (
        <div className={styles.receiptBackdrop} onClick={() => cart.setIsOpen(false)}>
          <aside className={styles.receiptDrawer} onClick={(e) => e.stopPropagation()}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: 14, borderBottom: '1px dashed #141414' }}>
                <strong>KÔMA // RECEIPT</strong>
                <button
                  type="button"
                  onClick={() => cart.setIsOpen(false)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}
                >
                  [ĐÓNG ×]
                </button>
              </div>

              {cart.lastOrderCode ? (
                <div style={{ marginTop: 24, padding: 16, background: '#f0fdf4', border: '1px solid #1f7a4c' }}>
                  <strong>ĐẶT MÓN THÀNH CÔNG!</strong>
                  <p style={{ fontSize: 12 }}>Mã nhận món tại quầy: {cart.lastOrderCode}</p>
                </div>
              ) : cart.items.length === 0 ? (
                <p style={{ fontSize: 12.5, color: 'var(--c-muted)', marginTop: 24 }}>
                  Hóa đơn trống. Nhấn dấu [+] trên thẻ món ăn để thêm.
                </p>
              ) : (
                <div style={{ marginTop: 16 }}>
                  {cart.items.map((item) => (
                    <div
                      key={item.key}
                      style={{
                        padding: '10px 0',
                        borderBottom: '1px solid #eee',
                        fontSize: 12.5,
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: 8,
                      }}
                    >
                      <div>
                        <div>{item.name}</div>
                        <div style={{ color: 'var(--c-muted)' }}>
                          {item.optionSummary} × {item.quantity}
                        </div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div>{formatVnd(item.unitPrice * item.quantity)}</div>
                        <button
                          type="button"
                          onClick={() => cart.updateQuantity(item.key, -1)}
                          style={{ marginRight: 4, cursor: 'pointer' }}
                        >
                          -
                        </button>
                        <button
                          type="button"
                          onClick={() => cart.updateQuantity(item.key, 1)}
                          style={{ cursor: 'pointer' }}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.items.length > 0 && (
              <div style={{ borderTop: '1px dashed #141414', paddingTop: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
                  <span>TỔNG CỘNG:</span>
                  <strong>{formatVnd(cart.totalAmount)}</strong>
                </div>
                <input
                  className={styles.sharpInput}
                  style={{ width: '100%', marginBottom: 10 }}
                  placeholder="Nhập SĐT nhận thông báo bếp xong..."
                  value={orderPhone}
                  onChange={(e) => {
                    setOrderPhone(e.target.value);
                    cart.setOrderError('');
                  }}
                />
                {cart.orderError && (
                  <div style={{ color: '#C92A2A', fontSize: 12, marginBottom: 8 }} role="alert">
                    {cart.orderError}
                  </div>
                )}
                <button
                  type="button"
                  className={styles.flatBtn}
                  style={{ width: '100%' }}
                  onClick={() => cart.submitOrder(orderPhone, 'Nhận tại quầy 12p')}
                >
                  GỬI ĐƠN VÀO BẾP NGAY
                </button>
              </div>
            )}
          </aside>
        </div>
      )}

      {/* 10. FOOTER RIÊNG (4-Col Exposed Hairline Grid) */}
      <footer className={styles.footerGrid}>
        <div className={styles.footerCol}>
          <strong>KÔMA STUDIO KITCHEN</strong>
          <p style={{ color: 'var(--c-muted)', marginTop: 8 }}>
            Ẩm thực minh bạch dinh dưỡng theo phong cách tối giản Thụy Sĩ.
          </p>
        </div>
        <div className={styles.footerCol} style={{ fontFamily: 'var(--f-mono)', fontSize: 12 }}>
          <strong>GIỜ HOẠT ĐỘNG</strong>
          <p style={{ marginTop: 8 }}>
            T2 – T6: 07:30 – 21:00
            <br />
            T7 – CN: 08:30 – 21:30
          </p>
        </div>
        <div className={styles.footerCol}>
          <strong>ĐỊA ĐIỂM</strong>
          <p style={{ color: 'var(--c-muted)', marginTop: 8 }}>
            42 Nguyễn Thị Minh Khai, Quận 1, TP.HCM
          </p>
        </div>
        <div className={styles.footerCol}>
          <strong>BẢN TIN THỰC ĐƠN MÙA</strong>
          <p style={{ color: 'var(--c-muted)', marginTop: 8 }}>hello@komakitchen.vn · 028 3822 1010</p>
        </div>
      </footer>
    </div>
  );
};
