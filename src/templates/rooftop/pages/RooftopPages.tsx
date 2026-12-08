import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Compass,
  Copy,
  MapPin,
  Phone,
  Search,
  Send,
  Sparkles,
  Star,
  Sunset,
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
import { getDishBySlug } from '../../../shared/services';
import { formatEur } from '../../../shared/utils/currency';
import { ROOFTOP_SCROLL_STORY_CHAPTERS } from '../data/rooftopCatalog';
import theme from '../design/RooftopTheme.module.css';
import {
  HorizonMobileSafeParallax,
  HorizonStoryReveal,
  RooftopDishPhoto,
} from '../motion/RooftopMotion';

type SkyFilterMood = 'all' | 'sunset-tapas' | 'zero-proof';

/* ============================================================================
   VERTICAL GOLDEN-HOUR-TO-STARLIGHT SCROLL STORYTELLING TIMELINE
   ============================================================================ */
const HorizonScrollStorytellingSection: React.FC = () => {
  return (
    <section id="cau-chuyen-hoang-hon" className={theme.sectionTwilight}>
      <div className={theme.container}>
        <HorizonStoryReveal>
          <span className={theme.sunsetEyebrow}>
            <Sunset size={13} /> Scroll Storytelling · Hành Trình Từ 16:45 Nắng Cam Đến 22:00 Đêm Xanh
          </span>
          <h2 className={theme.skyHeading}>
            Bốn Khoảnh Khắc Chuyển Sắc Bầu Trời Trên Đỉnh Tầng 58
          </h2>
          <p className={theme.skyLead}>
            Cuộn dọc theo trục thời gian để theo dõi sự biến chuyển của đường chân trời Sài Gòn từ
            ráng chiều cam ấm rực rỡ sang màn đêm xanh navy sâu lắng cùng từng món Tapas và Cocktail
            đồng điệu.
          </p>
        </HorizonStoryReveal>

        <div className={theme.storyTimelineRail}>
          {ROOFTOP_SCROLL_STORY_CHAPTERS.map((step, idx) => (
            <HorizonStoryReveal key={step.id} delayMs={idx * 70}>
              <article className={theme.storyChapterCard}>
                <span className={theme.storyDotNode} aria-hidden="true" />
                <div>
                  <span
                    style={{
                      fontFamily: 'var(--rft-mono)',
                      fontSize: 11.5,
                      fontWeight: 700,
                      color: '#fdba74',
                      display: 'block',
                      marginBottom: 4,
                    }}
                  >
                    {step.timeMarker} · {step.altitudeNote}
                  </span>
                  <strong
                    style={{
                      fontSize: 12.5,
                      letterSpacing: '0.08em',
                      color: '#fb923c',
                      display: 'block',
                      marginBottom: 8,
                    }}
                  >
                    {step.skyPhase}
                  </strong>
                  <h3 style={{ fontFamily: 'var(--rft-display)', fontSize: 23, margin: '0 0 10px', lineHeight: 1.28 }}>
                    {step.headline}
                  </h3>
                  <p style={{ margin: '0 0 18px', fontSize: 15.5, color: 'var(--rft-sky-body)', lineHeight: 1.72 }}>
                    {step.narrative}
                  </p>
                  <Link
                    to={`/templates/rooftop/menu/${step.featuredDishSlug}`}
                    className={`${theme.rooftopBtn} ${theme.rooftopBtnSunset}`}
                  >
                    {step.featuredLabel} <ArrowRight size={14} />
                  </Link>
                </div>

                <RooftopDishPhoto
                  src={step.image}
                  alt={step.headline}
                  badgeText={step.timeMarker}
                />
              </article>
            </HorizonStoryReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ============================================================================
   SKYLINE MIXOLOGY & TAPAS MENU SECTION
   ============================================================================ */
export const RooftopMenuSection: React.FC<{ standalone?: boolean }> = ({ standalone = false }) => {
  useDocumentTheme(
    standalone
      ? 'Thực Đơn Tapas Địa Trung Hải & Cocktail Hoàng Hôn — Cielo 58 Skylounge'
      : 'Cielo 58 Skylounge — Rooftop Experience (238m)',
    '#071124'
  );
  const menu = useTemplateMenu('rooftop');
  const cart = useTemplateCart('rooftop');
  const [moodFilter, setMoodFilter] = useState<SkyFilterMood>('all');
  const [addedId, setAddedId] = useState<string | null>(null);

  const displayedDishes = useMemo(() => {
    return menu.dishes.filter((dish) => {
      if (moodFilter === 'sunset-tapas') {
        return dish.category === 'iberian-tapas' || dish.category === 'skyline-grill';
      }
      if (moodFilter === 'zero-proof') {
        return dish.category === 'zero-proof-sweets';
      }
      return true;
    });
  }, [menu.dishes, moodFilter]);

  const handleQuickAdd = (dish: (typeof menu.dishes)[number]) => {
    const ok = cart.quickAddDish(dish, 1);
    if (ok) {
      setAddedId(dish.id);
      window.setTimeout(() => setAddedId((prev) => (prev === dish.id ? null : prev)), 1300);
    }
  };

  return (
    <section id="thuc-don-tang-58" className={theme.sectionNavy}>
      <div className={theme.container}>
        <HorizonStoryReveal>
          <span className={theme.sunsetEyebrow}>
            <Compass size={13} /> 58F Open-Deck Gastronomy · Iberian Tapas &amp; Craft Mixology
          </span>
          <h2 className={theme.skyHeading}>
            {standalone
              ? 'Toàn Bộ Thực Đơn Cocktail Hoàng Hôn, Khay Tapas Chia Sẻ & Món Nướng Tầng Mây'
              : 'Tuyển Tập Mỹ Vị Tapas & Cocktail Cho Buổi Chiều Hoàng Hôn Trên Cao'}
          </h2>
          <p className={theme.skyLead}>
            Lọc dễ dàng giữa đồ uống có cồn ghi rõ nồng độ ABV%, khay Tapas chia sẻ cùng nhóm bạn
            hoặc dòng Mocktail 0% ABV thanh mát.
          </p>
        </HorizonStoryReveal>

        <div className={theme.skyToolbar}>
          <div className={theme.catSkyPills} role="tablist" aria-label="Nhóm thực đơn tầng thượng 58">
            <button
              type="button"
              className={`${theme.catSkyBtn} ${menu.category === 'all' ? theme.catSkyBtnActive : ''}`}
              onClick={() => {
                setMoodFilter('all');
                menu.setCategory('all');
              }}
            >
              Tất Cả Thực Đơn
            </button>
            {menu.categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`${theme.catSkyBtn} ${
                  menu.category === cat.id ? theme.catSkyBtnActive : ''
                }`}
                onClick={() => {
                  setMoodFilter('all');
                  menu.setCategory(cat.id);
                }}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div style={{ position: 'relative', minWidth: 250 }}>
            <Search
              size={15}
              color="#fdba74"
              style={{ position: 'absolute', left: 12, top: 14 }}
            />
            <input
              className={theme.skyInput}
              style={{ paddingLeft: 36, height: 42 }}
              placeholder="Tìm Spritz, Ibérico, bạch tuộc, 0% ABV..."
              value={menu.search}
              onChange={(e) => menu.setSearch(e.target.value)}
              aria-label="Tìm kiếm món Tapas hoặc Cocktail"
            />
          </div>
        </div>

        {/* Quick Mood Chips */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 22, alignItems: 'center' }}>
          <span style={{ fontSize: 13, color: 'var(--rft-sky-muted)', fontWeight: 700 }}>
            Gợi ý nhanh:
          </span>
          {(
            [
              { id: 'all', label: 'Mọi khung giờ (16:30 – 01:30)' },
              { id: 'sunset-tapas', label: 'Món Ăn Tapas & Nướng Sẻ Chia' },
              { id: 'zero-proof', label: 'Không Cồn 0.0% ABV & Tráng Miệng Đêm' },
            ] as const
          ).map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMoodFilter(m.id)}
              style={{
                padding: '5px 12px',
                borderRadius: 999,
                border: '1px solid var(--rft-border)',
                background: moodFilter === m.id ? 'rgba(234, 88, 12, 0.28)' : 'transparent',
                color: moodFilter === m.id ? '#fdba74' : 'var(--rft-sky-body)',
                fontSize: 12.5,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              {m.label}
            </button>
          ))}
        </div>

        {displayedDishes.length === 0 ? (
          <div className={theme.navyCard} style={{ textAlign: 'center', padding: 46 }}>
            <p style={{ color: 'var(--rft-sky-body)', marginBottom: 14 }}>
              Không tìm thấy món ăn hoặc thức uống phù hợp với bộ lọc hiện tại.
            </p>
            <div>
              <button
                type="button"
                className={`${theme.rooftopBtn} ${theme.rooftopBtnSunset}`}
                onClick={() => {
                  setMoodFilter('all');
                  menu.resetFilters();
                }}
              >
                Xem Toàn Bộ Thực Đơn Tầng 58
              </button>
            </div>
          </div>
        ) : (
          <div className={theme.skyMenuGrid}>
            {displayedDishes.map((dish, idx) => (
              <HorizonStoryReveal key={dish.id} delayMs={(idx % 3) * 65}>
                <article className={theme.navyCard} style={{ height: '100%', boxSizing: 'border-box' }}>
                  <Link
                    to={`/templates/rooftop/menu/${dish.slug}`}
                    style={{ textDecoration: 'none' }}
                  >
                    <RooftopDishPhoto
                      src={dish.images[0]}
                      alt={dish.name}
                      badgeText={dish.badge}
                    />
                  </Link>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {(dish.dietaryTags ?? []).map((tag) => (
                      <span key={tag} className={theme.sunsetTagChip}>
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h3 style={{ fontFamily: 'var(--rft-display)', fontSize: 18.5, margin: 0, lineHeight: 1.32 }}>
                    <Link
                      to={`/templates/rooftop/menu/${dish.slug}`}
                      style={{ color: 'var(--rft-ivory)', textDecoration: 'none' }}
                    >
                      {dish.name}
                    </Link>
                  </h3>

                  <p style={{ margin: 0, fontSize: 14.5, color: 'var(--rft-sky-body)', lineHeight: 1.66 }}>
                    {dish.shortDesc}
                  </p>

                  <div
                    style={{
                      marginTop: 'auto',
                      paddingTop: 12,
                      borderTop: '1px solid var(--rft-border)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 8,
                    }}
                  >
                    <span className={theme.priceSunset}>{formatEur(dish.price)}</span>
                    <div style={{ display: 'flex', gap: 7 }}>
                      <Link
                        to={`/templates/rooftop/menu/${dish.slug}`}
                        className={theme.rooftopBtn}
                        style={{ height: 36, padding: '0 12px', fontSize: 12.5 }}
                      >
                        Chi Tiết
                      </Link>
                      <button
                        type="button"
                        className={`${theme.rooftopBtn} ${theme.rooftopBtnSunset}`}
                        style={{ height: 36, padding: '0 13px', fontSize: 12.5 }}
                        onClick={() => handleQuickAdd(dish)}
                      >
                        {addedId === dish.id ? '✓ Đã Chọn' : '+ Bàn 58F'}
                      </button>
                    </div>
                  </div>
                </article>
              </HorizonStoryReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

/* ============================================================================
   WEST SUNSET EDGE & SKY-POD SOFA BOOKING (/templates/rooftop/booking)
   ============================================================================ */
export const RooftopBookingSection: React.FC = () => {
  useDocumentTheme('Đặt Bàn Lan Can Hoàng Hôn & Sofa Sky-Pod — Cielo 58', '#071124');
  const booking = useTemplateBooking('rooftop');

  return (
    <section id="dat-sofa-skypod" className={theme.sectionTwilight}>
      <div className={theme.container}>
        <HorizonStoryReveal>
          <span className={theme.sunsetEyebrow}>
            <Sunset size={13} /> Đặt Chỗ Đón Hoàng Hôn 17:30 · Sofa Vòm Sky-Pod 360°
          </span>
          <h2 className={theme.skyHeading}>
            Giữ Chỗ Lan Can Kính Hướng Tây, Sofa Vòm Ngoài Trời Hoặc Quầy Bar Mái Kính
          </h2>
        </HorizonStoryReveal>

        <div className={theme.twoColSky} style={{ marginTop: 26 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {booking.zones.map((zone) => {
              const selected = zone.id === booking.seatingZoneId;
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => booking.selectZone(zone.id)}
                  className={theme.navyCard}
                  style={{
                    textAlign: 'left',
                    cursor: 'pointer',
                    color: 'var(--rft-ivory)',
                    borderColor: selected ? 'var(--rft-sunset-amber)' : undefined,
                    boxShadow: selected ? '0 0 0 2px var(--rft-sunset-warm)' : undefined,
                  }}
                >
                  <div style={{ display: 'grid', gridTemplateColumns: '132px 1fr', gap: 14, alignItems: 'center' }}>
                    <img
                      src={zone.image}
                      alt={zone.name}
                      style={{ width: 132, aspectRatio: '4 / 3', objectFit: 'cover', borderRadius: 10 }}
                    />
                    <div>
                      <strong style={{ fontFamily: 'var(--rft-display)', fontSize: 17, display: 'block' }}>
                        {zone.name}
                      </strong>
                      <span style={{ fontFamily: 'var(--rft-mono)', fontSize: 11.5, color: '#fdba74' }}>
                        {zone.capacityLabel}
                      </span>
                      <p style={{ margin: '6px 0 0', fontSize: 13.8, color: 'var(--rft-sky-body)', lineHeight: 1.55 }}>
                        {zone.description}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className={theme.navyCard}>
            {booking.confirmedBooking ? (
              <div>
                <span className={theme.sunsetEyebrow}>
                  <CheckCircle2 size={13} /> Đã Cấp Thẻ Lên Tháp · Mã {booking.confirmedBooking.bookingRef}
                </span>
                <h3 style={{ fontFamily: 'var(--rft-display)', fontSize: 24, margin: '0 0 10px' }}>
                  Hẹn Gặp {booking.confirmedBooking.guestName} Trên Tầng 58 Cielo!
                </h3>
                <p style={{ color: 'var(--rft-sky-body)', lineHeight: 1.7 }}>
                  Vị trí: <strong>{booking.confirmedBooking.seatingZoneName}</strong> · Ngày{' '}
                  <strong>{booking.confirmedBooking.date}</strong> lúc{' '}
                  <strong>{booking.confirmedBooking.timeSlot}</strong> ({booking.confirmedBooking.guests} khách).
                </p>
                <button
                  type="button"
                  className={`${theme.rooftopBtn} ${theme.rooftopBtnSunset}`}
                  onClick={booking.resetConfirmedBooking}
                >
                  Đặt Thêm Khung Giờ Khác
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
                <h3 style={{ fontFamily: 'var(--rft-display)', fontSize: 21, margin: 0 }}>
                  Thẻ Đặt Bàn Đón Hoàng Hôn &amp; Đêm Sao 58F
                </h3>

                <div className={theme.fieldTwoCol}>
                  <div>
                    <label className={theme.fieldLabel}>Họ và tên quý khách *</label>
                    <input
                      className={theme.skyInput}
                      placeholder="VD: Nguyễn Thảo Vy"
                      value={booking.guestName}
                      onChange={(e) => booking.setGuestName(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={theme.fieldLabel}>Số điện thoại *</label>
                    <input
                      className={theme.skyInput}
                      placeholder="0909 585 858"
                      value={booking.phone}
                      onChange={(e) => booking.setPhone(e.target.value)}
                    />
                  </div>
                </div>

                <div className={theme.fieldTwoCol}>
                  <div>
                    <label className={theme.fieldLabel}>Ngày lên tầng thượng *</label>
                    <input
                      type="date"
                      className={theme.skyInput}
                      value={booking.date}
                      onChange={(e) => booking.setDate(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={theme.fieldLabel}>Khung giờ (17:30 đẹp nhất cho hoàng hôn) *</label>
                    <select
                      className={theme.skySelect}
                      value={booking.timeSlot}
                      onChange={(e) => booking.setTimeSlot(e.target.value)}
                    >
                      {booking.timeSlots.map((slot) => (
                        <option key={slot.time} value={slot.time} disabled={slot.isFull}>
                          {slot.time} ({slot.isFull ? 'Hết chỗ' : `Còn ${slot.remainingTables} bàn`})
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
                      min={booking.activeZone?.minGuests ?? 1}
                      max={booking.activeZone?.maxGuests ?? 10}
                      className={theme.skyInput}
                      value={booking.guests}
                      onChange={(e) => booking.setGuests(Number(e.target.value))}
                    />
                  </div>
                  <div>
                    <label className={theme.fieldLabel}>Dịp trải nghiệm</label>
                    <select
                      className={theme.skySelect}
                      value={booking.occasion}
                      onChange={(e) => booking.setOccasion(e.target.value)}
                    >
                      <option>Ngắm hoàng hôn đôi &amp; Aperitivo Spritz</option>
                      <option>Cầu hôn / Kỷ niệm lãng mạn bên Lan Can Kính</option>
                      <option>Tiệc sinh nhật bạn bè tại Sofa Vòm Sky-Pod</option>
                      <option>Tiếp đãi đối tác quốc tế ngắm toàn cảnh Sài Gòn</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className={theme.fieldLabel}>
                    Yêu cầu riêng (chuyển vào bàn mái che nếu mưa nhẹ, chuẩn bị pháo sáng bánh kem...)
                  </label>
                  <textarea
                    className={theme.skyTextarea}
                    placeholder="VD: Xin ưu tiên bàn sát vách kính hướng sông để chụp ảnh hoàng hôn lúc 17:30..."
                    value={booking.specialRequest}
                    onChange={(e) => booking.setSpecialRequest(e.target.value)}
                  />
                </div>

                {booking.bookingError && (
                  <div style={{ color: '#fdba74', fontSize: 13.5, fontWeight: 700 }}>
                    {booking.bookingError}
                  </div>
                )}

                <button
                  type="submit"
                  className={`${theme.rooftopBtn} ${theme.rooftopBtnSunset}`}
                  style={{ height: 46 }}
                >
                  Xác Nhận Giữ Chỗ Tại Cielo 58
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
   PROMOTIONS SECTION (/templates/rooftop/promotions)
   ============================================================================ */
export const RooftopPromotionsSection: React.FC = () => {
  useDocumentTheme('Ưu Đãi Khung Giờ Hoàng Hôn & Hội Viên SSO — Cielo 58', '#071124');
  const cart = useTemplateCart('rooftop');
  const navigate = useNavigate();
  const [copied, setCopied] = useState<string | null>(null);
  const [msg, setMsg] = useState('');

  return (
    <section className={theme.sectionNavy}>
      <div className={theme.container}>
        <HorizonStoryReveal>
          <span className={theme.sunsetEyebrow}>
            <Sparkles size={13} /> Golden Hour Privileges · Ưu Đãi Tầng Thượng 58 &amp; Sky Club
          </span>
          <h2 className={theme.skyHeading}>
            Thẻ Ưu Đãi Khung Giờ Hoàng Hôn &amp; Đặc Quyền Hội Viên SSO
          </h2>
        </HorizonStoryReveal>

        {msg && (
          <div
            style={{
              padding: 14,
              borderRadius: 14,
              border: '1px solid var(--rft-sunset-amber)',
              background: 'rgba(234, 88, 12, 0.2)',
              color: '#ffedd5',
              marginBottom: 18,
              fontSize: 14.5,
            }}
          >
            {msg}
          </div>
        )}

        <div className={theme.threeColSky} style={{ marginTop: 24 }}>
          {cart.vouchers.map((v, idx) => (
            <HorizonStoryReveal key={v.code} delayMs={idx * 70}>
              <article className={theme.navyCard} style={{ height: '100%', boxSizing: 'border-box' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span
                    style={{
                      background: 'linear-gradient(90deg, #ea580c 0%, #f97316 100%)',
                      color: '#fff8f1',
                      padding: '4px 12px',
                      borderRadius: 999,
                      fontFamily: 'var(--rft-mono)',
                      fontSize: 12,
                      fontWeight: 700,
                    }}
                  >
                    <Ticket size={12} style={{ verticalAlign: 'middle', marginRight: 5 }} />
                    {v.code}
                  </span>
                  <small style={{ color: 'var(--rft-sky-muted)', fontWeight: 700 }}>
                    Từ {formatEur(v.minOrderAmount)}
                  </small>
                </div>

                <h3 style={{ fontFamily: 'var(--rft-display)', fontSize: 19.5, margin: 0, lineHeight: 1.35 }}>
                  {v.title}
                </h3>
                <p style={{ margin: 0, fontSize: 14.5, color: 'var(--rft-sky-body)', lineHeight: 1.6 }}>
                  {v.subtitle}
                </p>

                <div style={{ display: 'flex', gap: 8, marginTop: 'auto', paddingTop: 10 }}>
                  <button
                    type="button"
                    className={theme.rooftopBtn}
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
                    className={`${theme.rooftopBtn} ${theme.rooftopBtnSunset}`}
                    onClick={() => {
                      const ok = cart.applyVoucher(v.code);
                      if (ok) {
                        navigate('/templates/rooftop/cart');
                      } else {
                        setMsg(
                          `Mời quý khách chọn món vào Bàn 58F đạt từ ${formatEur(
                            v.minOrderAmount
                          )} để sử dụng mã ${v.code}.`
                        );
                      }
                    }}
                  >
                    Áp Dụng
                  </button>
                </div>
              </article>
            </HorizonStoryReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ============================================================================
   REVIEWS & CONTACT SECTION (/templates/rooftop/reviews & /contact)
   ============================================================================ */
export const RooftopReviewsAndContactSection: React.FC<{
  mode?: 'both' | 'reviews' | 'contact';
}> = ({ mode = 'both' }) => {
  const { user } = useSharedAuth();
  const engagement = useTemplateEngagement('rooftop');

  const [revName, setRevName] = useState(user?.fullName ?? '');
  const [revRole, setRevRole] = useState('Ngắm hoàng hôn tại Lan Can Kính Hướng Tây');
  const [revRating, setRevRating] = useState(5);
  const [revText, setRevText] = useState('');

  const [cName, setCName] = useState(user?.fullName ?? '');
  const [cInfo, setCInfo] = useState(user?.email ?? '');
  const [cTopic, setCTopic] = useState('Đặt Tiệc Countdown / Cocktail Party Riêng Trên Tầng 58');
  const [cMsg, setCMsg] = useState('');

  return (
    <>
      {(mode === 'both' || mode === 'reviews') && (
        <section className={theme.sectionTwilight}>
          <div className={theme.container}>
            <HorizonStoryReveal>
              <span className={theme.sunsetEyebrow}>
                Nhật Ký Đêm Tầng Mây · Điểm Đánh Giá {engagement.averageRating} / 5.0 ★
              </span>
              <h2 className={theme.skyHeading}>
                Khoảnh Khắc Hoàng Hôn &amp; Gió Đêm 238m Qua Cảm Nhận Thực Khách
              </h2>
            </HorizonStoryReveal>

            <div className={theme.twoColSky} style={{ marginTop: 26 }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {engagement.reviews.map((rv) => (
                  <blockquote key={rv.id} className={theme.navyCard} style={{ margin: 0 }}>
                    <div style={{ color: '#fb923c' }}>
                      {Array.from({ length: rv.rating }).map((_, idx) => (
                        <Star key={idx} size={14} fill="#fb923c" style={{ marginRight: 3 }} />
                      ))}
                    </div>
                    <p style={{ fontSize: 16.5, lineHeight: 1.68, margin: 0 }}>“{rv.comment}”</p>
                    <footer style={{ fontSize: 13.5, color: 'var(--rft-sky-muted)' }}>
                      <strong style={{ color: '#fdba74' }}>{rv.authorName}</strong> ·{' '}
                      {rv.occasionOrRole} ({rv.createdAt})
                    </footer>
                  </blockquote>
                ))}
              </div>

              <div className={theme.navyCard}>
                <h3 style={{ fontFamily: 'var(--rft-display)', fontSize: 21, margin: 0 }}>
                  Gửi Lại Khoảnh Khắc Của Bạn Tại Cielo 58
                </h3>
                <input
                  className={theme.skyInput}
                  placeholder="Tên của bạn *"
                  value={revName}
                  onChange={(e) => setRevName(e.target.value)}
                />
                <div className={theme.fieldTwoCol}>
                  <input
                    className={theme.skyInput}
                    placeholder="Khung giờ / Vị trí ngồi"
                    value={revRole}
                    onChange={(e) => setRevRole(e.target.value)}
                  />
                  <select
                    className={theme.skySelect}
                    value={revRating}
                    onChange={(e) => setRevRating(Number(e.target.value))}
                  >
                    {[5, 4, 3, 2, 1].map((n) => (
                      <option key={n} value={n}>
                        {n} Sao Tuyệt Đẹp
                      </option>
                    ))}
                  </select>
                </div>
                <textarea
                  className={theme.skyTextarea}
                  placeholder="Chia sẻ về tầm nhìn hoàng hôn, khay Tapas Ibérico hay âm nhạc buổi tối..."
                  value={revText}
                  onChange={(e) => setRevText(e.target.value)}
                />
                {engagement.reviewError && (
                  <div style={{ color: '#fdba74', fontSize: 13.5 }}>{engagement.reviewError}</div>
                )}
                <button
                  type="button"
                  className={`${theme.rooftopBtn} ${theme.rooftopBtnSunset}`}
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
                  Lưu Vào Nhật Ký Tầng 58
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {(mode === 'both' || mode === 'contact') && (
        <section className={theme.sectionNavy} style={{ borderBottom: 'none' }}>
          <div className={theme.container}>
            <div className={theme.twoColSky}>
              <div>
                <span className={theme.sunsetEyebrow}>Express Sky-Lift · Đỉnh Tháp Quận 1</span>
                <h2 className={theme.skyHeading}>
                  Thang Máy Tốc Độ Cao Lên Thẳng Tầng 58 Skyline Financial Tower
                </h2>
                <p className={theme.skyLead} style={{ marginBottom: 20 }}>
                  Dress code: Smart Casual lịch sự. Khu vực ngoài trời luôn có sẵn phương án bàn
                  mái kính dự phòng ngay liền kề trong trường hợp có cơn mưa chiều bất chợt.
                </p>

                <div className={theme.navyCard}>
                  <div>
                    <MapPin size={15} color="#fb923c" style={{ verticalAlign: 'middle', marginRight: 8 }} />
                    Tầng 58 Skyline Financial Tower, Quận 1, TP. Hồ Chí Minh
                  </div>
                  <div>
                    <Phone size={15} color="#fb923c" style={{ verticalAlign: 'middle', marginRight: 8 }} />
                    Đường dây nóng đặt Sofa Sky-Pod: 028 3915 5858
                  </div>
                  <div>
                    <Clock size={15} color="#fb923c" style={{ verticalAlign: 'middle', marginRight: 8 }} />
                    Hàng ngày · 16:30 – 01:30 sáng
                  </div>
                </div>
              </div>

              <div className={theme.navyCard}>
                <h3 style={{ fontFamily: 'var(--rft-display)', fontSize: 21, margin: 0 }}>
                  Liên Hệ Đặt Tiệc Riêng, Cầu Hôn &amp; Sự Kiện Rooftop
                </h3>
                {engagement.lastSubmittedContact ? (
                  <div>
                    <p style={{ color: 'var(--rft-sky-body)', lineHeight: 1.7 }}>
                      Cảm ơn quý khách! Yêu cầu mã{' '}
                      <strong style={{ color: '#fdba74' }}>
                        {engagement.lastSubmittedContact.inquiryId}
                      </strong>{' '}
                      đã được gửi tới Quản lý Sảnh Tầng 58. Chúng tôi sẽ gọi lại qua{' '}
                      <strong>{engagement.lastSubmittedContact.emailOrPhone}</strong> ngay.
                    </p>
                    <button
                      type="button"
                      className={theme.rooftopBtn}
                      onClick={engagement.resetContactSuccess}
                    >
                      Gửi Yêu Cầu Khác
                    </button>
                  </div>
                ) : (
                  <>
                    <input
                      className={theme.skyInput}
                      placeholder="Họ và tên quý khách *"
                      value={cName}
                      onChange={(e) => setCName(e.target.value)}
                    />
                    <input
                      className={theme.skyInput}
                      placeholder="Email hoặc Số điện thoại *"
                      value={cInfo}
                      onChange={(e) => setCInfo(e.target.value)}
                    />
                    <select
                      className={theme.skySelect}
                      value={cTopic}
                      onChange={(e) => setCTopic(e.target.value)}
                    >
                      <option>Đặt Tiệc Countdown / Cocktail Party Riêng Trên Tầng 58</option>
                      <option>Trang Trí Bàn Cầu Hôn Hoàng Hôn Sát Lan Can Kính</option>
                      <option>Đặt Cụm Sofa Sky-Pod Cho Đoàn Khách Doanh Nghiệp</option>
                    </select>
                    <textarea
                      className={theme.skyTextarea}
                      placeholder="Số khách dự kiến, khung giờ hoàng hôn/tối và yêu cầu trang trí (tối thiểu 10 ký tự) *"
                      value={cMsg}
                      onChange={(e) => setCMsg(e.target.value)}
                    />
                    {engagement.contactError && (
                      <div style={{ color: '#fdba74', fontSize: 13.5 }}>{engagement.contactError}</div>
                    )}
                    <button
                      type="button"
                      className={`${theme.rooftopBtn} ${theme.rooftopBtnSunset}`}
                      onClick={() =>
                        engagement.sendContact({
                          name: cName,
                          emailOrPhone: cInfo,
                          topic: cTopic,
                          message: cMsg,
                        })
                      }
                    >
                      <Send size={14} /> Gửi Tới Đội Ngũ Cielo 58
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
   1. FLAGSHIP HOMEPAGE (/templates/rooftop)
   ============================================================================ */
export const RooftopHomeView: React.FC = () => {
  useDocumentTheme('Cielo 58 Skylounge — Rooftop Sunset, Tapas & Mixology (238m)', '#071124');

  return (
    <div>
      {/* 1. WIDESCREEN PANORAMIC SUNSET HERO (21:9 Panoramic Photo + Mobile-Safe Cinematic Parallax) */}
      <section className={theme.panoramicHero}>
        <div className={theme.container}>
          <HorizonStoryReveal>
            <div className={theme.heroHeaderRow}>
              <div>
                <span className={theme.sunsetEyebrow}>
                  <Sunset size={13} /> 58th-Floor Open-Air Horizon · Sunset Cam Ấm &amp; Đêm Xanh Đậm
                </span>
                <h1 className={theme.heroPanoramicTitle}>
                  Từ Ánh Hoàng Hôn{' '}
                  <span className={theme.sunsetGradientWord}>Cam Ấm Rực Rỡ</span> Đến Bầu Trời Đêm
                  Xanh Thẫm Độ Cao 238 Mét
                </h1>
              </div>

              <div>
                <p className={theme.skyLead} style={{ marginBottom: 18 }}>
                  Đài ngắm cảnh toàn cảnh 360° nơi hương khói Tapas Địa Trung Hải và những ly
                  Cocktail thủ công hòa vào gió chiều lồng lộng trên đỉnh tháp Quận 1.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  <Link
                    to="/templates/rooftop/menu"
                    className={`${theme.rooftopBtn} ${theme.rooftopBtnSunset}`}
                  >
                    Khám Phá Tapas &amp; Mixology <ArrowRight size={14} />
                  </Link>
                  <button
                    type="button"
                    className={theme.rooftopBtn}
                    onClick={() => scrollToSection('cau-chuyen-hoang-hon')}
                  >
                    Hành Trình Hoàng Hôn
                  </button>
                </div>
              </div>
            </div>
          </HorizonStoryReveal>

          {/* 21:9 Panoramic Photography with Mobile-Bypassed Desktop-GPU Parallax */}
          <HorizonStoryReveal delayMs={90}>
            <HorizonMobileSafeParallax
              src={IMG.rooftop.hero}
              alt="Toàn cảnh hoàng hôn và đêm xanh từ tầng thượng 58 Cielo Skylounge"
              aspectRatio="21 / 9"
              altitudeBadge="PANORAMA 360° · ALTITUDE 238M · WEST AZIMUTH 274°"
              horizonCaption="Lan Can Kính Không Viền Ngắm Trọn Khúc Sông Sài Gòn Giờ Hoàng Hôn 17:30"
              maxShiftPx={20}
            />
          </HorizonStoryReveal>

          <div className={theme.horizonStatsBar}>
            <div className={theme.horizonStatPill}>
              <strong style={{ fontFamily: 'var(--rft-mono)', color: '#fdba74', display: 'block' }}>
                238 MÉT · 58F
              </strong>
              <span style={{ fontSize: 13.5, color: 'var(--rft-sky-body)' }}>
                Đài thượng lộ thiên cao bậc nhất Quận 1
              </span>
            </div>
            <div className={theme.horizonStatPill}>
              <strong style={{ fontFamily: 'var(--rft-mono)', color: '#fdba74', display: 'block' }}>
                17:15 – 18:15
              </strong>
              <span style={{ fontSize: 13.5, color: 'var(--rft-sky-body)' }}>
                Giờ vàng mặt trời lặn nhuộm cam đường chân trời
              </span>
            </div>
            <div className={theme.horizonStatPill}>
              <strong style={{ fontFamily: 'var(--rft-mono)', color: '#fdba74', display: 'block' }}>
                IBERIAN TAPAS
              </strong>
              <span style={{ fontSize: 13.5, color: 'var(--rft-sky-body)' }}>
                Jamón Ibérico 36 tháng &amp; Hải sản nướng than
              </span>
            </div>
            <div className={theme.horizonStatPill}>
              <strong style={{ fontFamily: 'var(--rft-mono)', color: '#fdba74', display: 'block' }}>
                0% – 24% ABV
              </strong>
              <span style={{ fontSize: 13.5, color: 'var(--rft-sky-body)' }}>
                Đầy đủ Spritz, Bourbon khói quế &amp; Mocktail
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SCROLL STORYTELLING 4-CHAPTER VERTICAL HORIZON TIMELINE */}
      <HorizonScrollStorytellingSection />

      {/* 3. TAPAS & MIXOLOGY MENU */}
      <RooftopMenuSection />

      {/* 4. SECOND PANORAMIC PARALLAX INTERLUDE (Jitter-Free on Mobile) */}
      <section className={theme.sectionNavy} style={{ paddingTop: 0 }}>
        <div className={theme.container}>
          <HorizonStoryReveal>
            <HorizonMobileSafeParallax
              src={IMG.luxury.interior}
              alt="Không gian đêm xanh thẫm và ánh đèn ấm tại Cielo 58 Skylounge"
              aspectRatio="21 / 8.2"
              altitudeBadge="TWILIGHT TRANSITION · DEEP NAVY LOUNGE"
              horizonCaption="Khi Ánh Nắng Cam Cuối Ngày Nhường Chỗ Cho Biển Đèn Đô Thị Lung Linh"
              maxShiftPx={18}
            />
          </HorizonStoryReveal>
        </div>
      </section>

      {/* 5. SKY-POD BOOKING */}
      <RooftopBookingSection />

      {/* 6. PROMOTIONS */}
      <RooftopPromotionsSection />

      {/* 7. REVIEWS & CONTACT */}
      <RooftopReviewsAndContactSection mode="both" />
    </div>
  );
};

/* ============================================================================
   2. DISH DETAIL VIEW (/templates/rooftop/menu/:dishSlug)
   ============================================================================ */
export const RooftopDishDetailView: React.FC = () => {
  const { dishSlug } = useParams<{ dishSlug: string }>();
  const navigate = useNavigate();
  const cart = useTemplateCart('rooftop');

  const dish = dishSlug ? getDishBySlug('rooftop', dishSlug) : undefined;
  useDocumentTheme(
    dish ? `${dish.name} — Cielo 58 Skylounge` : 'Thực Đơn Tầng 58 — Cielo 58',
    '#071124'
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
      <section className={theme.sectionNavy}>
        <div className={theme.container}>
          <div className={theme.navyCard} style={{ textAlign: 'center', padding: 48 }}>
            <h1 style={{ fontFamily: 'var(--rft-display)', fontSize: 27 }}>
              Không tìm thấy món Tapas hoặc Cocktail này tại Cielo 58
            </h1>
            <div>
              <Link
                to="/templates/rooftop/menu"
                className={`${theme.rooftopBtn} ${theme.rooftopBtnSunset}`}
              >
                Quay Lại Thực Đơn Tầng 58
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
      labels.push(`Kèm Cocktail: ${dish.drinkPairing.name}`);
    }
    const ok = cart.addConfiguredItem({
      dishId: dish.id,
      slug: dish.slug,
      name: dish.name,
      image: dish.images[0] ?? '',
      basePrice: dish.price,
      quantity: qty,
      optionsExtra,
      selectedOptionsLabel: labels.length > 0 ? labels.join(' · ') : 'Chuẩn công thức Cielo 58F',
      kitchenNote: note,
    });
    if (ok) {
      setAdded(true);
      window.setTimeout(() => setAdded(false), 1400);
    }
  };

  return (
    <section className={theme.sectionNavy}>
      <div className={theme.container}>
        <Link
          to="/templates/rooftop/menu"
          className={theme.rooftopBtn}
          style={{ marginBottom: 22 }}
        >
          <ArrowLeft size={14} /> Quay Lại Thực Đơn Tầng 58
        </Link>

        <div className={theme.twoColSky}>
          <div>
            <DishZoomLens
              src={dish.images[0]}
              alt={dish.name}
              zoom={1.9}
              className={theme.navyCard}
            />
          </div>

          <div className={theme.navyCard}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {(dish.dietaryTags ?? []).map((t) => (
                <span key={t} className={theme.sunsetTagChip}>
                  {t}
                </span>
              ))}
              <span className={theme.sunsetTagChip}>Phục vụ {dish.prepMinutes} phút</span>
            </div>

            <h1 style={{ fontFamily: 'var(--rft-display)', fontSize: 28, margin: 0, lineHeight: 1.25 }}>
              {dish.name}
            </h1>
            {dish.subtitle && (
              <p style={{ margin: 0, color: '#fdba74', fontWeight: 700, fontSize: 14.5 }}>
                {dish.subtitle}
              </p>
            )}
            <p style={{ margin: 0, color: 'var(--rft-sky-body)', lineHeight: 1.72, fontSize: 15.5 }}>
              {dish.storyDesc ?? dish.shortDesc}
            </p>

            <div style={{ background: '#09152c', border: '1px solid var(--rft-border)', borderRadius: 14, padding: 14 }}>
              <strong style={{ fontSize: 13.5, display: 'block', marginBottom: 6, color: '#fdba74' }}>
                Thành phần &amp; tầng hương vị:
              </strong>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: 14, color: 'var(--rft-sky-body)' }}>
                {dish.ingredients.map((ing) => (
                  <li key={ing}>{ing}</li>
                ))}
              </ul>
              {dish.allergens.length > 0 && (
                <div style={{ marginTop: 8, fontSize: 12.5, color: 'var(--rft-sky-muted)' }}>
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
                            ? '1.5px solid var(--rft-sunset-amber)'
                            : '1px solid var(--rft-border)',
                        background:
                          selectedChoices[group.id] === ch.id
                            ? 'rgba(234, 88, 12, 0.22)'
                            : '#09152c',
                        cursor: 'pointer',
                        fontSize: 14,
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
                  background: 'rgba(234, 88, 12, 0.18)',
                  border: '1px solid var(--rft-border-strong)',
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
                  Thưởng kèm gợi ý Bartender: {dish.drinkPairing.name} (+
                  {formatEur(dish.drinkPairing.extraPrice)})
                </strong>
                <div style={{ fontSize: 13, color: 'var(--rft-sky-body)', marginTop: 4 }}>
                  {dish.drinkPairing.note}
                </div>
              </label>
            )}

            <div>
              <label className={theme.fieldLabel}>Ghi chú cho Bartender / Bếp Tầng 58</label>
              <input
                className={theme.skyInput}
                placeholder="VD: Ít đá, giảm độ ngọt, dọn ra cùng lúc ngắm hoàng hôn..."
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
                borderTop: '1px solid var(--rft-border)',
              }}
            >
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                <button
                  type="button"
                  className={theme.rooftopBtn}
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                >
                  −
                </button>
                <strong style={{ fontSize: 18 }}>{qty}</strong>
                <button
                  type="button"
                  className={theme.rooftopBtn}
                  onClick={() => setQty((q) => q + 1)}
                >
                  +
                </button>
              </div>
              <strong className={theme.priceSunset} style={{ fontSize: 27 }}>
                {formatEur(unitPrice * qty)}
              </strong>
            </div>

            <div className={theme.fieldTwoCol}>
              <button
                type="button"
                className={theme.rooftopBtn}
                onClick={handleAddConfigured}
              >
                {added ? '✓ Đã Vào Bàn 58F' : '+ Thêm Vào Bàn 58F'}
              </button>
              <button
                type="button"
                className={`${theme.rooftopBtn} ${theme.rooftopBtnSunset}`}
                onClick={() => {
                  handleAddConfigured();
                  navigate('/templates/rooftop/cart');
                }}
              >
                Đặt Ngay →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ============================================================================
   3. SKY-POD TAB CART & CHECKOUT (/templates/rooftop/cart & /checkout)
   ============================================================================ */
export const RooftopCartCheckoutView: React.FC = () => {
  useDocumentTheme('Bàn Tiệc Tầng 58 & Xác Nhận Đơn — Cielo 58 Skylounge', '#071124');
  const { user } = useSharedAuth();
  const cart = useTemplateCart('rooftop');

  const [fulfillment, setFulfillment] = useState<FulfillmentType>('dine_in_table');
  const [cName, setCName] = useState(user?.fullName ?? '');
  const [cPhone, setCPhone] = useState(user?.phone ?? '');
  const [cEmail, setCEmail] = useState(user?.email ?? '');
  const [cAddress, setCAddress] = useState(user?.defaultAddress ?? '');
  const [cBookingRef, setCBookingRef] = useState('');
  const [cNote, setCNote] = useState('');

  const pricing = cart.getPricingForFulfillment(fulfillment);

  return (
    <section className={theme.sectionNavy}>
      <div className={theme.container}>
        <span className={theme.sunsetEyebrow}>
          <Compass size={13} /> 58F Sky-Pod Tab · Đặt Trước Cho Bàn Hoàng Hôn Hoặc Giao Set Tiệc
        </span>
        <h1 className={theme.skyHeading}>Bàn Tiệc Tầng 58 Của Quý Khách &amp; Xác Nhận</h1>

        {cart.lastCreatedOrder ? (
          <div className={theme.navyCard} style={{ maxWidth: 660 }}>
            <span className={theme.sunsetEyebrow}>
              Đã Ghi Nhận Tại Quầy Tầng 58 · Mã Đơn {cart.lastCreatedOrder.orderId}
            </span>
            <h2 style={{ fontFamily: 'var(--rft-display)', fontSize: 26, margin: 0 }}>
              Chào Đón {cart.lastCreatedOrder.customerName} Đến Cielo 58!
            </h2>
            <p style={{ color: 'var(--rft-sky-body)', lineHeight: 1.72, margin: 0 }}>
              Phương thức phục vụ: <strong>{cart.lastCreatedOrder.addressOrPickupInfo}</strong> · Tổng
              thanh toán:{' '}
              <strong style={{ color: '#fdba74' }}>
                {formatEur(cart.lastCreatedOrder.totalAmount)}
              </strong>
              .
            </p>
            <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
              <Link
                to="/templates/rooftop/menu"
                className={`${theme.rooftopBtn} ${theme.rooftopBtnSunset}`}
              >
                Quay Lại Thực Đơn Tầng 58
              </Link>
              <Link to="/templates/rooftop/account" className={theme.rooftopBtn}>
                Xem Hồ Sơ Sky Club SSO
              </Link>
            </div>
          </div>
        ) : cart.items.length === 0 ? (
          <div className={theme.navyCard} style={{ textAlign: 'center', padding: 48 }}>
            <p style={{ color: 'var(--rft-sky-body)', marginBottom: 16 }}>
              Bàn tiệc tầng 58 của quý khách hiện đang trống.
            </p>
            <div>
              <Link
                to="/templates/rooftop/menu"
                className={`${theme.rooftopBtn} ${theme.rooftopBtnSunset}`}
              >
                Chọn Tapas Địa Trung Hải &amp; Cocktail Hoàng Hôn
              </Link>
            </div>
          </div>
        ) : (
          <div className={theme.twoColSky}>
            <div className={theme.navyCard}>
              <h2 style={{ fontFamily: 'var(--rft-display)', fontSize: 21, margin: 0 }}>
                Các Món Trên Bàn Tầng 58 ({cart.totalCount})
              </h2>

              {cart.items.map((item) => (
                <div
                  key={item.lineKey}
                  style={{
                    padding: '12px 0',
                    borderBottom: '1px solid var(--rft-border)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: 12,
                  }}
                >
                  <div>
                    <strong style={{ fontFamily: 'var(--rft-display)', fontSize: 16.5, display: 'block' }}>
                      {item.name}
                    </strong>
                    <span style={{ fontSize: 12.5, color: 'var(--rft-sky-muted)' }}>
                      {item.selectedOptionsLabel}
                    </span>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <strong className={theme.priceSunset} style={{ fontSize: 18 }}>
                      {formatEur((item.basePrice + item.optionsExtra) * item.quantity)}
                    </strong>
                    <div style={{ display: 'inline-flex', gap: 6, marginTop: 6 }}>
                      <button
                        type="button"
                        className={theme.rooftopBtn}
                        style={{ height: 28, padding: '0 9px' }}
                        onClick={() => cart.changeQty(item.lineKey, -1)}
                      >
                        −
                      </button>
                      <span style={{ padding: '3px 4px', fontWeight: 700 }}>{item.quantity}</span>
                      <button
                        type="button"
                        className={theme.rooftopBtn}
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
                  className={theme.skyInput}
                  placeholder="Mã hoàng hôn (VD: SUNSET58, WELCOME2EUR)"
                  value={cart.voucherCodeInput}
                  onChange={(e) => cart.setVoucherCodeInput(e.target.value)}
                />
                <button
                  type="button"
                  className={theme.rooftopBtn}
                  onClick={() => cart.applyVoucher()}
                >
                  Áp Mã
                </button>
              </div>
              {cart.appliedVoucher && (
                <div style={{ fontSize: 14, color: '#fdba74', fontWeight: 700 }}>
                  ✓ Đã áp dụng mã {cart.appliedVoucher.code} (−{formatEur(cart.discountAmount)})
                </div>
              )}
            </div>

            <div className={theme.navyCard}>
              <h2 style={{ fontFamily: 'var(--rft-display)', fontSize: 21, margin: 0 }}>
                Phương Thức Phục Vụ
              </h2>

              <select
                className={theme.skySelect}
                value={fulfillment}
                onChange={(e) => setFulfillment(e.target.value as FulfillmentType)}
              >
                <option value="dine_in_table">
                  Dọn sẵn tại Sofa Sky-Pod / Lan Can Kính Tầng 58 (0,00 € phí đóng hộp)
                </option>
                <option value="delivery">
                  Giao Khay Tapas Gỗ &amp; Chai Cocktail Pha Sẵn Ướp Lạnh Tận Nơi
                </option>
                <option value="pickup">
                  Ghé Quầy Concierge Skyline Tower Nhận Set Tiệc Tối
                </option>
              </select>

              <div className={theme.fieldTwoCol}>
                <input
                  className={theme.skyInput}
                  placeholder="Họ và tên quý khách *"
                  value={cName}
                  onChange={(e) => setCName(e.target.value)}
                />
                <input
                  className={theme.skyInput}
                  placeholder="Số điện thoại *"
                  value={cPhone}
                  onChange={(e) => setCPhone(e.target.value)}
                />
              </div>

              <input
                className={theme.skyInput}
                placeholder="Email nhận thẻ xác nhận (Tùy chọn)"
                value={cEmail}
                onChange={(e) => setCEmail(e.target.value)}
              />

              {fulfillment === 'delivery' && (
                <input
                  className={theme.skyInput}
                  placeholder="Địa chỉ giao Set Tapas & Cocktail *"
                  value={cAddress}
                  onChange={(e) => setCAddress(e.target.value)}
                />
              )}

              {fulfillment === 'dine_in_table' && (
                <input
                  className={theme.skyInput}
                  placeholder="Mã đặt bàn Sky-Pod (nếu có)"
                  value={cBookingRef}
                  onChange={(e) => setCBookingRef(e.target.value)}
                />
              )}

              <input
                className={theme.skyInput}
                placeholder="Ghi chú giờ lên món đúng khoảnh khắc mặt trời lặn..."
                value={cNote}
                onChange={(e) => setCNote(e.target.value)}
              />

              <div
                style={{
                  borderTop: '1px solid var(--rft-border)',
                  paddingTop: 12,
                  fontSize: 14.5,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Tạm tính Tapas &amp; Cocktail:</span>
                  <span>{formatEur(pricing.subtotal)}</span>
                </div>
                {cart.discountAmount > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#fdba74', fontWeight: 700 }}>
                    <span>Ưu đãi Cielo 58:</span>
                    <span>−{formatEur(cart.discountAmount)}</span>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Khay gỗ &amp; Túi đá bảo quản:</span>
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
                    fontFamily: 'var(--rft-display)',
                    fontSize: 21,
                    marginTop: 6,
                  }}
                >
                  <strong>Tổng thanh toán:</strong>
                  <strong className={theme.priceSunset}>{formatEur(pricing.totalAmount)}</strong>
                </div>
              </div>

              {cart.cartError && (
                <div style={{ color: '#fdba74', fontSize: 13.5 }}>{cart.cartError}</div>
              )}

              <button
                type="button"
                className={`${theme.rooftopBtn} ${theme.rooftopBtnSunset}`}
                style={{ height: 46 }}
                onClick={() =>
                  cart.placeOrder({
                    customerName: cName,
                    phone: cPhone,
                    email: cEmail,
                    fulfillmentType: fulfillment,
                    address: cAddress,
                    bookingRef: cBookingRef,
                    paymentMethod: 'Thanh toán Thẻ / Apple Pay tại Bàn Tầng 58',
                    note: cNote,
                  })
                }
              >
                Xác Nhận Đặt Bàn Tiệc ({formatEur(pricing.totalAmount)})
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

/* ============================================================================
   4. SHARED SSO SKY CLUB MEMBER ACCOUNT (/templates/rooftop/account)
   ============================================================================ */
export const RooftopAccountView: React.FC = () => {
  useDocumentTheme('Thẻ Hội Viên Sky Club SSO — Cielo 58 Skylounge', '#071124');
  const auth = useSharedAuth();
  const cart = useTemplateCart('rooftop');
  const booking = useTemplateBooking('rooftop');

  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');

  return (
    <section className={theme.sectionTwilight}>
      <div className={theme.container}>
        <span className={theme.sunsetEyebrow}>
          Cielo 58 Sky Club · Tài Khoản SSO Liên Thông Toàn Bộ 14 Nhà Hàng
        </span>
        <h1 className={theme.skyHeading}>
          {auth.user
            ? `Chào Đêm Tầng Mây, ${auth.user.fullName}`
            : 'Đăng Nhập Hội Viên Cielo 58 Sky Club'}
        </h1>

        {!auth.user ? (
          <div className={theme.navyCard} style={{ maxWidth: 520 }}>
            <div style={{ display: 'flex', gap: 10 }}>
              <button
                type="button"
                className={`${theme.rooftopBtn} ${mode === 'login' ? theme.rooftopBtnSunset : ''}`}
                onClick={() => {
                  setMode('login');
                  setErr('');
                }}
              >
                Đăng Nhập SSO
              </button>
              <button
                type="button"
                className={`${theme.rooftopBtn} ${mode === 'register' ? theme.rooftopBtnSunset : ''}`}
                onClick={() => {
                  setMode('register');
                  setErr('');
                }}
              >
                Đăng Ký Sky Club
              </button>
            </div>

            {mode === 'register' && (
              <>
                <input
                  className={theme.skyInput}
                  placeholder="Họ và tên hội viên *"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
                <input
                  className={theme.skyInput}
                  placeholder="Số điện thoại *"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </>
            )}

            <input
              type="email"
              className={theme.skyInput}
              placeholder="Địa chỉ Email *"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              className={theme.skyInput}
              placeholder="Mật khẩu (tối thiểu 6 ký tự) *"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {err && <div style={{ color: '#fdba74', fontSize: 13.5 }}>{err}</div>}
            <button
              type="button"
              className={`${theme.rooftopBtn} ${theme.rooftopBtnSunset}`}
              onClick={() => {
                const res =
                  mode === 'login'
                    ? auth.login(email, password)
                    : auth.register({ fullName, email, phone, password });
                if (!res.ok) setErr(res.error ?? 'Không thể xác thực tài khoản.');
              }}
            >
              {mode === 'login' ? 'Đăng Nhập Hệ Thống SSO' : 'Kích Hoạt Thẻ Sky Club'}
            </button>
          </div>
        ) : (
          <div className={theme.twoColSky}>
            <div className={theme.navyCard}>
              <span className={theme.sunsetEyebrow} style={{ marginBottom: 0 }}>
                {auth.user.memberTier}
              </span>
              <h2 style={{ fontFamily: 'var(--rft-display)', fontSize: 24, margin: 0 }}>
                {auth.user.fullName}
              </h2>
              <p style={{ margin: 0, color: 'var(--rft-sky-muted)' }}>
                {auth.user.email} · {auth.user.phone}
              </p>
              <p style={{ margin: 0, fontSize: 14, color: 'var(--rft-sky-body)' }}>
                Tài khoản SSO mở khóa đặc quyền{' '}
                <strong style={{ color: '#fdba74' }}>CIELOVIP</strong> giảm ngay 6,00 € khi đặt bàn
                Sofa Sky-Pod tại tầng 58.
              </p>
              <div>
                <button type="button" className={theme.rooftopBtn} onClick={auth.logout}>
                  Đăng Xuất Phiên SSO
                </button>
              </div>
            </div>

            <div className={theme.navyCard}>
              <h3 style={{ fontFamily: 'var(--rft-display)', fontSize: 20, margin: 0 }}>
                Chỗ Đã Giữ Tầng 58 ({booking.userBookings.length}) &amp; Đơn Tiệc ({cart.userOrders.length})
              </h3>
              {booking.userBookings.map((bk) => (
                <div
                  key={bk.bookingRef}
                  style={{
                    borderTop: '1px solid var(--rft-border)',
                    paddingTop: 10,
                    fontSize: 14,
                  }}
                >
                  <strong style={{ color: '#fdba74' }}>{bk.bookingRef}</strong> · {bk.date} lúc{' '}
                  {bk.timeSlot} ({bk.guests} khách — {bk.seatingZoneName})
                </div>
              ))}
              {cart.userOrders.map((ord) => (
                <div
                  key={ord.orderId}
                  style={{
                    borderTop: '1px solid var(--rft-border)',
                    paddingTop: 10,
                    fontSize: 14,
                  }}
                >
                  <strong style={{ color: '#fdba74' }}>{ord.orderId}</strong> ·{' '}
                  {formatEur(ord.totalAmount)} ({ord.addressOrPickupInfo})
                </div>
              ))}
              {booking.userBookings.length === 0 && cart.userOrders.length === 0 && (
                <p style={{ margin: 0, fontSize: 14, color: 'var(--rft-sky-muted)' }}>
                  Chưa có lịch đặt bàn tầng thượng hoặc đơn món nào tại Cielo 58 trên tài khoản này.
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
