import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Copy,
  Layers,
  MapPin,
  Phone,
  Search,
  Send,
  Sparkles,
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
import { getDishBySlug } from '../../../shared/services';
import { formatEur } from '../../../shared/utils/currency';
import { MOLECULAR_PRISM_ACTS } from '../data/glassmorphismCatalog';
import theme from '../design/GlassmorphismTheme.module.css';
import {
  FloatingGlassElement,
  PrismGlassPhoto,
  PrismGlassReveal,
  PrismTilt3DCard,
} from '../motion/GlassmorphismMotion';

/* ============================================================================
   INTERACTIVE 4-ACT MOLECULAR PRISM EXPLORER
   ============================================================================ */
const MolecularPrismExplorerSection: React.FC = () => {
  const [actId, setActId] = useState<'act-mist' | 'act-caviar' | 'act-wagyu' | 'act-sphere'>(
    'act-mist'
  );
  const [addedAct, setAddedAct] = useState(false);
  const cart = useTemplateCart('glassmorphism');

  const currentAct =
    MOLECULAR_PRISM_ACTS.find((a) => a.id === actId) ?? MOLECULAR_PRISM_ACTS[0];
  const matchedDish = getDishBySlug('glassmorphism', currentAct.dishSlug);

  const handleAddActDish = () => {
    if (!matchedDish) return;
    const ok = cart.quickAddDish(matchedDish, 1);
    if (ok) {
      setAddedAct(true);
      window.setTimeout(() => setAddedAct(false), 1400);
    }
  };

  return (
    <section id="hanh-trinh-phan-tu" className={theme.sectionAuroraLayer}>
      <div className={theme.container}>
        <PrismGlassReveal>
          <span className={theme.prismEyebrow}>
            <Layers size={13} /> Thực Đơn Trình Diễn 4 Chương · Khúc Xạ Hương Vị Đương Đại
          </span>
          <h2 className={theme.prismHeading}>
             Bốn Chương Ẩm Thực Phân Tử Trên Các Phiến Kính Trong Mờ
          </h2>
          <p className={theme.prismLead}>
            Chạm chọn từng chương để khám phá nhiệt độ phục vụ chuẩn xác, tầng hương khói thơm và kỹ
            thuật chế biến phân tử của Bếp trưởng tại Aether Prism.
          </p>
        </PrismGlassReveal>

        <div className={theme.actTabsRow} role="tablist" aria-label="Chọn chương ẩm thực phân tử">
          {MOLECULAR_PRISM_ACTS.map((act) => (
            <button
              key={act.id}
              type="button"
              role="tab"
              aria-selected={act.id === actId}
              className={`${theme.actGlassTab} ${act.id === actId ? theme.actGlassTabActive : ''}`}
              onClick={() => setActId(act.id)}
            >
              {act.actNumber}
            </button>
          ))}
        </div>

        <div className={`${theme.glassPanel} ${theme.actShowcasePanel}`} key={currentAct.id}>
          <PrismGlassPhoto
            src={currentAct.image}
            alt={currentAct.title}
            badgeText={currentAct.techniqueTag}
          />

          <div>
            <span style={{ fontSize: 12, fontWeight: 800, color: '#67e8f9', letterSpacing: '0.08em', display: 'block', marginBottom: 6 }}>
              {currentAct.actNumber} · NHIỆT ĐỘ: {currentAct.servingTemp}
            </span>
            <h3 style={{ fontFamily: 'var(--gls-heading)', fontSize: 24, margin: '0 0 12px', lineHeight: 1.3, color: '#ffffff' }}>
              {currentAct.title}
            </h3>
            <p style={{ margin: '0 0 16px', fontSize: 15, color: 'var(--gls-text-body)', lineHeight: 1.72 }}>
              {currentAct.scienceStory}
            </p>

            <div
              style={{
                padding: '12px 15px',
                borderRadius: 16,
                background: 'rgba(103, 232, 249, 0.1)',
                border: '1px solid rgba(103, 232, 249, 0.32)',
                marginBottom: 20,
                fontSize: 13.5,
                color: '#e0f2fe',
              }}
            >
              <strong>Làn hương phân tử:</strong> {currentAct.aromaCloud}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <button
                type="button"
                className={`${theme.glassBtn} ${theme.glassBtnAurora}`}
                onClick={handleAddActDish}
              >
                {addedAct ? '✓ Đã Vào Khay Pha Lê' : '+ Chọn Tuyệt Tác Chương Này'}
              </button>
              <Link
                to={`/templates/glassmorphism/menu/${currentAct.dishSlug}`}
                className={theme.glassBtn}
              >
                Xem Cấu Trúc Món <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ============================================================================
   HIGH-CONTRAST 3D GLASS MENU SECTION
   ============================================================================ */
export const GlassmorphismMenuSection: React.FC<{ standalone?: boolean }> = ({
  standalone = false,
}) => {
  useDocumentTheme(
    standalone
      ? 'Thực Đơn Ẩm Thực Phân Tử & Cocktail Khói Lạnh — Aether Prism 38F'
      : 'Aether Prism Lounge — Glassmorphism Molecular Dining',
    '#080c1a'
  );
  const menu = useTemplateMenu('glassmorphism');
  const cart = useTemplateCart('glassmorphism');
  const [addedId, setAddedId] = useState<string | null>(null);

  const handleQuickAdd = (dish: (typeof menu.dishes)[number]) => {
    const ok = cart.quickAddDish(dish, 1);
    if (ok) {
      setAddedId(dish.id);
      window.setTimeout(() => setAddedId((prev) => (prev === dish.id ? null : prev)), 1300);
    }
  };

  return (
    <section id="thuc-don-pha-le" className={theme.sectionPrism}>
      <div className={theme.container}>
        <PrismGlassReveal>
          <span className={theme.prismEyebrow}>
            <Sparkles size={13} /> Thẻ Kính 3D Tương Tác · Độ Tương Phản Sắc Nét Dễ Đọc
          </span>
          <h2 className={theme.prismHeading}>
            {standalone
              ? 'Toàn Bộ Thực Đơn Cầu Hóa Phân Tử, Wagyu Chuông Khói & Cocktail Cực Quang'
              : 'Tuyển Tập Món Phân Tử & Cocktail Trình Diễn Trên Đĩa Pha Lê'}
          </h2>
          <p className={theme.prismLead}>
            Mỗi thẻ món sử dụng nền kính mờ tối độ tương phản cao (&gt;13:1 WCAG AAA) giúp thông tin
            món ăn, thành phần và giá tiền luôn hiển thị rõ ràng tuyệt đối.
          </p>
        </PrismGlassReveal>

        <div className={`${theme.glassPanel} ${theme.glassFilterToolbar}`}>
          <div className={theme.catGlassPills} role="tablist" aria-label="Nhóm thực đơn phân tử">
            <button
              type="button"
              className={`${theme.catGlassBtn} ${
                menu.category === 'all' ? theme.catGlassBtnActive : ''
              }`}
              onClick={() => menu.setCategory('all')}
            >
              Tất Cả Tuyệt Tác
            </button>
            {menu.categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`${theme.catGlassBtn} ${
                  menu.category === cat.id ? theme.catGlassBtnActive : ''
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
              color="#a5f3fc"
              style={{ position: 'absolute', left: 12, top: 14 }}
            />
            <input
              className={theme.glassInput}
              style={{ paddingLeft: 36, height: 42 }}
              placeholder="Tìm sò điệp, Wagyu, quả cầu, cocktail..."
              value={menu.search}
              onChange={(e) => menu.setSearch(e.target.value)}
              aria-label="Tìm món ẩm thực phân tử"
            />
          </div>
        </div>

        {menu.dishes.length === 0 ? (
          <div className={theme.glassPanel} style={{ textAlign: 'center', padding: 46 }}>
            <p style={{ color: 'var(--gls-text-body)', marginBottom: 14 }}>
              Không tìm thấy món ăn hoặc cocktail khớp với từ khóa của quý khách.
            </p>
            <div>
              <button
                type="button"
                className={`${theme.glassBtn} ${theme.glassBtnAurora}`}
                onClick={menu.resetFilters}
              >
                Xem Toàn Bộ Thực Đơn Pha Lê
              </button>
            </div>
          </div>
        ) : (
          <div className={theme.cards3dGrid}>
            {menu.dishes.map((dish, idx) => (
              <PrismGlassReveal key={dish.id} delayMs={(idx % 3) * 65}>
                <PrismTilt3DCard>
                  <Link
                    to={`/templates/glassmorphism/menu/${dish.slug}`}
                    style={{ textDecoration: 'none' }}
                  >
                    <PrismGlassPhoto
                      src={dish.images[0]}
                      alt={dish.name}
                      badgeText={dish.badge}
                    />
                  </Link>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {(dish.dietaryTags ?? []).map((tag) => (
                      <span key={tag} className={theme.prismTagChip}>
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h3 style={{ fontFamily: 'var(--gls-heading)', fontSize: 18.5, margin: 0, lineHeight: 1.34 }}>
                    <Link
                      to={`/templates/glassmorphism/menu/${dish.slug}`}
                      style={{ color: '#ffffff', textDecoration: 'none' }}
                    >
                      {dish.name}
                    </Link>
                  </h3>

                  <p style={{ margin: 0, fontSize: 14, color: 'var(--gls-text-body)', lineHeight: 1.66 }}>
                    {dish.shortDesc}
                  </p>

                  <div
                    style={{
                      marginTop: 'auto',
                      paddingTop: 12,
                      borderTop: '1px solid rgba(165, 243, 252, 0.18)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 8,
                    }}
                  >
                    <span className={theme.pricePrism}>{formatEur(dish.price)}</span>
                    <div style={{ display: 'flex', gap: 7 }}>
                      <Link
                        to={`/templates/glassmorphism/menu/${dish.slug}`}
                        className={theme.glassBtn}
                        style={{ height: 36, padding: '0 13px', fontSize: 12 }}
                      >
                        Chi Tiết
                      </Link>
                      <button
                        type="button"
                        className={`${theme.glassBtn} ${theme.glassBtnAurora}`}
                        style={{ height: 36, padding: '0 13px', fontSize: 12 }}
                        onClick={() => handleQuickAdd(dish)}
                      >
                        {addedId === dish.id ? '✓ Đã Chọn' : '+ Khay Kính'}
                      </button>
                    </div>
                  </div>
                </PrismTilt3DCard>
              </PrismGlassReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

/* ============================================================================
   FROSTED-GLASS POD & ATRIUM BOOKING (/templates/glassmorphism/booking)
   ============================================================================ */
export const GlassmorphismBookingSection: React.FC = () => {
  useDocumentTheme('Đặt Khoang Kính Mờ & Sảnh Cực Quang Tầng 38 — Aether Prism', '#080c1a');
  const booking = useTemplateBooking('glassmorphism');

  return (
    <section id="dat-khoang-kinh" className={theme.sectionAuroraLayer}>
      <div className={theme.container}>
        <PrismGlassReveal>
          <span className={theme.prismEyebrow}>
            <Sparkles size={13} /> Tầng 38 Aqua Prism Tower · Khoang Kính Thông Minh PDLC
          </span>
          <h2 className={theme.prismHeading}>
            Giữ Bàn Tại Sảnh Kính Khúc Xạ Cực Quang Hoặc Quầy Bar Phân Tử
          </h2>
        </PrismGlassReveal>

        <div className={theme.twoColGlass} style={{ marginTop: 26 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {booking.zones.map((zone) => {
              const selected = zone.id === booking.seatingZoneId;
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => booking.selectZone(zone.id)}
                  className={theme.glassPanel}
                  style={{
                    padding: 18,
                    textAlign: 'left',
                    cursor: 'pointer',
                    color: '#ffffff',
                    borderColor: selected ? '#67e8f9' : undefined,
                    boxShadow: selected ? '0 0 0 2px #22d3ee' : undefined,
                  }}
                >
                  <div style={{ display: 'grid', gridTemplateColumns: '132px 1fr', gap: 14, alignItems: 'center' }}>
                    <img
                      src={zone.image}
                      alt={zone.name}
                      style={{ width: 132, aspectRatio: '4 / 3', objectFit: 'cover', borderRadius: 14 }}
                    />
                    <div>
                      <strong style={{ fontFamily: 'var(--gls-heading)', fontSize: 17, display: 'block' }}>
                        {zone.name}
                      </strong>
                      <span style={{ fontSize: 12, color: '#67e8f9', fontWeight: 700 }}>
                        {zone.capacityLabel}
                      </span>
                      <p style={{ margin: '6px 0 0', fontSize: 13.5, color: 'var(--gls-text-body)', lineHeight: 1.55 }}>
                        {zone.description}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className={theme.glassPanel} style={{ padding: 24 }}>
            {booking.confirmedBooking ? (
              <div>
                <span className={theme.prismEyebrow}>
                  <CheckCircle2 size={13} /> Đã Giữ Khoang Kính · Mã {booking.confirmedBooking.bookingRef}
                </span>
                <h3 style={{ fontFamily: 'var(--gls-heading)', fontSize: 24, margin: '0 0 10px' }}>
                  Chào Đón {booking.confirmedBooking.guestName} Lên Tầng 38 Aether Prism!
                </h3>
                <p style={{ color: 'var(--gls-text-body)', lineHeight: 1.7 }}>
                  Không gian: <strong>{booking.confirmedBooking.seatingZoneName}</strong> · Ngày{' '}
                  <strong>{booking.confirmedBooking.date}</strong> lúc{' '}
                  <strong>{booking.confirmedBooking.timeSlot}</strong> ({booking.confirmedBooking.guests} khách).
                </p>
                <button
                  type="button"
                  className={`${theme.glassBtn} ${theme.glassBtnAurora}`}
                  onClick={booking.resetConfirmedBooking}
                >
                  Đặt Thêm Lịch Hẹn Khác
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
                <h3 style={{ fontFamily: 'var(--gls-heading)', fontSize: 21, margin: 0 }}>
                  Phiếu Đặt Khoang Kính &amp; Thực Đơn Trình Diễn
                </h3>

                <div className={theme.fieldTwoCol}>
                  <div>
                    <label className={theme.fieldLabel}>Họ và tên quý khách *</label>
                    <input
                      className={theme.glassInput}
                      placeholder="VD: Đặng Minh Triết"
                      value={booking.guestName}
                      onChange={(e) => booking.setGuestName(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={theme.fieldLabel}>Số điện thoại *</label>
                    <input
                      className={theme.glassInput}
                      placeholder="0908 383 838"
                      value={booking.phone}
                      onChange={(e) => booking.setPhone(e.target.value)}
                    />
                  </div>
                </div>

                <div className={theme.fieldTwoCol}>
                  <div>
                    <label className={theme.fieldLabel}>Ngày trải nghiệm *</label>
                    <input
                      type="date"
                      className={theme.glassInput}
                      value={booking.date}
                      onChange={(e) => booking.setDate(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={theme.fieldLabel}>Khung giờ lên tháp *</label>
                    <select
                      className={theme.glassSelect}
                      value={booking.timeSlot}
                      onChange={(e) => booking.setTimeSlot(e.target.value)}
                    >
                      {booking.timeSlots.map((slot) => (
                        <option key={slot.time} value={slot.time} disabled={slot.isFull}>
                          {slot.time} ({slot.isFull ? 'Đã kín' : `Còn ${slot.remainingTables} bàn`})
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
                      max={booking.activeZone?.maxGuests ?? 12}
                      className={theme.glassInput}
                      value={booking.guests}
                      onChange={(e) => booking.setGuests(Number(e.target.value))}
                    />
                  </div>
                  <div>
                    <label className={theme.fieldLabel}>Dịp trải nghiệm</label>
                    <select
                      className={theme.glassSelect}
                      value={booking.occasion}
                      onChange={(e) => booking.setOccasion(e.target.value)}
                    >
                      <option>Tiệc tối ẩm thực phân tử 4 chương</option>
                      <option>Kỷ niệm lãng mạn &amp; Cocktail bóng khói</option>
                      <option>Tiếp khách sáng tạo tại Khoang Kính Mờ PDLC</option>
                      <option>Thưởng thức Mixology không cồn Zero-Proof</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className={theme.fieldLabel}>
                    Lưu ý dị ứng thực phẩm hoặc yêu cầu bật kính mờ riêng tư
                  </label>
                  <textarea
                    className={theme.glassTextarea}
                    placeholder="VD: Không dùng động vật có vỏ, chuẩn bị quả cầu Isomalt kèm thiệp kỷ niệm..."
                    value={booking.specialRequest}
                    onChange={(e) => booking.setSpecialRequest(e.target.value)}
                  />
                </div>

                {booking.bookingError && (
                  <div style={{ color: '#f9a8d4', fontSize: 13.5, fontWeight: 700 }}>
                    {booking.bookingError}
                  </div>
                )}

                <button
                  type="submit"
                  className={`${theme.glassBtn} ${theme.glassBtnAurora}`}
                  style={{ height: 46 }}
                >
                  Xác Nhận Giữ Chỗ Tại Aether Prism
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
   PROMOTIONS SECTION (/templates/glassmorphism/promotions)
   ============================================================================ */
export const GlassmorphismPromotionsSection: React.FC = () => {
  useDocumentTheme('Ưu Đãi Cực Quang & Thẻ Hội Viên SSO — Aether Prism', '#080c1a');
  const cart = useTemplateCart('glassmorphism');
  const navigate = useNavigate();
  const [copied, setCopied] = useState<string | null>(null);
  const [msg, setMsg] = useState('');

  return (
    <section className={theme.sectionPrism}>
      <div className={theme.container}>
        <PrismGlassReveal>
          <span className={theme.prismEyebrow}>
            <Sparkles size={13} /> Đặc Quyền Cực Quang · Ưu Đãi Thực Đơn Phân Tử &amp; SSO
          </span>
          <h2 className={theme.prismHeading}>
            Thẻ Ưu Đãi Pha Lê &amp; Quyền Lợi Thành Viên Aether SSO
          </h2>
        </PrismGlassReveal>

        {msg && (
          <div
            className={theme.glassPanel}
            style={{
              padding: 14,
              borderRadius: 16,
              borderColor: '#67e8f9',
              color: '#cffafe',
              marginBottom: 18,
              fontSize: 14,
            }}
          >
            {msg}
          </div>
        )}

        <div className={theme.threeColGlass} style={{ marginTop: 24 }}>
          {cart.vouchers.map((v, idx) => (
            <PrismGlassReveal key={v.code} delayMs={idx * 70}>
              <PrismTilt3DCard>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span
                    style={{
                      background: 'linear-gradient(135deg, #0891b2 0%, #7e22ce 100%)',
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
                  <small style={{ color: 'var(--gls-text-muted)', fontWeight: 700 }}>
                    Đơn từ {formatEur(v.minOrderAmount)}
                  </small>
                </div>

                <h3 style={{ fontFamily: 'var(--gls-heading)', fontSize: 19.5, margin: 0, lineHeight: 1.35 }}>
                  {v.title}
                </h3>
                <p style={{ margin: 0, fontSize: 14, color: 'var(--gls-text-body)', lineHeight: 1.62 }}>
                  {v.subtitle}
                </p>

                <div style={{ display: 'flex', gap: 8, marginTop: 'auto', paddingTop: 10 }}>
                  <button
                    type="button"
                    className={theme.glassBtn}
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
                    className={`${theme.glassBtn} ${theme.glassBtnAurora}`}
                    onClick={() => {
                      const ok = cart.applyVoucher(v.code);
                      if (ok) {
                        navigate('/templates/glassmorphism/cart');
                      } else {
                        setMsg(
                          `Vui lòng chọn món vào Khay Pha Lê đạt từ ${formatEur(
                            v.minOrderAmount
                          )} để kích hoạt mã ${v.code}.`
                        );
                      }
                    }}
                  >
                    Áp Dụng
                  </button>
                </div>
              </PrismTilt3DCard>
            </PrismGlassReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ============================================================================
   REVIEWS & CONTACT SECTION (/templates/glassmorphism/reviews & /contact)
   ============================================================================ */
export const GlassmorphismReviewsAndContactSection: React.FC<{
  mode?: 'both' | 'reviews' | 'contact';
}> = ({ mode = 'both' }) => {
  const { user } = useSharedAuth();
  const engagement = useTemplateEngagement('glassmorphism');

  const [revName, setRevName] = useState(user?.fullName ?? '');
  const [revRole, setRevRole] = useState('Thưởng thức thực đơn 4 chương tại Sảnh Kính');
  const [revRating, setRevRating] = useState(5);
  const [revText, setRevText] = useState('');

  const [cName, setCName] = useState(user?.fullName ?? '');
  const [cInfo, setCInfo] = useState(user?.email ?? '');
  const [cTopic, setCTopic] = useState('Đặt Tiệc Riêng Tại Khoang Kính Thông Minh PDLC');
  const [cMsg, setCMsg] = useState('');

  return (
    <>
      {(mode === 'both' || mode === 'reviews') && (
        <section className={theme.sectionAuroraLayer}>
          <div className={theme.container}>
            <PrismGlassReveal>
              <span className={theme.prismEyebrow}>
                 Phản Hồi Thực Khách · Điểm Đánh Giá {engagement.averageRating} / 5.0 ★
              </span>
              <h2 className={theme.prismHeading}>
                Dư Âm Khúc Xạ Từ Những Đêm Tiệc Phân Tử Tầng 38
              </h2>
            </PrismGlassReveal>

            <div className={theme.twoColGlass} style={{ marginTop: 26 }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {engagement.reviews.map((rv) => (
                  <blockquote
                    key={rv.id}
                    className={theme.glassPanel}
                    style={{ margin: 0, padding: 20, display: 'flex', flexDirection: 'column', gap: 10 }}
                  >
                    <div style={{ color: '#67e8f9' }}>
                      {Array.from({ length: rv.rating }).map((_, idx) => (
                        <Star key={idx} size={14} fill="#67e8f9" style={{ marginRight: 3 }} />
                      ))}
                    </div>
                    <p style={{ fontSize: 16, lineHeight: 1.68, margin: 0, color: '#ffffff' }}>
                      “{rv.comment}”
                    </p>
                    <footer style={{ fontSize: 13, color: 'var(--gls-text-muted)' }}>
                      <strong style={{ color: '#a5f3fc' }}>{rv.authorName}</strong> ·{' '}
                      {rv.occasionOrRole} ({rv.createdAt})
                    </footer>
                  </blockquote>
                ))}
              </div>

              <div className={theme.glassPanel} style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 12 }}>
                <h3 style={{ fontFamily: 'var(--gls-heading)', fontSize: 21, margin: 0 }}>
                  Chia Sẻ Trải Nghiệm Tại Aether Prism
                </h3>
                <input
                  className={theme.glassInput}
                  placeholder="Tên của quý khách *"
                  value={revName}
                  onChange={(e) => setRevName(e.target.value)}
                />
                <div className={theme.fieldTwoCol}>
                  <input
                    className={theme.glassInput}
                    placeholder="Chương món / Dịp trải nghiệm"
                    value={revRole}
                    onChange={(e) => setRevRole(e.target.value)}
                  />
                  <select
                    className={theme.glassSelect}
                    value={revRating}
                    onChange={(e) => setRevRating(Number(e.target.value))}
                  >
                    {[5, 4, 3, 2, 1].map((n) => (
                      <option key={n} value={n}>
                        {n} Sao Tinh Xảo
                      </option>
                    ))}
                  </select>
                </div>
                <textarea
                  className={theme.glassTextarea}
                  placeholder="Chia sẻ cảm nhận về viên ngọc cầu hóa, chuông khói Wagyu hay không gian kính..."
                  value={revText}
                  onChange={(e) => setRevText(e.target.value)}
                />
                {engagement.reviewError && (
                  <div style={{ color: '#f9a8d4', fontSize: 13.5 }}>{engagement.reviewError}</div>
                )}
                <button
                  type="button"
                  className={`${theme.glassBtn} ${theme.glassBtnAurora}`}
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
                  Lưu Vào Nhật Ký Pha Lê
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {(mode === 'both' || mode === 'contact') && (
        <section className={theme.sectionPrism} style={{ borderBottom: 'none' }}>
          <div className={theme.container}>
            <div className={theme.twoColGlass}>
              <div>
                <span className={theme.prismEyebrow}>Thang Máy Kính Riêng · Tầng 38 Quận 1</span>
                <h2 className={theme.prismHeading}>
                  Tọa Độ Aether Prism Lounge Tại Đỉnh Tháp Aqua Prism Tower
                </h2>
                <p className={theme.prismLead} style={{ marginBottom: 20 }}>
                  Quý khách sử dụng thang máy tốc độ cao Sảnh B để lên thẳng Tầng 38. Nhận thiết kế
                  tiệc ra mắt sản phẩm công nghệ, thời trang và thực đơn phân tử cá nhân hóa.
                </p>

                <div className={theme.glassPanel} style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <div>
                    <MapPin size={15} color="#67e8f9" style={{ verticalAlign: 'middle', marginRight: 8 }} />
                    Tầng 38 Aqua Prism Tower, Quận 1, TP. Hồ Chí Minh
                  </div>
                  <div>
                    <Phone size={15} color="#67e8f9" style={{ verticalAlign: 'middle', marginRight: 8 }} />
                    Concierge đặt bàn &amp; sự kiện: 028 3888 3838
                  </div>
                  <div>
                    <Clock size={15} color="#67e8f9" style={{ verticalAlign: 'middle', marginRight: 8 }} />
                    Thứ Ba – Chủ Nhật · 17:00 – 00:30
                  </div>
                </div>
              </div>

              <div className={theme.glassPanel} style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 12 }}>
                <h3 style={{ fontFamily: 'var(--gls-heading)', fontSize: 21, margin: 0 }}>
                  Liên Hệ Đặt Khoang Kính &amp; Sự Kiện Nghệ Thuật
                </h3>
                {engagement.lastSubmittedContact ? (
                  <div>
                    <p style={{ color: 'var(--gls-text-body)', lineHeight: 1.7 }}>
                      Cảm ơn quý khách! Yêu cầu mã{' '}
                      <strong style={{ color: '#a5f3fc' }}>
                        {engagement.lastSubmittedContact.inquiryId}
                      </strong>{' '}
                      đã được chuyển tới Concierge Tầng 38. Chúng tôi sẽ phản hồi qua{' '}
                      <strong>{engagement.lastSubmittedContact.emailOrPhone}</strong> sớm nhất.
                    </p>
                    <button
                      type="button"
                      className={theme.glassBtn}
                      onClick={engagement.resetContactSuccess}
                    >
                      Gửi Yêu Cầu Mới
                    </button>
                  </div>
                ) : (
                  <>
                    <input
                      className={theme.glassInput}
                      placeholder="Họ và tên quý khách *"
                      value={cName}
                      onChange={(e) => setCName(e.target.value)}
                    />
                    <input
                      className={theme.glassInput}
                      placeholder="Email hoặc Số điện thoại *"
                      value={cInfo}
                      onChange={(e) => setCInfo(e.target.value)}
                    />
                    <select
                      className={theme.glassSelect}
                      value={cTopic}
                      onChange={(e) => setCTopic(e.target.value)}
                    >
                      <option>Đặt Tiệc Riêng Tại Khoang Kính Thông Minh PDLC</option>
                      <option>Thiết Kế Thực Đơn Tasting Menu &amp; Cocktail Theo Thương Hiệu</option>
                      <option>Bao Trọn Sảnh Kính Cực Quang Cho Sự Kiện Tối</option>
                    </select>
                    <textarea
                      className={theme.glassTextarea}
                      placeholder="Số khách dự kiến, ngày giờ và yêu cầu trải nghiệm (tối thiểu 10 ký tự) *"
                      value={cMsg}
                      onChange={(e) => setCMsg(e.target.value)}
                    />
                    {engagement.contactError && (
                      <div style={{ color: '#f9a8d4', fontSize: 13.5 }}>{engagement.contactError}</div>
                    )}
                    <button
                      type="button"
                      className={`${theme.glassBtn} ${theme.glassBtnAurora}`}
                      onClick={() =>
                        engagement.sendContact({
                          name: cName,
                          emailOrPhone: cInfo,
                          topic: cTopic,
                          message: cMsg,
                        })
                      }
                    >
                      <Send size={14} /> Gửi Tới Concierge Aether Prism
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
   1. FLAGSHIP HOMEPAGE (/templates/glassmorphism)
   ============================================================================ */
export const GlassmorphismHomeView: React.FC = () => {
  useDocumentTheme('Aether Prism Lounge — Glassmorphism Molecular Dining (Tầng 38)', '#080c1a');

  return (
    <div>
      {/* 1. LAYERED TRANSPARENT GLASS HERO (Glass Panels + Aurora Gradient + Floating Elements + Glass Reveal) */}
      <section className={theme.prismHero}>
        <div className={`${theme.container} ${theme.heroLayeredGrid}`}>
          <div>
            <PrismGlassReveal>
              <span className={theme.prismEyebrow}>
                <Sparkles size={13} /> Layered Glass Architecture · Molecular Tasting 38F
              </span>
              <h1 className={theme.heroTitle}>
                Giao Hòa Ánh Sáng Cực Quang &amp;{' '}
                <span className={theme.auroraTextGradient}>Ẩm Thực Phân Tử Pha Lê</span> Giữa Tầng
                Mây
              </h1>
              <p className={theme.prismLead}>
                Trải nghiệm bàn tiệc đương đại trên những phiến kính mờ đa lớp có độ tương phản sắc
                nét: từ viên ngọc cầu hóa Dashi nhím biển, Wagyu A5 mở chuông khói gỗ tuyết tùng tới
                quả cầu đường Isomalt lấp lánh.
              </p>
            </PrismGlassReveal>

            <PrismGlassReveal delayMs={100}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 24 }}>
                <Link
                  to="/templates/glassmorphism/menu"
                  className={`${theme.glassBtn} ${theme.glassBtnAurora}`}
                  style={{ height: 46, padding: '0 22px' }}
                >
                  Khám Phá Thực Đơn Phân Tử <ArrowRight size={15} />
                </Link>
                <button
                  type="button"
                  className={theme.glassBtn}
                  style={{ height: 46, padding: '0 20px' }}
                  onClick={() => scrollToSection('hanh-trinh-phan-tu')}
                >
                  Xem Hành Trình 4 Chương
                </button>
              </div>

              <div className={theme.threeColGlass} style={{ marginTop: 28, gap: 12 }}>
                <div className={theme.glassPanel} style={{ padding: '13px 15px', borderRadius: 18 }}>
                  <strong style={{ color: '#a5f3fc', display: 'block', fontSize: 15 }}>
                    55.5°C Sous-Vide
                  </strong>
                  <span style={{ fontSize: 12.5, color: 'var(--gls-text-body)' }}>
                    Chuẩn nhiệt phân tử tới từng 0.1°C
                  </span>
                </div>
                <div className={theme.glassPanel} style={{ padding: '13px 15px', borderRadius: 18 }}>
                  <strong style={{ color: '#e9d5ff', display: 'block', fontSize: 15 }}>
                    Cầu Hóa Spherification
                  </strong>
                  <span style={{ fontSize: 12.5, color: 'var(--gls-text-body)' }}>
                    Ngọc nước dùng vỡ tan tinh chất biển
                  </span>
                </div>
                <div className={theme.glassPanel} style={{ padding: '13px 15px', borderRadius: 18 }}>
                  <strong style={{ color: '#fbcfe8', display: 'block', fontSize: 15 }}>
                    Khoang Kính PDLC
                  </strong>
                  <span style={{ fontSize: 12.5, color: 'var(--gls-text-body)' }}>
                    Đổi độ mờ riêng tư chỉ với 1 chạm
                  </span>
                </div>
              </div>
            </PrismGlassReveal>
          </div>

          {/* Transparent Multi-Layer Glass Stage with Floating Elements */}
          <div className={theme.layeredGlassStage}>
            <div className={theme.backGlassLayer} aria-hidden="true" />

            <FloatingGlassElement className={theme.floatingChipTop}>
              <span style={{ fontSize: 10.5, fontWeight: 800, color: '#67e8f9', display: 'block' }}>
                LIQUID NITROGEN &amp; YUZU AIR
              </span>
              <strong style={{ fontSize: 13.5, color: '#ffffff' }}>
                Sò Điệp Hokkaido Sương Lạnh 4°C
              </strong>
            </FloatingGlassElement>

            <div className={`${theme.glassPanel} ${theme.frontGlassShowcase}`}>
              <PrismGlassPhoto
                src={IMG.luxury.scallop}
                alt="Tuyệt tác Sò Điệp Hokkaido Bọt Khí Chanh Yuzu tại Aether Prism"
                badgeText="AETHER SIGNATURE · ACT I"
              />
              <div style={{ marginTop: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                <div>
                  <strong style={{ fontSize: 16, color: '#ffffff', display: 'block' }}>
                    Tasting Menu 4 Chương Khúc Xạ
                  </strong>
                  <span style={{ fontSize: 12.5, color: 'var(--gls-text-body)' }}>
                    Ghép đôi cùng Clarified Cocktail bóng khói thơm
                  </span>
                </div>
                <span className={theme.prismTagChip}>38F SKY-ATRIUM</span>
              </div>
            </div>

            <FloatingGlassElement delaySec={1.9} className={theme.floatingChipBottom}>
              <span style={{ fontSize: 10.5, fontWeight: 800, color: '#e9d5ff', display: 'block' }}>
                AROMA BUBBLE MIXOLOGY
              </span>
              <strong style={{ fontSize: 13.5, color: '#ffffff' }}>
                Cocktail Đổi Sắc Cực Quang
              </strong>
            </FloatingGlassElement>
          </div>
        </div>
      </section>

      {/* 2. 4-ACT MOLECULAR PRISM EXPLORER */}
      <MolecularPrismExplorerSection />

      {/* 3. 3D GLASS MENU */}
      <GlassmorphismMenuSection />

      {/* 4. BOOKING */}
      <GlassmorphismBookingSection />

      {/* 5. PROMOTIONS */}
      <GlassmorphismPromotionsSection />

      {/* 6. REVIEWS & CONTACT */}
      <GlassmorphismReviewsAndContactSection mode="both" />
    </div>
  );
};

/* ============================================================================
   2. DISH DETAIL VIEW (/templates/glassmorphism/menu/:dishSlug)
   ============================================================================ */
export const GlassmorphismDishDetailView: React.FC = () => {
  const { dishSlug } = useParams<{ dishSlug: string }>();
  const navigate = useNavigate();
  const cart = useTemplateCart('glassmorphism');

  const dish = dishSlug ? getDishBySlug('glassmorphism', dishSlug) : undefined;
  useDocumentTheme(
    dish ? `${dish.name} — Aether Prism Lounge` : 'Tuyệt Tác Phân Tử — Aether Prism',
    '#080c1a'
  );

  const [selectedChoices, setSelectedChoices] = useState<Record<string, string>>(() => {
    const map: Record<string, string> = {};
    dish?.optionGroups.forEach((g) => {
      if (g.choices[0]) map[g.id] = g.choices[0].id;
    });
    return map;
  });
  const [withElixir, setWithElixir] = useState(false);
  const [note, setNote] = useState('');
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  if (!dish) {
    return (
      <section className={theme.sectionPrism}>
        <div className={theme.container}>
          <div className={theme.glassPanel} style={{ textAlign: 'center', padding: 48 }}>
            <h1 style={{ fontFamily: 'var(--gls-heading)', fontSize: 27 }}>
              Không tìm thấy món phân tử này trên thực đơn Aether Prism
            </h1>
            <div>
              <Link
                to="/templates/glassmorphism/menu"
                className={`${theme.glassBtn} ${theme.glassBtnAurora}`}
              >
                Quay Lại Thực Đơn Phân Tử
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
    }, 0) + (withElixir && dish.drinkPairing ? dish.drinkPairing.extraPrice : 0);

  const unitPrice = dish.price + optionsExtra;

  const handleAddConfigured = () => {
    const labels = dish.optionGroups
      .map((g) => g.choices.find((c) => c.id === selectedChoices[g.id])?.label)
      .filter(Boolean) as string[];
    if (withElixir && dish.drinkPairing) {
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
      selectedOptionsLabel: labels.length > 0 ? labels.join(' · ') : 'Chuẩn trình diễn Aether Prism',
      kitchenNote: note,
    });
    if (ok) {
      setAdded(true);
      window.setTimeout(() => setAdded(false), 1400);
    }
  };

  return (
    <section className={theme.sectionPrism}>
      <div className={theme.container}>
        <Link
          to="/templates/glassmorphism/menu"
          className={theme.glassBtn}
          style={{ marginBottom: 22 }}
        >
          <ArrowLeft size={14} /> Quay Lại Thực Đơn Phân Tử
        </Link>

        <div className={theme.twoColGlass}>
          <div>
            <DishZoomLens
              src={dish.images[0]}
              alt={dish.name}
              zoom={1.9}
              className={theme.glassPanel}
            />
          </div>

          <div className={theme.glassPanel} style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {(dish.dietaryTags ?? []).map((t) => (
                <span key={t} className={theme.prismTagChip}>
                  {t}
                </span>
              ))}
              <span className={theme.prismTagChip}>Trình diễn {dish.prepMinutes} phút</span>
            </div>

            <h1 style={{ fontFamily: 'var(--gls-heading)', fontSize: 28, margin: 0, lineHeight: 1.25 }}>
              {dish.name}
            </h1>
            {dish.subtitle && (
              <p style={{ margin: 0, color: '#a5f3fc', fontWeight: 700, fontSize: 14 }}>
                {dish.subtitle}
              </p>
            )}
            <p style={{ margin: 0, color: 'var(--gls-text-body)', lineHeight: 1.72 }}>
              {dish.storyDesc ?? dish.shortDesc}
            </p>

            <div style={{ background: 'rgba(8, 12, 26, 0.72)', border: '1px solid var(--gls-rim)', borderRadius: 16, padding: 14 }}>
              <strong style={{ fontSize: 13, display: 'block', marginBottom: 6, color: '#a5f3fc' }}>
                Cấu trúc nguyên liệu &amp; kỹ thuật phân tử:
              </strong>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13.5, color: 'var(--gls-text-body)' }}>
                {dish.ingredients.map((ing) => (
                  <li key={ing}>{ing}</li>
                ))}
              </ul>
              {dish.allergens.length > 0 && (
                <div style={{ marginTop: 8, fontSize: 12, color: 'var(--gls-text-muted)' }}>
                  Lưu ý thành phần dị ứng: {dish.allergens.join(', ')}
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
                            ? '1.5px solid #67e8f9'
                            : '1px solid var(--gls-rim)',
                        background:
                          selectedChoices[group.id] === ch.id
                            ? 'rgba(34, 211, 238, 0.18)'
                            : 'rgba(8, 12, 26, 0.7)',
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
                  borderRadius: 14,
                  background: 'rgba(126, 34, 206, 0.22)',
                  border: '1px solid rgba(192, 132, 252, 0.45)',
                  cursor: 'pointer',
                }}
              >
                <input
                  type="checkbox"
                  checked={withElixir}
                  onChange={(e) => setWithElixir(e.target.checked)}
                  style={{ marginRight: 8 }}
                />
                <strong>
                  Ghép đôi Clarified Cocktail: {dish.drinkPairing.name} (+
                  {formatEur(dish.drinkPairing.extraPrice)})
                </strong>
                <div style={{ fontSize: 12.5, color: 'var(--gls-text-body)', marginTop: 4 }}>
                  {dish.drinkPairing.note}
                </div>
              </label>
            )}

            <div>
              <label className={theme.fieldLabel}>Ghi chú cho Bếp Phân Tử</label>
              <input
                className={theme.glassInput}
                placeholder="VD: Dị ứng giáp xác, yêu cầu trình diễn mở chuông khói tại bàn..."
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
                borderTop: '1px solid var(--gls-rim)',
              }}
            >
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                <button
                  type="button"
                  className={theme.glassBtn}
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                >
                  −
                </button>
                <strong style={{ fontSize: 18 }}>{qty}</strong>
                <button
                  type="button"
                  className={theme.glassBtn}
                  onClick={() => setQty((q) => q + 1)}
                >
                  +
                </button>
              </div>
              <strong className={theme.pricePrism} style={{ fontSize: 27 }}>
                {formatEur(unitPrice * qty)}
              </strong>
            </div>

            <div className={theme.fieldTwoCol}>
              <button
                type="button"
                className={theme.glassBtn}
                onClick={handleAddConfigured}
              >
                {added ? '✓ Đã Vào Khay Pha Lê' : '+ Thêm Vào Khay Pha Lê'}
              </button>
              <button
                type="button"
                className={`${theme.glassBtn} ${theme.glassBtnAurora}`}
                onClick={() => {
                  handleAddConfigured();
                  navigate('/templates/glassmorphism/cart');
                }}
              >
                Đặt Tiệc Ngay →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ============================================================================
   3. CRYSTAL TRAY CART & CHECKOUT (/templates/glassmorphism/cart & /checkout)
   ============================================================================ */
export const GlassmorphismCartCheckoutView: React.FC = () => {
  useDocumentTheme('Khay Pha Lê & Xác Nhận Bàn Tiệc — Aether Prism 38F', '#080c1a');
  const { user } = useSharedAuth();
  const cart = useTemplateCart('glassmorphism');

  const [fulfillment, setFulfillment] = useState<FulfillmentType>('dine_in_table');
  const [cName, setCName] = useState(user?.fullName ?? '');
  const [cPhone, setCPhone] = useState(user?.phone ?? '');
  const [cEmail, setCEmail] = useState(user?.email ?? '');
  const [cAddress, setCAddress] = useState(user?.defaultAddress ?? '');
  const [cBookingRef, setCBookingRef] = useState('');
  const [cNote, setCNote] = useState('');

  const pricing = cart.getPricingForFulfillment(fulfillment);

  return (
    <section className={theme.sectionPrism}>
      <div className={theme.container}>
        <span className={theme.prismEyebrow}>
          <Sparkles size={13} /> Crystal Tasting Tray · Trình Diễn Tầng 38 &amp; Hộp Lạnh Bảo Ôn
        </span>
        <h1 className={theme.prismHeading}>Khay Pha Lê Đã Chọn &amp; Xác Nhận Trải Nghiệm</h1>

        {cart.lastCreatedOrder ? (
          <div className={theme.glassPanel} style={{ maxWidth: 660, padding: 26, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <span className={theme.prismEyebrow}>
              Đã Ghi Nhận Tại Bếp Phân Tử · Mã Phiếu {cart.lastCreatedOrder.orderId}
            </span>
            <h2 style={{ fontFamily: 'var(--gls-heading)', fontSize: 26, margin: 0 }}>
              Trân Trọng Cảm Ơn {cart.lastCreatedOrder.customerName}!
            </h2>
            <p style={{ color: 'var(--gls-text-body)', lineHeight: 1.72, margin: 0 }}>
              Hình thức phục vụ: <strong>{cart.lastCreatedOrder.addressOrPickupInfo}</strong> · Tổng
              thanh toán:{' '}
              <strong style={{ color: '#a5f3fc' }}>
                {formatEur(cart.lastCreatedOrder.totalAmount)}
              </strong>
              .
            </p>
            <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
              <Link
                to="/templates/glassmorphism/menu"
                className={`${theme.glassBtn} ${theme.glassBtnAurora}`}
              >
                Quay Lại Thực Đơn Phân Tử
              </Link>
              <Link to="/templates/glassmorphism/account" className={theme.glassBtn}>
                Xem Hồ Sơ Aether SSO
              </Link>
            </div>
          </div>
        ) : cart.items.length === 0 ? (
          <div className={theme.glassPanel} style={{ textAlign: 'center', padding: 48 }}>
            <p style={{ color: 'var(--gls-text-body)', marginBottom: 16 }}>
              Khay Pha Lê của quý khách hiện chưa có món ăn hoặc cocktail nào.
            </p>
            <div>
              <Link
                to="/templates/glassmorphism/menu"
                className={`${theme.glassBtn} ${theme.glassBtnAurora}`}
              >
                Khám Phá Thực Đơn Ẩm Thực Phân Tử
              </Link>
            </div>
          </div>
        ) : (
          <div className={theme.twoColGlass}>
            <div className={theme.glassPanel} style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 12 }}>
              <h2 style={{ fontFamily: 'var(--gls-heading)', fontSize: 21, margin: 0 }}>
                Danh Sách Tuyệt Tác Đã Chọn ({cart.totalCount})
              </h2>

              {cart.items.map((item) => (
                <div
                  key={item.lineKey}
                  style={{
                    padding: '12px 0',
                    borderBottom: '1px solid var(--gls-rim)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: 12,
                  }}
                >
                  <div>
                    <strong style={{ fontFamily: 'var(--gls-heading)', fontSize: 16.5, display: 'block' }}>
                      {item.name}
                    </strong>
                    <span style={{ fontSize: 12.5, color: 'var(--gls-text-muted)' }}>
                      {item.selectedOptionsLabel}
                    </span>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <strong className={theme.pricePrism} style={{ fontSize: 18 }}>
                      {formatEur((item.basePrice + item.optionsExtra) * item.quantity)}
                    </strong>
                    <div style={{ display: 'inline-flex', gap: 6, marginTop: 6 }}>
                      <button
                        type="button"
                        className={theme.glassBtn}
                        style={{ height: 28, padding: '0 9px' }}
                        onClick={() => cart.changeQty(item.lineKey, -1)}
                      >
                        −
                      </button>
                      <span style={{ padding: '3px 4px', fontWeight: 800 }}>{item.quantity}</span>
                      <button
                        type="button"
                        className={theme.glassBtn}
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
                  className={theme.glassInput}
                  placeholder="Mã ưu đãi (VD: PRISM15, WELCOME2EUR)"
                  value={cart.voucherCodeInput}
                  onChange={(e) => cart.setVoucherCodeInput(e.target.value)}
                />
                <button
                  type="button"
                  className={theme.glassBtn}
                  onClick={() => cart.applyVoucher()}
                >
                  Áp Mã
                </button>
              </div>
              {cart.appliedVoucher && (
                <div style={{ fontSize: 13.5, color: '#a5f3fc', fontWeight: 700 }}>
                  ✓ Đã áp dụng mã {cart.appliedVoucher.code} (−{formatEur(cart.discountAmount)})
                </div>
              )}
            </div>

            <div className={theme.glassPanel} style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 12 }}>
              <h2 style={{ fontFamily: 'var(--gls-heading)', fontSize: 21, margin: 0 }}>
                Phương Thức Trải Nghiệm
              </h2>

              <select
                className={theme.glassSelect}
                value={fulfillment}
                onChange={(e) => setFulfillment(e.target.value as FulfillmentType)}
              >
                <option value="dine_in_table">
                  Trình diễn trực tiếp tại Bàn Kính Tầng 38 Aqua Prism (0,00 € phí đóng hộp)
                </option>
                <option value="delivery">
                  Giao Hộp Acrylic Bảo Ôn Kèm Đá Khô Giữ Lạnh Tận Nơi
                </option>
                <option value="pickup">
                  Nhận Hộp Thiết Kế Tại Sảnh Concierge Aqua Prism Tower
                </option>
              </select>

              <div className={theme.fieldTwoCol}>
                <input
                  className={theme.glassInput}
                  placeholder="Họ và tên quý khách *"
                  value={cName}
                  onChange={(e) => setCName(e.target.value)}
                />
                <input
                  className={theme.glassInput}
                  placeholder="Số điện thoại *"
                  value={cPhone}
                  onChange={(e) => setCPhone(e.target.value)}
                />
              </div>

              <input
                className={theme.glassInput}
                placeholder="Email nhận xác nhận (Tùy chọn)"
                value={cEmail}
                onChange={(e) => setCEmail(e.target.value)}
              />

              {fulfillment === 'delivery' && (
                <input
                  className={theme.glassInput}
                  placeholder="Địa chỉ nhận hộp bảo ôn *"
                  value={cAddress}
                  onChange={(e) => setCAddress(e.target.value)}
                />
              )}

              {fulfillment === 'dine_in_table' && (
                <input
                  className={theme.glassInput}
                  placeholder="Mã đặt khoang kính (nếu có)"
                  value={cBookingRef}
                  onChange={(e) => setCBookingRef(e.target.value)}
                />
              )}

              <input
                className={theme.glassInput}
                placeholder="Ghi chú dị ứng hoặc lời chúc kỷ niệm..."
                value={cNote}
                onChange={(e) => setCNote(e.target.value)}
              />

              <div
                style={{
                  borderTop: '1px solid var(--gls-rim)',
                  paddingTop: 12,
                  fontSize: 14,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Tạm tính thực đơn:</span>
                  <span>{formatEur(pricing.subtotal)}</span>
                </div>
                {cart.discountAmount > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#a5f3fc', fontWeight: 700 }}>
                    <span>Ưu đãi Aether Prism:</span>
                    <span>−{formatEur(cart.discountAmount)}</span>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Hộp bảo ôn đa lớp:</span>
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
                    fontFamily: 'var(--gls-heading)',
                    fontSize: 21,
                    marginTop: 6,
                  }}
                >
                  <strong>Tổng thanh toán:</strong>
                  <strong className={theme.pricePrism}>{formatEur(pricing.totalAmount)}</strong>
                </div>
              </div>

              {cart.cartError && (
                <div style={{ color: '#f9a8d4', fontSize: 13.5 }}>{cart.cartError}</div>
              )}

              <button
                type="button"
                className={`${theme.glassBtn} ${theme.glassBtnAurora}`}
                style={{ height: 46 }}
                onClick={() =>
                  cart.placeOrder({
                    customerName: cName,
                    phone: cPhone,
                    email: cEmail,
                    fulfillmentType: fulfillment,
                    address: cAddress,
                    bookingRef: cBookingRef,
                    paymentMethod: 'Thanh toán Thẻ Tín Dụng / Apple Pay tại Tầng 38',
                    note: cNote,
                  })
                }
              >
                Xác Nhận Đặt Thực Đơn ({formatEur(pricing.totalAmount)})
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

/* ============================================================================
   4. SHARED SSO AETHER MEMBER ACCOUNT (/templates/glassmorphism/account)
   ============================================================================ */
export const GlassmorphismAccountView: React.FC = () => {
  useDocumentTheme('Thẻ Hội Viên Aether ID SSO — Aether Prism Lounge', '#080c1a');
  const auth = useSharedAuth();
  const cart = useTemplateCart('glassmorphism');
  const booking = useTemplateBooking('glassmorphism');

  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');

  return (
    <section className={theme.sectionAuroraLayer}>
      <div className={theme.container}>
        <span className={theme.prismEyebrow}>
          Aether Prism Society · Tài Khoản SSO Liên Thông 14 Nhà Hàng
        </span>
        <h1 className={theme.prismHeading}>
          {auth.user
            ? `Chào Mừng Trở Lại, ${auth.user.fullName}`
            : 'Đăng Nhập Hội Viên Aether Prism SSO'}
        </h1>

        {!auth.user ? (
          <div className={theme.glassPanel} style={{ maxWidth: 520, padding: 24, display: 'flex', flexDirection: 'column', gap: 13 }}>
            <div style={{ display: 'flex', gap: 10 }}>
              <button
                type="button"
                className={`${theme.glassBtn} ${mode === 'login' ? theme.glassBtnAurora : ''}`}
                onClick={() => {
                  setMode('login');
                  setErr('');
                }}
              >
                Đăng Nhập SSO
              </button>
              <button
                type="button"
                className={`${theme.glassBtn} ${mode === 'register' ? theme.glassBtnAurora : ''}`}
                onClick={() => {
                  setMode('register');
                  setErr('');
                }}
              >
                Đăng Ký Aether ID
              </button>
            </div>

            {mode === 'register' && (
              <>
                <input
                  className={theme.glassInput}
                  placeholder="Họ và tên hội viên *"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
                <input
                  className={theme.glassInput}
                  placeholder="Số điện thoại *"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </>
            )}

            <input
              type="email"
              className={theme.glassInput}
              placeholder="Địa chỉ Email *"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              className={theme.glassInput}
              placeholder="Mật khẩu (tối thiểu 6 ký tự) *"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {err && <div style={{ color: '#f9a8d4', fontSize: 13.5 }}>{err}</div>}
            <button
              type="button"
              className={`${theme.glassBtn} ${theme.glassBtnAurora}`}
              onClick={() => {
                const res =
                  mode === 'login'
                    ? auth.login(email, password)
                    : auth.register({ fullName, email, phone, password });
                if (!res.ok) setErr(res.error ?? 'Không thể xác thực tài khoản.');
              }}
            >
              {mode === 'login' ? 'Đăng Nhập Hệ Thống SSO' : 'Khởi Tạo Thẻ Aether ID'}
            </button>
          </div>
        ) : (
          <div className={theme.twoColGlass}>
            <div className={theme.glassPanel} style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 12 }}>
              <span className={theme.prismEyebrow} style={{ marginBottom: 0 }}>
                {auth.user.memberTier}
              </span>
              <h2 style={{ fontFamily: 'var(--gls-heading)', fontSize: 24, margin: 0 }}>
                {auth.user.fullName}
              </h2>
              <p style={{ margin: 0, color: 'var(--gls-text-muted)' }}>
                {auth.user.email} · {auth.user.phone}
              </p>
              <p style={{ margin: 0, fontSize: 13.5, color: 'var(--gls-text-body)' }}>
                Thẻ SSO của quý khách mở khóa đặc quyền{' '}
                <strong style={{ color: '#a5f3fc' }}>AETHERVIP</strong> tặng 6,00 € trải nghiệm
                Cocktail bóng khói tại Tầng 38.
              </p>
              <div>
                <button type="button" className={theme.glassBtn} onClick={auth.logout}>
                  Đăng Xuất Phiên SSO
                </button>
              </div>
            </div>

            <div className={theme.glassPanel} style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 12 }}>
              <h3 style={{ fontFamily: 'var(--gls-heading)', fontSize: 20, margin: 0 }}>
                Khoang Kính Đã Đặt ({booking.userBookings.length}) &amp; Đơn Món ({cart.userOrders.length})
              </h3>
              {booking.userBookings.map((bk) => (
                <div
                  key={bk.bookingRef}
                  style={{
                    borderTop: '1px solid var(--gls-rim)',
                    paddingTop: 10,
                    fontSize: 13.5,
                  }}
                >
                  <strong style={{ color: '#a5f3fc' }}>{bk.bookingRef}</strong> · {bk.date} lúc{' '}
                  {bk.timeSlot} ({bk.guests} khách — {bk.seatingZoneName})
                </div>
              ))}
              {cart.userOrders.map((ord) => (
                <div
                  key={ord.orderId}
                  style={{
                    borderTop: '1px solid var(--gls-rim)',
                    paddingTop: 10,
                    fontSize: 13.5,
                  }}
                >
                  <strong style={{ color: '#a5f3fc' }}>{ord.orderId}</strong> ·{' '}
                  {formatEur(ord.totalAmount)} ({ord.addressOrPickupInfo})
                </div>
              ))}
              {booking.userBookings.length === 0 && cart.userOrders.length === 0 && (
                <p style={{ margin: 0, fontSize: 13.5, color: 'var(--gls-text-muted)' }}>
                  Chưa có lịch đặt khoang kính hoặc đơn món nào tại Aether Prism cho tài khoản này.
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
