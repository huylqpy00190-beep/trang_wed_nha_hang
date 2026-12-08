import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Copy,
  Flame,
  MapPin,
  Phone,
  Search,
  Send,
  Sparkles,
  Star,
  Ticket,
  Users,
} from 'lucide-react';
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
import { getDishBySlug } from '../../../shared/services';
import { formatEur } from '../../../shared/utils/currency';
import {
  HWARO_CAROUSEL_SLIDES,
  KOREAN_BANCHAN_8_LIST,
  KOREAN_PARTY_PRESETS,
} from '../data/koreanBbqCatalog';
import theme from '../design/KoreanBbqTheme.module.css';
import {
  HwaroGrillCarousel,
  InteractiveGrillMenuCard,
  StaggeredEmberReveal,
} from '../motion/KoreanBbqMotion';

type FlavorFilterMode = 'all' | 'pure-salt' | 'marinated-spicy';

/* ============================================================================
   INTERACTIVE PARTY-SIZE BBQ SET MATRIX (2 / 4 / 6-8 GUESTS)
   ============================================================================ */
const KoreanPartyMatrixSection: React.FC = () => {
  const [partyId, setPartyId] = useState<'couple-2' | 'friends-4' | 'feast-6'>('friends-4');
  const [addedPreset, setAddedPreset] = useState(false);
  const cart = useTemplateCart('korean-bbq');

  const activePreset =
    KOREAN_PARTY_PRESETS.find((p) => p.id === partyId) ?? KOREAN_PARTY_PRESETS[1];
  const targetDish = getDishBySlug('korean-bbq', activePreset.targetDishSlug);

  const handleOrderPartySet = () => {
    if (!targetDish) return;
    const qty = partyId === 'feast-6' ? 2 : 1;
    const ok = cart.quickAddDish(targetDish, qty);
    if (ok) {
      setAddedPreset(true);
      window.setTimeout(() => setAddedPreset(false), 1400);
    }
  };

  return (
    <section id="bo-ghep-set-nhom" className={theme.sectionBasalt}>
      <div className={theme.container}>
        <StaggeredEmberReveal>
          <span className={theme.emberEyebrow}>
            <Users size={13} /> Gợi Ý Theo Số Khách · Chọn Nhanh Không Cần Đắn Đo
          </span>
          <h2 className={theme.seoulHeading}>
            Bộ Ghép Bàn Tiệc Nướng Theo Nhóm Kèm 8 Khay Banchan Châm Miễn Phí
          </h2>
          <p className={theme.seoulLead}>
            Chọn số lượng thành viên bàn tiệc để xem định lượng gram thịt nướng cân đối nhất cùng
            các món canh thố đá và bánh xèo Hàn Quốc ăn kèm.
          </p>
        </StaggeredEmberReveal>

        <div className={theme.partyTabsRow} role="tablist" aria-label="Chọn quy mô bàn nướng Hàn Quốc">
          {KOREAN_PARTY_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              role="tab"
              aria-selected={preset.id === partyId}
              className={`${theme.partyTabBtn} ${preset.id === partyId ? theme.partyTabBtnActive : ''}`}
              onClick={() => setPartyId(preset.id)}
            >
              {preset.partyLabel}
            </button>
          ))}
        </div>

        <div className={theme.partyMatrixPanel} key={activePreset.id}>
          <div>
            <span style={{ fontSize: 12, fontWeight: 800, color: '#fb923c', letterSpacing: '0.06em', display: 'block', marginBottom: 6 }}>
              {activePreset.hangulTitle} · {activePreset.savingNote}
            </span>
            <h3 style={{ fontFamily: 'var(--kr-heading)', fontSize: 24, margin: '0 0 14px', lineHeight: 1.3 }}>
              {activePreset.headline}
            </h3>

            <ul style={{ margin: '0 0 20px', paddingLeft: 18, color: 'var(--kr-sesame)', fontSize: 14.5, lineHeight: 1.8 }}>
              {activePreset.includedHighlights.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <button
                type="button"
                className={`${theme.hwaroBtn} ${theme.hwaroBtnFire}`}
                onClick={handleOrderPartySet}
              >
                {addedPreset ? '✓ Đã Đưa Set Lên Vỉ Nướng' : '+ Đưa Gợi Ý Này Lên Vỉ Nướng'}
              </button>
              <Link
                to={`/templates/korean-bbq/menu/${activePreset.targetDishSlug}`}
                className={theme.hwaroBtn}
              >
                Xem Chi Tiết Món Chính <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          {targetDish && (
            <div style={{ width: '100%', aspectRatio: '4 / 3', overflow: 'hidden', borderRadius: 14, border: '1px solid var(--kr-border-strong)' }}>
              <img
                src={targetDish.images[0]}
                alt={activePreset.headline}
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

/* ============================================================================
   EASY-TO-USE KOREAN BBQ MENU WITH INTERACTIVE MENU CARDS & STAGGERED REVEAL
   ============================================================================ */
export const KoreanBbqMenuSection: React.FC<{ standalone?: boolean }> = ({
  standalone = false,
}) => {
  useDocumentTheme(
    standalone
      ? 'Thực Đơn Thịt Nướng Hàn Quốc & Set Nhóm — Hwaro Seoul (화로 서울)'
      : 'Hwaro Seoul (화로 서울) — Korean Charcoal BBQ & Pocha',
    '#111013'
  );
  const menu = useTemplateMenu('korean-bbq');
  const cart = useTemplateCart('korean-bbq');
  const [flavorFilter, setFlavorFilter] = useState<FlavorFilterMode>('all');
  const [addedId, setAddedId] = useState<string | null>(null);

  const visibleDishes = useMemo(() => {
    return menu.dishes.filter((dish) => {
      if (flavorFilter === 'pure-salt') return (dish.spiceLevel ?? 0) === 0;
      if (flavorFilter === 'marinated-spicy') return (dish.spiceLevel ?? 0) >= 1;
      return true;
    });
  }, [menu.dishes, flavorFilter]);

  const handleQuickAdd = (dish: (typeof menu.dishes)[number]) => {
    const ok = cart.quickAddDish(dish, 1);
    if (ok) {
      setAddedId(dish.id);
      window.setTimeout(() => setAddedId((prev) => (prev === dish.id ? null : prev)), 1300);
    }
  };

  return (
    <section id="thuc-don-nuong-han" className={theme.sectionCharcoal}>
      <div className={theme.container}>
        <StaggeredEmberReveal>
          <span className={theme.emberEyebrow}>
            <Flame size={13} /> Thực Đơn Dễ Chọn · Khung Ảnh Tỷ Lệ 4:3 Rõ Nét &amp; Thẻ Tương Tác
          </span>
          <h2 className={theme.seoulHeading}>
            {standalone
              ? 'Thực Đơn Bò Thượng Hạng 1++, Sườn Ướp Lê Hàn, Canh Thố Đá & Set Nhóm'
              : 'Tuyển Tập Món Nướng Than Trắng & Mỹ Vị Đường Phố Seoul'}
          </h2>
          <p className={theme.seoulLead}>
            Chuyển đổi ngay trên từng thẻ món để xem bí quyết cuốn lá mè Ssam và danh sách thành
            phần, hoặc lọc nhanh giữa vị nướng mộc muối hồng và vị ướp sốt Hàn đậm đà.
          </p>
        </StaggeredEmberReveal>

        <div className={theme.grillFilterBar}>
          <div className={theme.catPillsWrap} role="tablist" aria-label="Nhóm thực đơn nướng Hàn Quốc">
            <button
              type="button"
              className={`${theme.catPillBtn} ${menu.category === 'all' ? theme.catPillBtnActive : ''}`}
              onClick={() => menu.setCategory('all')}
            >
              Tất Cả Thực Đơn
            </button>
            {menu.categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`${theme.catPillBtn} ${
                  menu.category === cat.id ? theme.catPillBtnActive : ''
                }`}
                onClick={() => menu.setCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div style={{ position: 'relative', minWidth: 250 }}>
            <Search
              size={15}
              color="#bdb4ab"
              style={{ position: 'absolute', left: 12, top: 14 }}
            />
            <input
              className={theme.seoulInput}
              style={{ paddingLeft: 36, height: 42 }}
              placeholder="Tìm Galbi, Samgyeopsal, Kimchi, Set..."
              value={menu.search}
              onChange={(e) => menu.setSearch(e.target.value)}
              aria-label="Tìm món nướng Hàn Quốc"
            />
          </div>
        </div>

        {/* Secondary Easy-to-Use Flavor Filter */}
        <div className={theme.flavorQuickBar}>
          <span style={{ fontSize: 12.5, color: 'var(--kr-muted)', fontWeight: 700 }}>
            Lọc nhanh theo vị:
          </span>
          {(
            [
              { id: 'all', label: 'Tất cả phong vị' },
              { id: 'pure-salt', label: 'Vị Nguyên Bản Muối Hồng (Không cay)' },
              { id: 'marinated-spicy', label: 'Ướp Sốt Lê Hàn / Tương Ớt Gochujang' },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFlavorFilter(f.id)}
              style={{
                padding: '5px 12px',
                borderRadius: 999,
                border: '1px solid var(--kr-border)',
                background: flavorFilter === f.id ? 'rgba(249, 115, 22, 0.24)' : 'transparent',
                color: flavorFilter === f.id ? '#fdba74' : 'var(--kr-sesame)',
                fontSize: 12,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              {f.label}
            </button>
          ))}
        </div>

        {visibleDishes.length === 0 ? (
          <div className={theme.basaltCard} style={{ textAlign: 'center', padding: 46 }}>
            <p style={{ color: 'var(--kr-muted)', marginBottom: 14 }}>
              Không tìm thấy món nướng khớp với bộ lọc hiện tại.
            </p>
            <div>
              <button
                type="button"
                className={`${theme.hwaroBtn} ${theme.hwaroBtnFire}`}
                onClick={() => {
                  setFlavorFilter('all');
                  menu.resetFilters();
                }}
              >
                Xem Toàn Bộ Thực Đơn Nướng
              </button>
            </div>
          </div>
        ) : (
          <div className={theme.interactiveMenuGrid}>
            {visibleDishes.map((dish, idx) => (
              <StaggeredEmberReveal key={dish.id} index={idx}>
                <InteractiveGrillMenuCard
                  dish={dish}
                  isAdded={addedId === dish.id}
                  onQuickAdd={handleQuickAdd}
                />
              </StaggeredEmberReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

/* ============================================================================
   SMOKELESS GRILL TABLE & HOESIK VIP ROOM BOOKING (/templates/korean-bbq/booking)
   ============================================================================ */
export const KoreanBbqBookingSection: React.FC = () => {
  useDocumentTheme('Đặt Bàn Nướng Hút Khói Âm & Phòng Hoesik — Hwaro Seoul', '#111013');
  const booking = useTemplateBooking('korean-bbq');

  return (
    <section id="dat-ban-nuong" className={theme.sectionBasalt}>
      <div className={theme.container}>
        <StaggeredEmberReveal>
          <span className={theme.emberEyebrow}>
            <Flame size={13} /> Bàn Nướng Hút Khói Âm · Không Lo Ám Mùi Trang Phục
          </span>
          <h2 className={theme.seoulHeading}>
            Đặt Bàn Đá Đen Sảnh Hannam-dong, Booth Bán Riêng Tư Hoặc Phòng Hoesik VIP
          </h2>
        </StaggeredEmberReveal>

        <div className={theme.twoColSeoul} style={{ marginTop: 26 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {booking.zones.map((zone) => {
              const selected = zone.id === booking.seatingZoneId;
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => booking.selectZone(zone.id)}
                  className={theme.basaltCard}
                  style={{
                    textAlign: 'left',
                    cursor: 'pointer',
                    borderColor: selected ? 'var(--kr-orange)' : undefined,
                    boxShadow: selected ? '0 0 0 2px var(--kr-orange)' : undefined,
                  }}
                >
                  <div style={{ display: 'grid', gridTemplateColumns: '132px 1fr', gap: 14, alignItems: 'center' }}>
                    <img
                      src={zone.image}
                      alt={zone.name}
                      style={{ width: 132, aspectRatio: '4 / 3', objectFit: 'cover', borderRadius: 10 }}
                    />
                    <div>
                      <strong style={{ fontFamily: 'var(--kr-heading)', fontSize: 17, display: 'block' }}>
                        {zone.name}
                      </strong>
                      <span style={{ fontSize: 12, color: '#fb923c', fontWeight: 700 }}>
                        {zone.capacityLabel}
                      </span>
                      <p style={{ margin: '6px 0 0', fontSize: 13, color: 'var(--kr-muted)', lineHeight: 1.55 }}>
                        {zone.description}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className={theme.basaltCard}>
            {booking.confirmedBooking ? (
              <div>
                <span className={theme.emberEyebrow}>
                  <CheckCircle2 size={13} /> Đã Giữ Bàn Nướng · Mã {booking.confirmedBooking.bookingRef}
                </span>
                <h3 style={{ fontFamily: 'var(--kr-heading)', fontSize: 24, margin: '0 0 10px' }}>
                  Chào Mừng {booking.confirmedBooking.guestName} Đến Với Hwaro Seoul!
                </h3>
                <p style={{ color: 'var(--kr-sesame)', lineHeight: 1.7 }}>
                  Khu vực: <strong>{booking.confirmedBooking.seatingZoneName}</strong> · Ngày{' '}
                  <strong>{booking.confirmedBooking.date}</strong> lúc{' '}
                  <strong>{booking.confirmedBooking.timeSlot}</strong> ({booking.confirmedBooking.guests} khách).
                </p>
                <button
                  type="button"
                  className={`${theme.hwaroBtn} ${theme.hwaroBtnFire}`}
                  onClick={booking.resetConfirmedBooking}
                >
                  Đặt Thêm Bàn Khác
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  booking.submitBooking();
                }}
                style={{ display: 'flex', flexDirection: 'column', gap: 13 }}
              >
                <h3 style={{ fontFamily: 'var(--kr-heading)', fontSize: 21, margin: 0 }}>
                  Phiếu Giữ Bàn Lên Than Binchotan Trước Giờ Hẹn
                </h3>

                <div className={theme.fieldTwoCol}>
                  <div>
                    <label className={theme.fieldLabel}>Tên người đặt bàn *</label>
                    <input
                      className={theme.seoulInput}
                      placeholder="VD: Nguyễn Hoàng Nam"
                      value={booking.guestName}
                      onChange={(e) => booking.setGuestName(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={theme.fieldLabel}>Số điện thoại *</label>
                    <input
                      className={theme.seoulInput}
                      placeholder="0907 343 434"
                      value={booking.phone}
                      onChange={(e) => booking.setPhone(e.target.value)}
                    />
                  </div>
                </div>

                <div className={theme.fieldTwoCol}>
                  <div>
                    <label className={theme.fieldLabel}>Ngày dùng bữa *</label>
                    <input
                      type="date"
                      className={theme.seoulInput}
                      value={booking.date}
                      onChange={(e) => booking.setDate(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={theme.fieldLabel}>Khung giờ lên than *</label>
                    <select
                      className={theme.seoulSelect}
                      value={booking.timeSlot}
                      onChange={(e) => booking.setTimeSlot(e.target.value)}
                    >
                      {booking.timeSlots.map((slot) => (
                        <option key={slot.time} value={slot.time} disabled={slot.isFull}>
                          {slot.time} ({slot.isFull ? 'Hết bàn' : `Còn ${slot.remainingTables} bàn`})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className={theme.fieldTwoCol}>
                  <div>
                    <label className={theme.fieldLabel}>
                      Số khách ({booking.activeZone?.minGuests}–{booking.activeZone?.maxGuests}) *
                    </label>
                    <input
                      type="number"
                      min={booking.activeZone?.minGuests ?? 2}
                      max={booking.activeZone?.maxGuests ?? 16}
                      className={theme.seoulInput}
                      value={booking.guests}
                      onChange={(e) => booking.setGuests(Number(e.target.value))}
                    />
                  </div>
                  <div>
                    <label className={theme.fieldLabel}>Dịp tụ họp</label>
                    <select
                      className={theme.seoulSelect}
                      value={booking.occasion}
                      onChange={(e) => booking.setOccasion(e.target.value)}
                    >
                      <option>Tụ họp bạn bè nướng thịt &amp; cạn ly Soju</option>
                      <option>Bữa tối gia đình cuối tuần ấm cúng</option>
                      <option>Liên hoan phòng ban công ty (Hoesik)</option>
                      <option>Hẹn hò đôi thưởng thức Bò Vân Tuyết</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className={theme.fieldLabel}>
                    Ghi chú cho bếp (ghế trẻ em, yêu cầu Grill Master nướng giúp trọn bữa...)
                  </label>
                  <textarea
                    className={theme.seoulTextarea}
                    placeholder="VD: Nhóm có trẻ nhỏ xin xếp 1 bếp không cay, nhờ nhân viên nướng thịt tại bàn..."
                    value={booking.specialRequest}
                    onChange={(e) => booking.setSpecialRequest(e.target.value)}
                  />
                </div>

                {booking.bookingError && (
                  <div style={{ color: '#f87171', fontSize: 13.5, fontWeight: 700 }}>
                    {booking.bookingError}
                  </div>
                )}

                <button
                  type="submit"
                  className={`${theme.hwaroBtn} ${theme.hwaroBtnFire}`}
                  style={{ height: 46 }}
                >
                  Xác Nhận Giữ Bàn Tại Hwaro Seoul
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

/* ============================================================================
   PROMOTIONS SECTION (/templates/korean-bbq/promotions)
   ============================================================================ */
export const KoreanBbqPromotionsSection: React.FC = () => {
  useDocumentTheme('Ưu Đãi Lửa Hồng & Hội Viên SSO — Hwaro Seoul', '#111013');
  const cart = useTemplateCart('korean-bbq');
  const navigate = useNavigate();
  const [copied, setCopied] = useState<string | null>(null);
  const [msg, setMsg] = useState('');

  return (
    <section className={theme.sectionCharcoal}>
      <div className={theme.container}>
        <StaggeredEmberReveal>
          <span className={theme.emberEyebrow}>
            <Sparkles size={13} /> Lộc Tiệc Nướng Seoul · Ưu Đãi Nhóm &amp; Hội Viên SSO
          </span>
          <h2 className={theme.seoulHeading}>
            Mã Giảm Giá Bàn Tiệc Nướng &amp; Đặc Quyền Hội Viên Hwaro SSO
          </h2>
        </StaggeredEmberReveal>

        {msg && (
          <div
            style={{
              padding: 14,
              borderRadius: 12,
              border: '1px solid var(--kr-orange)',
              background: 'rgba(249, 115, 22, 0.16)',
              color: '#fed7aa',
              marginBottom: 18,
              fontSize: 14,
            }}
          >
            {msg}
          </div>
        )}

        <div className={theme.threeColSeoul} style={{ marginTop: 24 }}>
          {cart.vouchers.map((v, idx) => (
            <StaggeredEmberReveal key={v.code} index={idx}>
              <article className={theme.basaltCard} style={{ height: '100%', boxSizing: 'border-box' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span
                    style={{
                      background: 'linear-gradient(90deg, #dc2626 0%, #f97316 100%)',
                      color: '#ffffff',
                      padding: '4px 12px',
                      borderRadius: 999,
                      fontSize: 12,
                      fontWeight: 800,
                      letterSpacing: '0.06em',
                    }}
                  >
                    <Ticket size={12} style={{ verticalAlign: 'middle', marginRight: 5 }} />
                    {v.code}
                  </span>
                  <small style={{ color: 'var(--kr-muted)', fontWeight: 700 }}>
                    Đơn từ {formatEur(v.minOrderAmount)}
                  </small>
                </div>

                <h3 style={{ fontFamily: 'var(--kr-heading)', fontSize: 19.5, margin: 0, lineHeight: 1.35 }}>
                  {v.title}
                </h3>
                <p style={{ margin: 0, fontSize: 14, color: 'var(--kr-muted)', lineHeight: 1.6 }}>
                  {v.subtitle}
                </p>

                <div style={{ display: 'flex', gap: 8, marginTop: 'auto', paddingTop: 10 }}>
                  <button
                    type="button"
                    className={theme.hwaroBtn}
                    onClick={() => {
                      navigator.clipboard?.writeText(v.code).catch(() => {});
                      setCopied(v.code);
                      window.setTimeout(() => setCopied(null), 1300);
                    }}
                  >
                    <Copy size={13} /> {copied === v.code ? 'Đã Chép' : 'Chép Mã'}
                  </button>
                  <button
                    type="button"
                    className={`${theme.hwaroBtn} ${theme.hwaroBtnFire}`}
                    onClick={() => {
                      const ok = cart.applyVoucher(v.code);
                      if (ok) {
                        navigate('/templates/korean-bbq/cart');
                      } else {
                        setMsg(
                          `Hãy chọn món lên Vỉ Nướng đạt từ ${formatEur(
                            v.minOrderAmount
                          )} để áp dụng mã ${v.code}.`
                        );
                      }
                    }}
                  >
                    Dùng Ngay
                  </button>
                </div>
              </article>
            </StaggeredEmberReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ============================================================================
   REVIEWS & CONTACT SECTION (/templates/korean-bbq/reviews & /contact)
   ============================================================================ */
export const KoreanBbqReviewsAndContactSection: React.FC<{
  mode?: 'both' | 'reviews' | 'contact';
}> = ({ mode = 'both' }) => {
  const { user } = useSharedAuth();
  const engagement = useTemplateEngagement('korean-bbq');

  const [revName, setRevName] = useState(user?.fullName ?? '');
  const [revRole, setRevRole] = useState('Tiệc nướng cuối tuần cùng nhóm bạn');
  const [revRating, setRevRating] = useState(5);
  const [revText, setRevText] = useState('');

  const [cName, setCName] = useState(user?.fullName ?? '');
  const [cInfo, setCInfo] = useState(user?.email ?? '');
  const [cTopic, setCTopic] = useState('Đặt Tiệc Liên Hoan Công Ty (Hoesik) Tại Phòng VIP');
  const [cMsg, setCMsg] = useState('');

  return (
    <>
      {(mode === 'both' || mode === 'reviews') && (
        <section className={theme.sectionBasalt}>
          <div className={theme.container}>
            <StaggeredEmberReveal>
              <span className={theme.emberEyebrow}>
                Cộng Đồng Yêu Ẩm Thực Hàn · Đánh Giá {engagement.averageRating} / 5.0 ★
              </span>
              <h2 className={theme.seoulHeading}>
                Tiếng Xèo Xèo Ấm Áp &amp; Cảm Nhận Từ Thực Khách Hwaro Seoul
              </h2>
            </StaggeredEmberReveal>

            <div className={theme.twoColSeoul} style={{ marginTop: 26 }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {engagement.reviews.map((rv) => (
                  <blockquote key={rv.id} className={theme.basaltCard} style={{ margin: 0 }}>
                    <div style={{ color: '#f97316' }}>
                      {Array.from({ length: rv.rating }).map((_, idx) => (
                        <Star key={idx} size={14} fill="#f97316" style={{ marginRight: 3 }} />
                      ))}
                    </div>
                    <p style={{ fontSize: 16, lineHeight: 1.68, margin: 0 }}>“{rv.comment}”</p>
                    <footer style={{ fontSize: 13, color: 'var(--kr-muted)' }}>
                      <strong style={{ color: '#fdba74' }}>{rv.authorName}</strong> ·{' '}
                      {rv.occasionOrRole} ({rv.createdAt})
                    </footer>
                  </blockquote>
                ))}
              </div>

              <div className={theme.basaltCard}>
                <h3 style={{ fontFamily: 'var(--kr-heading)', fontSize: 21, margin: 0 }}>
                  Gửi Đánh Giá Bữa Nướng Hôm Nay
                </h3>
                <input
                  className={theme.seoulInput}
                  placeholder="Tên của bạn *"
                  value={revName}
                  onChange={(e) => setRevName(e.target.value)}
                />
                <div className={theme.fieldTwoCol}>
                  <input
                    className={theme.seoulInput}
                    placeholder="Dịp dùng bữa / Món yêu thích"
                    value={revRole}
                    onChange={(e) => setRevRole(e.target.value)}
                  />
                  <select
                    className={theme.seoulSelect}
                    value={revRating}
                    onChange={(e) => setRevRating(Number(e.target.value))}
                  >
                    {[5, 4, 3, 2, 1].map((n) => (
                      <option key={n} value={n}>
                        {n} Sao Chuẩn Hàn
                      </option>
                    ))}
                  </select>
                </div>
                <textarea
                  className={theme.seoulTextarea}
                  placeholder="Chia sẻ về chất lượng thịt nướng than trắng, 8 khay Banchan hay nhân viên nướng tại bàn..."
                  value={revText}
                  onChange={(e) => setRevText(e.target.value)}
                />
                {engagement.reviewError && (
                  <div style={{ color: '#f87171', fontSize: 13.5 }}>{engagement.reviewError}</div>
                )}
                <button
                  type="button"
                  className={`${theme.hwaroBtn} ${theme.hwaroBtnFire}`}
                  onClick={() => {
                    const ok = engagement.addReview({
                      authorName: revName,
                      occasionOrRole: revRole,
                      rating: revRating,
                      comment: revText,
                    });
                    if (ok) setRevText('');
                  }}
                >
                  Đăng Cảm Nhận Lên Bảng Hwaro
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {(mode === 'both' || mode === 'contact') && (
        <section className={theme.sectionCharcoal} style={{ borderBottom: 'none' }}>
          <div className={theme.container}>
            <div className={theme.twoColSeoul}>
              <div>
                <span className={theme.emberEyebrow}>Góc Phố Seoul Giữa Quận 3 · Gần Hồ Con Rùa</span>
                <h2 className={theme.seoulHeading}>
                  Không Gian Nướng Đá Đen Hiện Đại Trên Đường Phạm Ngọc Thạch
                </h2>
                <p className={theme.seoulLead} style={{ marginBottom: 20 }}>
                  Bãi giữ xe rộng rãi ngay mặt tiền, sẵn sàng đón tiếp các buổi tiệc sinh nhật, liên
                  hoan công ty Hoesik từ 10 đến 45 khách với thực đơn trọn gói linh hoạt.
                </p>

                <div className={theme.basaltCard}>
                  <div>
                    <MapPin size={15} color="#fb923c" style={{ verticalAlign: 'middle', marginRight: 8 }} />
                    34 Phạm Ngọc Thạch, Quận 3, TP. Hồ Chí Minh
                  </div>
                  <div>
                    <Phone size={15} color="#fb923c" style={{ verticalAlign: 'middle', marginRight: 8 }} />
                    Hotline đặt bàn &amp; tiệc nhóm: 028 3827 3434
                  </div>
                  <div>
                    <Clock size={15} color="#fb923c" style={{ verticalAlign: 'middle', marginRight: 8 }} />
                    Mở cửa xuyên suốt · 11:00 – 23:30
                  </div>
                </div>
              </div>

              <div className={theme.basaltCard}>
                <h3 style={{ fontFamily: 'var(--kr-heading)', fontSize: 21, margin: 0 }}>
                  Liên Hệ Đặt Tiệc Nhóm Hoesik &amp; Sự Kiện
                </h3>
                {engagement.lastSubmittedContact ? (
                  <div>
                    <p style={{ color: 'var(--kr-sesame)', lineHeight: 1.7 }}>
                      Kamsahamnida! Yêu cầu mã{' '}
                      <strong style={{ color: '#fb923c' }}>
                        {engagement.lastSubmittedContact.inquiryId}
                      </strong>{' '}
                      đã được ghi nhận. Quản lý sảnh Hwaro sẽ gọi lại tới{' '}
                      <strong>{engagement.lastSubmittedContact.emailOrPhone}</strong> ngay.
                    </p>
                    <button
                      type="button"
                      className={theme.hwaroBtn}
                      onClick={engagement.resetContactSuccess}
                    >
                      Gửi Yêu Cầu Khác
                    </button>
                  </div>
                ) : (
                  <>
                    <input
                      className={theme.seoulInput}
                      placeholder="Họ và tên người liên hệ *"
                      value={cName}
                      onChange={(e) => setCName(e.target.value)}
                    />
                    <input
                      className={theme.seoulInput}
                      placeholder="Email hoặc Số điện thoại *"
                      value={cInfo}
                      onChange={(e) => setCInfo(e.target.value)}
                    />
                    <select
                      className={theme.seoulSelect}
                      value={cTopic}
                      onChange={(e) => setCTopic(e.target.value)}
                    >
                      <option>Đặt Tiệc Liên Hoan Công Ty (Hoesik) Tại Phòng VIP</option>
                      <option>Đặt Set Thịt Nướng Đóng Khay Kèm Bếp Nướng Tại Gia</option>
                      <option>Tư Vấn Thực Đơn Sinh Nhật Nhóm Đông</option>
                    </select>
                    <textarea
                      className={theme.seoulTextarea}
                      placeholder="Số lượng khách, ngày giờ dự kiến và ngân sách mong muốn (tối thiểu 10 ký tự) *"
                      value={cMsg}
                      onChange={(e) => setCMsg(e.target.value)}
                    />
                    {engagement.contactError && (
                      <div style={{ color: '#f87171', fontSize: 13.5 }}>{engagement.contactError}</div>
                    )}
                    <button
                      type="button"
                      className={`${theme.hwaroBtn} ${theme.hwaroBtnFire}`}
                      onClick={() =>
                        engagement.sendContact({
                          name: cName,
                          emailOrPhone: cInfo,
                          topic: cTopic,
                          message: cMsg,
                        })
                      }
                    >
                      <Send size={14} /> Gửi Tới Quản Lý Hwaro Seoul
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
   1. FLAGSHIP HOMEPAGE (/templates/korean-bbq)
   ============================================================================ */
export const KoreanBbqHomeView: React.FC = () => {
  useDocumentTheme('Hwaro Seoul (화로 서울) — Nướng Than Trắng Hàn Quốc & 8 Khay Banchan', '#111013');

  return (
    <div>
      {/* 1. SEOUL EMBER HERO WITH INTERACTIVE CAROUSEL & 8-BANCHAN ORBIT */}
      <section className={theme.hwaroHero}>
        <div className={`${theme.container} ${theme.heroCarouselGrid}`}>
          <div>
            <StaggeredEmberReveal index={0}>
              <span className={theme.emberEyebrow}>
                <Flame size={13} /> 화로 서울 · Nướng Than Trắng Binchotan Hút Khói Âm
              </span>
              <h1 className={theme.heroTitle}>
                Thịt Bò Vân Tuyết Xèo Xèo Trên{' '}
                <span className={theme.heroEmberHighlight}>Lửa Hồng Đỏ Cam</span> &amp; Tám Khay
                Banchan Hào Phóng
              </h1>
              <p className={theme.seoulLead}>
                Tái hiện trọn vẹn không khí ấm nóng của những quán nướng thượng hạng khu Hannam-dong
                (Seoul): Grill Master nướng thịt chuẩn từng giây ngay tại bàn cùng 8 món ăn kèm lên
                men thủ công được châm thêm miễn phí suốt bữa.
              </p>
            </StaggeredEmberReveal>

            <StaggeredEmberReveal index={1}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 24 }}>
                <Link
                  to="/templates/korean-bbq/menu"
                  className={`${theme.hwaroBtn} ${theme.hwaroBtnFire}`}
                  style={{ height: 46, padding: '0 22px' }}
                >
                  Mở Thực Đơn Thịt Nướng <ArrowRight size={15} />
                </Link>
                <button
                  type="button"
                  className={theme.hwaroBtn}
                  style={{ height: 46, padding: '0 20px' }}
                  onClick={() => scrollToSection('bo-ghep-set-nhom')}
                >
                  Chọn Set Nướng Theo Nhóm
                </button>
              </div>

              <div className={theme.banchanOrbitBox}>
                <strong style={{ fontSize: 13, color: '#fb923c', display: 'block' }}>
                  ✦ MIỄN PHÍ 8 KHAY BANCHAN LÊN MEN THỦ CÔNG CHÂM THÊM KHÔNG GIỚI HẠN:
                </strong>
                <div className={theme.banchanChipGrid}>
                  {KOREAN_BANCHAN_8_LIST.map((b) => (
                    <span key={b} className={theme.banchanChip}>
                      {b}
                    </span>
                  ))}
                </div>
              </div>
            </StaggeredEmberReveal>
          </div>

          {/* Interactive 4-Slide Charcoal Grill Carousel */}
          <StaggeredEmberReveal index={2}>
            <HwaroGrillCarousel slides={HWARO_CAROUSEL_SLIDES} />
          </StaggeredEmberReveal>
        </div>
      </section>

      {/* 2. PARTY-SIZE BBQ SET MATRIX */}
      <KoreanPartyMatrixSection />

      {/* 3. INTERACTIVE MENU CARDS & STAGGERED REVEAL MENU */}
      <KoreanBbqMenuSection />

      {/* 4. SMOKELESS TABLE BOOKING */}
      <KoreanBbqBookingSection />

      {/* 5. PROMOTIONS */}
      <KoreanBbqPromotionsSection />

      {/* 6. REVIEWS & CONTACT */}
      <KoreanBbqReviewsAndContactSection mode="both" />
    </div>
  );
};

/* ============================================================================
   2. DISH DETAIL VIEW (/templates/korean-bbq/menu/:dishSlug)
   ============================================================================ */
export const KoreanBbqDishDetailView: React.FC = () => {
  const { dishSlug } = useParams<{ dishSlug: string }>();
  const navigate = useNavigate();
  const cart = useTemplateCart('korean-bbq');

  const dish = dishSlug ? getDishBySlug('korean-bbq', dishSlug) : undefined;
  useDocumentTheme(
    dish ? `${dish.name} — Hwaro Seoul Korean BBQ` : 'Món Nướng — Hwaro Seoul',
    '#111013'
  );

  const [selectedChoices, setSelectedChoices] = useState<Record<string, string>>(() => {
    const map: Record<string, string> = {};
    dish?.optionGroups.forEach((g) => {
      if (g.choices[0]) map[g.id] = g.choices[0].id;
    });
    return map;
  });
  const [withDrink, setWithDrink] = useState(false);
  const [note, setNote] = useState('');
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  if (!dish) {
    return (
      <section className={theme.sectionCharcoal}>
        <div className={theme.container}>
          <div className={theme.basaltCard} style={{ textAlign: 'center', padding: 48 }}>
            <h1 style={{ fontFamily: 'var(--kr-heading)', fontSize: 27 }}>
              Không tìm thấy phần thịt nướng hoặc món Hàn này
            </h1>
            <div>
              <Link
                to="/templates/korean-bbq/menu"
                className={`${theme.hwaroBtn} ${theme.hwaroBtnFire}`}
              >
                Quay Lại Thực Đơn Hwaro Seoul
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const optionsExtra =
    dish.optionGroups.reduce((sum, g) => {
      const choice = g.choices.find((c) => c.id === selectedChoices[g.id]);
      return sum + (choice?.extraPrice ?? 0);
    }, 0) + (withDrink && dish.drinkPairing ? dish.drinkPairing.extraPrice : 0);

  const unitPrice = dish.price + optionsExtra;

  const handleAddConfigured = () => {
    const labels = dish.optionGroups
      .map((g) => g.choices.find((c) => c.id === selectedChoices[g.id])?.label)
      .filter(Boolean) as string[];
    if (withDrink && dish.drinkPairing) {
      labels.push(`Kèm đồ uống: ${dish.drinkPairing.name}`);
    }
    const ok = cart.addConfiguredItem({
      dishId: dish.id,
      slug: dish.slug,
      name: dish.name,
      image: dish.images[0] ?? '',
      basePrice: dish.price,
      quantity: qty,
      optionsExtra,
      selectedOptionsLabel: labels.length > 0 ? labels.join(' · ') : 'Kèm 8 khay Banchan & lá cuốn Ssam',
      kitchenNote: note,
    });
    if (ok) {
      setAdded(true);
      window.setTimeout(() => setAdded(false), 1400);
    }
  };

  return (
    <section className={theme.sectionCharcoal}>
      <div className={theme.container}>
        <Link
          to="/templates/korean-bbq/menu"
          className={theme.hwaroBtn}
          style={{ marginBottom: 22 }}
        >
          <ArrowLeft size={14} /> Quay Lại Thực Đơn Nướng
        </Link>

        <div className={theme.twoColSeoul}>
          <div>
            <DishZoomLens
              src={dish.images[0]}
              alt={dish.name}
              zoom={1.9}
              className={theme.basaltCard}
            />
          </div>

          <div className={theme.basaltCard}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {(dish.dietaryTags ?? []).map((t) => (
                <span key={t} className={theme.banchanChip}>
                  {t}
                </span>
              ))}
              <span className={theme.banchanChip}>Chuẩn bị {dish.prepMinutes} phút</span>
            </div>

            <h1 style={{ fontFamily: 'var(--kr-heading)', fontSize: 28, margin: 0, lineHeight: 1.25 }}>
              {dish.name}
            </h1>
            {dish.subtitle && (
              <p style={{ margin: 0, color: '#fb923c', fontWeight: 700, fontSize: 14 }}>
                {dish.subtitle}
              </p>
            )}
            <p style={{ margin: 0, color: 'var(--kr-muted)', lineHeight: 1.72 }}>
              {dish.storyDesc ?? dish.shortDesc}
            </p>

            <div style={{ background: '#151318', border: '1px solid var(--kr-border)', borderRadius: 12, padding: 14 }}>
              <strong style={{ fontSize: 13, display: 'block', marginBottom: 6, color: '#fdba74' }}>
                Thành phần &amp; Món ăn kèm trên bàn nướng:
              </strong>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13.5, color: 'var(--kr-sesame)' }}>
                {dish.ingredients.map((ing) => (
                  <li key={ing}>{ing}</li>
                ))}
              </ul>
              {dish.allergens.length > 0 && (
                <div style={{ marginTop: 8, fontSize: 12, color: 'var(--kr-muted)' }}>
                  Lưu ý dị ứng: {dish.allergens.join(', ')}
                </div>
              )}
            </div>

            {dish.optionGroups.map((group) => (
              <div key={group.id}>
                <span className={theme.fieldLabel}>{group.title}</span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                  {group.choices.map((ch) => (
                    <label
                      key={ch.id}
                      style={{
                        padding: '10px 13px',
                        borderRadius: 12,
                        border:
                          selectedChoices[group.id] === ch.id
                            ? '1.5px solid var(--kr-orange)'
                            : '1px solid var(--kr-border)',
                        background:
                          selectedChoices[group.id] === ch.id
                            ? 'rgba(249, 115, 22, 0.2)'
                            : '#151318',
                        cursor: 'pointer',
                        fontSize: 13.5,
                      }}
                    >
                      <input
                        type="radio"
                        name={group.id}
                        checked={selectedChoices[group.id] === ch.id}
                        onChange={() =>
                          setSelectedChoices((prev) => ({ ...prev, [group.id]: ch.id }))
                        }
                        style={{ marginRight: 8 }}
                      />
                      <strong>{ch.label}</strong>
                      {ch.extraPrice > 0 ? ` (+${formatEur(ch.extraPrice)})` : ''}
                    </label>
                  ))}
                </div>
              </div>
            ))}

            {dish.drinkPairing && (
              <label
                style={{
                  padding: 13,
                  borderRadius: 12,
                  background: 'rgba(220, 38, 38, 0.16)',
                  border: '1px solid var(--kr-border-strong)',
                  cursor: 'pointer',
                }}
              >
                <input
                  type="checkbox"
                  checked={withDrink}
                  onChange={(e) => setWithDrink(e.target.checked)}
                  style={{ marginRight: 8 }}
                />
                <strong>
                  Thưởng kèm đồ uống Hàn Quốc: {dish.drinkPairing.name} (+
                  {formatEur(dish.drinkPairing.extraPrice)})
                </strong>
                <div style={{ fontSize: 12.5, color: 'var(--kr-muted)', marginTop: 4 }}>
                  {dish.drinkPairing.note}
                </div>
              </label>
            )}

            <div>
              <label className={theme.fieldLabel}>Ghi chú riêng cho Grill Master</label>
              <input
                className={theme.seoulInput}
                placeholder="VD: Nướng chín kỹ hơn cho bé, thêm nhiều lá mè & tỏi nướng..."
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingTop: 12,
                borderTop: '1px solid var(--kr-border)',
              }}
            >
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                <button
                  type="button"
                  className={theme.hwaroBtn}
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                >
                  −
                </button>
                <strong style={{ fontSize: 18 }}>{qty}</strong>
                <button
                  type="button"
                  className={theme.hwaroBtn}
                  onClick={() => setQty((q) => q + 1)}
                >
                  +
                </button>
              </div>
              <strong className={theme.priceEmber} style={{ fontSize: 27 }}>
                {formatEur(unitPrice * qty)}
              </strong>
            </div>

            <div className={theme.fieldTwoCol}>
              <button
                type="button"
                className={theme.hwaroBtn}
                onClick={handleAddConfigured}
              >
                {added ? '✓ Đã Đưa Lên Vỉ' : '+ Đưa Lên Vỉ Nướng'}
              </button>
              <button
                type="button"
                className={`${theme.hwaroBtn} ${theme.hwaroBtnFire}`}
                onClick={() => {
                  handleAddConfigured();
                  navigate('/templates/korean-bbq/cart');
                }}
              >
                Đặt Bàn Tiệc Ngay →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ============================================================================
   3. GRILL CART & CHECKOUT (/templates/korean-bbq/cart & /checkout)
   ============================================================================ */
export const KoreanBbqCartCheckoutView: React.FC = () => {
  useDocumentTheme('Vỉ Nướng Đã Chọn & Thanh Toán — Hwaro Seoul', '#111013');
  const { user } = useSharedAuth();
  const cart = useTemplateCart('korean-bbq');

  const [fulfillment, setFulfillment] = useState<FulfillmentType>('dine_in_table');
  const [cName, setCName] = useState(user?.fullName ?? '');
  const [cPhone, setCPhone] = useState(user?.phone ?? '');
  const [cEmail, setCEmail] = useState(user?.email ?? '');
  const [cAddress, setCAddress] = useState(user?.defaultAddress ?? '');
  const [cBookingRef, setCBookingRef] = useState('');
  const [cNote, setCNote] = useState('');

  const pricing = cart.getPricingForFulfillment(fulfillment);

  return (
    <section className={theme.sectionCharcoal}>
      <div className={theme.container}>
        <span className={theme.emberEyebrow}>
          <Flame size={13} /> 화로 주문 · Kèm Đủ 8 Khay Banchan &amp; Tương Ssamjang Nhà Ủ
        </span>
        <h1 className={theme.seoulHeading}>Vỉ Nướng Của Bàn &amp; Xác Nhận Đặt Tiệc</h1>

        {cart.lastCreatedOrder ? (
          <div className={theme.basaltCard} style={{ maxWidth: 660 }}>
            <span className={theme.emberEyebrow}>
              Đã Lên Lửa Than Trắng · Mã Đơn {cart.lastCreatedOrder.orderId}
            </span>
            <h2 style={{ fontFamily: 'var(--kr-heading)', fontSize: 26, margin: 0 }}>
              Kamsahamnida, {cart.lastCreatedOrder.customerName}!
            </h2>
            <p style={{ color: 'var(--kr-sesame)', lineHeight: 1.72, margin: 0 }}>
              Hình thức phục vụ: <strong>{cart.lastCreatedOrder.addressOrPickupInfo}</strong> · Tổng
              thanh toán:{' '}
              <strong style={{ color: '#fb923c' }}>
                {formatEur(cart.lastCreatedOrder.totalAmount)}
              </strong>
              .
            </p>
            <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
              <Link
                to="/templates/korean-bbq/menu"
                className={`${theme.hwaroBtn} ${theme.hwaroBtnFire}`}
              >
                Quay Lại Thực Đơn Nướng
              </Link>
              <Link to="/templates/korean-bbq/account" className={theme.hwaroBtn}>
                Xem Hồ Sơ Hwaro SSO
              </Link>
            </div>
          </div>
        ) : cart.items.length === 0 ? (
          <div className={theme.basaltCard} style={{ textAlign: 'center', padding: 48 }}>
            <p style={{ color: 'var(--kr-muted)', marginBottom: 16 }}>
              Vỉ Nướng của bạn hiện chưa có phần thịt hay món nóng Hàn Quốc nào.
            </p>
            <div>
              <Link
                to="/templates/korean-bbq/menu"
                className={`${theme.hwaroBtn} ${theme.hwaroBtnFire}`}
              >
                Khám Phá Thịt Bò Vân Tuyết &amp; Set Nhóm
              </Link>
            </div>
          </div>
        ) : (
          <div className={theme.twoColSeoul}>
            <div className={theme.basaltCard}>
              <div className={theme.freeBanchanBanner}>
                ✓ Đơn hàng tự động kèm <strong>8 Khay Banchan Lên Men Thủ Công</strong>, rổ lá mè
                Perilla, xà lách tươi, tỏi ớt &amp; tương Ssamjang miễn phí.
              </div>

              {cart.items.map((item) => (
                <div
                  key={item.lineKey}
                  style={{
                    padding: '12px 0',
                    borderBottom: '1px solid var(--kr-border)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: 12,
                  }}
                >
                  <div>
                    <strong style={{ fontFamily: 'var(--kr-heading)', fontSize: 16.5, display: 'block' }}>
                      {item.name}
                    </strong>
                    <span style={{ fontSize: 12.5, color: 'var(--kr-muted)' }}>
                      {item.selectedOptionsLabel}
                    </span>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <strong className={theme.priceEmber} style={{ fontSize: 18 }}>
                      {formatEur((item.basePrice + item.optionsExtra) * item.quantity)}
                    </strong>
                    <div style={{ display: 'inline-flex', gap: 6, marginTop: 6 }}>
                      <button
                        type="button"
                        className={theme.hwaroBtn}
                        style={{ height: 28, padding: '0 9px' }}
                        onClick={() => cart.changeQty(item.lineKey, -1)}
                      >
                        −
                      </button>
                      <span style={{ padding: '3px 4px', fontWeight: 800 }}>{item.quantity}</span>
                      <button
                        type="button"
                        className={theme.hwaroBtn}
                        style={{ height: 28, padding: '0 9px' }}
                        onClick={() => cart.changeQty(item.lineKey, 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              <div style={{ display: 'flex', gap: 8, marginTop: 6 }}>
                <input
                  className={theme.seoulInput}
                  placeholder="Mã ưu đãi (VD: SEOULBBQ15, WELCOME2EUR)"
                  value={cart.voucherCodeInput}
                  onChange={(e) => cart.setVoucherCodeInput(e.target.value)}
                />
                <button
                  type="button"
                  className={theme.hwaroBtn}
                  onClick={() => cart.applyVoucher()}
                >
                  Áp Mã
                </button>
              </div>
              {cart.appliedVoucher && (
                <div style={{ fontSize: 13.5, color: '#fb923c', fontWeight: 800 }}>
                  ✓ Đã áp dụng mã {cart.appliedVoucher.code} (−{formatEur(cart.discountAmount)})
                </div>
              )}
            </div>

            <div className={theme.basaltCard}>
              <h2 style={{ fontFamily: 'var(--kr-heading)', fontSize: 21, margin: 0 }}>
                Hình Thức Thưởng Thức Bàn Nướng
              </h2>

              <select
                className={theme.seoulSelect}
                value={fulfillment}
                onChange={(e) => setFulfillment(e.target.value as FulfillmentType)}
              >
                <option value="dine_in_table">
                  Nướng trực tiếp tại Bàn Hút Khói Âm 34 Phạm Ngọc Thạch (0,00 € phí đóng hộp)
                </option>
                <option value="delivery">
                  Giao Thịt Nướng Sẵn Trên Than Trắng Kèm 8 Hộp Banchan Giữ Nhiệt Tận Nơi
                </option>
                <option value="pickup">
                  Ghé Quầy Hwaro Seoul Nhận Set Nướng Mang Về
                </option>
              </select>

              <div className={theme.fieldTwoCol}>
                <input
                  className={theme.seoulInput}
                  placeholder="Họ và tên *"
                  value={cName}
                  onChange={(e) => setCName(e.target.value)}
                />
                <input
                  className={theme.seoulInput}
                  placeholder="Số điện thoại *"
                  value={cPhone}
                  onChange={(e) => setCPhone(e.target.value)}
                />
              </div>

              <input
                className={theme.seoulInput}
                placeholder="Email nhận hóa đơn (Tùy chọn)"
                value={cEmail}
                onChange={(e) => setCEmail(e.target.value)}
              />

              {fulfillment === 'delivery' && (
                <input
                  className={theme.seoulInput}
                  placeholder="Địa chỉ nhận Set nướng & 8 khay Banchan *"
                  value={cAddress}
                  onChange={(e) => setCAddress(e.target.value)}
                />
              )}

              {fulfillment === 'dine_in_table' && (
                <input
                  className={theme.seoulInput}
                  placeholder="Mã đặt bàn nướng (nếu có)"
                  value={cBookingRef}
                  onChange={(e) => setCBookingRef(e.target.value)}
                />
              )}

              <input
                className={theme.seoulInput}
                placeholder="Ghi chú xin thêm kimchi, lá mè, giảm cay..."
                value={cNote}
                onChange={(e) => setCNote(e.target.value)}
              />

              <div
                style={{
                  borderTop: '1px solid var(--kr-border)',
                  paddingTop: 12,
                  fontSize: 14,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Tạm tính món nướng:</span>
                  <span>{formatEur(pricing.subtotal)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#86efac' }}>
                  <span>8 Khay Banchan &amp; Rau cuốn Ssam:</span>
                  <span>0,00 € (Miễn phí)</span>
                </div>
                {cart.discountAmount > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#fb923c', fontWeight: 800 }}>
                    <span>Ưu đãi Hwaro Seoul:</span>
                    <span>−{formatEur(cart.discountAmount)}</span>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Khay nhôm giữ nhiệt chuyên dụng:</span>
                  <span>{formatEur(pricing.packagingFee)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Phí giao tận nơi:</span>
                  <span>{formatEur(pricing.deliveryFee)}</span>
                </div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontFamily: 'var(--kr-heading)',
                    fontSize: 21,
                    marginTop: 6,
                  }}
                >
                  <strong>Tổng thanh toán:</strong>
                  <strong className={theme.priceEmber}>{formatEur(pricing.totalAmount)}</strong>
                </div>
              </div>

              {cart.cartError && (
                <div style={{ color: '#f87171', fontSize: 13.5 }}>{cart.cartError}</div>
              )}

              <button
                type="button"
                className={`${theme.hwaroBtn} ${theme.hwaroBtnFire}`}
                style={{ height: 46 }}
                onClick={() =>
                  cart.placeOrder({
                    customerName: cName,
                    phone: cPhone,
                    email: cEmail,
                    fulfillmentType: fulfillment,
                    address: cAddress,
                    bookingRef: cBookingRef,
                    paymentMethod: 'Thanh toán Thẻ / QR / Tiền mặt tại bàn nướng',
                    note: cNote,
                  })
                }
              >
                Xác Nhận Đặt Tiệc Nướng ({formatEur(pricing.totalAmount)})
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

/* ============================================================================
   4. SHARED SSO HWARO MEMBER ACCOUNT (/templates/korean-bbq/account)
   ============================================================================ */
export const KoreanBbqAccountView: React.FC = () => {
  useDocumentTheme('Thẻ Hội Viên Hwaro Club SSO — Hwaro Seoul', '#111013');
  const auth = useSharedAuth();
  const cart = useTemplateCart('korean-bbq');
  const booking = useTemplateBooking('korean-bbq');

  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');

  return (
    <section className={theme.sectionBasalt}>
      <div className={theme.container}>
        <span className={theme.emberEyebrow}>
          Hwaro Members · Tài Khoản SSO Dùng Chung 14 Nhà Hàng
        </span>
        <h1 className={theme.seoulHeading}>
          {auth.user
            ? `Annyeonghaseyo, ${auth.user.fullName}!`
            : 'Đăng Nhập Hội Viên Hwaro Seoul'}
        </h1>

        {!auth.user ? (
          <div className={theme.basaltCard} style={{ maxWidth: 520 }}>
            <div style={{ display: 'flex', gap: 10 }}>
              <button
                type="button"
                className={`${theme.hwaroBtn} ${mode === 'login' ? theme.hwaroBtnFire : ''}`}
                onClick={() => {
                  setMode('login');
                  setErr('');
                }}
              >
                Đăng Nhập SSO
              </button>
              <button
                type="button"
                className={`${theme.hwaroBtn} ${mode === 'register' ? theme.hwaroBtnFire : ''}`}
                onClick={() => {
                  setMode('register');
                  setErr('');
                }}
              >
                Đăng Ký Hội Viên
              </button>
            </div>

            {mode === 'register' && (
              <>
                <input
                  className={theme.seoulInput}
                  placeholder="Họ và tên hội viên *"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
                <input
                  className={theme.seoulInput}
                  placeholder="Số điện thoại *"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </>
            )}

            <input
              type="email"
              className={theme.seoulInput}
              placeholder="Địa chỉ Email *"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              className={theme.seoulInput}
              placeholder="Mật khẩu (tối thiểu 6 ký tự) *"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {err && <div style={{ color: '#f87171', fontSize: 13.5 }}>{err}</div>}
            <button
              type="button"
              className={`${theme.hwaroBtn} ${theme.hwaroBtnFire}`}
              onClick={() => {
                const res =
                  mode === 'login'
                    ? auth.login(email, password)
                    : auth.register({ fullName, email, phone, password });
                if (!res.ok) setErr(res.error ?? 'Không thể xác thực tài khoản.');
              }}
            >
              {mode === 'login' ? 'Đăng Nhập Hệ Thống SSO' : 'Khởi Tạo Thẻ Hội Viên Hwaro'}
            </button>
          </div>
        ) : (
          <div className={theme.twoColSeoul}>
            <div className={theme.basaltCard}>
              <span className={theme.emberEyebrow} style={{ marginBottom: 0 }}>
                {auth.user.memberTier}
              </span>
              <h2 style={{ fontFamily: 'var(--kr-heading)', fontSize: 24, margin: 0 }}>
                {auth.user.fullName}
              </h2>
              <p style={{ margin: 0, color: 'var(--kr-muted)' }}>
                {auth.user.email} · {auth.user.phone}
              </p>
              <p style={{ margin: 0, fontSize: 13.5, color: 'var(--kr-sesame)' }}>
                Thẻ SSO của bạn mở khóa mã hội viên{' '}
                <strong style={{ color: '#fb923c' }}>HWAROVIP</strong> giảm ngay 5,00 € cho Set
                Nướng Hoàng Gia tại Hwaro Seoul.
              </p>
              <div>
                <button type="button" className={theme.hwaroBtn} onClick={auth.logout}>
                  Đăng Xuất Phiên SSO
                </button>
              </div>
            </div>

            <div className={theme.basaltCard}>
              <h3 style={{ fontFamily: 'var(--kr-heading)', fontSize: 20, margin: 0 }}>
                Bàn Nướng Đã Đặt ({booking.userBookings.length}) &amp; Đơn Nướng ({cart.userOrders.length})
              </h3>
              {booking.userBookings.map((bk) => (
                <div
                  key={bk.bookingRef}
                  style={{
                    borderTop: '1px solid var(--kr-border)',
                    paddingTop: 10,
                    fontSize: 13.5,
                  }}
                >
                  <strong style={{ color: '#fb923c' }}>{bk.bookingRef}</strong> · {bk.date} lúc{' '}
                  {bk.timeSlot} ({bk.guests} khách — {bk.seatingZoneName})
                </div>
              ))}
              {cart.userOrders.map((ord) => (
                <div
                  key={ord.orderId}
                  style={{
                    borderTop: '1px solid var(--kr-border)',
                    paddingTop: 10,
                    fontSize: 13.5,
                  }}
                >
                  <strong style={{ color: '#fb923c' }}>{ord.orderId}</strong> ·{' '}
                  {formatEur(ord.totalAmount)} ({ord.addressOrPickupInfo})
                </div>
              ))}
              {booking.userBookings.length === 0 && cart.userOrders.length === 0 && (
                <p style={{ margin: 0, fontSize: 13.5, color: 'var(--kr-muted)' }}>
                  Chưa có lịch đặt bàn nướng hoặc đơn món nào tại Hwaro Seoul cho tài khoản này.
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
