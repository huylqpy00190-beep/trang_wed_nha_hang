import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Check,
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
  Wine,
} from 'lucide-react';
import { IMG } from '../../../data/conceptsCatalog';
import { useSharedAuth } from '../../../shared/auth';
import {
  DishZoomLens,
  GlareHover,
  LocalizedBlurText,
  ShinyText,
} from '../../../shared/components';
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
import { LUXURY_ROMAN_CHAPTERS } from '../data/luxuryCatalog';
import theme from '../design/LuxuryTheme.module.css';
import {
  LuxuryImageReveal,
  LuxuryParallax,
  LuxurySmoothSection,
  LuxuryTextReveal,
} from '../motion/LuxuryMotion';

/* ============================================================================
   REUSABLE LUXURY SECTIONS (Used in Full Flagship Homepage & Sub-Routes)
   ============================================================================ */
export const LuxuryMenuSection: React.FC<{ standalone?: boolean }> = ({ standalone = false }) => {
  const menu = useTemplateMenu('luxury');
  const cart = useTemplateCart('luxury');
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const handleQuickAdd = (dish: (typeof menu.dishes)[number]) => {
    const ok = cart.quickAddDish(dish, 1);
    if (ok) {
      setJustAddedId(dish.id);
      window.setTimeout(() => setJustAddedId((p) => (p === dish.id ? null : p)), 1300);
    }
  };

  return (
    <section id="thuc-don-nocturne" className={theme.section}>
      <div className={theme.container}>
        <LuxurySmoothSection>
          <span className={theme.eyebrow}>
            <ShinyText color="#d4af37" shineColor="#fff6d6" speed={4} trigger="view">
              LA CARTE GASTRONOMIQUE &amp; CAVE GRAND CRU
            </ShinyText>
          </span>
          <h2 className={theme.displayHeading}>
            {standalone
              ? 'Thực Đơn Tinh Tuyển & Hầm Vang L’Éclipse'
              : 'Tuyệt Tác Thực Đơn Ánh Nến & Hầm Rượu Vang'}
          </h2>
          <p className={theme.leadCopy}>
            Mỗi đĩa ăn được chế biến chuẩn xác đến từng độ C từ nguồn nguyên liệu bay thẳng trong ngày
            từ Hokkaido, Bretagne và Périgord.
          </p>
        </LuxurySmoothSection>

        <div className={theme.filterBar}>
          <div className={theme.catRow} role="tablist" aria-label="Danh mục thực đơn Luxury">
            <button
              type="button"
              className={`${theme.catTab} ${menu.category === 'all' ? theme.catTabActive : ''}`}
              onClick={() => menu.setCategory('all')}
            >
              Tất Cả Thực Đơn
            </button>
            {menu.categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`${theme.catTab} ${menu.category === cat.id ? theme.catTabActive : ''}`}
                onClick={() => menu.setCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
            <div style={{ position: 'relative', minWidth: 240 }}>
              <Search
                size={14}
                color="#a39a8b"
                style={{ position: 'absolute', left: 12, top: 15 }}
              />
              <input
                type="search"
                className={theme.luxInput}
                style={{ paddingLeft: 34 }}
                placeholder="Tìm Wagyu, Caviar, Truffle, Vang..."
                value={menu.search}
                onChange={(e) => menu.setSearch(e.target.value)}
              />
            </div>

            <label style={{ fontSize: 12.5, color: 'var(--lux-muted)', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <input
                type="checkbox"
                checked={menu.onlyVegetarian}
                onChange={(e) => menu.setOnlyVegetarian(e.target.checked)}
              />
              <span>Thực đơn Chay (Vegetarian)</span>
            </label>
          </div>
        </div>

        {cart.cartError && (
          <div style={{ padding: 14, border: '1px solid #f87171', color: '#fca5a5', marginBottom: 20 }}>
            {cart.cartError}
          </div>
        )}

        {menu.dishes.length === 0 ? (
          <div className={theme.luxuryPanel} style={{ textAlign: 'center', padding: 44 }}>
            <p style={{ margin: '0 0 16px', color: 'var(--lux-muted)' }}>
              Không tìm thấy tuyệt phẩm phù hợp với bộ lọc hiện tại.
            </p>
            <div>
              <button type="button" className={theme.goldBtn} onClick={menu.resetFilters}>
                Khôi Phục Toàn Bộ Thực Đơn
              </button>
            </div>
          </div>
        ) : (
          <div className={theme.dishGrid}>
            {menu.dishes.map((dish, idx) => (
              <LuxurySmoothSection key={dish.id} delayMs={(idx % 4) * 70}>
                <article className={theme.dishCard}>
                  <GlareHover
                    width="100%"
                    borderRadius="0px"
                    borderColor="transparent"
                    glareColor="#f5e2b3"
                    glareOpacity={0.22}
                    variant="sheen"
                    mode="hover"
                  >
                    <Link to={`/templates/luxury/menu/${dish.slug}`} style={{ display: 'block' }}>
                      <LuxuryImageReveal
                        src={dish.images[0]}
                        alt={dish.name}
                        aspectRatio="16 / 10"
                      />
                    </Link>
                  </GlareHover>

                  <div className={theme.dishBody}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontSize: 11.5, letterSpacing: '0.12em', color: 'var(--lux-gold)', textTransform: 'uppercase' }}>
                        {dish.badge || dish.subtitle}
                      </span>
                      {dish.availability === 'limited' && (
                        <span style={{ fontSize: 11.5, color: '#fde68a' }}>
                          Giới hạn {dish.remainingPortions} suất tối nay
                        </span>
                      )}
                    </div>

                    <Link to={`/templates/luxury/menu/${dish.slug}`} className={theme.dishTitle}>
                      {dish.name}
                    </Link>

                    <p style={{ margin: 0, fontSize: 14, lineHeight: 1.65, color: 'var(--lux-muted)' }}>
                      {dish.shortDesc}
                    </p>

                    {dish.drinkPairing && (
                      <div className={theme.wineNoteBox}>
                        <Wine size={13} style={{ verticalAlign: 'middle', marginRight: 6, color: '#d4af37' }} />
                        Sommelier gợi ý: <strong>{dish.drinkPairing.name}</strong> (+
                        {formatEur(dish.drinkPairing.extraPrice)})
                      </div>
                    )}

                    <div className={theme.dishFooter}>
                      <span className={theme.priceGold}>{formatEur(dish.price)}</span>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <Link to={`/templates/luxury/menu/${dish.slug}`} className={theme.goldBtn}>
                          Chi Tiết
                        </Link>
                        <button
                          type="button"
                          className={`${theme.goldBtn} ${theme.goldBtnSolid}`}
                          disabled={dish.availability === 'sold_out'}
                          onClick={() => handleQuickAdd(dish)}
                        >
                          {justAddedId === dish.id ? (
                            <>
                              <Check size={14} /> Đã Chọn
                            </>
                          ) : (
                            '+ Bàn Tiệc'
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              </LuxurySmoothSection>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export const LuxuryBookingSection: React.FC = () => {
  const booking = useTemplateBooking('luxury');

  return (
    <section id="dat-ban-concierge" className={theme.section}>
      <div className={theme.container}>
        <LuxurySmoothSection>
          <span className={theme.eyebrow}>PRIVATE MAÎTRE D&apos; CONCIERGE</span>
          <h2 className={theme.displayHeading}>Đặt Bàn Đêm Ánh Nến &amp; Khán Phòng Riêng</h2>
          <p className={theme.leadCopy} style={{ marginBottom: 34 }}>
            Quản gia trưởng sẽ giữ bàn riêng và chuẩn bị trước nhiệt độ rượu vang Grand Cru theo đúng
            khung giờ hẹn của quý khách.
          </p>
        </LuxurySmoothSection>

        <div className={theme.conciergeGrid}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {booking.zones.map((zone) => {
              const selected = booking.seatingZoneId === zone.id;
              return (
                <button
                  key={zone.id}
                  type="button"
                  className={`${theme.zoneCard} ${selected ? theme.zoneCardSelected : ''}`}
                  onClick={() => booking.selectZone(zone.id)}
                >
                  <img src={zone.image} alt={zone.name} className={theme.zoneThumb} />
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, marginBottom: 4 }}>
                      <strong style={{ fontFamily: 'var(--lux-serif)', fontSize: 19, color: '#fff' }}>
                        {zone.name}
                      </strong>
                      <span style={{ fontSize: 11.5, color: 'var(--lux-gold)' }}>
                        {zone.capacityLabel}
                      </span>
                    </div>
                    <p style={{ margin: 0, fontSize: 13, color: 'var(--lux-muted)', lineHeight: 1.55 }}>
                      {zone.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className={theme.formPanel}>
            {booking.confirmedBooking ? (
              <div>
                <span className={theme.eyebrow}>
                  XÁC NHẬN GIỮ BÀN THƯỢNG KHÁCH · {booking.confirmedBooking.bookingRef}
                </span>
                <h3 style={{ fontFamily: 'var(--lux-serif)', fontSize: 28, margin: '4px 0 12px' }}>
                  Hân Hạnh Đón Tiếp {booking.confirmedBooking.guestName}
                </h3>
                <p style={{ color: 'var(--lux-muted)', lineHeight: 1.7 }}>
                  Bàn <strong>{booking.confirmedBooking.guests} thực khách</strong> tại{' '}
                  <strong style={{ color: 'var(--lux-gold-bright)' }}>
                    {booking.confirmedBooking.seatingZoneName}
                  </strong>{' '}
                  vào lúc <strong>{booking.confirmedBooking.timeSlot}</strong> ngày{' '}
                  <strong>{booking.confirmedBooking.date}</strong> đã được ghi vào sổ Quản gia.
                </p>
                <button
                  type="button"
                  className={`${theme.goldBtn} ${theme.goldBtnSolid}`}
                  onClick={booking.resetConfirmedBooking}
                >
                  Tạo Yêu Cầu Đặt Bàn Khác
                </button>
              </div>
            ) : (
              <form onSubmit={booking.submitBooking} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div className={theme.fieldGrid}>
                  <div>
                    <label className={theme.fieldLabel}>Danh xưng &amp; Họ tên *</label>
                    <input
                      className={theme.luxInput}
                      placeholder="VD: Ông Nguyễn Hoàng Nam"
                      value={booking.guestName}
                      onChange={(e) => booking.setGuestName(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={theme.fieldLabel}>Số điện thoại liên hệ riêng *</label>
                    <input
                      className={theme.luxInput}
                      placeholder="0909123456"
                      value={booking.phone}
                      onChange={(e) => booking.setPhone(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={theme.fieldLabel}>Ngày thưởng thức *</label>
                    <input
                      type="date"
                      min={booking.today}
                      className={theme.luxInput}
                      value={booking.date}
                      onChange={(e) => booking.setDate(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={theme.fieldLabel}>Ca phục vụ tối *</label>
                    <select
                      className={theme.luxSelect}
                      value={booking.timeSlot}
                      onChange={(e) => booking.setTimeSlot(e.target.value)}
                    >
                      {booking.timeSlots.map((slot) => (
                        <option key={slot.time} value={slot.time} disabled={slot.isFull}>
                          {slot.label} ({slot.remainingTables} bàn trống)
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className={theme.fieldLabel}>
                      Số lượng thực khách ({booking.activeZone?.minGuests}–{booking.activeZone?.maxGuests}) *
                    </label>
                    <input
                      type="number"
                      min={booking.activeZone?.minGuests ?? 2}
                      max={booking.activeZone?.maxGuests ?? 12}
                      className={theme.luxInput}
                      value={booking.guests}
                      onChange={(e) => booking.setGuests(Number(e.target.value))}
                    />
                  </div>
                  <div>
                    <label className={theme.fieldLabel}>Dịp đặc biệt</label>
                    <select
                      className={theme.luxSelect}
                      value={booking.occasion}
                      onChange={(e) => booking.setOccasion(e.target.value)}
                    >
                      <option>Tiệc tối kỷ niệm riêng tư</option>
                      <option>Đêm cầu hôn ánh nến</option>
                      <option>Chiêu đãi đối tác ngoại giao</option>
                      <option>Thưởng thức Hầm vang Grand Cru</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className={theme.fieldLabel}>Yêu cầu Sommelier / Lưu ý dị ứng thực phẩm</label>
                  <textarea
                    className={theme.luxTextarea}
                    placeholder="VD: Mở thở trước chai Pauillac 45 phút, không dùng động vật giáp xác..."
                    value={booking.specialRequest}
                    onChange={(e) => booking.setSpecialRequest(e.target.value)}
                  />
                </div>

                {booking.bookingError && (
                  <div style={{ color: '#fca5a5', fontSize: 13 }}>{booking.bookingError}</div>
                )}

                <button type="submit" className={`${theme.goldBtn} ${theme.goldBtnSolid}`} style={{ height: 48 }}>
                  Xác Nhận Giữ Bàn Cùng Quản Gia
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export const LuxuryPromotionsSection: React.FC = () => {
  const cart = useTemplateCart('luxury');
  const navigate = useNavigate();
  const [copied, setCopied] = useState<string | null>(null);
  const [promoMsg, setPromoMsg] = useState<string>('');

  return (
    <section className={theme.section}>
      <div className={theme.container}>
        <LuxurySmoothSection>
          <span className={theme.eyebrow}>PRIVILÈGES DE LA MAISON</span>
          <h2 className={theme.displayHeading}>Đặc Quyền Hầm Vang &amp; Mã Ưu Đãi Thượng Khách</h2>
        </LuxurySmoothSection>

        {promoMsg && (
          <div style={{ padding: 14, border: '1px solid var(--lux-gold)', marginBottom: 20, color: 'var(--lux-gold-bright)' }}>
            {promoMsg}
          </div>
        )}

        <div className={theme.threeColGrid} style={{ marginTop: 28 }}>
          {cart.vouchers.map((v) => (
            <article key={v.code} className={theme.luxuryPanel}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className={theme.eyebrow} style={{ margin: 0 }}>
                  <Ticket size={13} style={{ verticalAlign: 'middle', marginRight: 5 }} />
                  {v.code}
                </span>
                <small style={{ color: 'var(--lux-muted)' }}>Tối thiểu {formatEur(v.minOrderAmount)}</small>
              </div>
              <h3 style={{ fontFamily: 'var(--lux-serif)', fontSize: 23, margin: 0 }}>{v.title}</h3>
              <p style={{ margin: 0, fontSize: 13.5, color: 'var(--lux-muted)', lineHeight: 1.6 }}>
                {v.subtitle}
              </p>
              <div style={{ display: 'flex', gap: 8, marginTop: 'auto', paddingTop: 12 }}>
                <button
                  type="button"
                  className={theme.goldBtn}
                  onClick={() => {
                    navigator.clipboard?.writeText(v.code).catch(() => {});
                    setCopied(v.code);
                    window.setTimeout(() => setCopied(null), 1500);
                  }}
                >
                  <Copy size={13} /> {copied === v.code ? 'Đã Chép' : 'Chép Mã'}
                </button>
                <button
                  type="button"
                  className={`${theme.goldBtn} ${theme.goldBtnSolid}`}
                  onClick={() => {
                    const ok = cart.applyVoucher(v.code);
                    if (ok) {
                      navigate('/templates/luxury/cart');
                    } else {
                      setPromoMsg(
                        `Hãy chọn món đạt từ ${formatEur(v.minOrderAmount)} trước khi kích hoạt mã ${v.code}.`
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

export const LuxuryReviewsAndContactSection: React.FC<{ mode?: 'both' | 'reviews' | 'contact' }> = ({
  mode = 'both',
}) => {
  const { user } = useSharedAuth();
  const engagement = useTemplateEngagement('luxury');

  const [revAuthor, setRevAuthor] = useState(user?.fullName ?? '');
  const [revRole, setRevRole] = useState('Thực khách Bàn Tiệc Tối');
  const [revRating, setRevRating] = useState(5);
  const [revText, setRevText] = useState('');

  const [cName, setCName] = useState(user?.fullName ?? '');
  const [cInfo, setCInfo] = useState(user?.email ?? '');
  const [cTopic, setCTopic] = useState('Đặt trọn khán phòng Private Vault Salon');
  const [cMessage, setCMessage] = useState('');

  return (
    <>
      {(mode === 'both' || mode === 'reviews') && (
        <section className={theme.section}>
          <div className={theme.container}>
            <LuxurySmoothSection>
              <span className={theme.eyebrow}>
                LIVRE D&apos;OR · ĐIỂM TRUNG BÌNH {engagement.averageRating} / 5.0 ★
              </span>
              <h2 className={theme.displayHeading}>Lưu Bút Của Giới Sành Ẩm Thực</h2>
            </LuxurySmoothSection>

            <div className={theme.conciergeGrid} style={{ marginTop: 28 }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {engagement.reviews.map((rv) => (
                  <blockquote key={rv.id} className={theme.luxuryPanel} style={{ margin: 0 }}>
                    <div style={{ color: '#d4af37' }}>
                      {Array.from({ length: rv.rating }).map((_, i) => (
                        <Star key={i} size={14} fill="#d4af37" style={{ marginRight: 3 }} />
                      ))}
                    </div>
                    <p style={{ fontFamily: 'var(--lux-serif)', fontSize: 20, fontStyle: 'italic', margin: 0, lineHeight: 1.5 }}>
                      “{rv.comment}”
                    </p>
                    <footer style={{ fontSize: 12.5, color: 'var(--lux-muted)' }}>
                      <strong style={{ color: 'var(--lux-gold-bright)' }}>{rv.authorName}</strong> ·{' '}
                      {rv.occasionOrRole} ({rv.createdAt})
                    </footer>
                  </blockquote>
                ))}
              </div>

              <div className={theme.formPanel}>
                <h3 style={{ fontFamily: 'var(--lux-serif)', fontSize: 25, margin: '0 0 14px' }}>
                  Ghi Lưu Bút Đêm Tiệc Của Quý Khách
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <input
                    className={theme.luxInput}
                    placeholder="Quý danh của bạn *"
                    value={revAuthor}
                    onChange={(e) => setRevAuthor(e.target.value)}
                  />
                  <div className={theme.fieldGrid}>
                    <input
                      className={theme.luxInput}
                      placeholder="Dịp thưởng thức"
                      value={revRole}
                      onChange={(e) => setRevRole(e.target.value)}
                    />
                    <select
                      className={theme.luxSelect}
                      value={revRating}
                      onChange={(e) => setRevRating(Number(e.target.value))}
                    >
                      {[5, 4, 3, 2, 1].map((n) => (
                        <option key={n} value={n}>
                          {n} Sao Michelin Standard
                        </option>
                      ))}
                    </select>
                  </div>
                  <textarea
                    className={theme.luxTextarea}
                    placeholder="Cảm nhận về món ăn, hầm vang và nghệ thuật phục vụ..."
                    value={revText}
                    onChange={(e) => setRevText(e.target.value)}
                  />
                  {engagement.reviewError && (
                    <div style={{ color: '#fca5a5', fontSize: 13 }}>{engagement.reviewError}</div>
                  )}
                  <button
                    type="button"
                    className={`${theme.goldBtn} ${theme.goldBtnSolid}`}
                    onClick={() => {
                      const created = engagement.addReview({
                        authorName: revAuthor,
                        occasionOrRole: revRole,
                        rating: revRating,
                        comment: revText,
                      });
                      if (created) setRevText('');
                    }}
                  >
                    Lưu Vào Sổ Vàng L&apos;Éclipse
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {(mode === 'both' || mode === 'contact') && (
        <section className={theme.section} style={{ borderBottom: 'none' }}>
          <div className={theme.container}>
            <div className={theme.conciergeGrid}>
              <div>
                <span className={theme.eyebrow}>PRIVATE CONCIERGE &amp; PENTHOUSE</span>
                <h2 className={theme.displayHeading}>Tọa Độ Tầng Thượng &amp; Liên Hệ Riêng</h2>
                <p className={theme.leadCopy} style={{ marginBottom: 24 }}>
                  Lối thang máy đồng thau riêng biệt đưa quý khách thẳng lên tầng thượng Tòa Tháp Di
                  Sản — tách biệt hoàn toàn khỏi nhịp ồn ào phố thị.
                </p>
                <div className={theme.luxuryPanel}>
                  <div>
                    <MapPin size={15} color="#d4af37" style={{ verticalAlign: 'middle', marginRight: 8 }} />
                    Tầng Thượng Tòa Tháp Di Sản, Quận 1, TP. Hồ Chí Minh
                  </div>
                  <div>
                    <Phone size={15} color="#d4af37" style={{ verticalAlign: 'middle', marginRight: 8 }} />
                    Private Concierge: (+84) 028 3999 8888
                  </div>
                  <div>
                    <Clock size={15} color="#d4af37" style={{ verticalAlign: 'middle', marginRight: 8 }} />
                    Thứ Ba – Chủ Nhật · 18:00 – 23:30 (Nghỉ Thứ Hai)
                  </div>
                </div>
              </div>

              <div className={theme.formPanel}>
                <h3 style={{ fontFamily: 'var(--lux-serif)', fontSize: 25, margin: '0 0 14px' }}>
                  Gửi Yêu Cầu Tiệc Kín &amp; Tư Vấn Sommelier
                </h3>
                {engagement.lastSubmittedContact ? (
                  <div>
                    <p style={{ color: 'var(--lux-gold-bright)', lineHeight: 1.7 }}>
                      Đã ghi nhận thư yêu cầu mã{' '}
                      <strong>{engagement.lastSubmittedContact.inquiryId}</strong>. Quản gia trưởng
                      sẽ liên hệ trực tiếp tới{' '}
                      <strong>{engagement.lastSubmittedContact.emailOrPhone}</strong>.
                    </p>
                    <button
                      type="button"
                      className={theme.goldBtn}
                      onClick={engagement.resetContactSuccess}
                    >
                      Gửi Yêu Cầu Khác
                    </button>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    <input
                      className={theme.luxInput}
                      placeholder="Họ và tên quý khách *"
                      value={cName}
                      onChange={(e) => setCName(e.target.value)}
                    />
                    <input
                      className={theme.luxInput}
                      placeholder="Email hoặc Số điện thoại liên hệ *"
                      value={cInfo}
                      onChange={(e) => setCInfo(e.target.value)}
                    />
                    <select
                      className={theme.luxSelect}
                      value={cTopic}
                      onChange={(e) => setCTopic(e.target.value)}
                    >
                      <option>Đặt trọn khán phòng Private Vault Salon</option>
                      <option>Thiết kế thực đơn kỷ niệm cá nhân hóa</option>
                      <option>Ký gửi &amp; Tư vấn Hầm vang Grand Cru</option>
                    </select>
                    <textarea
                      className={theme.luxTextarea}
                      placeholder="Chi tiết yêu cầu riêng của quý khách (tối thiểu 10 ký tự) *"
                      value={cMessage}
                      onChange={(e) => setCMessage(e.target.value)}
                    />
                    {engagement.contactError && (
                      <div style={{ color: '#fca5a5', fontSize: 13 }}>{engagement.contactError}</div>
                    )}
                    <button
                      type="button"
                      className={`${theme.goldBtn} ${theme.goldBtnSolid}`}
                      onClick={() =>
                        engagement.sendContact({
                          name: cName,
                          emailOrPhone: cInfo,
                          topic: cTopic,
                          message: cMessage,
                        })
                      }
                    >
                      <Send size={14} /> Gửi Thư Cho Quản Gia
                    </button>
                  </div>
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
   1. MAIN FLAGSHIP HOMEPAGE (/templates/luxury)
   ============================================================================ */
export const LuxuryHomeView: React.FC = () => {
  useDocumentTheme("L'Éclipse Nocturne — Luxury Fine Dining", '#070709');

  return (
    <div>
      {/* 1. CINEMATIC HERO WITH TEXT REVEAL, IMAGE REVEAL & PARALLAX */}
      <section className={theme.heroSection}>
        <div className={`${theme.container} ${theme.heroSplit}`}>
          <div>
            <LuxuryTextReveal>
              <span className={theme.eyebrow}>
                <Sparkles size={13} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                NOCTURNE DEGUSTATION · HAUTE GASTRONOMIE
              </span>
            </LuxuryTextReveal>

            <h1 className={theme.heroTitle}>
              <LocalizedBlurText
                text="Bản Giao Hưởng Bóng Đêm Obsidian & Nghệ Thuật Ẩm Thực Ánh Kim 24K"
                blur={6}
                distance={12}
                delay={40}
                stepDuration={0.3}
              />
            </h1>

            <LuxurySmoothSection delayMs={140}>
              <p className={theme.leadCopy} style={{ marginBottom: 30 }}>
                Nơi từng thớ bò Wagyu A5 Kagoshima, trứng cá tầm Royal Oscietra và ly vang Pauillac
                Grand Cru được trình diễn dưới ánh nến sân khấu như một kiệt tác điện ảnh đương đại.
              </p>

              <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className={`${theme.goldBtn} ${theme.goldBtnSolid}`}
                  style={{ height: 48, padding: '0 26px' }}
                  onClick={() => scrollToSection('dat-ban-concierge')}
                >
                  Đặt Bàn Đêm Tiệc <ArrowRight size={15} />
                </button>
                <button
                  type="button"
                  className={theme.goldBtn}
                  style={{ height: 48, padding: '0 24px' }}
                  onClick={() => scrollToSection('chuong-hoi-degustation')}
                >
                  Xem 4 Chương Degustation
                </button>
              </div>

              <div className={theme.heroPillars}>
                <div>
                  <span className={theme.pillarNum}>IV</span>
                  <span className={theme.pillarLabel}>Chương Hồi Thực Đơn</span>
                </div>
                <div>
                  <span className={theme.pillarNum}>1.200+</span>
                  <span className={theme.pillarLabel}>Nhãn Vang Grand Cru</span>
                </div>
                <div>
                  <span className={theme.pillarNum}>28</span>
                  <span className={theme.pillarLabel}>Ghế Độc Bản Mỗi Đêm</span>
                </div>
              </div>
            </LuxurySmoothSection>
          </div>

          <LuxuryParallax speed={0.07} maxOffset={20}>
            <div className={theme.heroCinemaStage}>
              <LuxuryImageReveal
                src={IMG.luxury.hero}
                alt="Khán phòng ẩm thực L'Éclipse Nocturne"
                aspectRatio="4 / 4.4"
              />
              <div className={theme.heroFloatingCaption}>
                <span className={theme.eyebrow} style={{ marginBottom: 4 }}>
                  COURSE III · SIGNATURE
                </span>
                <strong style={{ fontFamily: 'var(--lux-serif)', fontSize: 20, display: 'block' }}>
                  Wagyu A5 BMS 11 &amp; Khói Gỗ Sồi Pháp
                </strong>
              </div>
            </div>
          </LuxuryParallax>
        </div>
      </section>

      {/* 2. CHEF & THREE-STAR CULINARY PHILOSOPHY */}
      <section className={theme.section}>
        <div className={`${theme.container} ${theme.philosophyGrid}`}>
          <LuxuryParallax speed={-0.05} maxOffset={18}>
            <LuxuryImageReveal
              src={IMG.luxury.interior}
              alt="Không gian khán phòng nhung đen ánh nến"
              aspectRatio="4 / 4.5"
            />
          </LuxuryParallax>

          <LuxurySmoothSection delayMs={100}>
            <span className={theme.eyebrow}>
              <Award size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />
              LA PHILOSOPHIE DU CHEF ÉTOILÉ
            </span>
            <h2 className={theme.displayHeading}>
              “Sự Xa Hoa Đích Thực Nằm Ở Khoảnh Khắc Tĩnh Lặng Khi Hương Vị Chạm Đỉnh Cao.”
            </h2>
            <p className={theme.leadCopy} style={{ marginBottom: 20 }}>
              Dưới sự dẫn dắt của Bếp trưởng Điều hành Sébastien Moreau — từng tu nghiệp 16 năm tại
              Paris và Lyon — L&apos;Éclipse Nocturne chỉ phục vụ tối đa 28 vị khách mỗi tối để đảm
              bảo từng chiếc đĩa sứ Limoges ấm đúng 42°C khi đặt xuống bàn nhung đen.
            </p>
            <Link to="/templates/luxury/menu" className={theme.goldBtn}>
              Mở Toàn Bộ Danh Mục Thực Đơn &amp; Rượu Vang →
            </Link>
          </LuxurySmoothSection>
        </div>
      </section>

      {/* 3. FOUR ROMAN DEGUSTATION CHAPTERS */}
      <section id="chuong-hoi-degustation" className={theme.section}>
        <div className={theme.container}>
          <LuxurySmoothSection>
            <span className={theme.eyebrow}>SYMPHONIE EN QUATRE ACTES</span>
            <h2 className={theme.displayHeading}>Hành Trình Nếm Thử Bốn Chương Hồi La Mã</h2>
          </LuxurySmoothSection>

          <div className={theme.chapterList}>
            {LUXURY_ROMAN_CHAPTERS.map((ch, idx) => {
              const imgMap = [
                IMG.luxury.scallop,
                IMG.luxury.duck,
                IMG.luxury.wagyu,
                IMG.french.cake,
              ];
              return (
                <LuxurySmoothSection key={ch.numeral} delayMs={idx * 80}>
                  <div className={theme.chapterRow}>
                    <div className={theme.romanNumeral}>{ch.numeral}</div>
                    <div>
                      <span className={theme.eyebrow} style={{ marginBottom: 6 }}>
                        {ch.latinTitle}
                      </span>
                      <h3 style={{ fontFamily: 'var(--lux-serif)', fontSize: 28, margin: '0 0 10px' }}>
                        {ch.viTitle}
                      </h3>
                      <p style={{ margin: '0 0 14px', fontSize: 14, color: 'var(--lux-muted)' }}>
                        <Wine size={14} color="#d4af37" style={{ verticalAlign: 'middle', marginRight: 6 }} />
                        {ch.sommelierNote}
                      </p>
                      <Link
                        to={`/templates/luxury/menu/${ch.dishSlug}`}
                        className={theme.goldBtn}
                        style={{ height: 36, padding: '0 16px' }}
                      >
                        Thưởng Lãm Chi Tiết Món →
                      </Link>
                    </div>
                    <LuxuryImageReveal
                      src={imgMap[idx] ?? IMG.luxury.wagyu}
                      alt={ch.viTitle}
                      aspectRatio="16 / 10"
                    />
                  </div>
                </LuxurySmoothSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. FULL INTERACTIVE MENU */}
      <LuxuryMenuSection />

      {/* 5. CELLAR VOUCHERS & PRIVILEGES */}
      <LuxuryPromotionsSection />

      {/* 6. CONCIERGE RESERVATION */}
      <LuxuryBookingSection />

      {/* 7 & 8. REVIEWS & PENTHOUSE CONTACT */}
      <LuxuryReviewsAndContactSection mode="both" />
    </div>
  );
};

/* ============================================================================
   2. DEDICATED DISH DETAIL VIEW (/templates/luxury/menu/:dishSlug)
   ============================================================================ */
export const LuxuryDishDetailView: React.FC = () => {
  const { dishSlug } = useParams<{ dishSlug: string }>();
  const navigate = useNavigate();
  const menu = useTemplateMenu('luxury');
  const cart = useTemplateCart('luxury');

  const dish = dishSlug ? menu.findDishBySlug(dishSlug) : undefined;
  useDocumentTheme(
    dish ? `${dish.name} — L'Éclipse Nocturne` : "Thực đơn — L'Éclipse Nocturne",
    '#070709'
  );

  const [selectedChoiceId, setSelectedChoiceId] = useState<string>(
    dish?.optionGroups[0]?.choices[0]?.id ?? ''
  );
  const [withPairing, setWithPairing] = useState(false);
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState('');
  const [addedDone, setAddedDone] = useState(false);

  if (!dish) {
    return (
      <div className={theme.container} style={{ padding: '72px 28px' }}>
        <div className={theme.luxuryPanel} style={{ textAlign: 'center', padding: 48 }}>
          <h1 className={theme.displayHeading}>Không tìm thấy món ăn trong thực đơn</h1>
          <Link to="/templates/luxury/menu" className={`${theme.goldBtn} ${theme.goldBtnSolid}`}>
            <ArrowLeft size={15} /> Quay Lại Thực Đơn
          </Link>
        </div>
      </div>
    );
  }

  const firstGroup = dish.optionGroups[0];
  const pickedChoice = firstGroup?.choices.find((c) => c.id === selectedChoiceId) ?? firstGroup?.choices[0];
  const choiceExtra = pickedChoice?.extraPrice ?? 0;
  const pairingExtra = withPairing && dish.drinkPairing ? dish.drinkPairing.extraPrice : 0;
  const unitTotal = dish.price + choiceExtra + pairingExtra;

  const handleAddConfigured = () => {
    const labels: string[] = [];
    if (pickedChoice) labels.push(pickedChoice.label);
    if (withPairing && dish.drinkPairing) labels.push(`Kèm ${dish.drinkPairing.name}`);

    const ok = cart.addConfiguredItem({
      dishId: dish.id,
      slug: dish.slug,
      name: dish.name,
      image: dish.images[0],
      basePrice: dish.price,
      optionsExtra: choiceExtra + pairingExtra,
      selectedOptionsLabel: labels.join(' · ') || 'Chuẩn Degustation',
      kitchenNote: note,
      quantity: qty,
    });
    if (ok) {
      setAddedDone(true);
      window.setTimeout(() => setAddedDone(false), 1500);
    }
  };

  return (
    <div className={theme.container}>
      <div style={{ paddingTop: 28 }}>
        <button
          type="button"
          className={theme.goldBtn}
          onClick={() => navigate('/templates/luxury/menu')}
        >
          <ArrowLeft size={14} /> Thực Đơn L&apos;Éclipse
        </button>
      </div>

      <div className={theme.detailSplit}>
        <div>
          <div style={{ border: '1px solid var(--lux-gold)', padding: 10, background: '#0c0c10' }}>
            <DishZoomLens src={dish.images[0]} alt={dish.name} zoom={1.9} />
          </div>

          <div className={theme.luxuryPanel} style={{ marginTop: 22 }}>
            <span className={theme.eyebrow}>NGUỒN GỐC &amp; KỸ THUẬT CHẾ BIẾN</span>
            <p style={{ margin: 0, color: 'var(--lux-muted)', lineHeight: 1.7 }}>
              {dish.storyDesc || dish.shortDesc}
            </p>
            <div className={theme.fieldGrid} style={{ marginTop: 12, fontSize: 13.5 }}>
              <div>
                <strong style={{ color: 'var(--lux-gold-bright)' }}>Nguyên liệu tuyển chọn:</strong>
                <ul style={{ paddingLeft: 18, color: 'var(--lux-muted)' }}>
                  {dish.ingredients.map((ing) => (
                    <li key={ing}>{ing}</li>
                  ))}
                </ul>
              </div>
              <div>
                <strong style={{ color: 'var(--lux-gold-bright)' }}>Cảnh báo dị ứng:</strong>
                <ul style={{ paddingLeft: 18, color: 'var(--lux-muted)' }}>
                  {dish.allergens.map((al) => (
                    <li key={al}>{al}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className={theme.formPanel}>
          <span className={theme.eyebrow}>{dish.subtitle}</span>
          <h1 style={{ fontFamily: 'var(--lux-serif)', fontSize: 36, margin: '0 0 12px' }}>
            {dish.name}
          </h1>
          <p style={{ color: 'var(--lux-muted)', lineHeight: 1.65 }}>{dish.shortDesc}</p>

          <div style={{ display: 'flex', gap: 18, fontSize: 13, color: 'var(--lux-gold-soft)', margin: '14px 0 20px' }}>
            <span>
              <Clock size={14} style={{ verticalAlign: 'middle' }} /> {dish.prepMinutes} phút
            </span>
            {dish.kcal && (
              <span>
                <Flame size={14} style={{ verticalAlign: 'middle' }} /> {dish.kcal} kcal
              </span>
            )}
          </div>

          {firstGroup && (
            <div style={{ marginBottom: 18 }}>
              <label className={theme.fieldLabel}>{firstGroup.title}</label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {firstGroup.choices.map((ch) => (
                  <label
                    key={ch.id}
                    style={{
                      padding: '10px 14px',
                      border:
                        (pickedChoice?.id ?? '') === ch.id
                          ? '1px solid var(--lux-gold)'
                          : '1px solid var(--lux-border-subtle)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      cursor: 'pointer',
                    }}
                  >
                    <span>
                      <input
                        type="radio"
                        name={firstGroup.id}
                        checked={(pickedChoice?.id ?? '') === ch.id}
                        onChange={() => setSelectedChoiceId(ch.id)}
                        style={{ marginRight: 8 }}
                      />
                      {ch.label}
                    </span>
                    {ch.extraPrice > 0 && (
                      <strong style={{ color: 'var(--lux-gold-bright)' }}>
                        +{formatEur(ch.extraPrice)}
                      </strong>
                    )}
                  </label>
                ))}
              </div>
            </div>
          )}

          {dish.drinkPairing && (
            <label
              style={{
                display: 'block',
                padding: 14,
                border: '1px solid var(--lux-border)',
                background: 'rgba(66, 22, 31, 0.28)',
                marginBottom: 18,
                cursor: 'pointer',
              }}
            >
              <input
                type="checkbox"
                checked={withPairing}
                onChange={(e) => setWithPairing(e.target.checked)}
                style={{ marginRight: 8 }}
              />
              <strong style={{ color: 'var(--lux-gold-bright)' }}>
                Ghép đôi Sommelier: {dish.drinkPairing.name} (+
                {formatEur(dish.drinkPairing.extraPrice)})
              </strong>
              <div style={{ fontSize: 12.5, color: 'var(--lux-muted)', marginTop: 4 }}>
                {dish.drinkPairing.note}
              </div>
            </label>
          )}

          <div style={{ marginBottom: 18 }}>
            <label className={theme.fieldLabel}>Ghi chú riêng gửi Bếp trưởng</label>
            <input
              className={theme.luxInput}
              placeholder="VD: Không rắc tiêu đen, phục vụ cùng lúc với Course II..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </div>

          {cart.cartError && (
            <div style={{ color: '#fca5a5', fontSize: 13, marginBottom: 12 }}>{cart.cartError}</div>
          )}

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 14 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
              <button
                type="button"
                className={theme.goldBtn}
                onClick={() => setQty((q) => Math.max(1, q - 1))}
              >
                −
              </button>
              <strong style={{ fontSize: 18 }}>{qty}</strong>
              <button
                type="button"
                className={theme.goldBtn}
                onClick={() => setQty((q) => q + 1)}
              >
                +
              </button>
            </div>

            <strong className={theme.priceGold} style={{ fontSize: 30 }}>
              {formatEur(unitTotal * qty)}
            </strong>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 20 }}>
            <button
              type="button"
              className={`${theme.goldBtn} ${theme.goldBtnSolid}`}
              onClick={handleAddConfigured}
            >
              {addedDone ? '✓ Đã Vào Bàn Tiệc' : 'Thêm Vào Bàn Tiệc'}
            </button>
            <button
              type="button"
              className={theme.goldBtn}
              onClick={() => {
                handleAddConfigured();
                navigate('/templates/luxury/cart');
              }}
            >
              Đặt Ngay →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   3. CART & PRIVATE CONCIERGE CHECKOUT VIEW (/templates/luxury/cart & /checkout)
   ============================================================================ */
export const LuxuryCartCheckoutView: React.FC = () => {
  useDocumentTheme("Bàn Tiệc & Thanh Toán — L'Éclipse Nocturne", '#070709');
  const { user } = useSharedAuth();
  const cart = useTemplateCart('luxury');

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
        <span className={theme.eyebrow}>TASTING ORDER &amp; PRIVATE DINING</span>
        <h1 className={theme.displayHeading}>Thực Đơn Đã Chọn &amp; Xác Nhận Đặt Tiệc</h1>

        {cart.lastCreatedOrder ? (
          <div className={theme.formPanel} style={{ maxWidth: 680 }}>
            <span className={theme.eyebrow}>
              BIÊN NHẬN BÀN TIỆC · {cart.lastCreatedOrder.orderId}
            </span>
            <h2 style={{ fontFamily: 'var(--lux-serif)', fontSize: 30, margin: '4px 0 12px' }}>
              Cảm Ơn Quý Khách {cart.lastCreatedOrder.customerName}
            </h2>
            <p style={{ color: 'var(--lux-muted)', lineHeight: 1.7 }}>
              Hình thức phục vụ: <strong>{cart.lastCreatedOrder.addressOrPickupInfo}</strong> · Tổng
              giá trị:{' '}
              <strong style={{ color: 'var(--lux-gold-bright)' }}>
                {formatEur(cart.lastCreatedOrder.totalAmount)}
              </strong>
              .
            </p>
            <div style={{ display: 'flex', gap: 12, marginTop: 18 }}>
              <Link to="/templates/luxury/menu" className={`${theme.goldBtn} ${theme.goldBtnSolid}`}>
                Tiếp Tục Khám Phá Thực Đơn
              </Link>
              <Link to="/templates/luxury/account" className={theme.goldBtn}>
                Xem Lịch Sử Hội Viên
              </Link>
            </div>
          </div>
        ) : cart.items.length === 0 ? (
          <div className={theme.luxuryPanel} style={{ padding: 48, textAlign: 'center' }}>
            <p style={{ color: 'var(--lux-muted)', marginBottom: 18 }}>
              Khay thực đơn nếm thử của quý khách hiện đang trống.
            </p>
            <div>
              <Link to="/templates/luxury/menu" className={`${theme.goldBtn} ${theme.goldBtnSolid}`}>
                Chọn Tuyệt Phẩm Từ Thực Đơn
              </Link>
            </div>
          </div>
        ) : (
          <div className={theme.conciergeGrid}>
            <div className={theme.luxuryPanel}>
              <h2 style={{ fontFamily: 'var(--lux-serif)', fontSize: 26, margin: 0 }}>
                Danh Sách Tuyệt Phẩm ({cart.totalCount})
              </h2>
              {cart.items.map((item) => (
                <div
                  key={item.lineKey}
                  style={{
                    padding: '14px 0',
                    borderBottom: '1px solid var(--lux-border-subtle)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: 12,
                  }}
                >
                  <div>
                    <strong style={{ fontFamily: 'var(--lux-serif)', fontSize: 20, display: 'block' }}>
                      {item.name}
                    </strong>
                    <span style={{ fontSize: 12.5, color: 'var(--lux-gold-soft)' }}>
                      {item.selectedOptionsLabel}
                    </span>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div className={theme.priceGold} style={{ fontSize: 20 }}>
                      {formatEur((item.basePrice + item.optionsExtra) * item.quantity)}
                    </div>
                    <div style={{ display: 'inline-flex', gap: 8, marginTop: 6 }}>
                      <button
                        type="button"
                        className={theme.goldBtn}
                        style={{ height: 28, padding: '0 10px' }}
                        onClick={() => cart.changeQty(item.lineKey, -1)}
                      >
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        type="button"
                        className={theme.goldBtn}
                        style={{ height: 28, padding: '0 10px' }}
                        onClick={() => cart.changeQty(item.lineKey, 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                <input
                  className={theme.luxInput}
                  placeholder="Mã đặc quyền (VD: NOCTURNE10, WELCOME2EUR)"
                  value={cart.voucherCodeInput}
                  onChange={(e) => cart.setVoucherCodeInput(e.target.value)}
                />
                <button
                  type="button"
                  className={theme.goldBtn}
                  onClick={() => cart.applyVoucher()}
                >
                  Áp Mã
                </button>
              </div>
              {cart.appliedVoucher && (
                <div style={{ fontSize: 13, color: '#86efac' }}>
                  Đã áp dụng {cart.appliedVoucher.code} (−{formatEur(cart.discountAmount)})
                </div>
              )}
            </div>

            <div className={theme.formPanel}>
              <h2 style={{ fontFamily: 'var(--lux-serif)', fontSize: 26, margin: '0 0 16px' }}>
                Hình Thức Phục Vụ &amp; Xác Nhận
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <select
                  className={theme.luxSelect}
                  value={fulfillment}
                  onChange={(e) => setFulfillment(e.target.value as FulfillmentType)}
                >
                  <option value="dine_in_table">Chuẩn bị trước cho Bàn Tiệc Tối tại Nhà hàng (0,00 € phí hộp)</option>
                  <option value="delivery">Giao Hộp Gỗ Sơn Mài Fine Dining tận tư dinh</option>
                  <option value="pickup">Nhận trực tiếp tại Sảnh Quản Gia Tòa Tháp Di Sản</option>
                </select>

                <div className={theme.fieldGrid}>
                  <input
                    className={theme.luxInput}
                    placeholder="Họ và tên quý khách *"
                    value={cName}
                    onChange={(e) => setCName(e.target.value)}
                  />
                  <input
                    className={theme.luxInput}
                    placeholder="Số điện thoại *"
                    value={cPhone}
                    onChange={(e) => setCPhone(e.target.value)}
                  />
                </div>

                <input
                  className={theme.luxInput}
                  placeholder="Email nhận biên nhận (Tùy chọn)"
                  value={cEmail}
                  onChange={(e) => setCEmail(e.target.value)}
                />

                {fulfillment === 'delivery' && (
                  <input
                    className={theme.luxInput}
                    placeholder="Địa chỉ tư dinh nhận tiệc *"
                    value={cAddress}
                    onChange={(e) => setCAddress(e.target.value)}
                  />
                )}

                {fulfillment === 'dine_in_table' && (
                  <input
                    className={theme.luxInput}
                    placeholder="Mã phiếu đặt bàn (VD: RSV-LUX-12345 — nếu có)"
                    value={cBookingRef}
                    onChange={(e) => setCBookingRef(e.target.value)}
                  />
                )}

                <input
                  className={theme.luxInput}
                  placeholder="Ghi chú phục vụ riêng"
                  value={cNote}
                  onChange={(e) => setCNote(e.target.value)}
                />

                <div style={{ borderTop: '1px solid var(--lux-border)', paddingTop: 14, fontSize: 14, display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Tạm tính:</span>
                    <span>{formatEur(pricing.subtotal)}</span>
                  </div>
                  {cart.discountAmount > 0 && (
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: '#86efac' }}>
                      <span>Đặc quyền ưu đãi:</span>
                      <span>−{formatEur(cart.discountAmount)}</span>
                    </div>
                  )}
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Hộp sơn mài bảo ôn:</span>
                    <span>{formatEur(pricing.packagingFee)}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Phí vận chuyển riêng:</span>
                    <span>{formatEur(pricing.deliveryFee)}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 20, marginTop: 6 }}>
                    <strong>Tổng cộng:</strong>
                    <strong className={theme.priceGold}>{formatEur(pricing.totalAmount)}</strong>
                  </div>
                </div>

                {cart.cartError && (
                  <div style={{ color: '#fca5a5', fontSize: 13 }}>{cart.cartError}</div>
                )}

                <button
                  type="button"
                  className={`${theme.goldBtn} ${theme.goldBtnSolid}`}
                  style={{ height: 48 }}
                  onClick={() =>
                    cart.placeOrder({
                      customerName: cName,
                      phone: cPhone,
                      email: cEmail,
                      fulfillmentType: fulfillment,
                      address: cAddress,
                      bookingRef: cBookingRef,
                      paymentMethod: 'Thanh toán trực tiếp cùng Quản gia / COD POS',
                      note: cNote,
                    })
                  }
                >
                  Xác Nhận Phiếu Đặt Tiệc ({formatEur(pricing.totalAmount)})
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

/* ============================================================================
   4. SHARED SSO MEMBER VIEW (/templates/luxury/account)
   ============================================================================ */
export const LuxuryAccountView: React.FC = () => {
  useDocumentTheme("Hội Viên L'Éclipse — Shared SSO", '#070709');
  const auth = useSharedAuth();
  const cart = useTemplateCart('luxury');
  const booking = useTemplateBooking('luxury');

  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');

  return (
    <section className={theme.section}>
      <div className={theme.container}>
        <span className={theme.eyebrow}>LE CERCLE PRIVÉ · SHARED SSO MEMBERSHIP</span>
        <h1 className={theme.displayHeading}>
          {auth.user ? `Kính Chào Hội Viên ${auth.user.fullName}` : 'Hồ Sơ Thượng Khách L’Éclipse'}
        </h1>

        {!auth.user ? (
          <div className={theme.formPanel} style={{ maxWidth: 540 }}>
            <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
              <button
                type="button"
                className={`${theme.goldBtn} ${mode === 'login' ? theme.goldBtnSolid : ''}`}
                onClick={() => {
                  setMode('login');
                  setErr('');
                }}
              >
                Đăng Nhập SSO
              </button>
              <button
                type="button"
                className={`${theme.goldBtn} ${mode === 'register' ? theme.goldBtnSolid : ''}`}
                onClick={() => {
                  setMode('register');
                  setErr('');
                }}
              >
                Đăng Ký Hội Viên
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {mode === 'register' && (
                <>
                  <input
                    className={theme.luxInput}
                    placeholder="Họ và tên hội viên *"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                  <input
                    className={theme.luxInput}
                    placeholder="Số điện thoại *"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </>
              )}
              <input
                type="email"
                className={theme.luxInput}
                placeholder="Địa chỉ Email *"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <input
                type="password"
                className={theme.luxInput}
                placeholder="Mật khẩu (tối thiểu 6 ký tự) *"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              {err && <div style={{ color: '#fca5a5', fontSize: 13 }}>{err}</div>}
              <button
                type="button"
                className={`${theme.goldBtn} ${theme.goldBtnSolid}`}
                onClick={() => {
                  const res =
                    mode === 'login'
                      ? auth.login(email, password)
                      : auth.register({ fullName, email, phone, password });
                  if (!res.ok) setErr(res.error ?? 'Không thể xác thực.');
                }}
              >
                {mode === 'login' ? 'Đăng Nhập Toàn Nền Tảng' : 'Khởi Tạo Thẻ Hội Viên SSO'}
              </button>
            </div>
          </div>
        ) : (
          <div className={theme.conciergeGrid}>
            <div className={theme.luxuryPanel}>
              <span className={theme.eyebrow}>{auth.user.memberTier}</span>
              <h2 style={{ fontFamily: 'var(--lux-serif)', fontSize: 28, margin: 0 }}>
                {auth.user.fullName}
              </h2>
              <p style={{ color: 'var(--lux-muted)', margin: 0 }}>
                {auth.user.email} · {auth.user.phone}
              </p>
              <p style={{ fontSize: 13, color: 'var(--lux-gold-soft)' }}>
                Phiên đăng nhập SSO dùng chung trên toàn bộ 14 nhà hàng thuộc hệ thống.
              </p>
              <div>
                <button type="button" className={theme.goldBtn} onClick={auth.logout}>
                  Đăng Xuất Phiên SSO
                </button>
              </div>
            </div>

            <div className={theme.luxuryPanel}>
              <h3 style={{ fontFamily: 'var(--lux-serif)', fontSize: 24, margin: 0 }}>
                Lịch Đặt Bàn ({booking.userBookings.length}) &amp; Đơn Tiệc ({cart.userOrders.length}) Tại L&apos;Éclipse
              </h3>
              {booking.userBookings.map((bk) => (
                <div
                  key={bk.bookingRef}
                  style={{ borderTop: '1px solid var(--lux-border-subtle)', paddingTop: 10, fontSize: 13.5 }}
                >
                  <strong style={{ color: 'var(--lux-gold-bright)' }}>{bk.bookingRef}</strong> ·{' '}
                  {bk.date} lúc {bk.timeSlot} ({bk.guests} khách — {bk.seatingZoneName})
                </div>
              ))}
              {cart.userOrders.map((ord) => (
                <div
                  key={ord.orderId}
                  style={{ borderTop: '1px solid var(--lux-border-subtle)', paddingTop: 10, fontSize: 13.5 }}
                >
                  <strong style={{ color: 'var(--lux-gold-bright)' }}>{ord.orderId}</strong> ·{' '}
                  {formatEur(ord.totalAmount)} ({ord.addressOrPickupInfo})
                </div>
              ))}
              {booking.userBookings.length === 0 && cart.userOrders.length === 0 && (
                <p style={{ color: 'var(--lux-muted)', margin: 0 }}>
                  Chưa có lịch sử riêng của tài khoản này tại L&apos;Éclipse Nocturne.
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
