import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Copy,
  Flame,
  Gift,
  Leaf,
  MapPin,
  Phone,
  Search,
  Send,
  Star,
  Ticket,
  Zap,
} from 'lucide-react';
import { IMG } from '../../../data/conceptsCatalog';
import { useSharedAuth } from '../../../shared/auth';
import { ClickSpark, DishZoomLens } from '../../../shared/components';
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
import {
  FREE_TEA_THRESHOLD_VND,
  STREET_SCOVILLE_LEVELS,
} from '../data/streetFoodCatalog';
import theme from '../design/StreetFoodTheme.module.css';
import {
  UrbanDynamicPop,
  UrbanGlitchText,
  UrbanKineticMarquee,
  UrbanMagneticHover,
} from '../motion/StreetFoodMotion';

/* ============================================================================
   REUSABLE STREET FOOD URBAN SECTIONS
   ============================================================================ */

export const StreetFoodMenuSection: React.FC<{ standalone?: boolean }> = ({
  standalone = false,
}) => {
  useDocumentTheme(
    standalone
      ? 'Thực Đơn Xiên Lửa 350°C & Smash Đêm — Hẻm Lửa Đêm'
      : 'Hẻm Lửa Đêm — Street Food Urban Night Zine',
    '#fffdf5'
  );
  const menu = useTemplateMenu('street-food');
  const cart = useTemplateCart('street-food');
  const [addedId, setAddedId] = useState<string | null>(null);

  const progressPct = Math.min(100, Math.round((cart.subtotal / FREE_TEA_THRESHOLD_VND) * 100));
  const remainingVnd = Math.max(0, FREE_TEA_THRESHOLD_VND - cart.subtotal);

  const handleQuickGrab = (dish: (typeof menu.dishes)[number]) => {
    const ok = cart.quickAddDish(dish, 1);
    if (ok) {
      setAddedId(dish.id);
      window.setTimeout(() => setAddedId((p) => (p === dish.id ? null : p)), 1200);
    }
  };

  return (
    <section id="thuc-don-hem-lua" className={theme.section}>
      <div className={theme.container}>
        <UrbanDynamicPop>
          <span className={theme.stickerEyebrow}>
            <Flame size={13} /> NIGHT MARKET BOARD // LÊN MÓN TRONG 8 PHÚT
          </span>
          <h2 className={theme.sectionPosterHeading}>
            <UrbanGlitchText
              text={
                standalone
                  ? 'BẢNG THỰC ĐƠN CHỢ ĐÊM — XIÊN THAN HỒNG & SMASH CHÁY CẠNH'
                  : 'MỒI NGON BỐC KHÓI TRÊN VỈ SẮT 350°C'
              }
            />
          </h2>
          <p className={theme.zineLead}>
            Chạm một phát gắp thẳng vào Giỏ Xiên — tích đủ mốc 18,00 € mở khóa ngay đặc quyền Ca Trà
            Tắc Giã Tay 1 Lít mát lạnh cực đã!
          </p>
        </UrbanDynamicPop>

        {/* Gamified 1-Liter Calamansi Tea Progress Bar */}
        <div className={theme.rewardProgressBox} style={{ marginTop: 24 }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 10,
              flexWrap: 'wrap',
            }}
          >
            <strong style={{ fontSize: 15, display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <Gift size={18} color="#ff3b1d" />
              {remainingVnd === 0 ? (
                <span>🎉 BÙNG NỔ! GIỎ XIÊN ĐÃ MỞ KHÓA QUÀ TẶNG TRÀ TẮC GIÃ TAY 1 LÍT!</span>
              ) : (
                <span>
                  THANH TÍCH LỬA MỞ QUÀ: Còn thiếu{' '}
                  <span style={{ color: '#ff3b1d' }}>{formatEur(remainingVnd)}</span> để nhận Ca Trà
                  Tắc 1 Lít miễn phí!
                </span>
              )}
            </strong>
            <span style={{ fontFamily: 'var(--st-mono)', fontSize: 13, fontWeight: 800 }}>
              {formatEur(cart.subtotal)} / {formatEur(FREE_TEA_THRESHOLD_VND)} ({progressPct}%)
            </span>
          </div>
          <div className={theme.progressTrack}>
            <div className={theme.progressFill} style={{ width: `${progressPct}%` }} />
          </div>
        </div>

        {/* Filter Sticker Bar */}
        <div className={theme.filterToolbar}>
          <div className={theme.catStickerRow} role="tablist" aria-label="Danh mục món đường phố">
            <button
              type="button"
              className={`${theme.catStickerBtn} ${
                menu.category === 'all' ? theme.catStickerBtnActive : ''
              }`}
              onClick={() => menu.setCategory('all')}
            >
              TẤT CẢ MỒI BÉN
            </button>
            {menu.categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`${theme.catStickerBtn} ${
                  menu.category === cat.id ? theme.catStickerBtnActive : ''
                }`}
                onClick={() => menu.setCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ position: 'relative', minWidth: 230 }}>
              <Search
                size={15}
                color="#111111"
                style={{ position: 'absolute', left: 11, top: 13 }}
              />
              <input
                type="search"
                className={theme.brutalInput}
                style={{ paddingLeft: 34 }}
                placeholder="Tìm xiên Mala, bạch tuộc, burger..."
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
                fontWeight: 800,
                cursor: 'pointer',
              }}
            >
              <input
                type="checkbox"
                checked={menu.onlyVegetarian}
                onChange={(e) => menu.setOnlyVegetarian(e.target.checked)}
              />
              <Leaf size={14} />
              <span>XIÊN CHAY ĐÊM</span>
            </label>
          </div>
        </div>

        {cart.cartError && (
          <div
            style={{
              padding: 14,
              border: '3px solid #111111',
              background: '#fee2e2',
              fontWeight: 800,
              marginBottom: 20,
            }}
          >
            ⚠️ {cart.cartError}
          </div>
        )}

        {menu.dishes.length === 0 ? (
          <div className={theme.brutalCard} style={{ textAlign: 'center', padding: 44 }}>
            <p style={{ fontWeight: 700, margin: '0 0 14px' }}>
              Chưa có món nào khớp từ khóa tìm kiếm này trên sạp chợ đêm!
            </p>
            <div>
              <button
                type="button"
                className={`${theme.brutalBtn} ${theme.brutalBtnYellow}`}
                onClick={menu.resetFilters}
              >
                Bật Lại Toàn Bộ Thực Đơn Hẻm
              </button>
            </div>
          </div>
        ) : (
          <div className={theme.streetDishGrid}>
            {menu.dishes.map((dish, idx) => (
              <UrbanDynamicPop key={dish.id} delayMs={(idx % 2) * 70}>
                <article className={theme.streetDishCard}>
                  <Link
                    to={`/templates/street-food/menu/${dish.slug}`}
                    className={theme.dishThumbWrap}
                    style={{ display: 'block' }}
                  >
                    <img
                      src={dish.images[0]}
                      alt={dish.name}
                      loading="lazy"
                      className={theme.dishThumbImg}
                    />
                    <span className={theme.cornerHotSticker}>
                      {dish.badge || `${dish.prepMinutes} PHÚT RA LÒ`}
                    </span>
                  </Link>

                  <div className={theme.dishZineBody}>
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
                          fontFamily: 'var(--st-mono)',
                          fontSize: 11.5,
                          fontWeight: 800,
                          color: '#ff3b1d',
                        }}
                      >
                        {dish.subtitle}
                      </span>
                      {dish.availability === 'limited' && (
                        <span
                          style={{
                            background: '#111111',
                            color: '#b8ff01',
                            fontFamily: 'var(--st-mono)',
                            fontSize: 11,
                            fontWeight: 800,
                            padding: '2px 8px',
                          }}
                        >
                          CHỈ CÒN {dish.remainingPortions} PHẦN
                        </span>
                      )}
                    </div>

                    <Link
                      to={`/templates/street-food/menu/${dish.slug}`}
                      className={theme.dishPosterLink}
                    >
                      {dish.name}
                    </Link>

                    <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.58, color: '#3f3f46' }}>
                      {dish.shortDesc}
                    </p>

                    {dish.drinkPairing && (
                      <div className={theme.comboUpsellTag}>
                        🧊 Bắt cặp cực bốc: <strong>{dish.drinkPairing.name}</strong> (+
                        {formatEur(dish.drinkPairing.extraPrice)})
                      </div>
                    )}

                    <div className={theme.dishActionRow}>
                      <div>
                        <span className={theme.priceMono}>{formatEur(dish.price)}</span>
                        <small
                          style={{
                            display: 'block',
                            fontFamily: 'var(--st-mono)',
                            fontSize: 11,
                            fontWeight: 700,
                          }}
                        >
                          {dish.kcal} KCAL · NÓNG HỔI
                        </small>
                      </div>

                      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                        <Link
                          to={`/templates/street-food/menu/${dish.slug}`}
                          className={theme.brutalBtn}
                          style={{ height: 38, padding: '0 12px', fontSize: 12 }}
                        >
                          Độ Cay
                        </Link>

                        <ClickSpark
                          sparkColor={['#ff3b1d', '#ffd600', '#111111']}
                          sparkCount={10}
                          sparkRadius={28}
                          style={{ width: 'auto', height: 'auto', display: 'inline-block' }}
                        >
                          <UrbanMagneticHover strength={2.3} maxOffset={10}>
                            <button
                              type="button"
                              className={`${theme.brutalBtn} ${
                                addedId === dish.id ? theme.brutalBtnLime : theme.brutalBtnRed
                              }`}
                              style={{ height: 38, padding: '0 14px', fontSize: 12.5 }}
                              onClick={() => handleQuickGrab(dish)}
                            >
                              {addedId === dish.id ? '✓ ĐÃ CHỐT!' : '+ CHỐT XIÊN'}
                            </button>
                          </UrbanMagneticHover>
                        </ClickSpark>
                      </div>
                    </div>
                  </div>
                </article>
              </UrbanDynamicPop>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export const StreetFoodBookingSection: React.FC = () => {
  const booking = useTemplateBooking('street-food');

  return (
    <section id="giu-ban-hem-dem" className={theme.sectionYellow}>
      <div className={theme.container}>
        <UrbanDynamicPop>
          <span className={theme.stickerEyebrow} style={{ background: '#ffffff' }}>
            NIGHT SQUAD BOOKING // GIỮ CHỖ TRƯỚC KHỎI XẾP HÀNG
          </span>
          <h2 className={theme.sectionPosterHeading}>
            <UrbanGlitchText text="XÍ BÀN GHẾ ĐẨU SÁT LÒ THAN HOẶC SÂN THƯỢNG BAO HỘI ĐÔNG" />
          </h2>
          <p className={theme.zineLead}>
            Cuối tuần hẻm Lê Văn Sỹ luôn kín bàn từ 19:30 — xí chỗ trước 30 giây để bếp dọn sẵn mâm
            than hồng và ướp lạnh ca trà tắc chờ sẵn hội bạn!
          </p>
        </UrbanDynamicPop>

        <div className={theme.twoColStreet} style={{ marginTop: 28 }}>
          <div>
            {booking.zones.map((zone) => {
              const selected = booking.seatingZoneId === zone.id;
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => booking.selectZone(zone.id)}
                  className={`${theme.zoneStickerCard} ${
                    selected ? theme.zoneStickerSelected : ''
                  }`}
                >
                  <img src={zone.image} alt={zone.name} className={theme.zoneThumbImg} />
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                      <strong style={{ fontFamily: 'var(--st-display)', fontSize: 16.5 }}>
                        {zone.name}
                      </strong>
                      <span
                        style={{
                          fontFamily: 'var(--st-mono)',
                          fontSize: 11.5,
                          fontWeight: 800,
                          color: '#ff3b1d',
                          flexShrink: 0,
                        }}
                      >
                        {zone.capacityLabel}
                      </span>
                    </div>
                    <p style={{ margin: '4px 0 0', fontSize: 13, lineHeight: 1.5, color: '#27272a' }}>
                      {zone.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className={theme.brutalCard}>
            {booking.confirmedBooking ? (
              <div>
                <span className={theme.stickerEyebrow}>
                  ĐÃ XÍ BÀN THÀNH CÔNG // {booking.confirmedBooking.bookingRef}
                </span>
                <h3 style={{ fontFamily: 'var(--st-display)', fontSize: 26, margin: '0 0 10px' }}>
                  LÊN KÈO THÔI, {booking.confirmedBooking.guestName}!
                </h3>
                <p style={{ lineHeight: 1.65, fontWeight: 600 }}>
                  Đã giữ bàn cho <strong>{booking.confirmedBooking.guests} chiến hữu</strong> tại{' '}
                  <strong style={{ color: '#ff3b1d' }}>
                    {booking.confirmedBooking.seatingZoneName}
                  </strong>{' '}
                  lúc <strong>{booking.confirmedBooking.timeSlot}</strong> ngày{' '}
                  <strong>{booking.confirmedBooking.date}</strong>.
                </p>
                <button
                  type="button"
                  className={`${theme.brutalBtn} ${theme.brutalBtnLime}`}
                  onClick={booking.resetConfirmedBooking}
                >
                  Xí Thêm Kèo Khác
                </button>
              </div>
            ) : (
              <form
                onSubmit={booking.submitBooking}
                style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
              >
                <div className={theme.formTwoCol}>
                  <div>
                    <label className={theme.fieldLabel}>Tên trưởng nhóm / Chủ xị *</label>
                    <input
                      className={theme.brutalInput}
                      placeholder="VD: Khôi Studio / Team Q3"
                      value={booking.guestName}
                      onChange={(e) => booking.setGuestName(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={theme.fieldLabel}>Số điện thoại nhận bàn *</label>
                    <input
                      className={theme.brutalInput}
                      placeholder="0909686868"
                      value={booking.phone}
                      onChange={(e) => booking.setPhone(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={theme.fieldLabel}>Ngày tụ tập *</label>
                    <input
                      type="date"
                      min={booking.today}
                      className={theme.brutalInput}
                      value={booking.date}
                      onChange={(e) => booking.setDate(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={theme.fieldLabel}>Giờ nhập tiệc *</label>
                    <select
                      className={theme.brutalSelect}
                      value={booking.timeSlot}
                      onChange={(e) => booking.setTimeSlot(e.target.value)}
                    >
                      {booking.timeSlots.map((slot) => (
                        <option key={slot.time} value={slot.time} disabled={slot.isFull}>
                          {slot.label} (còn {slot.remainingTables} bàn)
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className={theme.fieldLabel}>
                      Số người ({booking.activeZone?.minGuests}–{booking.activeZone?.maxGuests}) *
                    </label>
                    <input
                      type="number"
                      min={booking.activeZone?.minGuests ?? 1}
                      max={booking.activeZone?.maxGuests ?? 16}
                      className={theme.brutalInput}
                      value={booking.guests}
                      onChange={(e) => booking.setGuests(Number(e.target.value))}
                    />
                  </div>
                  <div>
                    <label className={theme.fieldLabel}>Tính chất kèo đêm nay</label>
                    <select
                      className={theme.brutalSelect}
                      value={booking.occasion}
                      onChange={(e) => booking.setOccasion(e.target.value)}
                    >
                      <option>Ăn đêm tám chuyện hội bạn thân</option>
                      <option>Liên hoan phòng ban xả hơi cuối tuần</option>
                      <option>Sinh nhật rực lửa tại hẻm</option>
                      <option>Tăng 2 khuya sau giờ tan ca</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className={theme.fieldLabel}>Dặn bếp trước (ghép bàn dài, giảm cay...)</label>
                  <textarea
                    className={theme.brutalTextarea}
                    placeholder="VD: Ghép sẵn bàn dài 8 ghế gần quạt hơi nước, ướp lạnh trước 2 ca Trà Tắc..."
                    value={booking.specialRequest}
                    onChange={(e) => booking.setSpecialRequest(e.target.value)}
                  />
                </div>

                {booking.bookingError && (
                  <div style={{ color: '#dc2626', fontWeight: 800, fontSize: 13.5 }}>
                    ⚠️ {booking.bookingError}
                  </div>
                )}

                <UrbanMagneticHover fullWidth strength={3} maxOffset={8}>
                  <button
                    type="submit"
                    className={`${theme.brutalBtn} ${theme.brutalBtnRed}`}
                    style={{ width: '100%', height: 48 }}
                  >
                    <Flame size={16} /> CHỐT GIỮ BÀN HẺM LỬA ĐÊM
                  </button>
                </UrbanMagneticHover>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export const StreetFoodPromotionsSection: React.FC = () => {
  const cart = useTemplateCart('street-food');
  const navigate = useNavigate();
  const [copied, setCopied] = useState<string | null>(null);
  const [alertText, setAlertText] = useState('');

  return (
    <section className={theme.section}>
      <div className={theme.container}>
        <UrbanDynamicPop>
          <span className={theme.stickerEyebrow}>STREET FLYER DEALS // XÉ VÉ SĂN DEAL ĐÊM</span>
          <h2 className={theme.sectionPosterHeading}>
            <UrbanGlitchText text="TỜ RƠI VOUCHER CHỢ ĐÊM — QUẤT MÃ GIẢM SÂU TỨC THÌ" />
          </h2>
        </UrbanDynamicPop>

        {alertText && (
          <div
            style={{
              padding: 14,
              border: '3px solid #111111',
              background: '#fef08a',
              fontWeight: 800,
              marginBottom: 20,
            }}
          >
            ⚡ {alertText}
          </div>
        )}

        <div className={theme.threeColFlyer} style={{ marginTop: 24 }}>
          {cart.vouchers.map((v) => (
            <article key={v.code} className={theme.flyerCouponCard}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span
                  style={{
                    background: '#111111',
                    color: '#b8ff01',
                    fontFamily: 'var(--st-mono)',
                    fontSize: 13,
                    fontWeight: 800,
                    padding: '4px 10px',
                  }}
                >
                  <Ticket size={13} style={{ verticalAlign: 'middle', marginRight: 5 }} />
                  {v.code}
                </span>
                <small style={{ fontFamily: 'var(--st-mono)', fontWeight: 800 }}>
                  TỪ {formatEur(v.minOrderAmount)}
                </small>
              </div>

              <h3 style={{ fontFamily: 'var(--st-display)', fontSize: 20, margin: 0, lineHeight: 1.3 }}>
                {v.title}
              </h3>
              <p style={{ margin: 0, fontSize: 13.5, color: '#3f3f46', lineHeight: 1.55 }}>
                {v.subtitle}
              </p>

              <div style={{ display: 'flex', gap: 8, marginTop: 'auto', paddingTop: 10 }}>
                <button
                  type="button"
                  className={theme.brutalBtn}
                  onClick={() => {
                    navigator.clipboard?.writeText(v.code).catch(() => {});
                    setCopied(v.code);
                    window.setTimeout(() => setCopied(null), 1300);
                  }}
                >
                  <Copy size={13} /> {copied === v.code ? 'ĐÃ CHÉP!' : 'CHÉP MÃ'}
                </button>
                <button
                  type="button"
                  className={`${theme.brutalBtn} ${theme.brutalBtnLime}`}
                  onClick={() => {
                    const ok = cart.applyVoucher(v.code);
                    if (ok) {
                      navigate('/templates/street-food/cart');
                    } else {
                      setAlertText(
                        `Gắp thêm xiên đạt từ ${formatEur(
                          v.minOrderAmount
                        )} rồi bấm giật deal ${v.code} nhé!`
                      );
                    }
                  }}
                >
                  ÁP DEAL
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export const StreetFoodReviewsAndContactSection: React.FC<{
  mode?: 'both' | 'reviews' | 'contact';
}> = ({ mode = 'both' }) => {
  const { user } = useSharedAuth();
  const engagement = useTemplateEngagement('street-food');

  const [revAuthor, setRevAuthor] = useState(user?.fullName ?? '');
  const [revRole, setRevRole] = useState('Chiến hữu ăn đêm Quầy Lửa Than');
  const [revRating, setRevRating] = useState(5);
  const [revComment, setRevComment] = useState('');

  const [cName, setCName] = useState(user?.fullName ?? '');
  const [cInfo, setCInfo] = useState(user?.email ?? '');
  const [cTopic, setCTopic] = useState('Bao trọn Sân Thượng Hẻm Đêm tổ chức tiệc nhóm');
  const [cMsg, setCMsg] = useState('');

  return (
    <>
      {(mode === 'both' || mode === 'reviews') && (
        <section className={theme.section}>
          <div className={theme.container}>
            <UrbanDynamicPop>
              <span className={theme.stickerEyebrow}>
                WALL OF FAME // ĐIỂM ĐỘ CHÁY {engagement.averageRating} / 5.0 ★
              </span>
              <h2 className={theme.sectionPosterHeading}>
                <UrbanGlitchText text="STICKER DÂN SÀNH ĂN ĐÊM DÁN KÍN TƯỜNG GRAFFITI" />
              </h2>
            </UrbanDynamicPop>

            <div className={theme.twoColStreet} style={{ marginTop: 26 }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {engagement.reviews.map((rv, idx) => (
                  <blockquote
                    key={rv.id}
                    className={theme.brutalCard}
                    style={{
                      margin: 0,
                      background: idx % 2 === 0 ? '#ffffff' : '#fef9c3',
                    }}
                  >
                    <div style={{ color: '#ff3b1d' }}>
                      {Array.from({ length: rv.rating }).map((_, i) => (
                        <Star key={i} size={15} fill="#ff3b1d" style={{ marginRight: 3 }} />
                      ))}
                    </div>
                    <p style={{ fontSize: 16, fontWeight: 700, lineHeight: 1.55, margin: 0 }}>
                      “{rv.comment}”
                    </p>
                    <footer style={{ fontFamily: 'var(--st-mono)', fontSize: 12 }}>
                      <strong>{rv.authorName}</strong> // {rv.occasionOrRole} ({rv.createdAt})
                    </footer>
                  </blockquote>
                ))}
              </div>

              <div className={theme.brutalCard}>
                <h3 style={{ fontFamily: 'var(--st-display)', fontSize: 22, margin: 0 }}>
                  DÁN STICKER REVIEW CỦA BẠN LÊN TƯỜNG HẺM
                </h3>
                <input
                  className={theme.brutalInput}
                  placeholder="Biệt danh / Tên của bạn *"
                  value={revAuthor}
                  onChange={(e) => setRevAuthor(e.target.value)}
                />
                <div className={theme.formTwoCol}>
                  <input
                    className={theme.brutalInput}
                    placeholder="Kèo ăn lúc mấy giờ?"
                    value={revRole}
                    onChange={(e) => setRevRole(e.target.value)}
                  />
                  <select
                    className={theme.brutalSelect}
                    value={revRating}
                    onChange={(e) => setRevRating(Number(e.target.value))}
                  >
                    {[5, 4, 3, 2, 1].map((n) => (
                      <option key={n} value={n}>
                        {n} Sao Bốc Lửa
                      </option>
                    ))}
                  </select>
                </div>
                <textarea
                  className={theme.brutalTextarea}
                  placeholder="Xiên nướng cay cỡ nào, burger bò Smash giòn ra sao? Chia sẻ ngay..."
                  value={revComment}
                  onChange={(e) => setRevComment(e.target.value)}
                />
                {engagement.reviewError && (
                  <div style={{ color: '#dc2626', fontWeight: 800, fontSize: 13 }}>
                    {engagement.reviewError}
                  </div>
                )}
                <button
                  type="button"
                  className={`${theme.brutalBtn} ${theme.brutalBtnRed}`}
                  onClick={() => {
                    const ok = engagement.addReview({
                      authorName: revAuthor,
                      occasionOrRole: revRole,
                      rating: revRating,
                      comment: revComment,
                    });
                    if (ok) setRevComment('');
                  }}
                >
                  Dán Lên Tường Hẻm Lửa Đêm
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {(mode === 'both' || mode === 'contact') && (
        <section className={theme.section} style={{ borderBottom: 'none' }}>
          <div className={theme.container}>
            <div className={theme.twoColStreet}>
              <div>
                <span className={theme.stickerEyebrow}>ALLEYWAY RADAR // TỌA ĐỘ HẺM 284</span>
                <h2 className={theme.sectionPosterHeading}>
                  <UrbanGlitchText text="QUẸO ĐẦU HẺM THẤY KHÓI THƠM & ĐÈN NEON ĐỎ RỰC" />
                </h2>
                <p className={theme.zineLead} style={{ marginBottom: 22 }}>
                  Bãi giữ xe rộng ngay đầu hẻm Lê Văn Sỹ — nhận đặt xe đẩy xiên nướng lưu động cho
                  tiệc công ty, sự kiện âm nhạc và sinh nhật ngoài trời!
                </p>

                <div className={theme.brutalCard} style={{ background: '#ffd600' }}>
                  <div style={{ fontWeight: 800 }}>
                    <MapPin size={16} style={{ verticalAlign: 'middle', marginRight: 8 }} />
                    Hẻm 284 Lê Văn Sỹ, Quận 3, TP. Hồ Chí Minh
                  </div>
                  <div style={{ fontWeight: 800 }}>
                    <Phone size={16} style={{ verticalAlign: 'middle', marginRight: 8 }} />
                    Hotline Xiên Nóng Xuyên Đêm: 1900 6868
                  </div>
                  <div style={{ fontWeight: 800 }}>
                    <Clock size={16} style={{ verticalAlign: 'middle', marginRight: 8 }} />
                    Đỏ lửa mỗi ngày · 16:00 chiều – 02:30 sáng
                  </div>
                </div>
              </div>

              <div className={theme.brutalCard}>
                <h3 style={{ fontFamily: 'var(--st-display)', fontSize: 22, margin: 0 }}>
                  NHẮN BẾP ĐẶT XE ĐẨY XIÊN NƯỚNG SỰ KIỆN / TIỆC ĐÔNG
                </h3>

                {engagement.lastSubmittedContact ? (
                  <div>
                    <p style={{ fontWeight: 700, lineHeight: 1.65 }}>
                      Đã bắn tín hiệu mã{' '}
                      <strong style={{ color: '#ff3b1d' }}>
                        {engagement.lastSubmittedContact.inquiryId}
                      </strong>
                      ! Quản lý Hẻm Lửa Đêm sẽ gọi lại ngay vào{' '}
                      <strong>{engagement.lastSubmittedContact.emailOrPhone}</strong>.
                    </p>
                    <button
                      type="button"
                      className={`${theme.brutalBtn} ${theme.brutalBtnYellow}`}
                      onClick={engagement.resetContactSuccess}
                    >
                      Gửi Tin Nhắn Mới
                    </button>
                  </div>
                ) : (
                  <>
                    <input
                      className={theme.brutalInput}
                      placeholder="Tên của bạn / Tên công ty *"
                      value={cName}
                      onChange={(e) => setCName(e.target.value)}
                    />
                    <input
                      className={theme.brutalInput}
                      placeholder="Số điện thoại hoặc Email *"
                      value={cInfo}
                      onChange={(e) => setCInfo(e.target.value)}
                    />
                    <select
                      className={theme.brutalSelect}
                      value={cTopic}
                      onChange={(e) => setCTopic(e.target.value)}
                    >
                      <option>Bao trọn Sân Thượng Hẻm Đêm tổ chức tiệc nhóm</option>
                      <option>Thuê Xe Đẩy Xiên Nướng Than Hồng tới tận sự kiện</option>
                      <option>Đặt Combo Khuya cho đoàn quay phim / chạy sự kiện</option>
                    </select>
                    <textarea
                      className={theme.brutalTextarea}
                      placeholder="Số lượng người, thời gian và yêu cầu chi tiết (tối thiểu 10 ký tự) *"
                      value={cMsg}
                      onChange={(e) => setCMsg(e.target.value)}
                    />
                    {engagement.contactError && (
                      <div style={{ color: '#dc2626', fontWeight: 800, fontSize: 13 }}>
                        {engagement.contactError}
                      </div>
                    )}
                    <button
                      type="button"
                      className={`${theme.brutalBtn} ${theme.brutalBtnLime}`}
                      onClick={() =>
                        engagement.sendContact({
                          name: cName,
                          emailOrPhone: cInfo,
                          topic: cTopic,
                          message: cMsg,
                        })
                      }
                    >
                      <Send size={14} /> BẮN TIN CHO TRẠM TRƯỞNG HẺM LỬA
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
   1. FLAGSHIP HOMEPAGE (/templates/street-food)
   ============================================================================ */
export const StreetFoodHomeView: React.FC = () => {
  useDocumentTheme('Hẻm Lửa Đêm #04 — Street Food Urban Zine & Charcoal Skewers', '#fffdf5');

  return (
    <div>
      {/* 1. OVERSIZED NEO-BRUTALIST POSTER HERO (Glitch Text + Magnetic Hover + Dynamic Motion) */}
      <section className={theme.heroPosterSection}>
        <div className={`${theme.container} ${theme.heroBentoGrid}`}>
          <div>
            <span className={theme.stickerEyebrow}>
              <Zap size={14} /> SAIGON NIGHT ZINE #04 // THAN ĐƯỚC ĐỎ RỰC
            </span>

            <h1 className={theme.megaPosterTitle}>
              <UrbanGlitchText text="LỬA THAN 350°C BỐC KHÓI XUYÊN ĐÊM & ĐẠI TIỆC XIÊN NƯỚNG TÊ CAY" />
            </h1>

            <UrbanDynamicPop delayMs={120}>
              <p className={theme.zineLead} style={{ marginBottom: 26 }}>
                Mẹt 12 xiên tẩm sốt Đại Hồng Bào xèo xèo mỡ nóng, Burger đôi bò Smash cháy cạnh giòn
                rụm và ca Trà Tắc giã tay 1.000ml mát lạnh đánh tan mọi cơn đói lúc nửa đêm!
              </p>

              <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
                <ClickSpark
                  sparkColor={['#ff3b1d', '#ffd600', '#111111']}
                  sparkCount={12}
                  sparkRadius={32}
                  style={{ width: 'auto', height: 'auto', display: 'inline-block' }}
                >
                  <UrbanMagneticHover strength={2.2} maxOffset={14}>
                    <button
                      type="button"
                      className={`${theme.brutalBtn} ${theme.brutalBtnRed}`}
                      style={{ height: 50, padding: '0 24px', fontSize: 15 }}
                      onClick={() => scrollToSection('thuc-don-hem-lua')}
                    >
                      SĂN MẸT XIÊN NÓNG <ArrowRight size={16} />
                    </button>
                  </UrbanMagneticHover>
                </ClickSpark>

                <UrbanMagneticHover strength={2.4} maxOffset={12}>
                  <button
                    type="button"
                    className={`${theme.brutalBtn} ${theme.brutalBtnLime}`}
                    style={{ height: 50, padding: '0 22px', fontSize: 15 }}
                    onClick={() => scrollToSection('giu-ban-hem-dem')}
                  >
                    XÍ BÀN GHẾ ĐẨU ĐÊM NAY
                  </button>
                </UrbanMagneticHover>
              </div>
            </UrbanDynamicPop>
          </div>

          <UrbanDynamicPop delayMs={160} restTiltDeg={1.2}>
            <div className={theme.posterCollageFrame}>
              <div className={theme.rotatedPriceBurst}>
                <span style={{ fontSize: 11, display: 'block', fontFamily: 'var(--st-mono)' }}>
                  DEAL ĐÊM NAY
                </span>
                <strong style={{ fontSize: 22 }}>−20% HEMLUA20</strong>
              </div>
              <img
                src={IMG.street.hero}
                alt="Xiên nướng than hồng bốc khói tại Hẻm Lửa Đêm"
                className={theme.posterHeroImg}
              />
              <div
                style={{
                  marginTop: 12,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  fontFamily: 'var(--st-mono)',
                  fontSize: 12,
                  fontWeight: 800,
                }}
              >
                <span>🔥 QUẠT TAY TRỰC TIẾP TRÊN THAN ĐƯỚC</span>
                <span style={{ background: '#b8ff01', padding: '2px 8px', border: '2px solid #111' }}>
                  16:00 → 02:30
                </span>
              </div>
            </div>
          </UrbanDynamicPop>
        </div>

        {/* 4-Level Night-Shift Scoville Heat Meter */}
        <div className={theme.container}>
          <div className={theme.scovilleBarGrid}>
            {STREET_SCOVILLE_LEVELS.map((lv, idx) => (
              <UrbanDynamicPop key={lv.level} delayMs={idx * 70}>
                <div className={theme.scovilleCard}>
                  <span
                    style={{
                      display: 'inline-block',
                      background: lv.color,
                      color: '#111111',
                      border: '2px solid #111111',
                      fontFamily: 'var(--st-mono)',
                      fontSize: 11.5,
                      fontWeight: 800,
                      padding: '2px 8px',
                      marginBottom: 8,
                    }}
                  >
                    {lv.tag}
                  </span>
                  <p style={{ margin: 0, fontSize: 13.5, fontWeight: 600, lineHeight: 1.5 }}>
                    {lv.desc}
                  </p>
                </div>
              </UrbanDynamicPop>
            ))}
          </div>
        </div>
      </section>

      {/* 2. KINETIC LIME STREET MARQUEE DIVIDER */}
      <UrbanKineticMarquee
        variant="limeBlack"
        durationSec={18}
        items={[
          'NÓNG HỔI VỪA THỔI VỪA ĂN',
          'MẸT 12 XIÊN SỐT ĐẠI HỒNG BÀO TÊ CAY',
          'BURGER ĐÔI BÒ SMASH PHÔ MAI CHẢY TRÀN',
          'CA TRÀ TẮC RỪNG GIÃ TAY 1.000ML',
        ]}
      />

      {/* 3. POSTER BENTO STREET MENU + 1L TEA UNLOCK BAR */}
      <StreetFoodMenuSection />

      {/* 4. CURBSIDE & ROOFTOP NIGHT SQUAD BOOKING */}
      <StreetFoodBookingSection />

      {/* 5. TEAR-OFF STREET FLYER VOUCHERS */}
      <StreetFoodPromotionsSection />

      {/* 6 & 7. GRAFFITI WALL REVIEWS & ALLEYWAY CONTACT */}
      <StreetFoodReviewsAndContactSection mode="both" />
    </div>
  );
};

/* ============================================================================
   2. DEDICATED DISH DETAIL VIEW (/templates/street-food/menu/:dishSlug)
   ============================================================================ */
export const StreetFoodDishDetailView: React.FC = () => {
  const { dishSlug } = useParams<{ dishSlug: string }>();
  const navigate = useNavigate();
  const menu = useTemplateMenu('street-food');
  const cart = useTemplateCart('street-food');

  const dish = dishSlug ? menu.findDishBySlug(dishSlug) : undefined;
  useDocumentTheme(
    dish ? `${dish.name} — Hẻm Lửa Đêm` : 'Thực Đơn Chợ Đêm — Hẻm Lửa Đêm',
    '#fffdf5'
  );

  const [choiceId, setChoiceId] = useState<string>(
    dish?.optionGroups[0]?.choices[0]?.id ?? ''
  );
  const [withCooler, setWithCooler] = useState(false);
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState('');
  const [added, setAdded] = useState(false);

  if (!dish) {
    return (
      <div className={theme.container} style={{ padding: '72px 24px' }}>
        <div className={theme.brutalCard} style={{ textAlign: 'center', padding: 48 }}>
          <h1 className={theme.sectionPosterHeading}>KHÔNG TÌM THẤY MÓN NÀY TRÊN SẠP HẺM LỬA</h1>
          <div>
            <Link
              to="/templates/street-food/menu"
              className={`${theme.brutalBtn} ${theme.brutalBtnYellow}`}
            >
              <ArrowLeft size={15} /> Quay Lại Bảng Thực Đơn Hẻm
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const group = dish.optionGroups[0];
  const picked = group?.choices.find((c) => c.id === choiceId) ?? group?.choices[0];
  const choiceExtra = picked?.extraPrice ?? 0;
  const drinkExtra = withCooler && dish.drinkPairing ? dish.drinkPairing.extraPrice : 0;
  const unitPrice = dish.price + choiceExtra + drinkExtra;

  const handleAddConfigured = () => {
    const parts: string[] = [];
    if (picked) parts.push(picked.label);
    if (withCooler && dish.drinkPairing) parts.push(`Kèm ${dish.drinkPairing.name}`);

    const ok = cart.addConfiguredItem({
      dishId: dish.id,
      slug: dish.slug,
      name: dish.name,
      image: dish.images[0],
      basePrice: dish.price,
      optionsExtra: choiceExtra + drinkExtra,
      selectedOptionsLabel: parts.join(' · ') || 'Chuẩn lửa than đước 350°C',
      kitchenNote: note,
      quantity: qty,
    });
    if (ok) {
      setAdded(true);
      window.setTimeout(() => setAdded(false), 1300);
    }
  };

  return (
    <div className={theme.container}>
      <div style={{ paddingTop: 26 }}>
        <button
          type="button"
          className={theme.brutalBtn}
          onClick={() => navigate('/templates/street-food/menu')}
        >
          <ArrowLeft size={14} /> Bảng Thực Đơn Hẻm Lửa
        </button>
      </div>

      <div className={theme.detailPosterSplit}>
        <div>
          <div className={theme.posterCollageFrame}>
            <DishZoomLens src={dish.images[0]} alt={dish.name} zoom={1.9} />
          </div>

          <div className={theme.brutalCard} style={{ marginTop: 22, background: '#fef9c3' }}>
            <span className={theme.fieldLabel}>BÍ KÍP LÒ NƯỚNG HẺM 284</span>
            <p style={{ margin: 0, fontWeight: 600, lineHeight: 1.65 }}>
              {dish.storyDesc || dish.shortDesc}
            </p>
            <div className={theme.formTwoCol} style={{ marginTop: 8, fontSize: 13.5 }}>
              <div>
                <strong>Thành phần trong phần ăn:</strong>
                <ul style={{ paddingLeft: 18, margin: '6px 0 0' }}>
                  {dish.ingredients.map((ing) => (
                    <li key={ing}>{ing}</li>
                  ))}
                </ul>
              </div>
              <div>
                <strong>Cảnh báo dị ứng:</strong>
                {dish.allergens.length === 0 ? (
                  <p style={{ margin: '6px 0 0' }}>Không chứa chất gây dị ứng phổ biến.</p>
                ) : (
                  <ul style={{ paddingLeft: 18, margin: '6px 0 0' }}>
                    {dish.allergens.map((al) => (
                      <li key={al}>{al}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className={theme.brutalCard}>
          <span style={{ fontFamily: 'var(--st-mono)', fontSize: 12, fontWeight: 800, color: '#ff3b1d' }}>
            {dish.subtitle}
          </span>
          <h1 style={{ fontFamily: 'var(--st-display)', fontSize: 30, margin: 0, lineHeight: 1.2 }}>
            {dish.name}
          </h1>
          <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: '#3f3f46' }}>
            {dish.shortDesc}
          </p>

          <div style={{ display: 'flex', gap: 16, fontFamily: 'var(--st-mono)', fontSize: 12.5, fontWeight: 800 }}>
            <span>⏱️ RA MÓN {dish.prepMinutes} PHÚT</span>
            {dish.kcal && <span>🔥 {dish.kcal} KCAL</span>}
          </div>

          {group && (
            <div>
              <label className={theme.fieldLabel}>{group.title}</label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {group.choices.map((ch) => {
                  const isPicked = (picked?.id ?? '') === ch.id;
                  return (
                    <label
                      key={ch.id}
                      style={{
                        padding: '10px 12px',
                        border: '2.5px solid #111111',
                        borderRadius: 10,
                        background: isPicked ? '#b8ff01' : '#ffffff',
                        fontWeight: 700,
                        display: 'flex',
                        justifyContent: 'space-between',
                        cursor: 'pointer',
                      }}
                    >
                      <span>
                        <input
                          type="radio"
                          name={group.id}
                          checked={isPicked}
                          onChange={() => setChoiceId(ch.id)}
                          style={{ marginRight: 8 }}
                        />
                        {ch.label}
                      </span>
                      {ch.extraPrice > 0 && <strong>+{formatEur(ch.extraPrice)}</strong>}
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
                border: '2.5px dashed #111111',
                borderRadius: 12,
                background: '#fef08a',
                cursor: 'pointer',
                fontWeight: 700,
              }}
            >
              <input
                type="checkbox"
                checked={withCooler}
                onChange={(e) => setWithCooler(e.target.checked)}
                style={{ marginRight: 8 }}
              />
              <span>
                Quất kèm giải nhiệt: {dish.drinkPairing.name} (+
                {formatEur(dish.drinkPairing.extraPrice)})
              </span>
              <div style={{ fontSize: 12.5, fontWeight: 500, marginTop: 4 }}>
                {dish.drinkPairing.note}
              </div>
            </label>
          )}

          <div>
            <label className={theme.fieldLabel}>Ghi chú riêng cho Bếp Than</label>
            <input
              className={theme.brutalInput}
              placeholder="VD: Nướng xém giòn hơn, để sốt ớt xanh riêng..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </div>

          {cart.cartError && (
            <div style={{ color: '#dc2626', fontWeight: 800, fontSize: 13 }}>{cart.cartError}</div>
          )}

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingTop: 12,
              borderTop: '2.5px solid #111111',
            }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
              <button
                type="button"
                className={theme.brutalBtn}
                onClick={() => setQty((q) => Math.max(1, q - 1))}
              >
                −
              </button>
              <strong style={{ fontFamily: 'var(--st-mono)', fontSize: 18 }}>{qty}</strong>
              <button
                type="button"
                className={theme.brutalBtn}
                onClick={() => setQty((q) => q + 1)}
              >
                +
              </button>
            </div>
            <strong className={theme.priceMono} style={{ fontSize: 30 }}>
              {formatEur(unitPrice * qty)}
            </strong>
          </div>

          <div className={theme.formTwoCol}>
            <button
              type="button"
              className={`${theme.brutalBtn} ${theme.brutalBtnRed}`}
              onClick={handleAddConfigured}
            >
              {added ? '✓ ĐÃ VÀO GIỎ XIÊN' : '+ BỎ GIỎ XIÊN'}
            </button>
            <button
              type="button"
              className={`${theme.brutalBtn} ${theme.brutalBtnLime}`}
              onClick={() => {
                handleAddConfigured();
                navigate('/templates/street-food/cart');
              }}
            >
              CHỐT ĐƠN NGAY →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   3. THERMAL TICKET CART & CHECKOUT (/templates/street-food/cart & /checkout)
   ============================================================================ */
export const StreetFoodCartCheckoutView: React.FC = () => {
  useDocumentTheme('Phiếu Giỏ Xiên & Chốt Đơn — Hẻm Lửa Đêm', '#fffdf5');
  const { user } = useSharedAuth();
  const cart = useTemplateCart('street-food');

  const [fulfillment, setFulfillment] = useState<FulfillmentType>('dine_in_table');
  const [cName, setCName] = useState(user?.fullName ?? '');
  const [cPhone, setCPhone] = useState(user?.phone ?? '');
  const [cEmail, setCEmail] = useState(user?.email ?? '');
  const [cAddress, setCAddress] = useState(user?.defaultAddress ?? '');
  const [cBookingRef, setCBookingRef] = useState('');
  const [cNote, setCNote] = useState('');

  const pricing = cart.getPricingForFulfillment(fulfillment);
  const unlockedFreeTea = pricing.subtotal >= FREE_TEA_THRESHOLD_VND;

  return (
    <section className={theme.section}>
      <div className={theme.container}>
        <span className={theme.stickerEyebrow}>THERMAL ORDER RECEIPT // PHIẾU CHỐT LỬA</span>
        <h1 className={theme.sectionPosterHeading}>GIỎ XIÊN ĐÊM NAY &amp; THÔNG TIN NHẬN MỒI</h1>

        {cart.lastCreatedOrder ? (
          <div className={theme.brutalCard} style={{ maxWidth: 660, background: '#b8ff01' }}>
            <span style={{ fontFamily: 'var(--st-mono)', fontWeight: 800 }}>
              ĐÃ VÀO LÒ THAN // MÃ BILL {cart.lastCreatedOrder.orderId}
            </span>
            <h2 style={{ fontFamily: 'var(--st-display)', fontSize: 30, margin: 0 }}>
              QUÁ ĐÃ, {cart.lastCreatedOrder.customerName}!
            </h2>
            <p style={{ fontWeight: 700, lineHeight: 1.65, margin: 0 }}>
              Hình thức nhận mồi: <strong>{cart.lastCreatedOrder.addressOrPickupInfo}</strong> ·
              Tổng thiệt hại:{' '}
              <strong style={{ color: '#ff3b1d' }}>
                {formatEur(cart.lastCreatedOrder.totalAmount)}
              </strong>
              .
            </p>
            <div style={{ display: 'flex', gap: 10, marginTop: 10 }}>
              <Link
                to="/templates/street-food/menu"
                className={`${theme.brutalBtn} ${theme.brutalBtnRed}`}
              >
                Gắp Thêm Mẻ Xiên Mới
              </Link>
              <Link to="/templates/street-food/account" className={theme.brutalBtn}>
                Xem Thẻ Hội Viên SSO
              </Link>
            </div>
          </div>
        ) : cart.items.length === 0 ? (
          <div className={theme.brutalCard} style={{ textAlign: 'center', padding: 48 }}>
            <p style={{ fontWeight: 700, marginBottom: 16 }}>
              Giỏ xiên đang trống trơn! Quẹo lựa ngay mẹt xiên sốt Đại Hồng Bào nóng hổi nhé!
            </p>
            <div>
              <Link
                to="/templates/street-food/menu"
                className={`${theme.brutalBtn} ${theme.brutalBtnRed}`}
              >
                Mở Bảng Thực Đơn Chợ Đêm
              </Link>
            </div>
          </div>
        ) : (
          <div className={theme.twoColStreet}>
            <div className={theme.brutalCard}>
              <h2 style={{ fontFamily: 'var(--st-display)', fontSize: 22, margin: 0 }}>
                DANH SÁCH MỒI BÉN ({cart.totalCount})
              </h2>

              {unlockedFreeTea && (
                <div
                  style={{
                    padding: '10px 12px',
                    background: '#b8ff01',
                    border: '2px solid #111111',
                    borderRadius: 10,
                    fontWeight: 800,
                    fontSize: 13,
                  }}
                >
                  🎁 ĐƠN ĐẠT MỐC 18,00 €: Bếp tặng kèm 01 Ca Trà Tắc Giã Tay 1 Lít trong đơn!
                </div>
              )}

              {cart.items.map((item) => (
                <div
                  key={item.lineKey}
                  style={{
                    padding: '12px 0',
                    borderBottom: '2px dashed #111111',
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: 12,
                  }}
                >
                  <div>
                    <strong style={{ fontSize: 16.5, display: 'block' }}>{item.name}</strong>
                    <span style={{ fontSize: 12.5, color: '#52525b' }}>
                      {item.selectedOptionsLabel}
                    </span>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <strong className={theme.priceMono} style={{ fontSize: 19 }}>
                      {formatEur((item.basePrice + item.optionsExtra) * item.quantity)}
                    </strong>
                    <div style={{ display: 'inline-flex', gap: 6, marginTop: 6 }}>
                      <button
                        type="button"
                        className={theme.brutalBtn}
                        style={{ height: 28, padding: '0 9px' }}
                        onClick={() => cart.changeQty(item.lineKey, -1)}
                      >
                        −
                      </button>
                      <strong style={{ fontFamily: 'var(--st-mono)', padding: '3px 4px' }}>
                        {item.quantity}
                      </strong>
                      <button
                        type="button"
                        className={theme.brutalBtn}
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
                  className={theme.brutalInput}
                  placeholder="Nhập mã tờ rơi (VD: HEMLUA20, WELCOME2EUR)"
                  value={cart.voucherCodeInput}
                  onChange={(e) => cart.setVoucherCodeInput(e.target.value)}
                />
                <button
                  type="button"
                  className={`${theme.brutalBtn} ${theme.brutalBtnYellow}`}
                  onClick={() => cart.applyVoucher()}
                >
                  ÁP MÃ
                </button>
              </div>
              {cart.appliedVoucher && (
                <div style={{ fontWeight: 800, fontSize: 13.5, color: '#15803d' }}>
                  ✓ Đã giật deal {cart.appliedVoucher.code} (−{formatEur(cart.discountAmount)})
                </div>
              )}
            </div>

            <div className={theme.brutalCard}>
              <h2 style={{ fontFamily: 'var(--st-display)', fontSize: 22, margin: 0 }}>
                CHỌN KIỂU ĂN &amp; CHỐT ĐƠN
              </h2>

              <select
                className={theme.brutalSelect}
                value={fulfillment}
                onChange={(e) => setFulfillment(e.target.value as FulfillmentType)}
              >
                <option value="dine_in_table">
                  Ngồi ăn nóng tại Bàn Ghế Đẩu Hẻm Lửa Đêm (0,00 € phí hộp giấy bạc)
                </option>
                <option value="delivery">
                  Ship Hỏa Tốc Hộp Giấy Bạc Giữ Nóng Xuyên Đêm
                </option>
                <option value="pickup">
                  Tạt ngang đầu Hẻm 284 bốc mang đi ngay
                </option>
              </select>

              <div className={theme.formTwoCol}>
                <input
                  className={theme.brutalInput}
                  placeholder="Tên người nhận mồi *"
                  value={cName}
                  onChange={(e) => setCName(e.target.value)}
                />
                <input
                  className={theme.brutalInput}
                  placeholder="Số điện thoại *"
                  value={cPhone}
                  onChange={(e) => setCPhone(e.target.value)}
                />
              </div>

              <input
                className={theme.brutalInput}
                placeholder="Email nhận bill điện tử (Tùy chọn)"
                value={cEmail}
                onChange={(e) => setCEmail(e.target.value)}
              />

              {fulfillment === 'delivery' && (
                <input
                  className={theme.brutalInput}
                  placeholder="Địa chỉ ship đồ nóng tận tay *"
                  value={cAddress}
                  onChange={(e) => setCAddress(e.target.value)}
                />
              )}

              {fulfillment === 'dine_in_table' && (
                <input
                  className={theme.brutalInput}
                  placeholder="Mã xí bàn trước (nếu có)"
                  value={cBookingRef}
                  onChange={(e) => setCBookingRef(e.target.value)}
                />
              )}

              <input
                className={theme.brutalInput}
                placeholder="Ghi chú thêm nhiều tương ớt, khăn giấy ướt..."
                value={cNote}
                onChange={(e) => setCNote(e.target.value)}
              />

              <div
                style={{
                  borderTop: '3px solid #111111',
                  paddingTop: 12,
                  fontFamily: 'var(--st-mono)',
                  fontSize: 13.5,
                  fontWeight: 700,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>TẠM TÍNH MỒI:</span>
                  <span>{formatEur(pricing.subtotal)}</span>
                </div>
                {cart.discountAmount > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#15803d' }}>
                    <span>TRỪ DEAL KHUYẾN MÃI:</span>
                    <span>−{formatEur(cart.discountAmount)}</span>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>HỘP GIẤY BẠC GIỮ NHIỆT:</span>
                  <span>{formatEur(pricing.packagingFee)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>PHÍ SHIP ĐÊM:</span>
                  <span>{formatEur(pricing.deliveryFee)}</span>
                </div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontFamily: 'var(--st-display)',
                    fontSize: 22,
                    marginTop: 6,
                  }}
                >
                  <span>TỔNG CHỐT:</span>
                  <span style={{ color: '#ff3b1d' }}>{formatEur(pricing.totalAmount)}</span>
                </div>
              </div>

              {cart.cartError && (
                <div style={{ color: '#dc2626', fontWeight: 800, fontSize: 13 }}>{cart.cartError}</div>
              )}

              <button
                type="button"
                className={`${theme.brutalBtn} ${theme.brutalBtnRed}`}
                style={{ height: 48, fontSize: 15 }}
                onClick={() =>
                  cart.placeOrder({
                    customerName: cName,
                    phone: cPhone,
                    email: cEmail,
                    fulfillmentType: fulfillment,
                    address: cAddress,
                    bookingRef: cBookingRef,
                    paymentMethod: 'Tiền mặt / Quẹt thẻ POS khi nhận xiên nóng',
                    note: unlockedFreeTea
                      ? `[TẶNG CA TRÀ TẮC 1L] ${cNote}`.trim()
                      : cNote,
                  })
                }
              >
                <Flame size={16} /> BẮN ORDER VÀO LÒ NƯỚNG ({formatEur(pricing.totalAmount)})
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

/* ============================================================================
   4. SHARED SSO NIGHT-CREW MEMBERSHIP (/templates/street-food/account)
   ============================================================================ */
export const StreetFoodAccountView: React.FC = () => {
  useDocumentTheme('Thẻ Cứng SSO Hẻm Lửa — Shared Auth', '#fffdf5');
  const auth = useSharedAuth();
  const cart = useTemplateCart('street-food');
  const booking = useTemplateBooking('street-food');

  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');

  return (
    <section className={theme.section}>
      <div className={theme.container}>
        <span className={theme.stickerEyebrow}>NIGHT CREW PASS // SHARED SSO 14 NHÀ HÀNG</span>
        <h1 className={theme.sectionPosterHeading}>
          {auth.user ? `CHÀO ĐỒNG ĐỘI ${auth.user.fullName}!` : 'THẺ CỨNG HỘI VIÊN HẺM LỬA ĐÊM'}
        </h1>

        {!auth.user ? (
          <div className={theme.brutalCard} style={{ maxWidth: 520 }}>
            <div style={{ display: 'flex', gap: 10 }}>
              <button
                type="button"
                className={`${theme.brutalBtn} ${
                  mode === 'login' ? theme.brutalBtnYellow : ''
                }`}
                onClick={() => {
                  setMode('login');
                  setErr('');
                }}
              >
                Đăng Nhập SSO
              </button>
              <button
                type="button"
                className={`${theme.brutalBtn} ${
                  mode === 'register' ? theme.brutalBtnLime : ''
                }`}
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
                  className={theme.brutalInput}
                  placeholder="Tên hiển thị của bạn *"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
                <input
                  className={theme.brutalInput}
                  placeholder="Số điện thoại *"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </>
            )}

            <input
              type="email"
              className={theme.brutalInput}
              placeholder="Địa chỉ Email *"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              className={theme.brutalInput}
              placeholder="Mật khẩu (tối thiểu 6 ký tự) *"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {err && <div style={{ color: '#dc2626', fontWeight: 800, fontSize: 13 }}>{err}</div>}
            <button
              type="button"
              className={`${theme.brutalBtn} ${theme.brutalBtnRed}`}
              onClick={() => {
                const res =
                  mode === 'login'
                    ? auth.login(email, password)
                    : auth.register({ fullName, email, phone, password });
                if (!res.ok) setErr(res.error ?? 'Không thể xác thực tài khoản.');
              }}
            >
              {mode === 'login' ? 'ĐĂNG NHẬP SSO TOÀN HỆ THỐNG' : 'KÍCH HOẠT THẺ HỘI VIÊN SSO'}
            </button>
          </div>
        ) : (
          <div className={theme.twoColStreet}>
            <div className={theme.brutalCard} style={{ background: '#ffd600' }}>
              <span style={{ fontFamily: 'var(--st-mono)', fontWeight: 800 }}>
                {auth.user.memberTier}
              </span>
              <h2 style={{ fontFamily: 'var(--st-display)', fontSize: 26, margin: 0 }}>
                {auth.user.fullName}
              </h2>
              <p style={{ margin: 0, fontWeight: 700 }}>
                {auth.user.email} · {auth.user.phone}
              </p>
              <p style={{ margin: 0, fontSize: 13.5 }}>
                Một tài khoản SSO dùng chung xuyên suốt 14 website nhà hàng — mở khóa ngay mã hội
                viên <strong>HOIHEMVIP</strong> giảm thẳng 3,60 € tại Hẻm Lửa Đêm!
              </p>
              <div>
                <button type="button" className={theme.brutalBtn} onClick={auth.logout}>
                  Đăng Xuất Phiên SSO
                </button>
              </div>
            </div>

            <div className={theme.brutalCard}>
              <h3 style={{ fontFamily: 'var(--st-display)', fontSize: 20, margin: 0 }}>
                KÈO ĐÃ XÍ ({booking.userBookings.length}) &amp; BILL XIÊN NƯỚNG ({cart.userOrders.length})
              </h3>
              {booking.userBookings.map((bk) => (
                <div
                  key={bk.bookingRef}
                  style={{
                    borderTop: '2px dashed #111111',
                    paddingTop: 10,
                    fontSize: 13.5,
                    fontWeight: 600,
                  }}
                >
                  <strong style={{ color: '#ff3b1d' }}>{bk.bookingRef}</strong> · {bk.date} lúc{' '}
                  {bk.timeSlot} ({bk.guests} người — {bk.seatingZoneName})
                </div>
              ))}
              {cart.userOrders.map((ord) => (
                <div
                  key={ord.orderId}
                  style={{
                    borderTop: '2px dashed #111111',
                    paddingTop: 10,
                    fontSize: 13.5,
                    fontWeight: 600,
                  }}
                >
                  <strong style={{ color: '#ff3b1d' }}>{ord.orderId}</strong> ·{' '}
                  {formatEur(ord.totalAmount)} ({ord.addressOrPickupInfo})
                </div>
              ))}
              {booking.userBookings.length === 0 && cart.userOrders.length === 0 && (
                <p style={{ margin: 0, fontSize: 14, color: '#52525b' }}>
                  Chưa có kèo đặt bàn hoặc bill xiên nướng nào tại Hẻm Lửa Đêm cho tài khoản này.
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
