import React from 'react';
import { DemoNavigatorBar } from '../../components/shared/DemoNavigatorBar';
import {
  ConceptReveal,
  KineticTicker,
  ScrollProgressRibbon,
  TiltGlowCard,
} from '../../components/shared/ConceptSignatureFx';
import { LocalizedBlurText } from '../../components/reactbits';
import { IMG } from '../../data/conceptsCatalog';
import { DishItem } from '../../types/concept';
import { formatVnd, scrollToSection, useDocumentTheme } from '../../hooks/useDocumentTheme';
import { useMenuFilter } from '../../hooks/useMenuFilter';
import { useCartEngine } from '../../hooks/useCartEngine';
import { useReservationEngine } from '../../hooks/useReservationEngine';
import styles from './JapaneseKoreanPage.module.css';

const JP_DISHES: DishItem[] = [
  {
    id: 'jp-1',
    name: 'Khay Sashimi Mùa Thu 5 Loại Cá Đánh Bắt Tự Nhiên',
    subName: 'Aki no Tsukuri Moriawase',
    category: 'sashimi',
    seasonTag: '🍁 Thức quà Mùa Thu (Shun)',
    price: 680000,
    description: 'Bụng cá ngừ vây xanh Otoro, cá cam Buri, sò đỏ Akagai trên đá tuyết cùng Wasabi mài tươi.',
    image: IMG.japanese.sashimi,
    featured: true,
  },
  {
    id: 'jp-2',
    name: 'Set Nigiri Omakase 8 Miếng Cơm Giấm Đỏ Akazu',
    subName: 'Edomae Nigiri Hachi-kan',
    category: 'sushi',
    seasonTag: '🍣 Nghệ nhân nắm trực tiếp',
    price: 890000,
    description: 'Cơm ấm 37°C trộn giấm đỏ ủ 3 năm kết hợp nhím biển Uni Hokkaido và lươn biển Anago.',
    image: IMG.japanese.nigiri,
    featured: true,
  },
  {
    id: 'jp-3',
    name: 'Mì Ramen Nước Dùng Xương Hầm 18 Giờ & Thịt Chashu Nướng Than',
    subName: 'Binchotan Tonkotsu Ramen',
    category: 'monnong',
    seasonTag: '🔥 Ấm bụng đêm se lạnh',
    price: 215000,
    description: 'Sợi mì tươi cán tay mỗi sáng, trứng lòng đào ủ tương Nhật Ajitsuke Tamago.',
    image: IMG.japanese.ramen,
  },
  {
    id: 'jp-4',
    name: 'Cơm Cuộn Lươn Nướng Sốt Kabayaki & Bơ Tươi',
    subName: 'Unagi Dragon Maki',
    category: 'sushi',
    seasonTag: '✨ Món yêu thích gia đình',
    price: 295000,
    description: 'Lươn Nhật nướng 3 lần trên than trắng, phủ mè rang thơm và sốt Kabayaki sánh đậm.',
    image: IMG.japanese.roll,
  },
  {
    id: 'jp-5',
    name: 'Sủi Cảo Áp Chảo Đế Giòn Tuyết Hoa (Gyoza / Mandu Thủ Công)',
    subName: 'Yaki Gyoza & Hansik Dipping',
    category: 'monnong',
    seasonTag: '🥢 Nhâm nhi cùng Sake / Soju',
    price: 145000,
    description: 'Nhân thịt heo đen Kurobuta và hẹ tươi, vỏ mỏng giòn rụm dùng kèm giấm ớt chưng.',
    image: IMG.japanese.gyoza,
  },
];

export const JapaneseKoreanPage: React.FC = () => {
  useDocumentTheme('SHUN-AN (旬庵) — Japanese / Korean Wabi-Sabi Demo', '#f5f0e6');
  const { activeCategory, setActiveCategory, searchQuery, setSearchQuery, filteredDishes } =
    useMenuFilter(JP_DISHES);
  const cart = useCartEngine('japanese');
  const resv = useReservationEngine('japanese', 'Quầy Gỗ Hinoki Counter (Xem Nghệ nhân chế biến)');

  return (
    <div className={styles.root}>
      <ScrollProgressRibbon color="#B83A2D" />
      <DemoNavigatorBar currentSlug="04-japanese-korean" positionOverride="top-right" />

      {/* 1. HEADER & NAVIGATION DỌC BÊN TRÁI (Vertical Left Rail Sidebar) */}
      <aside className={styles.leftRail}>
        <a href="#top" className={styles.hankoSeal} title="Shun-An Omakase">
          旬庵
        </a>

        <nav className={styles.railLinks} aria-label="Điều hướng thẻ gỗ Mokkan">
          <a href="#gioi-thieu" className={styles.railLink}>
            Triết Lý Ma
          </a>
          <a href="#thuc-don" className={styles.railLink}>
            Thực Đơn Mùa
          </a>
          <a href="#uu-dai" className={styles.railLink}>
            Rượu Sake Thu
          </a>
          <a href="#danh-gia" className={styles.railLink}>
            Cảm Nhận
          </a>
          <a href="#dat-cho" className={styles.railLink}>
            Giữ Chỗ
          </a>
        </nav>

        <button
          type="button"
          className={styles.hankoBtn}
          style={{ padding: '0 12px', height: 40, fontSize: 12 }}
          onClick={() => cart.setIsOpen(true)}
        >
          Khay [{cart.totalCount}]
        </button>
      </aside>

      <div className={styles.mainBody}>
        {/* 2. HERO SECTION RIÊNG (Tatami Ratio + Tategaki Accent) */}
        <section id="top" className={styles.heroSection}>
          <div className={styles.shojiImgFrame}>
            <img src={IMG.japanese.hero} alt="Quầy Omakase gỗ Hinoki" />
            <span className={styles.tategakiAccent}>一期一会 · NHẤT KỲ NHẤT HỘI</span>
          </div>

          <div>
            <span className={styles.seasonLabel}>
              Mùa Thu Đông · Thức Quà Đúng Độ Ngon Nhất (Shun)
            </span>
            <h1 className={styles.heroTitle}>
              <LocalizedBlurText
                text="Bước Qua Tấm Rèm Noren, Chạm Vào Khoảng Tĩnh Của Hương Vị Á Đông"
                blur={4}
                distance={8}
                delay={40}
                stepDuration={0.3}
              />
            </h1>
            <p style={{ color: 'var(--c-muted)' }}>
              Tại Shun-An, chúng tôi trân trọng vẻ đẹp mộc mạc nguyên bản của tự nhiên. Không tẩm ướp
              che lấp nguyên liệu — chỉ có lưỡi dao sắc, hạt cơm ấm và khoảnh khắc gặp gỡ duy nhất
              trong ngày.
            </p>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginTop: 28 }}>
              <button type="button" className={`${styles.hankoBtn} ${styles.hankoBtnRed}`} onClick={() => scrollToSection('dat-cho')}>
                  Đặt Ghế Quầy Omakase / Phòng Tatami
                </button>
              <button
                  type="button"
                  className={styles.hankoBtn}
                  style={{ background: 'transparent', color: 'var(--c-ink)' }}
                 onClick={() => scrollToSection('thuc-don')}>
                  <span className={styles.sealDot} /> Xem Thực Đơn Mùa
                </button>
            </div>
          </div>
        </section>

        <KineticTicker
          items={[
            '一期一会 · NHẤT KỲ NHẤT HỘI',
            'CÁ BURI ĐÁNH BẮT VÙNG BIỂN LẠNH HOKURIKU',
            'QUẦY GỖ BÁCH HINOKI 120 NĂM TUỔI · GIỚI HẠN 10 GHẾ',
            'CƠM GIẤM ĐỎ AKAZU ẤM 37°C · TRÀ RANG HOJICHA KYOTO',
          ]}
          bg="#241f1c"
          color="#f5f0e6"
          accentColor="#e07a5f"
          separator="印"
          speedSec={34}
        />

        {/* 4. PHẦN GIỚI THIỆU NHÀ HÀNG */}
        <section id="gioi-thieu" className={styles.section}>
          <ConceptReveal persona="japanese">
          <div style={{ maxWidth: 780 }}>
            <span className={styles.seasonLabel}>WABI-SABI &amp; NGHỆ THUẬT CHẾ BIẾN</span>
            <h2 className={styles.sectionHeading}>
              Khoảng Trống Giữa Hai Món Ăn Cũng Là Một Gia Vị
            </h2>
            <p style={{ color: 'var(--c-muted)' }}>
              Được kiến tạo từ gỗ bách Hinoki 120 năm tuổi và giấy dó Washi thủ công, không gian
              Shun-An chia thành hai thế giới: <strong>Quầy Bếp Mở 10 ghế</strong> nơi thực khách trò
              chuyện trực tiếp cùng Bếp trưởng Itamae, và <strong> dãy Phòng Chiếu Tatami kín đáo</strong>{' '}
              nhìn ra vườn sỏi khô tĩnh lặng dành cho các buổi tiếp khách trang trọng.
            </p>
          </div>
          </ConceptReveal>
        </section>

        {/* 5 & 6. MÓN ĂN NỔI BẬT + DANH MỤC THỰC ĐƠN (Wooden Bento Slates) */}
        <section id="thuc-don" className={styles.section}>
          <span className={styles.seasonLabel}>THẺ GỖ THỰC ĐƠN · MOKKAN MENU</span>
          <h2 className={styles.sectionHeading}>Tuyển Tập Món Nổi Bật &amp; Khay Mùa Vụ</h2>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 16,
            }}
          >
            <div className={styles.mokkanBar}>
              {[
                { id: 'all', label: 'Tất Cả Thực Đơn' },
                { id: 'sashimi', label: 'Sashimi Tươi Sống' },
                { id: 'sushi', label: 'Nigiri & Cơm Cuộn' },
                { id: 'monnong', label: 'Bếp Nóng & Than Trắng' },
              ].map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={`${styles.mokkanTag} ${activeCategory === cat.id ? styles.mokkanTagActive : ''}`}
                  onClick={() => setActiveCategory(cat.id)}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <input
              type="search"
              className={styles.washiInput}
              style={{ width: 280 }}
              placeholder="Tìm Sashimi, Ramen, Unagi..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className={styles.bentoGrid}>
            {filteredDishes.map((dish, idx) => (
              <ConceptReveal key={dish.id} persona="japanese" delayMs={idx * 85}>
                <TiltGlowCard
                  maxTiltDeg={4}
                  glareColor="rgba(184, 58, 45, 0.15)"
                  style={{ height: '100%' }}
                >
                  <article className={styles.bentoSlate} style={{ height: '100%' }}>
                <img src={dish.image} alt={dish.name} />
                <div className={styles.bentoContent}>
                  <div>
                    <div style={{ fontSize: 12, color: 'var(--c-primary)', fontWeight: 500 }}>
                      {dish.seasonTag}
                    </div>
                    <h3
                      style={{
                        fontFamily: 'var(--f-heading)',
                        fontSize: 20,
                        margin: '4px 0 2px',
                        lineHeight: 1.35,
                      }}
                    >
                      {dish.name}
                    </h3>
                    <div style={{ fontFamily: 'var(--f-sub)', fontStyle: 'italic', fontSize: 13.5, color: 'var(--c-wood)' }}>
                      {dish.subName}
                    </div>
                    <p style={{ fontSize: 13.5, color: 'var(--c-muted)', margin: '10px 0 14px' }}>
                      {dish.description}
                    </p>
                  </div>

                  <div
                    style={{
                      paddingTop: 12,
                      borderTop: '1px solid #d6c3a5',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    <strong style={{ fontFamily: 'var(--f-heading)', fontSize: 18 }}>
                      {formatVnd(dish.price)}
                    </strong>
                    <button
                      type="button"
                      className={styles.hankoBtn}
                      style={{ height: 36, padding: '0 14px', fontSize: 12 }}
                      onClick={() => {
                        cart.addItem({
                          dishId: dish.id,
                          name: dish.name,
                          unitPrice: dish.price,
                          optionSummary: dish.subName,
                          image: dish.image,
                        });
                        cart.setIsOpen(true);
                      }}
                    >
                      Chọn Món
                    </button>
                  </div>
                </div>
                  </article>
                </TiltGlowCard>
              </ConceptReveal>
            ))}
          </div>
        </section>

        {/* 7. KHU VỰC ƯU ĐÃI MÙA VỤ */}
        <section id="uu-dai" className={styles.section}>
          <div className={styles.shunBanner}>
            <div>
              <span style={{ color: '#e5c98b', fontSize: 13, letterSpacing: '0.15em' }}>
                NGHI THỨC MÙA THU · AUTUMN SAKE PAIRING
              </span>
              <h2 className={styles.sectionHeading} style={{ color: '#f5f0e6', marginTop: 10 }}>
                Mời Bình Rượu Sake Ủ Lạnh Hiyaoroshi Cho Bàn Đặt Trước Omakase
              </h2>
              <p style={{ color: '#cbd5e1', margin: '0 0 24px' }}>
                Khi đặt trước từ 2 suất Omakase tối (Thứ Ba – Thứ Năm), Bếp trưởng thân tặng một bình
                gốm Sake mùa thu giới hạn từ vùng Niigata.
              </p>
              <button type="button" className={`${styles.hankoBtn} ${styles.hankoBtnRed}`} onClick={() => scrollToSection('dat-cho')}>
                  Nhận Quà Tặng Sake Khi Giữ Bàn
                </button>
            </div>
            <img
              src={IMG.japanese.nigiri}
              alt="Nigiri & Sake"
              style={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover', border: '1px solid #8c6d46' }}
            />
          </div>
        </section>

        {/* 8. ĐÁNH GIÁ KHÁCH HÀNG */}
        <section id="danh-gia" className={styles.section}>
          <span className={styles.seasonLabel}>LỜI TRI ÂN TỪ THỰC KHÁCH</span>
          <h2 className={styles.sectionHeading}>Trải Nghiệm Tĩnh Tại Giữa Lòng Phố</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 28 }}>
            {[
              {
                author: 'Anh Kenji Sato · Chuyên gia Nhật Bản',
                text: '“Nhiệt độ hạt cơm giấm đỏ vừa chạm đầu lưỡi đã tơi mềm, cá Buri béo thanh chuẩn vị quê nhà ở Kanazawa.”',
              },
              {
                author: 'Chị Phương Nghi · Tiếp đối tác Hàn – Nhật',
                text: '“Phòng chiếu Tatami cách âm tuyệt đối, nhân viên kéo cửa giấy nhẹ nhàng và châm trà rang Hojicha vô cùng tinh tế.”',
              },
              {
                author: 'Anh Quốc Bảo · Tín đồ Omakase',
                text: '“Thích nhất việc được chọn trước ghế ngồi ngay trước mặt Bếp trưởng ngay trên website rất trực quan.”',
              },
            ].map((r, i) => (
              <div
                key={i}
                style={{
                  background: '#faf7f0',
                  border: '1px solid #d6c3a5',
                  padding: 28,
                }}
              >
                <p style={{ fontFamily: 'var(--f-sub)', fontSize: 16.5, margin: '0 0 16px' }}>
                  {r.text}
                </p>
                <div style={{ fontSize: 13, color: 'var(--c-primary)', fontWeight: 600 }}>
                  印 {r.author}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 9. CTA ĐẶT CHỖ (Chọn Quầy Counter vs Phòng Tatami) */}
        <section id="dat-cho" className={styles.section}>
          <span className={styles.seasonLabel}>NGHI THỨC ĐÓN TIẾP · RESERVATION</span>
          <h2 className={styles.sectionHeading}>Chọn Không Gian Thưởng Thức &amp; Giữ Chỗ</h2>

          <div className={styles.zoneCards}>
            {[
              {
                zone: 'Quầy Gỗ Hinoki Counter (Xem Nghệ nhân chế biến)',
                desc: '10 ghế duy nhất · Trực tiếp thưởng thức từng miếng Nigiri vừa nắm xong trong 3 giây.',
              },
              {
                zone: 'Phòng Riêng Chiếu Tatami (Vườn sỏi tĩnh lặng)',
                desc: 'Từ 4 – 12 khách · Không gian riêng tư có bàn âm sàn thoải mái cho gia đình & đối tác.',
              },
            ].map((z) => (
              <button
                key={z.zone}
                type="button"
                className={`${styles.zoneOption} ${resv.form.seatingZone === z.zone ? styles.zoneOptionSelected : ''}`}
                onClick={() => resv.updateField('seatingZone', z.zone)}
              >
                <strong style={{ fontFamily: 'var(--f-heading)', fontSize: 18, display: 'block' }}>
                  {resv.form.seatingZone === z.zone ? '● ' : '○ '}
                  {z.zone}
                </strong>
                <span style={{ fontSize: 13.5, color: 'var(--c-muted)' }}>{z.desc}</span>
              </button>
            ))}
          </div>

          {resv.confirmed ? (
            <div style={{ padding: 28, background: '#faf7f0', border: '2px solid var(--c-primary)' }}>
              <strong style={{ color: 'var(--c-primary)' }}>
                印 ĐÃ ĐÓNG DẤU GIỮ CHỖ · {resv.confirmed.bookingCode}
              </strong>
              <p>
                Kính mời quý khách <strong>{resv.confirmed.guestName}</strong> ({resv.confirmed.guests}{' '}
                vị) tại <em>{resv.confirmed.seatingZone}</em> vào lúc {resv.confirmed.timeSlot} ngày{' '}
                {resv.confirmed.date}.
              </p>
              <button type="button" className={styles.hankoBtn} onClick={resv.resetConfirmation}>
                Đặt Thêm Lịch Mới
              </button>
            </div>
          ) : (
            <form
              onSubmit={resv.submitReservation}
              style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}
            >
              <input
                className={styles.washiInput}
                placeholder="Họ và tên quý khách"
                value={resv.form.guestName}
                onChange={(e) => resv.updateField('guestName', e.target.value)}
              />
              <input
                className={styles.washiInput}
                placeholder="Số điện thoại (09...)"
                value={resv.form.phone}
                onChange={(e) => resv.updateField('phone', e.target.value)}
              />
              <input
                type="date"
                className={styles.washiInput}
                value={resv.form.date}
                onChange={(e) => resv.updateField('date', e.target.value)}
              />
              <select
                className={styles.washiInput}
                value={resv.form.timeSlot}
                onChange={(e) => resv.updateField('timeSlot', e.target.value)}
              >
                <option value="11:45">Trưa 11:45 (Kaiseki Bento)</option>
                <option value="18:00">Tối Ca 1 — 18:00</option>
                <option value="20:15">Tối Ca 2 — 20:15</option>
              </select>
              {resv.error && (
                <div style={{ gridColumn: '1 / -1', color: 'var(--c-primary)', fontSize: 13 }}>
                  {resv.error}
                </div>
              )}
              <button
                type="submit"
                className={`${styles.hankoBtn} ${styles.hankoBtnRed}`}
                style={{ gridColumn: '1 / -1', justifyContent: 'center' }}
              >
                Xác Nhận Đặt Chỗ Tại Shun-An
              </button>
            </form>
          )}
        </section>

        {/* Shoji Slide-over Cart */}
        {cart.isOpen && (
          <div
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 160,
              background: 'rgba(28,27,26,0.55)',
              display: 'flex',
              justifyContent: 'flex-end',
            }}
            onClick={() => cart.setIsOpen(false)}
          >
            <aside
              style={{
                width: 'min(420px, 100vw)',
                background: '#F5F0E6',
                borderLeft: '4px solid #8C6D46',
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
                    Khay Gọi Món Shun-An
                  </strong>
                  <button
                    type="button"
                    className={styles.mokkanTag}
                    style={{ padding: '4px 12px' }}
                    onClick={() => cart.setIsOpen(false)}
                  >
                    Đóng
                  </button>
                </div>
                {cart.items.length === 0 ? (
                  <p style={{ color: 'var(--c-muted)', marginTop: 20 }}>Khay gỗ chưa có món nào.</p>
                ) : (
                  cart.items.map((item) => (
                    <div
                      key={item.key}
                      style={{
                        padding: '14px 0',
                        borderBottom: '1px solid #d6c3a5',
                        display: 'flex',
                        justifyContent: 'space-between',
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: 500 }}>{item.name}</div>
                        <div style={{ fontSize: 12, color: 'var(--c-muted)' }}>SL: {item.quantity}</div>
                      </div>
                      <div>
                        <div>{formatVnd(item.unitPrice * item.quantity)}</div>
                        <button type="button" onClick={() => cart.updateQuantity(item.key, -1)}>
                          -
                        </button>{' '}
                        <button type="button" onClick={() => cart.updateQuantity(item.key, 1)}>
                          +
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
              {cart.items.length > 0 && (
                <div style={{ borderTop: '1px solid #8C6D46', paddingTop: 16 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14 }}>
                    <span>Tổng cộng:</span>
                    <strong>{formatVnd(cart.totalAmount)}</strong>
                  </div>
                  <button
                      type="button"
                      className={`${styles.hankoBtn} ${styles.hankoBtnRed}`}
                      style={{ width: '100%', justifyContent: 'center' }}
                     onClick={() => { cart.setIsOpen(false); scrollToSection('dat-cho'); }}>
                      Gửi Kèm Lịch Đặt Bàn
                    </button>
                </div>
              )}
            </aside>
          </div>
        )}

        {/* 10. FOOTER RIÊNG */}
        <footer className={styles.indigoFooter}>
          <div style={{ maxWidth: 1180, margin: '0 auto', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 24 }}>
            <div>
              <div style={{ fontFamily: 'var(--f-heading)', fontSize: 22, marginBottom: 8 }}>
                旬庵 SHUN-AN OMAKASE &amp; IZAKAYA
              </div>
              <p style={{ margin: 0, fontSize: 14, opacity: 0.85 }}>
                18 Ngô Văn Năm, Khu Phố Nhật Bản, Quận 1, TP.HCM · Nghỉ định kỳ Thứ Hai hàng tuần
              </p>
            </div>
            <div style={{ fontSize: 13.5, opacity: 0.85 }}>
              Đặt bàn &amp; Phòng riêng: 028 3824 5678 · Bãi đỗ xe có nhân viên đón tiếp
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};
