import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Copy,
  Flame,
  Leaf,
  MapPin,
  Phone,
  Search,
  Send,
  Star,
  Ticket,
} from 'lucide-react';
import { IMG } from '../../../data/conceptsCatalog';
import { useSharedAuth } from '../../../shared/auth';
import { DishZoomLens } from '../../../shared/components';
import {
  scrollToSection,
  useDocumentTheme,
  useTemplateBooking,
  useTemplateCart,
  useTemplateEngagement,
  useTemplateMenu,
} from '../../../shared/hooks';
import { FulfillmentType } from '../../../shared/models';
import { formatEur } from '../../../shared/utils/currency';
import { JAPANESE_GALLERY_SLIDES } from '../data/japaneseCatalog';
import theme from '../design/JapaneseTheme.module.css';
import {
  JapaneseHorizontalGallery,
  ShojiImageMask,
  WabiScrollReveal,
  WabiSmoothFade,
} from '../motion/JapaneseMotion';

/* ============================================================================
   REUSABLE JAPANESE MINIMALIST SECTIONS
   ============================================================================ */

export const JapaneseMenuSection: React.FC<{ standalone?: boolean }> = ({
  standalone = false,
}) => {
  useDocumentTheme(
    standalone ? 'Thực Đơn Shun (旬) — Shun-An Japanese Minimalist' : 'Shun-An (旬庵) — Japanese Minimalist Omakase',
    '#fdfcfa'
  );
  const menu = useTemplateMenu('japanese');
  const cart = useTemplateCart('japanese');
  const [addedId, setAddedId] = useState<string | null>(null);

  const handleQuickAdd = (dish: (typeof menu.dishes)[number]) => {
    const ok = cart.quickAddDish(dish, 1);
    if (ok) {
      setAddedId(dish.id);
      window.setTimeout(() => setAddedId((prev) => (prev === dish.id ? null : prev)), 1300);
    }
  };

  return (
    <section id="thuc-don-shun" className={theme.section}>
      <div className={theme.container}>
        <WabiScrollReveal>
          <span className={theme.eyebrow}>お品書き · THỰC ĐƠN THEO MÙA SHUN (旬)</span>
          <h2 className={theme.serifHeading}>
            {standalone
              ? 'Thực Đơn Omakase, Nigiri & Món Ấm Kaiseki'
              : 'Thức Quà Theo Mùa Tuyển Chọn Từ Chợ Sáng Toyosu'}
          </h2>
          <p className={theme.quietLead}>
            Mỗi lát cá biển sâu và bát súp thanh Dashi đều được giản lược mọi gia vị thừa, để hương vị
            nguyên bản của thiên nhiên cất lời trong sự tĩnh tại.
          </p>
        </WabiScrollReveal>

        <div className={theme.menuFilterStrip}>
          <div className={theme.categoryPills} role="tablist" aria-label="Danh mục thực đơn Shun-An">
            <button
              type="button"
              className={`${theme.categoryTab} ${
                menu.category === 'all' ? theme.categoryTabActive : ''
              }`}
              onClick={() => menu.setCategory('all')}
            >
              <span>Tất cả</span>
              <small style={{ opacity: 0.8 }}>全て</small>
            </button>
            {menu.categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`${theme.categoryTab} ${
                  menu.category === cat.id ? theme.categoryTabActive : ''
                }`}
                onClick={() => menu.setCategory(cat.id)}
              >
                <span>{cat.label}</span>
                {cat.nativeLabel && <small style={{ opacity: 0.82 }}>{cat.nativeLabel}</small>}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ position: 'relative', minWidth: 230 }}>
              <Search
                size={14}
                color="#6e685f"
                style={{ position: 'absolute', left: 11, top: 12 }}
              />
              <input
                type="search"
                className={theme.wabiInput}
                style={{ paddingLeft: 32 }}
                placeholder="Tìm Omakase, Otoro, Uni, Soba..."
                value={menu.search}
                onChange={(e) => menu.setSearch(e.target.value)}
              />
            </div>

            <label
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                fontSize: 13,
                color: 'var(--jp-ink-soft)',
                cursor: 'pointer',
              }}
            >
              <input
                type="checkbox"
                checked={menu.onlyVegetarian}
                onChange={(e) => menu.setOnlyVegetarian(e.target.checked)}
              />
              <Leaf size={13} color="#c03221" />
              <span>Chay Thiền (Shojin)</span>
            </label>
          </div>
        </div>

        {cart.cartError && (
          <div
            style={{
              padding: 12,
              border: '1px solid var(--jp-red)',
              background: 'var(--jp-red-soft)',
              color: 'var(--jp-red)',
              marginBottom: 20,
              fontSize: 13.5,
            }}
          >
            {cart.cartError}
          </div>
        )}

        {menu.dishes.length === 0 ? (
          <div className={theme.washiPanel} style={{ textAlign: 'center', padding: 42 }}>
            <p style={{ margin: '0 0 14px', color: 'var(--jp-stone)' }}>
              Không tìm thấy món ăn phù hợp với tiêu chí lọc hiện tại.
            </p>
            <div>
              <button type="button" className={theme.wabiBtn} onClick={menu.resetFilters}>
                Hiển Thị Toàn Bộ Thực Đơn Shun
              </button>
            </div>
          </div>
        ) : (
          <div className={theme.tatamiMenuGrid}>
            {menu.dishes.map((dish, idx) => (
              <WabiScrollReveal key={dish.id} delayMs={(idx % 2) * 80}>
                <article className={theme.dishTatamiCard}>
                  <Link
                    to={`/templates/japanese/menu/${dish.slug}`}
                    style={{ display: 'block', textDecoration: 'none' }}
                  >
                    <ShojiImageMask
                      src={dish.images[0]}
                      alt={dish.name}
                      aspectRatio="16 / 10"
                      variant="shoji"
                    />
                  </Link>

                  <div className={theme.dishContent}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 8,
                        flexWrap: 'wrap',
                      }}
                    >
                      <span
                        style={{
                          fontSize: 11.5,
                          letterSpacing: '0.1em',
                          color: 'var(--jp-red)',
                          fontFamily: 'var(--jp-accent)',
                          fontWeight: 600,
                        }}
                      >
                        {dish.badge || dish.subtitle}
                      </span>
                      {dish.availability === 'limited' && (
                        <span
                          style={{
                            fontSize: 11.5,
                            color: 'var(--jp-stone)',
                            background: 'var(--jp-washi)',
                            padding: '2px 8px',
                          }}
                        >
                          Giới hạn {dish.remainingPortions} phần/ca
                        </span>
                      )}
                    </div>

                    <Link
                      to={`/templates/japanese/menu/${dish.slug}`}
                      className={theme.dishTitleLink}
                    >
                      {dish.name}
                    </Link>

                    <p
                      style={{
                        margin: 0,
                        fontSize: 13.8,
                        lineHeight: 1.68,
                        color: 'var(--jp-stone)',
                      }}
                    >
                      {dish.shortDesc}
                    </p>

                    {dish.drinkPairing && (
                      <div className={theme.sakeNoteStrip}>
                        Sake gợi ý: <strong>{dish.drinkPairing.name}</strong> (+
                        {formatEur(dish.drinkPairing.extraPrice)})
                      </div>
                    )}

                    <div className={theme.dishBottomBar}>
                      <div>
                        <span className={theme.priceInk}>{formatEur(dish.price)}</span>
                        <small
                          style={{
                            display: 'block',
                            fontSize: 11.5,
                            color: 'var(--jp-stone)',
                          }}
                        >
                          Chuẩn bị ~{dish.prepMinutes} phút
                        </small>
                      </div>

                      <div style={{ display: 'flex', gap: 8 }}>
                        <Link
                          to={`/templates/japanese/menu/${dish.slug}`}
                          className={theme.wabiBtn}
                          style={{ height: 36, padding: '0 12px', fontSize: 12.5 }}
                        >
                          Chi Tiết
                        </Link>
                        <button
                          type="button"
                          className={`${theme.wabiBtn} ${theme.wabiBtnVermilion}`}
                          style={{ height: 36, padding: '0 14px', fontSize: 12.5 }}
                          onClick={() => handleQuickAdd(dish)}
                        >
                          {addedId === dish.id ? '✓ Đã Vào Khay' : '+ Khay Omakase'}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              </WabiScrollReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export const JapaneseBookingSection: React.FC = () => {
  const booking = useTemplateBooking('japanese');

  return (
    <section id="dat-ghe-hinoki" className={theme.sectionWashi}>
      <div className={theme.container}>
        <WabiScrollReveal>
          <span className={theme.eyebrow}>席のご予約 · ĐẶT GHẾ QUẦY HINOKI &amp; PHÒNG TATAMI</span>
          <h2 className={theme.serifHeading}>
            Chọn Vị Trí Tĩnh Tại — 8 Ghế Quầy Gỗ Bách Hoặc Phòng Cửa Giấy Shoji
          </h2>
          <p className={theme.quietLead}>
            Chạm trực tiếp vào sơ đồ kiến trúc bên dưới để chọn Quầy Bếp trưởng Itamae (1–4 khách),
            Phòng chiếu cói Tatami (2–6 khách) hoặc Phòng trà Karesansui riêng tư (4–10 khách).
          </p>
        </WabiScrollReveal>

        <div className={theme.bookingSplit}>
          <div>
            {/* Interactive Architectural Blueprint of Shun-An */}
            <div className={theme.floorplanBlueprint}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: 11.5,
                  letterSpacing: '0.12em',
                  color: 'var(--jp-stone)',
                  marginBottom: 10,
                }}
              >
                <span>SƠ ĐỒ KHÔNG GIAN SHUN-AN (旬庵)</span>
                <span>CHẠM ĐỂ CHỌN KHU VỰC</span>
              </div>

              <button
                type="button"
                onClick={() => booking.selectZone('jp-hinoki-counter')}
                className={`${theme.hinokiCounterDiagram} ${
                  booking.seatingZoneId === 'jp-hinoki-counter' ? theme.hinokiCounterSelected : ''
                }`}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong style={{ fontFamily: 'var(--jp-serif)', fontSize: 15, color: 'var(--jp-ink)' }}>
                    檜 · Quầy Gỗ Bách Hinoki 8 Ghế (Đối Diện Bếp Trưởng Itamae)
                  </strong>
                  <span style={{ fontSize: 11.5, color: 'var(--jp-red)', fontWeight: 600 }}>
                    1 – 4 khách
                  </span>
                </div>
                <div className={theme.eightSeatsRow} aria-hidden="true">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((seatNum) => (
                    <span key={seatNum} className={theme.hinokiSeatDot}>
                      席{seatNum}
                    </span>
                  ))}
                </div>
              </button>

              <div className={theme.tatamiRoomsRow}>
                <button
                  type="button"
                  onClick={() => booking.selectZone('jp-shoji-tatami')}
                  className={`${theme.tatamiRoomBox} ${
                    booking.seatingZoneId === 'jp-shoji-tatami' ? theme.tatamiRoomSelected : ''
                  }`}
                >
                  <strong style={{ fontFamily: 'var(--jp-serif)', fontSize: 14.5, display: 'block', marginBottom: 4 }}>
                    障子 · Phòng Tatami Cửa Shoji
                  </strong>
                  <span style={{ fontSize: 12, color: 'var(--jp-stone)' }}>
                    Bàn thấp Horigotatsu · 2 – 6 khách
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => booking.selectZone('jp-zen-pavilion')}
                  className={`${theme.tatamiRoomBox} ${
                    booking.seatingZoneId === 'jp-zen-pavilion' ? theme.tatamiRoomSelected : ''
                  }`}
                >
                  <strong style={{ fontFamily: 'var(--jp-serif)', fontSize: 14.5, display: 'block', marginBottom: 4 }}>
                    枯山水 · Phòng Trà Karesansui
                  </strong>
                  <span style={{ fontSize: 12, color: 'var(--jp-stone)' }}>
                    Biệt lập vườn sỏi trắng · 4 – 10 khách
                  </span>
                </button>
              </div>
            </div>

            {/* Detailed Zone Cards */}
            {booking.zones.map((zone) => {
              const selected = booking.seatingZoneId === zone.id;
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => booking.selectZone(zone.id)}
                  className={`${theme.zoneOptionCard} ${
                    selected ? theme.zoneOptionCardSelected : ''
                  }`}
                >
                  <img src={zone.image} alt={zone.name} className={theme.zoneThumb} />
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                      <strong style={{ fontFamily: 'var(--jp-serif)', fontSize: 16, color: 'var(--jp-ink)' }}>
                        {zone.name}
                      </strong>
                      <span style={{ fontSize: 11.5, color: 'var(--jp-red)', flexShrink: 0 }}>
                        {zone.capacityLabel}
                      </span>
                    </div>
                    <p style={{ margin: '4px 0 0', fontSize: 12.8, color: 'var(--jp-stone)', lineHeight: 1.55 }}>
                      {zone.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className={theme.shojiPanel}>
            {booking.confirmedBooking ? (
              <div>
                <span className={theme.eyebrow}>
                  予約完了 · MÃ GIỮ CHỖ {booking.confirmedBooking.bookingRef}
                </span>
                <h3 style={{ fontFamily: 'var(--jp-serif)', fontSize: 26, margin: '0 0 12px' }}>
                  Trân Trọng Đón Tiếp {booking.confirmedBooking.guestName}
                </h3>
                <p style={{ color: 'var(--jp-stone)', lineHeight: 1.75, margin: '0 0 18px' }}>
                  Chỗ ngồi cho <strong>{booking.confirmedBooking.guests} thực khách</strong> tại{' '}
                  <strong style={{ color: 'var(--jp-red)' }}>
                    {booking.confirmedBooking.seatingZoneName}
                  </strong>{' '}
                  vào khung giờ <strong>{booking.confirmedBooking.timeSlot}</strong> ngày{' '}
                  <strong>{booking.confirmedBooking.date}</strong> đã được chuẩn bị khăn ấm Oshibori.
                </p>
                <button
                  type="button"
                  className={`${theme.wabiBtn} ${theme.wabiBtnVermilion}`}
                  onClick={booking.resetConfirmedBooking}
                >
                  Đặt Thêm Khung Giờ Khác
                </button>
              </div>
            ) : (
              <form
                onSubmit={booking.submitBooking}
                style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
              >
                <div className={theme.formTwoCol}>
                  <div>
                    <label className={theme.fieldLabel}>Quý danh thực khách *</label>
                    <input
                      className={theme.wabiInput}
                      placeholder="VD: Anh Minh Quân / Mr. Kenji"
                      value={booking.guestName}
                      onChange={(e) => booking.setGuestName(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={theme.fieldLabel}>Số điện thoại xác nhận *</label>
                    <input
                      className={theme.wabiInput}
                      placeholder="0908123456"
                      value={booking.phone}
                      onChange={(e) => booking.setPhone(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={theme.fieldLabel}>Ngày dùng bữa *</label>
                    <input
                      type="date"
                      min={booking.today}
                      className={theme.wabiInput}
                      value={booking.date}
                      onChange={(e) => booking.setDate(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={theme.fieldLabel}>Ca phục vụ Kaiseki / Omakase *</label>
                    <select
                      className={theme.wabiSelect}
                      value={booking.timeSlot}
                      onChange={(e) => booking.setTimeSlot(e.target.value)}
                    >
                      {booking.timeSlots.map((slot) => (
                        <option key={slot.time} value={slot.time} disabled={slot.isFull}>
                          {slot.label} (còn {slot.remainingTables} chỗ)
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className={theme.fieldLabel}>
                      Số khách ({booking.activeZone?.minGuests}–{booking.activeZone?.maxGuests}) *
                    </label>
                    <input
                      type="number"
                      min={booking.activeZone?.minGuests ?? 1}
                      max={booking.activeZone?.maxGuests ?? 10}
                      className={theme.wabiInput}
                      value={booking.guests}
                      onChange={(e) => booking.setGuests(Number(e.target.value))}
                    />
                  </div>
                  <div>
                    <label className={theme.fieldLabel}>Trải nghiệm mong muốn</label>
                    <select
                      className={theme.wabiSelect}
                      value={booking.occasion}
                      onChange={(e) => booking.setOccasion(e.target.value)}
                    >
                      <option>Thưởng thức Omakase 14 món theo mùa</option>
                      <option>Bữa trưa Kaiseki thanh tịnh</option>
                      <option>Tiếp đón đối tác phong cách Nhật</option>
                      <option>Kỷ niệm riêng tư &amp; Thưởng rượu Sake</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className={theme.fieldLabel}>
                    Lưu ý gửi Nghệ nhân Itamae (dị ứng hải sản sống, lượng Wasabi...)
                  </label>
                  <textarea
                    className={theme.wabiTextarea}
                    placeholder="VD: Không ăn nhím biển sống, ưu tiên cá chín nhẹ Aburi cho 1 khách..."
                    value={booking.specialRequest}
                    onChange={(e) => booking.setSpecialRequest(e.target.value)}
                  />
                </div>

                {booking.bookingError && (
                  <div style={{ color: 'var(--jp-red)', fontSize: 13 }}>{booking.bookingError}</div>
                )}

                <button
                  type="submit"
                  className={`${theme.wabiBtn} ${theme.wabiBtnVermilion}`}
                  style={{ height: 46 }}
                >
                  Xác Nhận Giữ Ghế Tại Shun-An
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export const JapanesePromotionsSection: React.FC = () => {
  const cart = useTemplateCart('japanese');
  const navigate = useNavigate();
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [notice, setNotice] = useState('');

  return (
    <section className={theme.section}>
      <div className={theme.container}>
        <WabiScrollReveal>
          <span className={theme.eyebrow}>季節の恵み · LỘC ĐẦU MÙA &amp; TRI ÂN HỘI VIÊN</span>
          <h2 className={theme.serifHeading}>Thẻ Gỗ Ưu Đãi Theo Mùa Tại Shun-An</h2>
        </WabiScrollReveal>

        {notice && (
          <div
            style={{
              padding: 12,
              border: '1px solid var(--jp-red)',
              background: 'var(--jp-red-soft)',
              color: 'var(--jp-red)',
              marginBottom: 20,
              fontSize: 13.5,
            }}
          >
            {notice}
          </div>
        )}

        <div className={theme.threeColWashiGrid} style={{ marginTop: 26 }}>
          {cart.vouchers.map((v) => (
            <article key={v.code} className={theme.washiPanel}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span
                  style={{
                    border: '1px solid var(--jp-red)',
                    color: 'var(--jp-red)',
                    padding: '3px 9px',
                    fontSize: 12,
                    fontWeight: 600,
                    letterSpacing: '0.1em',
                  }}
                >
                  <Ticket size={12} style={{ verticalAlign: 'middle', marginRight: 5 }} />
                  {v.code}
                </span>
                <small style={{ color: 'var(--jp-stone)' }}>
                  Đơn từ {formatEur(v.minOrderAmount)}
                </small>
              </div>

              <h3 style={{ fontFamily: 'var(--jp-serif)', fontSize: 20, margin: 0, lineHeight: 1.4 }}>
                {v.title}
              </h3>
              <p style={{ margin: 0, fontSize: 13.5, color: 'var(--jp-stone)', lineHeight: 1.6 }}>
                {v.subtitle}
              </p>

              <div style={{ display: 'flex', gap: 8, marginTop: 'auto', paddingTop: 10 }}>
                <button
                  type="button"
                  className={theme.wabiBtn}
                  onClick={() => {
                    navigator.clipboard?.writeText(v.code).catch(() => {});
                    setCopiedCode(v.code);
                    window.setTimeout(() => setCopiedCode(null), 1400);
                  }}
                >
                  <Copy size={13} /> {copiedCode === v.code ? 'Đã Chép' : 'Chép Mã'}
                </button>
                <button
                  type="button"
                  className={`${theme.wabiBtn} ${theme.wabiBtnVermilion}`}
                  onClick={() => {
                    const ok = cart.applyVoucher(v.code);
                    if (ok) {
                      navigate('/templates/japanese/cart');
                    } else {
                      setNotice(
                        `Mời quý khách chọn món vào Khay Omakase từ ${formatEur(
                          v.minOrderAmount
                        )} để áp dụng thẻ mã ${v.code}.`
                      );
                    }
                  }}
                >
                  Áp Dụng
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export const JapaneseReviewsAndContactSection: React.FC<{
  mode?: 'both' | 'reviews' | 'contact';
}> = ({ mode = 'both' }) => {
  const { user } = useSharedAuth();
  const engagement = useTemplateEngagement('japanese');

  const [revName, setRevName] = useState(user?.fullName ?? '');
  const [revRole, setRevRole] = useState('Thực khách tại Quầy Hinoki');
  const [revRating, setRevRating] = useState(5);
  const [revComment, setRevComment] = useState('');

  const [cName, setCName] = useState(user?.fullName ?? '');
  const [cContact, setCContact] = useState(user?.email ?? '');
  const [cTopic, setCTopic] = useState('Đặt riêng Phòng Trà Karesansui cho tiệc gia đình');
  const [cMsg, setCMsg] = useState('');

  return (
    <>
      {(mode === 'both' || mode === 'reviews') && (
        <section className={theme.section}>
          <div className={theme.container}>
            <WabiScrollReveal>
              <span className={theme.eyebrow}>
                お客様の声 · CẢM NHẬN TĨNH LẶNG ({engagement.averageRating} / 5.0 ★)
              </span>
              <h2 className={theme.serifHeading}>Dư Vị Đọng Lại Sau Rèm Vải Noren</h2>
            </WabiScrollReveal>

            <div className={theme.twoColSplit} style={{ marginTop: 26 }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {engagement.reviews.map((rv) => (
                  <blockquote key={rv.id} className={theme.washiPanel} style={{ margin: 0 }}>
                    <div style={{ color: '#c03221' }}>
                      {Array.from({ length: rv.rating }).map((_, idx) => (
                        <Star key={idx} size={13} fill="#c03221" style={{ marginRight: 3 }} />
                      ))}
                    </div>
                    <p
                      style={{
                        fontFamily: 'var(--jp-serif)',
                        fontSize: 17.5,
                        lineHeight: 1.6,
                        margin: 0,
                        color: 'var(--jp-ink)',
                      }}
                    >
                      “{rv.comment}”
                    </p>
                    <footer style={{ fontSize: 12.5, color: 'var(--jp-stone)' }}>
                      <strong style={{ color: 'var(--jp-ink)' }}>{rv.authorName}</strong> ·{' '}
                      {rv.occasionOrRole} ({rv.createdAt})
                    </footer>
                  </blockquote>
                ))}
              </div>

              <div className={theme.shojiPanel}>
                <h3 style={{ fontFamily: 'var(--jp-serif)', fontSize: 22, margin: 0 }}>
                  Gửi Đôi Dòng Cảm Nhận Cùng Nghệ Nhân Itamae
                </h3>
                <input
                  className={theme.wabiInput}
                  placeholder="Quý danh của bạn *"
                  value={revName}
                  onChange={(e) => setRevName(e.target.value)}
                />
                <div className={theme.formTwoCol}>
                  <input
                    className={theme.wabiInput}
                    placeholder="Không gian đã trải nghiệm"
                    value={revRole}
                    onChange={(e) => setRevRole(e.target.value)}
                  />
                  <select
                    className={theme.wabiSelect}
                    value={revRating}
                    onChange={(e) => setRevRating(Number(e.target.value))}
                  >
                    {[5, 4, 3, 2, 1].map((n) => (
                      <option key={n} value={n}>
                        {n} Sao Tinh Tế
                      </option>
                    ))}
                  </select>
                </div>
                <textarea
                  className={theme.wabiTextarea}
                  placeholder="Chia sẻ cảm nhận về độ ấm hạt cơm Shari, lát cá theo mùa hoặc chén trà Matcha..."
                  value={revComment}
                  onChange={(e) => setRevComment(e.target.value)}
                />
                {engagement.reviewError && (
                  <div style={{ color: 'var(--jp-red)', fontSize: 13 }}>{engagement.reviewError}</div>
                )}
                <button
                  type="button"
                  className={`${theme.wabiBtn} ${theme.wabiBtnVermilion}`}
                  onClick={() => {
                    const ok = engagement.addReview({
                      authorName: revName,
                      occasionOrRole: revRole,
                      rating: revRating,
                      comment: revComment,
                    });
                    if (ok) setRevComment('');
                  }}
                >
                  Lưu Cảm Nhận Vào Sổ Trà Thất
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {(mode === 'both' || mode === 'contact') && (
        <section className={theme.section} style={{ borderBottom: 'none' }}>
          <div className={theme.container}>
            <div className={theme.twoColSplit}>
              <div>
                <span className={theme.eyebrow}>路地裏の案内 · LỐI NHỎ ĐÁ CUỘI &amp; LIÊN HỆ</span>
                <h2 className={theme.serifHeading}>Con Hẻm Tĩnh Lặng Sau Rèm Noren Trắng</h2>
                <p className={theme.quietLead} style={{ marginBottom: 22 }}>
                  Bước qua lối sỏi tưới nước mát rượi và cây tùng La Hán trước hiên, quý khách sẽ bỏ
                  lại sau lưng toàn bộ tiếng còi xe phố thị.
                </p>

                <div className={theme.washiPanel}>
                  <div style={{ fontSize: 14 }}>
                    <MapPin size={15} color="#c03221" style={{ verticalAlign: 'middle', marginRight: 8 }} />
                    Con Hẻm Tĩnh Lặng Ngô Văn Năm, Quận 1, TP. Hồ Chí Minh
                  </div>
                  <div style={{ fontSize: 14 }}>
                    <Phone size={15} color="#c03221" style={{ verticalAlign: 'middle', marginRight: 8 }} />
                    Lễ tân Omakase: (+84) 028 3822 7979
                  </div>
                  <div style={{ fontSize: 14 }}>
                    <Clock size={15} color="#c03221" style={{ verticalAlign: 'middle', marginRight: 8 }} />
                    Trưa 11:30 – 14:00 · Tối 17:30 – 22:00 (Nghỉ Thứ Hai)
                  </div>
                </div>
              </div>

              <div className={theme.shojiPanel}>
                <h3 style={{ fontFamily: 'var(--jp-serif)', fontSize: 22, margin: 0 }}>
                  Gửi Thư Trao Đổi Đặt Tiệc Kaiseki Riêng
                </h3>

                {engagement.lastSubmittedContact ? (
                  <div>
                    <p style={{ color: 'var(--jp-ink)', lineHeight: 1.7 }}>
                      Đã tiếp nhận thư mã{' '}
                      <strong style={{ color: 'var(--jp-red)' }}>
                        {engagement.lastSubmittedContact.inquiryId}
                      </strong>
                      . Lễ tân Shun-An sẽ phản hồi tới{' '}
                      <strong>{engagement.lastSubmittedContact.emailOrPhone}</strong> trong ngày.
                    </p>
                    <button
                      type="button"
                      className={theme.wabiBtn}
                      onClick={engagement.resetContactSuccess}
                    >
                      Gửi Thư Khác
                    </button>
                  </div>
                ) : (
                  <>
                    <input
                      className={theme.wabiInput}
                      placeholder="Họ và tên quý khách *"
                      value={cName}
                      onChange={(e) => setCName(e.target.value)}
                    />
                    <input
                      className={theme.wabiInput}
                      placeholder="Email hoặc Số điện thoại *"
                      value={cContact}
                      onChange={(e) => setCContact(e.target.value)}
                    />
                    <select
                      className={theme.wabiSelect}
                      value={cTopic}
                      onChange={(e) => setCTopic(e.target.value)}
                    >
                      <option>Đặt riêng Phòng Trà Karesansui cho tiệc gia đình</option>
                      <option>Bao trọn 8 ghế Quầy Hinoki tiếp đón đối tác</option>
                      <option>Đặt hộp gỗ Bento Omakase số lượng đặc biệt</option>
                    </select>
                    <textarea
                      className={theme.wabiTextarea}
                      placeholder="Nội dung chi tiết yêu cầu (tối thiểu 10 ký tự) *"
                      value={cMsg}
                      onChange={(e) => setCMsg(e.target.value)}
                    />
                    {engagement.contactError && (
                      <div style={{ color: 'var(--jp-red)', fontSize: 13 }}>
                        {engagement.contactError}
                      </div>
                    )}
                    <button
                      type="button"
                      className={`${theme.wabiBtn} ${theme.wabiBtnVermilion}`}
                      onClick={() =>
                        engagement.sendContact({
                          name: cName,
                          emailOrPhone: cContact,
                          topic: cTopic,
                          message: cMsg,
                        })
                      }
                    >
                      <Send size={14} /> Gửi Thư Tới Trà Thất Shun-An
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
};

/* ============================================================================
   1. FLAGSHIP HOMEPAGE (/templates/japanese)
   ============================================================================ */
export const JapaneseHomeView: React.FC = () => {
  useDocumentTheme('Shun-An (旬庵) — Japanese Minimalist Omakase & Kaiseki', '#fdfcfa');

  return (
    <div>
      {/* 1. TOKONOMA ASYMMETRIC HERO (Smooth Fade + Scroll Reveal + Tokonoma Image Mask) */}
      <section className={theme.heroSection}>
        <div className={`${theme.container} ${theme.heroTokonomaGrid}`}>
          <div>
            <WabiSmoothFade>
              <span className={theme.eyebrow}>旬庵 · WABI-SABI EDOMAE OMAKASE</span>
              <h1 className={theme.heroTitle}>
                Khoảng Lặng Giữa Lòng Phố Thị &amp; Mười Bốn Thức Quà Theo Mùa Trên Gỗ Bách Hinoki
              </h1>
            </WabiSmoothFade>

            <WabiScrollReveal delayMs={130}>
              <p className={theme.quietLead} style={{ marginBottom: 28 }}>
                Lấy cảm hứng từ những trà thất Kyoto tối giản, Shun-An lược bỏ mọi chi tiết phô
                trương để tôn vinh nhiệt độ 36°C của hạt cơm giấm đỏ Akasu và lát cá ngừ vây xanh
                Oma vừa chạm độ chín muồi.
              </p>

              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className={`${theme.wabiBtn} ${theme.wabiBtnVermilion}`}
                  style={{ height: 46, padding: '0 22px' }}
                  onClick={() => scrollToSection('dat-ghe-hinoki')}
                >
                  Đặt Ghế Quầy Hinoki <ArrowRight size={15} />
                </button>
                <button
                  type="button"
                  className={theme.wabiBtn}
                  style={{ height: 46, padding: '0 20px' }}
                  onClick={() => scrollToSection('cuon-tranh-ngang')}
                >
                  Ngắm Cuộn Tranh Ngang
                </button>
              </div>

              <div className={theme.heroMaMetrics}>
                <div>
                  <span className={theme.metricValue}>8 Ghế</span>
                  <span className={theme.metricCaption}>Quầy gỗ bách Hinoki 300 năm tuổi</span>
                </div>
                <div>
                  <span className={theme.metricValue}>36°C</span>
                  <span className={theme.metricCaption}>Nhiệt độ cơm giấm đỏ Akasu chuẩn Edomae</span>
                </div>
                <div>
                  <span className={theme.metricValue}>14 Món</span>
                  <span className={theme.metricCaption}>Hành trình Omakase theo mùa Shun</span>
                </div>
              </div>
            </WabiScrollReveal>
          </div>

          <WabiSmoothFade delayMs={180}>
            <div className={theme.tokonomaStage}>
              <span className={theme.verticalCalligraphyScroll} aria-hidden="true">
                一期一会・旬の美
              </span>
              <ShojiImageMask
                src={IMG.japanese.hero}
                alt="Không gian Omakase tối giản tại Shun-An"
                aspectRatio="4 / 4.6"
                variant="tokonoma"
              />
              <div className={theme.tokonomaFootnote}>
                <span>檜 · Quầy Hinoki Nguyên Khối</span>
                <span style={{ color: 'var(--jp-red)', fontWeight: 600 }}>Nhất Kỳ Nhất Hội</span>
              </div>
            </div>
          </WabiSmoothFade>
        </div>
      </section>

      {/* 2. MASTER ITAMAE & SHUN (旬) PHILOSOPHY */}
      <section className={theme.sectionWashi}>
        <div className={`${theme.container} ${theme.philosophySplit}`}>
          <WabiScrollReveal>
            <ShojiImageMask
              src={IMG.japanese.nigiri}
              alt="Nghệ thuật nắm Nigiri chuẩn Edomae"
              aspectRatio="4 / 4.2"
              variant="organic"
            />
          </WabiScrollReveal>

          <WabiScrollReveal delayMs={100}>
            <span className={theme.eyebrow}>職人の哲学 · TRIẾT LÝ NGHỆ NHÂN ITAMAE</span>
            <h2 className={theme.serifHeading}>
              “Bớt Một Gia Vị Thừa Là Thêm Một Khoảng Không Cho Thiên Nhiên Lên Tiếng.”
            </h2>
            <p className={theme.quietLead}>
              Sau 22 năm đứng quầy tại Tokyo Ginza và Kanazawa, Nghệ nhân Kenjiro Sato mang đến
              Shun-An quy tắc 5 giây: mỗi nắm Nigiri vừa rời bàn tay ấm của đầu bếp được đặt thẳng
              lên phiến gốm Bizen trước mặt thực khách khi không khí bên trong hạt cơm vẫn còn độ
              tơi xốp hoàn hảo.
            </p>

            <div className={theme.craftPillarsRow}>
              <div className={theme.craftPillarBox}>
                <span className={theme.pillarKanji}>舎利</span>
                <strong style={{ display: 'block', fontSize: 14, marginBottom: 4 }}>
                  Cơm Giấm Đỏ Shari
                </strong>
                <span style={{ fontSize: 12.5, color: 'var(--jp-stone)', lineHeight: 1.5 }}>
                  Giấm bã rượu Sake ủ thùng gỗ tuyết tùng 3 năm không đường.
                </span>
              </div>
              <div className={theme.craftPillarBox}>
                <span className={theme.pillarKanji}>熟成</span>
                <strong style={{ display: 'block', fontSize: 14, marginBottom: 4 }}>
                  Ủ Lạnh Cá Biển Sâu
                </strong>
                <span style={{ fontSize: 12.5, color: 'var(--jp-stone)', lineHeight: 1.5 }}>
                  Đánh thức enzyme Umami tự nhiên của Otoro và cá tráp Madai.
                </span>
              </div>
              <div className={theme.craftPillarBox}>
                <span className={theme.pillarKanji}>間</span>
                <strong style={{ display: 'block', fontSize: 14, marginBottom: 4 }}>
                  Khoảng Thở Tĩnh Lặng
                </strong>
                <span style={{ fontSize: 12.5, color: 'var(--jp-stone)', lineHeight: 1.5 }}>
                  Nhịp độ ra món thư thái theo từng ngụm trà và rượu Sake.
                </span>
              </div>
            </div>
          </WabiScrollReveal>
        </div>
      </section>

      {/* 3. INTERACTIVE HORIZONTAL GALLERY (Required Effect #4) */}
      <section id="cuon-tranh-ngang" className={theme.section}>
        <div className={theme.container}>
          <WabiSmoothFade>
            <JapaneseHorizontalGallery slides={JAPANESE_GALLERY_SLIDES} />
          </WabiSmoothFade>
        </div>
      </section>

      {/* 4. MODULAR TATAMI MENU */}
      <JapaneseMenuSection />

      {/* 5. INTERACTIVE 8-SEAT HINOKI & TATAMI BOOKING */}
      <JapaneseBookingSection />

      {/* 6. SEASONAL HANKO VOUCHERS */}
      <JapanesePromotionsSection />

      {/* 7 & 8. GUEST REFLECTIONS & ALLEYWAY CONTACT */}
      <JapaneseReviewsAndContactSection mode="both" />
    </div>
  );
};

/* ============================================================================
   2. DEDICATED DISH DETAIL VIEW (/templates/japanese/menu/:dishSlug)
   ============================================================================ */
export const JapaneseDishDetailView: React.FC = () => {
  const { dishSlug } = useParams<{ dishSlug: string }>();
  const navigate = useNavigate();
  const menu = useTemplateMenu('japanese');
  const cart = useTemplateCart('japanese');

  const dish = dishSlug ? menu.findDishBySlug(dishSlug) : undefined;
  useDocumentTheme(
    dish ? `${dish.name} — Shun-An 旬庵` : 'Thực Đơn Shun — Shun-An 旬庵',
    '#fdfcfa'
  );

  const [selectedChoiceId, setSelectedChoiceId] = useState<string>(
    dish?.optionGroups[0]?.choices[0]?.id ?? ''
  );
  const [withSakePairing, setWithSakePairing] = useState(false);
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState('');
  const [addedOk, setAddedOk] = useState(false);

  if (!dish) {
    return (
      <div className={theme.container} style={{ padding: '72px 28px' }}>
        <div className={theme.washiPanel} style={{ textAlign: 'center', padding: 48 }}>
          <h1 className={theme.serifHeading}>Không tìm thấy món ăn theo mùa này</h1>
          <div>
            <Link to="/templates/japanese/menu" className={`${theme.wabiBtn} ${theme.wabiBtnVermilion}`}>
              <ArrowLeft size={14} /> Quay Lại Thực Đơn Shun
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const firstGroup = dish.optionGroups[0];
  const activeChoice =
    firstGroup?.choices.find((c) => c.id === selectedChoiceId) ?? firstGroup?.choices[0];
  const choiceExtra = activeChoice?.extraPrice ?? 0;
  const pairingExtra = withSakePairing && dish.drinkPairing ? dish.drinkPairing.extraPrice : 0;
  const unitTotal = dish.price + choiceExtra + pairingExtra;

  const handleAddConfigured = () => {
    const parts: string[] = [];
    if (activeChoice) parts.push(activeChoice.label);
    if (withSakePairing && dish.drinkPairing) parts.push(`Kèm ${dish.drinkPairing.name}`);

    const ok = cart.addConfiguredItem({
      dishId: dish.id,
      slug: dish.slug,
      name: dish.name,
      image: dish.images[0],
      basePrice: dish.price,
      optionsExtra: choiceExtra + pairingExtra,
      selectedOptionsLabel: parts.join(' · ') || 'Chuẩn vị Nghệ nhân Itamae',
      kitchenNote: note,
      quantity: qty,
    });
    if (ok) {
      setAddedOk(true);
      window.setTimeout(() => setAddedOk(false), 1400);
    }
  };

  return (
    <div className={theme.container}>
      <div style={{ paddingTop: 28 }}>
        <button
          type="button"
          className={theme.wabiBtn}
          onClick={() => navigate('/templates/japanese/menu')}
        >
          <ArrowLeft size={14} /> Thực Đơn Shun (旬)
        </button>
      </div>

      <div className={theme.detailLayout}>
        <div>
          <div style={{ border: '1px solid var(--jp-hairline-strong)', padding: 10, background: 'var(--jp-washi)' }}>
            <DishZoomLens src={dish.images[0]} alt={dish.name} zoom={1.85} />
          </div>

          <div className={theme.washiPanel} style={{ marginTop: 20 }}>
            <span className={theme.eyebrow} style={{ marginBottom: 4 }}>
              素材の物語 · CÂU CHUYỆN NGUYÊN LIỆU &amp; KỸ THUẬT
            </span>
            <p style={{ margin: 0, fontSize: 14, lineHeight: 1.75, color: 'var(--jp-ink-soft)' }}>
              {dish.storyDesc || dish.shortDesc}
            </p>

            <div className={theme.formTwoCol} style={{ marginTop: 10, fontSize: 13 }}>
              <div>
                <strong style={{ color: 'var(--jp-ink)' }}>Thành phần tuyển chọn:</strong>
                <ul style={{ paddingLeft: 18, color: 'var(--jp-stone)', margin: '6px 0 0' }}>
                  {dish.ingredients.map((ing) => (
                    <li key={ing}>{ing}</li>
                  ))}
                </ul>
              </div>
              <div>
                <strong style={{ color: 'var(--jp-ink)' }}>Lưu ý dị ứng:</strong>
                {dish.allergens.length === 0 ? (
                  <p style={{ color: 'var(--jp-stone)', margin: '6px 0 0' }}>
                    Thuần khiết tự nhiên, không chứa thành phần dị ứng phổ biến.
                  </p>
                ) : (
                  <ul style={{ paddingLeft: 18, color: 'var(--jp-stone)', margin: '6px 0 0' }}>
                    {dish.allergens.map((al) => (
                      <li key={al}>{al}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className={theme.shojiPanel}>
          <span className={theme.eyebrow} style={{ marginBottom: 0 }}>
            {dish.subtitle}
          </span>
          <h1 style={{ fontFamily: 'var(--jp-serif)', fontSize: 32, fontWeight: 500, margin: 0, lineHeight: 1.3 }}>
            {dish.name}
          </h1>
          <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.7, color: 'var(--jp-stone)' }}>
            {dish.shortDesc}
          </p>

          <div style={{ display: 'flex', gap: 18, fontSize: 13, color: 'var(--jp-ink-soft)' }}>
            <span>
              <Clock size={14} color="#c03221" style={{ verticalAlign: 'middle' }} /> Chuẩn bị{' '}
              {dish.prepMinutes} phút
            </span>
            {dish.kcal && (
              <span>
                <Flame size={14} color="#c03221" style={{ verticalAlign: 'middle' }} /> {dish.kcal}{' '}
                kcal
              </span>
            )}
          </div>

          {firstGroup && (
            <div>
              <label className={theme.fieldLabel}>{firstGroup.title}</label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {firstGroup.choices.map((ch) => {
                  const picked = (activeChoice?.id ?? '') === ch.id;
                  return (
                    <label
                      key={ch.id}
                      style={{
                        padding: '10px 12px',
                        border: picked
                          ? '1px solid var(--jp-red)'
                          : '1px solid var(--jp-hairline)',
                        background: picked ? 'rgba(192, 50, 33, 0.04)' : 'var(--jp-white)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        cursor: 'pointer',
                        fontSize: 13.5,
                      }}
                    >
                      <span>
                        <input
                          type="radio"
                          name={firstGroup.id}
                          checked={picked}
                          onChange={() => setSelectedChoiceId(ch.id)}
                          style={{ marginRight: 8 }}
                        />
                        {ch.label}
                      </span>
                      {ch.extraPrice > 0 && (
                        <strong style={{ color: 'var(--jp-red)' }}>
                          +{formatEur(ch.extraPrice)}
                        </strong>
                      )}
                    </label>
                  );
                })}
              </div>
            </div>
          )}

          {dish.drinkPairing && (
            <label
              style={{
                padding: 12,
                background: 'var(--jp-washi)',
                borderLeft: '3px solid var(--jp-red)',
                cursor: 'pointer',
                fontSize: 13.5,
              }}
            >
              <input
                type="checkbox"
                checked={withSakePairing}
                onChange={(e) => setWithSakePairing(e.target.checked)}
                style={{ marginRight: 8 }}
              />
              <strong>
                Thưởng cùng Rượu Sake: {dish.drinkPairing.name} (+
                {formatEur(dish.drinkPairing.extraPrice)})
              </strong>
              <div style={{ fontSize: 12.5, color: 'var(--jp-stone)', marginTop: 4 }}>
                {dish.drinkPairing.note}
              </div>
            </label>
          )}

          <div>
            <label className={theme.fieldLabel}>Lời nhắn riêng gửi Bếp trưởng Itamae</label>
            <input
              className={theme.wabiInput}
              placeholder="VD: Không hành lá, giảm nhẹ nước tương Nikiri..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </div>

          {cart.cartError && (
            <div style={{ color: 'var(--jp-red)', fontSize: 13 }}>{cart.cartError}</div>
          )}

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingTop: 8,
              borderTop: '1px solid var(--jp-hairline)',
            }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
              <button
                type="button"
                className={theme.wabiBtn}
                onClick={() => setQty((q) => Math.max(1, q - 1))}
              >
                −
              </button>
              <strong style={{ fontSize: 17 }}>{qty}</strong>
              <button
                type="button"
                className={theme.wabiBtn}
                onClick={() => setQty((q) => q + 1)}
              >
                +
              </button>
            </div>
            <strong className={theme.priceInk} style={{ fontSize: 28 }}>
              {formatEur(unitTotal * qty)}
            </strong>
          </div>

          <div className={theme.formTwoCol}>
            <button
              type="button"
              className={`${theme.wabiBtn} ${theme.wabiBtnVermilion}`}
              onClick={handleAddConfigured}
            >
              {addedOk ? '✓ Đã Vào Khay Omakase' : 'Đặt Lên Khay Omakase'}
            </button>
            <button
              type="button"
              className={`${theme.wabiBtn} ${theme.wabiBtnInk}`}
              onClick={() => {
                handleAddConfigured();
                navigate('/templates/japanese/cart');
              }}
            >
              Tiến Hành Đặt Món →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   3. OMAKASE TRAY & HINOKI BENTO CHECKOUT (/templates/japanese/cart & /checkout)
   ============================================================================ */
export const JapaneseCartCheckoutView: React.FC = () => {
  useDocumentTheme('Khay Omakase & Đặt Món — Shun-An 旬庵', '#fdfcfa');
  const { user } = useSharedAuth();
  const cart = useTemplateCart('japanese');

  const [fulfillment, setFulfillment] = useState<FulfillmentType>('dine_in_table');
  const [cName, setCName] = useState(user?.fullName ?? '');
  const [cPhone, setCPhone] = useState(user?.phone ?? '');
  const [cEmail, setCEmail] = useState(user?.email ?? '');
  const [cAddress, setCAddress] = useState(user?.defaultAddress ?? '');
  const [cBookingRef, setCBookingRef] = useState('');
  const [cNote, setCNote] = useState('');

  const pricing = cart.getPricingForFulfillment(fulfillment);

  return (
    <section className={theme.section}>
      <div className={theme.container}>
        <span className={theme.eyebrow}>おまかせ盆 · KHAY THỰC ĐƠN &amp; HỘP GỖ BENTO</span>
        <h1 className={theme.serifHeading}>Khay Món Đã Chọn &amp; Xác Nhận Phục Vụ</h1>

        {cart.lastCreatedOrder ? (
          <div className={theme.washiPanel} style={{ maxWidth: 660 }}>
            <span className={theme.eyebrow}>
              ご注文確認 · MÃ PHIẾU {cart.lastCreatedOrder.orderId}
            </span>
            <h2 style={{ fontFamily: 'var(--jp-serif)', fontSize: 28, margin: 0 }}>
              Đa Tạ Quý Khách {cart.lastCreatedOrder.customerName}
            </h2>
            <p style={{ color: 'var(--jp-stone)', lineHeight: 1.75, margin: 0 }}>
              Hình thức nhận món: <strong>{cart.lastCreatedOrder.addressOrPickupInfo}</strong> ·
              Tổng thanh toán:{' '}
              <strong style={{ color: 'var(--jp-red)' }}>
                {formatEur(cart.lastCreatedOrder.totalAmount)}
              </strong>
              .
            </p>
            <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
              <Link
                to="/templates/japanese/menu"
                className={`${theme.wabiBtn} ${theme.wabiBtnVermilion}`}
              >
                Quay Lại Thực Đơn Shun
              </Link>
              <Link to="/templates/japanese/account" className={theme.wabiBtn}>
                Xem Sổ Hội Viên SSO
              </Link>
            </div>
          </div>
        ) : cart.items.length === 0 ? (
          <div className={theme.washiPanel} style={{ textAlign: 'center', padding: 48 }}>
            <p style={{ color: 'var(--jp-stone)', marginBottom: 16 }}>
              Khay gỗ Omakase của quý khách chưa có thức quà nào.
            </p>
            <div>
              <Link
                to="/templates/japanese/menu"
                className={`${theme.wabiBtn} ${theme.wabiBtnVermilion}`}
              >
                Khám Phá Thực Đơn Theo Mùa
              </Link>
            </div>
          </div>
        ) : (
          <div className={theme.twoColSplit}>
            <div className={theme.washiPanel}>
              <h2 style={{ fontFamily: 'var(--jp-serif)', fontSize: 23, margin: 0 }}>
                Chi Tiết Khay Omakase ({cart.totalCount})
              </h2>

              {cart.items.map((item) => (
                <div
                  key={item.lineKey}
                  style={{
                    padding: '12px 0',
                    borderBottom: '1px solid var(--jp-hairline)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: 12,
                  }}
                >
                  <div>
                    <strong style={{ fontFamily: 'var(--jp-serif)', fontSize: 17.5, display: 'block' }}>
                      {item.name}
                    </strong>
                    <span style={{ fontSize: 12.5, color: 'var(--jp-stone)' }}>
                      {item.selectedOptionsLabel}
                    </span>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <strong style={{ fontSize: 17 }}>
                      {formatEur((item.basePrice + item.optionsExtra) * item.quantity)}
                    </strong>
                    <div style={{ display: 'inline-flex', gap: 6, marginTop: 6 }}>
                      <button
                        type="button"
                        className={theme.wabiBtn}
                        style={{ height: 28, padding: '0 9px' }}
                        onClick={() => cart.changeQty(item.lineKey, -1)}
                      >
                        −
                      </button>
                      <span style={{ padding: '4px 4px' }}>{item.quantity}</span>
                      <button
                        type="button"
                        className={theme.wabiBtn}
                        style={{ height: 28, padding: '0 9px' }}
                        onClick={() => cart.changeQty(item.lineKey, 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                <input
                  className={theme.wabiInput}
                  placeholder="Mã thẻ gỗ (VD: SHUN15, WELCOME2EUR)"
                  value={cart.voucherCodeInput}
                  onChange={(e) => cart.setVoucherCodeInput(e.target.value)}
                />
                <button
                  type="button"
                  className={theme.wabiBtn}
                  onClick={() => cart.applyVoucher()}
                >
                  Áp Mã
                </button>
              </div>
              {cart.appliedVoucher && (
                <div style={{ fontSize: 13, color: 'var(--jp-red)' }}>
                  Đã kích hoạt {cart.appliedVoucher.code} (−{formatEur(cart.discountAmount)})
                </div>
              )}
            </div>

            <div className={theme.shojiPanel}>
              <h2 style={{ fontFamily: 'var(--jp-serif)', fontSize: 23, margin: 0 }}>
                Phương Thức Thưởng Thức
              </h2>

              <select
                className={theme.wabiSelect}
                value={fulfillment}
                onChange={(e) => setFulfillment(e.target.value as FulfillmentType)}
              >
                <option value="dine_in_table">
                  Dùng trực tiếp tại Quầy Hinoki / Phòng Tatami (0,00 € phí hộp gỗ)
                </option>
                <option value="delivery">
                  Giao Hộp Gỗ Bách Bento Kaiseki tận nơi (giữ lạnh đá khô)
                </option>
                <option value="pickup">
                  Nhận hộp Bento tại Rèm Noren Lễ Tân Shun-An
                </option>
              </select>

              <div className={theme.formTwoCol}>
                <input
                  className={theme.wabiInput}
                  placeholder="Quý danh người nhận *"
                  value={cName}
                  onChange={(e) => setCName(e.target.value)}
                />
                <input
                  className={theme.wabiInput}
                  placeholder="Số điện thoại *"
                  value={cPhone}
                  onChange={(e) => setCPhone(e.target.value)}
                />
              </div>

              <input
                className={theme.wabiInput}
                placeholder="Email nhận phiếu xác nhận (Tùy chọn)"
                value={cEmail}
                onChange={(e) => setCEmail(e.target.value)}
              />

              {fulfillment === 'delivery' && (
                <input
                  className={theme.wabiInput}
                  placeholder="Địa chỉ giao Hộp Gỗ Bento *"
                  value={cAddress}
                  onChange={(e) => setCAddress(e.target.value)}
                />
              )}

              {fulfillment === 'dine_in_table' && (
                <input
                  className={theme.wabiInput}
                  placeholder="Mã đặt ghế Hinoki / Tatami (nếu đã đặt trước)"
                  value={cBookingRef}
                  onChange={(e) => setCBookingRef(e.target.value)}
                />
              )}

              <input
                className={theme.wabiInput}
                placeholder="Ghi chú đũa tre, gừng hồng Gari hoặc giờ nhận..."
                value={cNote}
                onChange={(e) => setCNote(e.target.value)}
              />

              <div
                style={{
                  borderTop: '1px solid var(--jp-hairline)',
                  paddingTop: 12,
                  fontSize: 13.8,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Tạm tính món:</span>
                  <span>{formatEur(pricing.subtotal)}</span>
                </div>
                {cart.discountAmount > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--jp-red)' }}>
                    <span>Lộc ưu đãi theo mùa:</span>
                    <span>−{formatEur(cart.discountAmount)}</span>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Hộp gỗ Bento &amp; Khăn lụa Furoshiki:</span>
                  <span>{formatEur(pricing.packagingFee)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Phí giao bảo ôn:</span>
                  <span>{formatEur(pricing.deliveryFee)}</span>
                </div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: 19,
                    fontFamily: 'var(--jp-serif)',
                    marginTop: 6,
                  }}
                >
                  <strong>Tổng cộng:</strong>
                  <strong style={{ color: 'var(--jp-red)' }}>{formatEur(pricing.totalAmount)}</strong>
                </div>
              </div>

              {cart.cartError && (
                <div style={{ color: 'var(--jp-red)', fontSize: 13 }}>{cart.cartError}</div>
              )}

              <button
                type="button"
                className={`${theme.wabiBtn} ${theme.wabiBtnVermilion}`}
                style={{ height: 46 }}
                onClick={() =>
                  cart.placeOrder({
                    customerName: cName,
                    phone: cPhone,
                    email: cEmail,
                    fulfillmentType: fulfillment,
                    address: cAddress,
                    bookingRef: cBookingRef,
                    paymentMethod: 'Thanh toán tại Trà thất / POS khi nhận hộp Bento',
                    note: cNote,
                  })
                }
              >
                Xác Nhận Đặt Món ({formatEur(pricing.totalAmount)})
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

/* ============================================================================
   4. SHARED SSO MEMBER ACCOUNT (/templates/japanese/account)
   ============================================================================ */
export const JapaneseAccountView: React.FC = () => {
  useDocumentTheme('Thẻ Hội Viên SSO — Shun-An 旬庵', '#fdfcfa');
  const auth = useSharedAuth();
  const cart = useTemplateCart('japanese');
  const booking = useTemplateBooking('japanese');

  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');

  return (
    <section className={theme.section}>
      <div className={theme.container}>
        <span className={theme.eyebrow}>会員証 · THẺ HỘI VIÊN DÙNG CHUNG (SHARED SSO)</span>
        <h1 className={theme.serifHeading}>
          {auth.user ? `Kính Chào Hội Viên ${auth.user.fullName}` : 'Đăng Nhập Hội Viên Shun-An'}
        </h1>

        {!auth.user ? (
          <div className={theme.shojiPanel} style={{ maxWidth: 520 }}>
            <div style={{ display: 'flex', gap: 8 }}>
              <button
                type="button"
                className={`${theme.wabiBtn} ${mode === 'login' ? theme.wabiBtnVermilion : ''}`}
                onClick={() => {
                  setMode('login');
                  setErr('');
                }}
              >
                Đăng Nhập SSO
              </button>
              <button
                type="button"
                className={`${theme.wabiBtn} ${mode === 'register' ? theme.wabiBtnVermilion : ''}`}
                onClick={() => {
                  setMode('register');
                  setErr('');
                }}
              >
                Đăng Ký Thẻ Mới
              </button>
            </div>

            {mode === 'register' && (
              <>
                <input
                  className={theme.wabiInput}
                  placeholder="Họ và tên hội viên *"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
                <input
                  className={theme.wabiInput}
                  placeholder="Số điện thoại *"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </>
            )}

            <input
              type="email"
              className={theme.wabiInput}
              placeholder="Địa chỉ Email *"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              className={theme.wabiInput}
              placeholder="Mật khẩu (từ 6 ký tự) *"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {err && <div style={{ color: 'var(--jp-red)', fontSize: 13 }}>{err}</div>}
            <button
              type="button"
              className={`${theme.wabiBtn} ${theme.wabiBtnVermilion}`}
              onClick={() => {
                const res =
                  mode === 'login'
                    ? auth.login(email, password)
                    : auth.register({ fullName, email, phone, password });
                if (!res.ok) setErr(res.error ?? 'Không thể xác thực tài khoản.');
              }}
            >
              {mode === 'login' ? 'Đăng Nhập Toàn Hệ Thống 14 Nhà Hàng' : 'Tạo Tài Khoản SSO'}
            </button>
          </div>
        ) : (
          <div className={theme.twoColSplit}>
            <div className={theme.washiPanel}>
              <span className={theme.eyebrow} style={{ marginBottom: 0 }}>
                {auth.user.memberTier}
              </span>
              <h2 style={{ fontFamily: 'var(--jp-serif)', fontSize: 25, margin: 0 }}>
                {auth.user.fullName}
              </h2>
              <p style={{ margin: 0, color: 'var(--jp-stone)', fontSize: 14 }}>
                {auth.user.email} · {auth.user.phone}
              </p>
              <p style={{ margin: 0, fontSize: 13, color: 'var(--jp-ink-soft)' }}>
                Tài khoản SSO đồng bộ liền mạch trên cả 14 website nhà hàng thuộc nền tảng, mở khóa
                mã ưu đãi hội viên <strong>SAKEGIFT</strong> tại Shun-An.
              </p>
              <div>
                <button type="button" className={theme.wabiBtn} onClick={auth.logout}>
                  Đăng Xuất Phiên SSO
                </button>
              </div>
            </div>

            <div className={theme.shojiPanel}>
              <h3 style={{ fontFamily: 'var(--jp-serif)', fontSize: 21, margin: 0 }}>
                Lịch Giữ Ghế ({booking.userBookings.length}) &amp; Đơn Bento ({cart.userOrders.length}) Tại Shun-An
              </h3>
              {booking.userBookings.map((bk) => (
                <div
                  key={bk.bookingRef}
                  style={{
                    borderTop: '1px solid var(--jp-hairline)',
                    paddingTop: 10,
                    fontSize: 13.5,
                  }}
                >
                  <strong style={{ color: 'var(--jp-red)' }}>{bk.bookingRef}</strong> · {bk.date}{' '}
                  lúc {bk.timeSlot} ({bk.guests} khách — {bk.seatingZoneName})
                </div>
              ))}
              {cart.userOrders.map((ord) => (
                <div
                  key={ord.orderId}
                  style={{
                    borderTop: '1px solid var(--jp-hairline)',
                    paddingTop: 10,
                    fontSize: 13.5,
                  }}
                >
                  <strong style={{ color: 'var(--jp-red)' }}>{ord.orderId}</strong> ·{' '}
                  {formatEur(ord.totalAmount)} ({ord.addressOrPickupInfo})
                </div>
              ))}
              {booking.userBookings.length === 0 && cart.userOrders.length === 0 && (
                <p style={{ margin: 0, fontSize: 13.5, color: 'var(--jp-stone)' }}>
                  Chưa phát sinh lịch đặt ghế hoặc đơn Bento nào tại Shun-An dưới tài khoản này.
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
