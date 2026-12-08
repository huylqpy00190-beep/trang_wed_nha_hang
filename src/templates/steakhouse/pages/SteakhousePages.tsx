import React, { useState } from 'react';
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
  Star,
  Ticket,
  Wine,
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
import { STEAK_DONENESS_SPECTRUM } from '../data/steakhouseCatalog';
import theme from '../design/SteakhouseTheme.module.css';
import {
  CinematicCurtainReveal,
  SteakParallaxStage,
  SteakProportionalPhoto,
  WineMaskedHeadline,
} from '../motion/SteakhouseMotion';

/* ============================================================================
   INTERACTIVE 5-STAGE STEAK DONENESS & SOMMELIER WINE PAIRING GAUGE
   ============================================================================ */
const DonenessAndSommelierSection: React.FC = () => {
  const [donenessId, setDonenessId] = useState<
    'blue-rare' | 'rare' | 'medium-rare' | 'medium' | 'medium-well'
  >('medium-rare');
  const [addedCut, setAddedCut] = useState(false);
  const cart = useTemplateCart('steakhouse');

  const current =
    STEAK_DONENESS_SPECTRUM.find((d) => d.id === donenessId) ?? STEAK_DONENESS_SPECTRUM[2];
  const recommendedDish = getDishBySlug('steakhouse', current.recommendedCutSlug);

  const handleSelectRecommendedCut = () => {
    if (!recommendedDish) return;
    const ok = cart.addConfiguredItem({
      dishId: recommendedDish.id,
      slug: recommendedDish.slug,
      name: recommendedDish.name,
      image: recommendedDish.images[0] ?? '',
      basePrice: recommendedDish.price,
      optionsExtra: 0,
      selectedOptionsLabel: `Độ chín: ${current.label} (${current.coreTemp})`,
      kitchenNote: '',
      quantity: 1,
    });
    if (ok) {
      setAddedCut(true);
      window.setTimeout(() => setAddedCut(false), 1400);
    }
  };

  return (
    <section id="thuoc-chon-do-chin" className={theme.sectionWineCellar}>
      <div className={theme.container}>
        <CinematicCurtainReveal>
          <span className={theme.wineEyebrow}>
            <Flame size={13} /> Chuẩn Nhiệt Lõi Pitmaster &amp; Nghệ Thuật Ghép Vang Đỏ Sommelier
          </span>
          <h2 className={theme.cellarHeading}>
            Thước Đo 5 Cấp Độ Chín Hoàn Hảo &amp; Rượu Vang Đỏ Đồng Điệu
          </h2>
          <p className={theme.cellarLead}>
            Chạm chọn cấp độ nhiệt lõi yêu thích của quý khách để xem cấu trúc lát cắt, phản ứng vỏ
            nướng Maillard và dòng vang đỏ được Sommelier tuyển chọn riêng.
          </p>
        </CinematicCurtainReveal>

        <div className={theme.donenessSelectorTrack} role="tablist" aria-label="Chọn 5 cấp độ chín của Steak">
          {STEAK_DONENESS_SPECTRUM.map((step) => (
            <button
              key={step.id}
              type="button"
              role="tab"
              aria-selected={step.id === donenessId}
              className={`${theme.donenessStepBtn} ${
                step.id === donenessId ? theme.donenessStepBtnActive : ''
              }`}
              onClick={() => setDonenessId(step.id)}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                <span
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: '50%',
                    background: step.centerColorHex,
                    boxShadow: `0 0 10px ${step.centerColorHex}`,
                  }}
                />
                <strong style={{ fontFamily: 'var(--stk-display)', fontSize: 15, letterSpacing: '0.04em' }}>
                  {step.label}
                </strong>
              </div>
              <span style={{ fontFamily: 'var(--stk-mono)', fontSize: 11.5, color: 'var(--stk-muted)' }}>
                {step.coreTemp}
              </span>
            </button>
          ))}
        </div>

        <div className={theme.donenessInspectorCard} key={current.id}>
          <div>
            <span style={{ fontFamily: 'var(--stk-mono)', fontSize: 12, color: '#f3bcc6', display: 'block', marginBottom: 6 }}>
              NHIỆT ĐỘ TÂM THỊT: {current.coreTemp} · {current.searProfile}
            </span>
            <h3 style={{ fontFamily: 'var(--stk-display)', fontSize: 26, margin: '0 0 10px', textTransform: 'uppercase' }}>
              {current.label} — {current.recommendedCutName}
            </h3>
            <p style={{ margin: '0 0 16px', fontSize: 15, color: 'var(--stk-parchment)', lineHeight: 1.72 }}>
              {current.description}
            </p>

            {/* Cross-Section Visual Bar */}
            <div
              style={{
                height: 18,
                borderRadius: 4,
                marginBottom: 16,
                border: '1px solid rgba(255,255,255,0.16)',
                background: `linear-gradient(180deg, #2a1714 0%, ${current.centerColorHex} 35%, ${current.centerColorHex} 65%, #2a1714 100%)`,
              }}
              title={`Mặt cắt mô phỏng độ chín ${current.label}`}
            />

            <div
              style={{
                padding: '12px 15px',
                borderRadius: 4,
                background: 'rgba(140, 29, 47, 0.22)',
                borderLeft: '3px solid var(--stk-wine-glow)',
                marginBottom: 18,
                fontSize: 13.8,
                color: '#f6e7ea',
              }}
            >
              <Wine size={14} style={{ verticalAlign: 'middle', marginRight: 7 }} />
              <strong>Sommelier Pairing:</strong> {current.winePairingNote}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <button
                type="button"
                className={`${theme.steakBtn} ${theme.steakBtnWine}`}
                onClick={handleSelectRecommendedCut}
              >
                {addedCut
                  ? `✓ Đã Đưa Vào Khay (${current.label})`
                  : `+ Chọn Phần Cắt Chuẩn ${current.label}`}
              </button>
              <Link
                to={`/templates/steakhouse/menu/${current.recommendedCutSlug}`}
                className={theme.steakBtn}
              >
                Tùy Chỉnh Sốt &amp; Rượu Vang <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          {recommendedDish && (
            <SteakProportionalPhoto
              src={recommendedDish.images[0]}
              alt={recommendedDish.name}
              cutBadge={`${current.label} · ${current.coreTemp}`}
            />
          )}
        </div>
      </div>
    </section>
  );
};

/* ============================================================================
   EASY-TO-USE SCANNABLE BUTCHER & WINE CELLAR MENU
   ============================================================================ */
export const SteakhouseMenuSection: React.FC<{ standalone?: boolean }> = ({
  standalone = false,
}) => {
  useDocumentTheme(
    standalone
      ? 'Thực Đơn Dry-Aged 45 Ngày & Hầm Rượu Vang Đỏ — Iron & Ember'
      : 'Iron & Ember — Premium Dry-Aged Steakhouse & Wine Vault',
    '#0a0809'
  );
  const menu = useTemplateMenu('steakhouse');
  const cart = useTemplateCart('steakhouse');
  const [addedId, setAddedId] = useState<string | null>(null);

  const handleQuickAdd = (dish: (typeof menu.dishes)[number]) => {
    const ok = cart.quickAddDish(dish, 1);
    if (ok) {
      setAddedId(dish.id);
      window.setTimeout(() => setAddedId((prev) => (prev === dish.id ? null : prev)), 1300);
    }
  };

  return (
    <section id="thuc-don-steakhouse" className={theme.sectionObsidian}>
      <div className={theme.container}>
        <CinematicCurtainReveal>
          <span className={theme.wineEyebrow}>
            Tủ Ủ Muối Hồng Himalaya · Phần Cắt Thượng Hạng &amp; Vang Đỏ Cổ Điển
          </span>
          <h2 className={theme.cellarHeading}>
            {standalone
              ? 'Toàn Bộ Thực Đơn Steak Ủ Khô 45 Ngày, Món Kèm Chảo Gang & Hầm Rượu'
              : 'Tuyển Tập Phần Cắt Thượng Hạng Nướng Lửa Củi Sồi Trắng'}
          </h2>
          <p className={theme.cellarLead}>
            Trình bày trực quan theo nhóm phần cắt, định lượng gram rõ ràng và tỷ lệ khung ảnh 4:3
            đồng nhất giúp quý khách dễ dàng chọn món chỉ trong vài giây.
          </p>
        </CinematicCurtainReveal>

        <div className={theme.butcherToolbar}>
          <div className={theme.categoryTabRow} role="tablist" aria-label="Nhóm thực đơn Steakhouse">
            <button
              type="button"
              className={`${theme.catTabBtn} ${menu.category === 'all' ? theme.catTabBtnActive : ''}`}
              onClick={() => menu.setCategory('all')}
            >
              Tất Cả Thực Đơn
            </button>
            {menu.categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`${theme.catTabBtn} ${
                  menu.category === cat.id ? theme.catTabBtnActive : ''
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
              color="#b5a79e"
              style={{ position: 'absolute', left: 12, top: 14 }}
            />
            <input
              className={theme.cellarInput}
              style={{ paddingLeft: 36, height: 42 }}
              placeholder="Tìm Tomahawk, Ribeye, Chateaubriand, Vang..."
              value={menu.search}
              onChange={(e) => menu.setSearch(e.target.value)}
              aria-label="Tìm kiếm món Steak hoặc rượu vang"
            />
          </div>
        </div>

        {menu.dishes.length === 0 ? (
          <div className={theme.cellarCard} style={{ textAlign: 'center', padding: 46 }}>
            <p style={{ color: 'var(--stk-muted)', marginBottom: 14 }}>
              Không tìm thấy phần cắt hoặc chai rượu vang phù hợp với từ khóa tìm kiếm.
            </p>
            <div>
              <button
                type="button"
                className={`${theme.steakBtn} ${theme.steakBtnWine}`}
                onClick={menu.resetFilters}
              >
                Hiển Thị Toàn Bộ Thực Đơn
              </button>
            </div>
          </div>
        ) : (
          <div className={theme.butcherGrid}>
            {menu.dishes.map((dish, idx) => (
              <CinematicCurtainReveal key={dish.id} delayMs={(idx % 3) * 65}>
                <article className={theme.cellarCard} style={{ height: '100%', boxSizing: 'border-box' }}>
                  <Link
                    to={`/templates/steakhouse/menu/${dish.slug}`}
                    style={{ textDecoration: 'none' }}
                  >
                    <SteakProportionalPhoto
                      src={dish.images[0]}
                      alt={dish.name}
                      cutBadge={dish.badge}
                    />
                  </Link>

                  <div className={theme.cutSpecRow}>
                    {(dish.dietaryTags ?? []).map((tag) => (
                      <span key={tag} className={theme.cutSpecChip}>
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h3
                    style={{
                      fontFamily: 'var(--stk-display)',
                      fontSize: 19.5,
                      margin: 0,
                      lineHeight: 1.3,
                      letterSpacing: '0.02em',
                    }}
                  >
                    <Link
                      to={`/templates/steakhouse/menu/${dish.slug}`}
                      style={{ color: 'var(--stk-ivory)', textDecoration: 'none' }}
                    >
                      {dish.name}
                    </Link>
                  </h3>

                  <p style={{ margin: 0, fontSize: 14, color: 'var(--stk-muted)', lineHeight: 1.66 }}>
                    {dish.shortDesc}
                  </p>

                  <div
                    style={{
                      marginTop: 'auto',
                      paddingTop: 12,
                      borderTop: '1px solid var(--stk-border)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 8,
                    }}
                  >
                    <span className={theme.priceWine}>{formatEur(dish.price)}</span>
                    <div style={{ display: 'flex', gap: 7 }}>
                      <Link
                        to={`/templates/steakhouse/menu/${dish.slug}`}
                        className={theme.steakBtn}
                        style={{ height: 36, padding: '0 12px', fontSize: 12 }}
                      >
                        Độ Chín
                      </Link>
                      <button
                        type="button"
                        className={`${theme.steakBtn} ${theme.steakBtnWine}`}
                        style={{ height: 36, padding: '0 13px', fontSize: 12 }}
                        onClick={() => handleQuickAdd(dish)}
                      >
                        {addedId === dish.id ? '✓ Đã Chọn' : '+ Khay Steak'}
                      </button>
                    </div>
                  </div>
                </article>
              </CinematicCurtainReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

/* ============================================================================
   WINE VAULT & PRIVATE CIGAR LOUNGE BOOKING (/templates/steakhouse/booking)
   ============================================================================ */
export const SteakhouseBookingSection: React.FC = () => {
  useDocumentTheme('Đặt Bàn Khán Phòng Hầm Rượu & Phòng VIP — Iron & Ember', '#0a0809');
  const booking = useTemplateBooking('steakhouse');

  return (
    <section id="dat-ban-ham-ruou" className={theme.sectionWineCellar}>
      <div className={theme.container}>
        <CinematicCurtainReveal>
          <span className={theme.wineEyebrow}>
            <Wine size={13} /> Concierge Đặt Bàn Tiệc Tối · Khán Phòng Vòm Gạch &amp; Phòng VIP
          </span>
          <h2 className={theme.cellarHeading}>
            Giữ Bàn Tại Hầm Rượu Vang Bordeaux Hoặc Bàn Đối Diện Lò Nướng Sồi
          </h2>
        </CinematicCurtainReveal>

        <div className={theme.twoColCellar} style={{ marginTop: 26 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {booking.zones.map((zone) => {
              const selected = zone.id === booking.seatingZoneId;
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => booking.selectZone(zone.id)}
                  className={theme.cellarCard}
                  style={{
                    textAlign: 'left',
                    cursor: 'pointer',
                    borderColor: selected ? 'var(--stk-wine-glow)' : undefined,
                    boxShadow: selected ? '0 0 0 2px var(--stk-wine-ruby)' : undefined,
                  }}
                >
                  <div style={{ display: 'grid', gridTemplateColumns: '132px 1fr', gap: 14, alignItems: 'center' }}>
                    <img
                      src={zone.image}
                      alt={zone.name}
                      style={{ width: 132, aspectRatio: '4 / 3', objectFit: 'cover', borderRadius: 4 }}
                    />
                    <div>
                      <strong style={{ fontFamily: 'var(--stk-display)', fontSize: 17.5, display: 'block' }}>
                        {zone.name}
                      </strong>
                      <span style={{ fontFamily: 'var(--stk-mono)', fontSize: 11.5, color: '#f3bcc6' }}>
                        {zone.capacityLabel}
                      </span>
                      <p style={{ margin: '6px 0 0', fontSize: 13.5, color: 'var(--stk-muted)', lineHeight: 1.55 }}>
                        {zone.description}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className={theme.cellarCard}>
            {booking.confirmedBooking ? (
              <div>
                <span className={theme.wineEyebrow}>
                  <CheckCircle2 size={13} /> Đã Xác Nhận Giữ Bàn · Mã {booking.confirmedBooking.bookingRef}
                </span>
                <h3 style={{ fontFamily: 'var(--stk-display)', fontSize: 25, margin: '0 0 10px' }}>
                  HÂN HẠNH ĐÓN TIẾP {booking.confirmedBooking.guestName}!
                </h3>
                <p style={{ color: 'var(--stk-parchment)', lineHeight: 1.7 }}>
                  Không gian: <strong>{booking.confirmedBooking.seatingZoneName}</strong> · Ngày{' '}
                  <strong>{booking.confirmedBooking.date}</strong> lúc{' '}
                  <strong>{booking.confirmedBooking.timeSlot}</strong> ({booking.confirmedBooking.guests} khách).
                </p>
                <button
                  type="button"
                  className={`${theme.steakBtn} ${theme.steakBtnWine}`}
                  onClick={booking.resetConfirmedBooking}
                >
                  Tạo Phiếu Đặt Bàn Mới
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
                <h3 style={{ fontFamily: 'var(--stk-display)', fontSize: 22, margin: 0 }}>
                  PHIẾU ĐẶT BÀN TIỆC TỐI &amp; SOMMELIER
                </h3>

                <div className={theme.fieldTwoCol}>
                  <div>
                    <label className={theme.fieldLabel}>Danh xưng &amp; Họ tên *</label>
                    <input
                      className={theme.cellarInput}
                      placeholder="VD: Trần Quốc Bảo"
                      value={booking.guestName}
                      onChange={(e) => booking.setGuestName(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={theme.fieldLabel}>Số điện thoại liên hệ *</label>
                    <input
                      className={theme.cellarInput}
                      placeholder="0908 888 999"
                      value={booking.phone}
                      onChange={(e) => booking.setPhone(e.target.value)}
                    />
                  </div>
                </div>

                <div className={theme.fieldTwoCol}>
                  <div>
                    <label className={theme.fieldLabel}>Ngày dùng tiệc *</label>
                    <input
                      type="date"
                      className={theme.cellarInput}
                      value={booking.date}
                      onChange={(e) => booking.setDate(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={theme.fieldLabel}>Khung giờ phục vụ *</label>
                    <select
                      className={theme.cellarSelect}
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
                      max={booking.activeZone?.maxGuests ?? 14}
                      className={theme.cellarInput}
                      value={booking.guests}
                      onChange={(e) => booking.setGuests(Number(e.target.value))}
                    />
                  </div>
                  <div>
                    <label className={theme.fieldLabel}>Dịp thưởng thức</label>
                    <select
                      className={theme.cellarSelect}
                      value={booking.occasion}
                      onChange={(e) => booking.setOccasion(e.target.value)}
                    >
                      <option>Tiệc tối lãng mạn dưới ánh nến &amp; Rượu vang</option>
                      <option>Tiếp đãi đối tác kinh doanh cấp cao</option>
                      <option>Kỷ niệm ngày cưới / Sinh nhật sang trọng</option>
                      <option>Thưởng thức Single Malt &amp; Dry-Aged theo nhóm</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className={theme.fieldLabel}>
                    Yêu cầu Sommelier khui thở rượu vang trước hoặc giữ tảng Tomahawk
                  </label>
                  <textarea
                    className={theme.cellarTextarea}
                    placeholder="VD: Xin khui thở bình Pauillac Bordeaux trước 45 phút và giữ 1 tảng Tomahawk Wagyu..."
                    value={booking.specialRequest}
                    onChange={(e) => booking.setSpecialRequest(e.target.value)}
                  />
                </div>

                {booking.bookingError && (
                  <div style={{ color: '#ff8fa3', fontSize: 13.5, fontWeight: 700 }}>
                    {booking.bookingError}
                  </div>
                )}

                <button
                  type="submit"
                  className={`${theme.steakBtn} ${theme.steakBtnWine}`}
                  style={{ height: 46 }}
                >
                  Xác Nhận Giữ Bàn Tại Iron &amp; Ember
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
   PROMOTIONS SECTION (/templates/steakhouse/promotions)
   ============================================================================ */
export const SteakhousePromotionsSection: React.FC = () => {
  useDocumentTheme('Đặc Quyền Hầm Rượu Vang & Thẻ Hội Viên — Iron & Ember', '#0a0809');
  const cart = useTemplateCart('steakhouse');
  const navigate = useNavigate();
  const [copied, setCopied] = useState<string | null>(null);
  const [msg, setMsg] = useState('');

  return (
    <section className={theme.sectionObsidian}>
      <div className={theme.container}>
        <CinematicCurtainReveal>
          <span className={theme.wineEyebrow}>
            Đặc Quyền Hầm Rượu · Ưu Đãi Thực Đơn Dry-Aged &amp; Sommelier Reserve
          </span>
          <h2 className={theme.cellarHeading}>
            Thẻ Ưu Đãi Đêm Tiệc Vang Đỏ &amp; Đặc Quyền Hội Viên Cellar SSO
          </h2>
        </CinematicCurtainReveal>

        {msg && (
          <div
            style={{
              padding: 14,
              borderRadius: 4,
              border: '1px solid var(--stk-wine-glow)',
              background: 'rgba(140, 29, 47, 0.25)',
              color: '#ffd8df',
              marginBottom: 18,
              fontSize: 14,
            }}
          >
            {msg}
          </div>
        )}

        <div className={theme.threeColCellar} style={{ marginTop: 24 }}>
          {cart.vouchers.map((v, idx) => (
            <CinematicCurtainReveal key={v.code} delayMs={idx * 70}>
              <article className={theme.cellarCard} style={{ height: '100%', boxSizing: 'border-box' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span
                    style={{
                      background: 'var(--stk-wine-primary)',
                      color: '#ffffff',
                      padding: '4px 11px',
                      borderRadius: 3,
                      fontFamily: 'var(--stk-mono)',
                      fontSize: 12,
                      fontWeight: 700,
                    }}
                  >
                    <Ticket size={12} style={{ verticalAlign: 'middle', marginRight: 5 }} />
                    {v.code}
                  </span>
                  <small style={{ color: 'var(--stk-muted)', fontFamily: 'var(--stk-mono)' }}>
                    Từ {formatEur(v.minOrderAmount)}
                  </small>
                </div>

                <h3 style={{ fontFamily: 'var(--stk-display)', fontSize: 20, margin: 0, lineHeight: 1.35 }}>
                  {v.title}
                </h3>
                <p style={{ margin: 0, fontSize: 14, color: 'var(--stk-muted)', lineHeight: 1.6 }}>
                  {v.subtitle}
                </p>

                <div style={{ display: 'flex', gap: 8, marginTop: 'auto', paddingTop: 10 }}>
                  <button
                    type="button"
                    className={theme.steakBtn}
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
                    className={`${theme.steakBtn} ${theme.steakBtnWine}`}
                    onClick={() => {
                      const ok = cart.applyVoucher(v.code);
                      if (ok) {
                        navigate('/templates/steakhouse/cart');
                      } else {
                        setMsg(
                          `Vui lòng chọn phần cắt vào Khay Steak đạt từ ${formatEur(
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
            </CinematicCurtainReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ============================================================================
   REVIEWS & CONTACT SECTION (/templates/steakhouse/reviews & /contact)
   ============================================================================ */
export const SteakhouseReviewsAndContactSection: React.FC<{
  mode?: 'both' | 'reviews' | 'contact';
}> = ({ mode = 'both' }) => {
  const { user } = useSharedAuth();
  const engagement = useTemplateEngagement('steakhouse');

  const [revName, setRevName] = useState(user?.fullName ?? '');
  const [revRole, setRevRole] = useState('Thưởng thức Tomahawk Dry-Aged & Vang Bordeaux');
  const [revRating, setRevRating] = useState(5);
  const [revText, setRevText] = useState('');

  const [cName, setCName] = useState(user?.fullName ?? '');
  const [cInfo, setCInfo] = useState(user?.email ?? '');
  const [cTopic, setCTopic] = useState('Đặt Phòng VIP Khép Kín Single Malt & Cigar Lounge');
  const [cMsg, setCMsg] = useState('');

  return (
    <>
      {(mode === 'both' || mode === 'reviews') && (
        <section className={theme.sectionWineCellar}>
          <div className={theme.container}>
            <CinematicCurtainReveal>
              <span className={theme.wineEyebrow}>
                Sổ Vàng Thực Khách Sành Vị · Điểm Tuyệt Đối {engagement.averageRating} / 5.0 ★
              </span>
              <h2 className={theme.cellarHeading}>
                Dư Vị Lửa Sồi &amp; Rượu Vang Cổ Điển Qua Lời Kể Thực Khách
              </h2>
            </CinematicCurtainReveal>

            <div className={theme.twoColCellar} style={{ marginTop: 26 }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {engagement.reviews.map((rv) => (
                  <blockquote key={rv.id} className={theme.cellarCard} style={{ margin: 0 }}>
                    <div style={{ color: '#df4b62' }}>
                      {Array.from({ length: rv.rating }).map((_, idx) => (
                        <Star key={idx} size={14} fill="#df4b62" style={{ marginRight: 3 }} />
                      ))}
                    </div>
                    <p style={{ fontSize: 16.5, lineHeight: 1.68, margin: 0, color: 'var(--stk-ivory)' }}>
                      “{rv.comment}”
                    </p>
                    <footer style={{ fontSize: 13, color: 'var(--stk-muted)' }}>
                      <strong style={{ color: '#f3bcc6' }}>{rv.authorName}</strong> ·{' '}
                      {rv.occasionOrRole} ({rv.createdAt})
                    </footer>
                  </blockquote>
                ))}
              </div>

              <div className={theme.cellarCard}>
                <h3 style={{ fontFamily: 'var(--stk-display)', fontSize: 22, margin: 0 }}>
                  GHI LẠI CẢM NHẬN ĐÊM TIỆC STEAK
                </h3>
                <input
                  className={theme.cellarInput}
                  placeholder="Danh xưng & Họ tên quý khách *"
                  value={revName}
                  onChange={(e) => setRevName(e.target.value)}
                />
                <div className={theme.fieldTwoCol}>
                  <input
                    className={theme.cellarInput}
                    placeholder="Phần cắt / Rượu vang đã dùng"
                    value={revRole}
                    onChange={(e) => setRevRole(e.target.value)}
                  />
                  <select
                    className={theme.cellarSelect}
                    value={revRating}
                    onChange={(e) => setRevRating(Number(e.target.value))}
                  >
                    {[5, 4, 3, 2, 1].map((n) => (
                      <option key={n} value={n}>
                        {n} Sao Đẳng Cấp
                      </option>
                    ))}
                  </select>
                </div>
                <textarea
                  className={theme.cellarTextarea}
                  placeholder="Chia sẻ trải nghiệm về độ chín thịt bò ủ khô, sốt vang đỏ hay cung cách Sommelier..."
                  value={revText}
                  onChange={(e) => setRevText(e.target.value)}
                />
                {engagement.reviewError && (
                  <div style={{ color: '#ff8fa3', fontSize: 13.5 }}>{engagement.reviewError}</div>
                )}
                <button
                  type="button"
                  className={`${theme.steakBtn} ${theme.steakBtnWine}`}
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
                  Lưu Vào Sổ Vàng Hầm Rượu
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {(mode === 'both' || mode === 'contact') && (
        <section className={theme.sectionObsidian} style={{ borderBottom: 'none' }}>
          <div className={theme.container}>
            <div className={theme.twoColCellar}>
              <div>
                <span className={theme.wineEyebrow}>Biệt Thự Hầm Rượu · Trung Tâm Quận 3</span>
                <h2 className={theme.cellarHeading}>
                   Tọa Độ Thưởng Thức Steak &amp; Vang Đỏ Trên Đường Lê Quý Đôn
                </h2>
                <p className={theme.cellarLead} style={{ marginBottom: 20 }}>
                  Có dịch vụ Valet Parking đón xe tại sảnh và Sommelier tư vấn thực đơn ghép rượu
                  vang riêng cho các buổi tiệc doanh nhân hoặc kỷ niệm cá nhân.
                </p>

                <div className={theme.cellarCard}>
                  <div>
                    <MapPin size={15} color="#df4b62" style={{ verticalAlign: 'middle', marginRight: 8 }} />
                    09 Lê Quý Đôn, Quận 3, TP. Hồ Chí Minh
                  </div>
                  <div>
                    <Phone size={15} color="#df4b62" style={{ verticalAlign: 'middle', marginRight: 8 }} />
                    Đường dây nóng Sommelier &amp; VIP: 028 3930 9090
                  </div>
                  <div>
                    <Clock size={15} color="#df4b62" style={{ verticalAlign: 'middle', marginRight: 8 }} />
                    Hàng ngày · 11:30 – 14:30 &amp; 17:30 – 23:30
                  </div>
                </div>
              </div>

              <div className={theme.cellarCard}>
                <h3 style={{ fontFamily: 'var(--stk-display)', fontSize: 22, margin: 0 }}>
                  LIÊN HỆ ĐẶT TIỆC RIÊNG &amp; WINE DINNER
                </h3>
                {engagement.lastSubmittedContact ? (
                  <div>
                    <p style={{ color: 'var(--stk-parchment)', lineHeight: 1.7 }}>
                      Trân trọng cảm ơn quý khách! Yêu cầu mã{' '}
                      <strong style={{ color: '#f3bcc6' }}>
                        {engagement.lastSubmittedContact.inquiryId}
                      </strong>{' '}
                      đã được chuyển tới Quản lý Hầm Rượu. Chúng tôi sẽ liên hệ qua{' '}
                      <strong>{engagement.lastSubmittedContact.emailOrPhone}</strong> trong vòng 30 phút.
                    </p>
                    <button
                      type="button"
                      className={theme.steakBtn}
                      onClick={engagement.resetContactSuccess}
                    >
                      Gửi Yêu Cầu Khác
                    </button>
                  </div>
                ) : (
                  <>
                    <input
                      className={theme.cellarInput}
                      placeholder="Họ và tên quý khách *"
                      value={cName}
                      onChange={(e) => setCName(e.target.value)}
                    />
                    <input
                      className={theme.cellarInput}
                      placeholder="Email hoặc Số điện thoại *"
                      value={cInfo}
                      onChange={(e) => setCInfo(e.target.value)}
                    />
                    <select
                      className={theme.cellarSelect}
                      value={cTopic}
                      onChange={(e) => setCTopic(e.target.value)}
                    >
                      <option>Đặt Phòng VIP Khép Kín Single Malt &amp; Cigar Lounge</option>
                      <option>Thiết Kế Thực Đơn Wine Pairing Dinner Doanh Nghiệp</option>
                      <option>Đặt Giữ Tảng Thịt Ủ Khô Dry-Aged Theo Yêu Cầu Riêng</option>
                    </select>
                    <textarea
                      className={theme.cellarTextarea}
                      placeholder="Số lượng khách, dòng rượu vang mong muốn và ngày dự kiến (tối thiểu 10 ký tự) *"
                      value={cMsg}
                      onChange={(e) => setCMsg(e.target.value)}
                    />
                    {engagement.contactError && (
                      <div style={{ color: '#ff8fa3', fontSize: 13.5 }}>{engagement.contactError}</div>
                    )}
                    <button
                      type="button"
                      className={`${theme.steakBtn} ${theme.steakBtnWine}`}
                      onClick={() =>
                        engagement.sendContact({
                          name: cName,
                          emailOrPhone: cInfo,
                          topic: cTopic,
                          message: cMsg,
                        })
                      }
                    >
                      <Send size={14} /> Gửi Tới Quản Lý Hầm Rượu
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
   1. FLAGSHIP HOMEPAGE (/templates/steakhouse)
   ============================================================================ */
export const SteakhouseHomeView: React.FC = () => {
  useDocumentTheme('Iron & Ember — Premium Dry-Aged Steakhouse & Bordeaux Wine Vault', '#0a0809');

  return (
    <div>
      {/* 1. WIDESCREEN CINEMATIC HERO (Text Masking + Image Parallax + Cinematic Reveal) */}
      <section className={theme.cinematicHero}>
        <div className={`${theme.container} ${theme.heroSplitGrid}`}>
          <div>
            <span className={theme.wineEyebrow}>
              <Wine size={13} /> 45-Day Himalayan Salt Dry-Aging · Bordeaux Grand Cru Cellar
            </span>

            <h1 className={theme.heroDisplayTitle}>
              <WineMaskedHeadline>Tuyệt Tác Steak Ủ Khô 45 Ngày</WineMaskedHeadline>
              <WineMaskedHeadline delayMs={110} wineSheen>
                Nướng Lửa Sồi &amp; Rượu Vang Đỏ
              </WineMaskedHeadline>
            </h1>

            <CinematicCurtainReveal delayMs={160}>
              <p className={theme.cellarLead}>
                Giữa không gian đêm đen huyền bí và sắc đỏ hồng ngọc của hầm rượu cổ điển, từng tảng
                Tomahawk Wagyu và USDA Prime Ribeye đạt phản ứng cháy cạnh Maillard hoàn mỹ trên than
                củi sồi trắng 380°C.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 24 }}>
                <Link
                  to="/templates/steakhouse/menu"
                  className={`${theme.steakBtn} ${theme.steakBtnWine}`}
                  style={{ height: 46, padding: '0 22px' }}
                >
                  Khám Phá Phần Cắt Thượng Hạng <ArrowRight size={15} />
                </Link>
                <button
                  type="button"
                  className={theme.steakBtn}
                  style={{ height: 46, padding: '0 20px' }}
                  onClick={() => scrollToSection('thuoc-chon-do-chin')}
                >
                  Thước Đo 5 Cấp Độ Chín
                </button>
              </div>

              <div className={theme.vaultTelemetryRow}>
                <div className={theme.vaultStatBox}>
                  <strong style={{ fontFamily: 'var(--stk-display)', fontSize: 19, color: '#f3bcc6', display: 'block' }}>
                    45 NGÀY Ủ KHÔ
                  </strong>
                  <span style={{ fontSize: 12.5, color: 'var(--stk-muted)' }}>
                    Buồng đá muối hồng 1.5°C cô đọng vị umami
                  </span>
                </div>
                <div className={theme.vaultStatBox}>
                  <strong style={{ fontFamily: 'var(--stk-display)', fontSize: 19, color: '#f3bcc6', display: 'block' }}>
                    CỦI SỒI TRẮNG
                  </strong>
                  <span style={{ fontSize: 12.5, color: 'var(--stk-muted)' }}>
                    Sấy tự nhiên 18 tháng cho lớp vỏ thơm khói dịu
                  </span>
                </div>
                <div className={theme.vaultStatBox}>
                  <strong style={{ fontFamily: 'var(--stk-display)', fontSize: 19, color: '#f3bcc6', display: 'block' }}>
                    1.200 NHÃN VANG
                  </strong>
                  <span style={{ fontSize: 12.5, color: 'var(--stk-muted)' }}>
                    Bordeaux, Barolo &amp; Napa Valley bảo quản 14°C
                  </span>
                </div>
              </div>
            </CinematicCurtainReveal>
          </div>

          <CinematicCurtainReveal delayMs={90}>
            <SteakParallaxStage
              src={IMG.steakhouse.hero}
              alt="Tảng Steak Tomahawk & Ribeye Nướng Lửa Củi Sồi"
              aspectRatio="16 / 10.5"
              captionTag="BUỒNG Ủ SỐ 04 · MEDIUM RARE 56°C"
              captionTitle="Tomahawk Wagyu MBS 7+ & Sốt Vang Đỏ Bordelaise"
            />
          </CinematicCurtainReveal>
        </div>
      </section>

      {/* 2. INTERACTIVE 5-DONENESS & SOMMELIER PAIRING GAUGE */}
      <DonenessAndSommelierSection />

      {/* 3. SCANNABLE BUTCHER & WINE CELLAR MENU */}
      <SteakhouseMenuSection />

      {/* 4. CINEMATIC PARALLAX WINE VAULT INTERLUDE */}
      <section className={theme.sectionObsidian} style={{ paddingTop: 0 }}>
        <div className={theme.container}>
          <CinematicCurtainReveal>
            <SteakParallaxStage
              src={IMG.luxury.interior}
              alt="Khán Phòng Vòm Gạch Hầm Rượu Vang Đỏ Iron & Ember"
              aspectRatio="21 / 8.5"
              captionTag="THE BORDEAUX WINE VAULT · 09 LÊ QUÝ ĐÔN"
              captionTitle="Không Gian Ánh Nến Đỏ Rượu Vang & Nghệ Thuật Cắt Thịt Tại Bàn"
              strengthPx={30}
            />
          </CinematicCurtainReveal>
        </div>
      </section>

      {/* 5. BOOKING */}
      <SteakhouseBookingSection />

      {/* 6. PROMOTIONS */}
      <SteakhousePromotionsSection />

      {/* 7. REVIEWS & CONTACT */}
      <SteakhouseReviewsAndContactSection mode="both" />
    </div>
  );
};

/* ============================================================================
   2. DISH DETAIL VIEW (/templates/steakhouse/menu/:dishSlug)
   ============================================================================ */
export const SteakhouseDishDetailView: React.FC = () => {
  const { dishSlug } = useParams<{ dishSlug: string }>();
  const navigate = useNavigate();
  const cart = useTemplateCart('steakhouse');

  const dish = dishSlug ? getDishBySlug('steakhouse', dishSlug) : undefined;
  useDocumentTheme(
    dish ? `${dish.name} — Iron & Ember Steakhouse` : 'Phần Cắt Steak — Iron & Ember',
    '#0a0809'
  );

  const [selectedChoices, setSelectedChoices] = useState<Record<string, string>>(() => {
    const map: Record<string, string> = {};
    dish?.optionGroups.forEach((g) => {
      if (g.choices[0]) map[g.id] = g.choices[0].id;
    });
    return map;
  });
  const [withWineGlass, setWithWineGlass] = useState(false);
  const [note, setNote] = useState('');
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  if (!dish) {
    return (
      <section className={theme.sectionObsidian}>
        <div className={theme.container}>
          <div className={theme.cellarCard} style={{ textAlign: 'center', padding: 48 }}>
            <h1 style={{ fontFamily: 'var(--stk-display)', fontSize: 28 }}>
              KHÔNG TÌM THẤY PHẦN CẮT HOẶC RƯỢU VANG TRONG HẦM Ủ
            </h1>
            <div>
              <Link
                to="/templates/steakhouse/menu"
                className={`${theme.steakBtn} ${theme.steakBtnWine}`}
              >
                Quay Lại Thực Đơn Steakhouse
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
    }, 0) + (withWineGlass && dish.drinkPairing ? dish.drinkPairing.extraPrice : 0);

  const unitPrice = dish.price + optionsExtra;

  const handleAddConfigured = () => {
    const labels = dish.optionGroups
      .map((g) => g.choices.find((c) => c.id === selectedChoices[g.id])?.label)
      .filter(Boolean) as string[];
    if (withWineGlass && dish.drinkPairing) {
      labels.push(`Sommelier Pairing: ${dish.drinkPairing.name}`);
    }
    const ok = cart.addConfiguredItem({
      dishId: dish.id,
      slug: dish.slug,
      name: dish.name,
      image: dish.images[0] ?? '',
      basePrice: dish.price,
      quantity: qty,
      optionsExtra,
      selectedOptionsLabel: labels.length > 0 ? labels.join(' · ') : 'Chuẩn lửa củi sồi Pitmaster',
      kitchenNote: note,
    });
    if (ok) {
      setAdded(true);
      window.setTimeout(() => setAdded(false), 1400);
    }
  };

  return (
    <section className={theme.sectionObsidian}>
      <div className={theme.container}>
        <Link
          to="/templates/steakhouse/menu"
          className={theme.steakBtn}
          style={{ marginBottom: 22 }}
        >
          <ArrowLeft size={14} /> Quay Lại Thực Đơn Steakhouse
        </Link>

        <div className={theme.twoColCellar}>
          <div>
            <DishZoomLens
              src={dish.images[0]}
              alt={dish.name}
              zoom={1.9}
              className={theme.cellarCard}
            />
          </div>

          <div className={theme.cellarCard}>
            <div className={theme.cutSpecRow}>
              {(dish.dietaryTags ?? []).map((t) => (
                <span key={t} className={theme.cutSpecChip}>
                  {t}
                </span>
              ))}
              <span className={theme.cutSpecChip}>Nướng {dish.prepMinutes} phút</span>
            </div>

            <h1 style={{ fontFamily: 'var(--stk-display)', fontSize: 30, margin: 0, lineHeight: 1.2 }}>
              {dish.name}
            </h1>
            {dish.subtitle && (
              <p style={{ margin: 0, color: '#f3bcc6', fontWeight: 700, fontSize: 14 }}>
                {dish.subtitle}
              </p>
            )}
            <p style={{ margin: 0, color: 'var(--stk-muted)', lineHeight: 1.72 }}>
              {dish.storyDesc ?? dish.shortDesc}
            </p>

            <div style={{ background: '#110d0f', border: '1px solid var(--stk-border)', borderRadius: 4, padding: 14 }}>
              <strong style={{ fontSize: 13, display: 'block', marginBottom: 6, color: '#f3bcc6' }}>
                Quy cách chế biến &amp; nguyên liệu:
              </strong>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13.5, color: 'var(--stk-parchment)' }}>
                {dish.ingredients.map((ing) => (
                  <li key={ing}>{ing}</li>
                ))}
              </ul>
              {dish.allergens.length > 0 && (
                <div style={{ marginTop: 8, fontSize: 12, color: 'var(--stk-muted)' }}>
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
                        borderRadius: 4,
                        border:
                          selectedChoices[group.id] === ch.id
                            ? '1.5px solid var(--stk-wine-glow)'
                            : '1px solid var(--stk-border)',
                        background:
                          selectedChoices[group.id] === ch.id
                            ? 'rgba(140, 29, 47, 0.28)'
                            : '#110d0f',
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
                  borderRadius: 4,
                  background: 'rgba(140, 29, 47, 0.22)',
                  border: '1px solid var(--stk-border-strong)',
                  cursor: 'pointer',
                }}
              >
                <input
                  type="checkbox"
                  checked={withWineGlass}
                  onChange={(e) => setWithWineGlass(e.target.checked)}
                  style={{ marginRight: 8 }}
                />
                <strong>
                  Ghép đôi Rượu Vang Sommelier: {dish.drinkPairing.name} (+
                  {formatEur(dish.drinkPairing.extraPrice)})
                </strong>
                <div style={{ fontSize: 12.5, color: 'var(--stk-muted)', marginTop: 4 }}>
                  {dish.drinkPairing.note}
                </div>
              </label>
            )}

            <div>
              <label className={theme.fieldLabel}>Ghi chú riêng cho Bếp trưởng</label>
              <input
                className={theme.cellarInput}
                placeholder="VD: Cắt lát sẵn tại bàn, để sốt vang riêng bên cạnh..."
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
                borderTop: '1px solid var(--stk-border)',
              }}
            >
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                <button
                  type="button"
                  className={theme.steakBtn}
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                >
                  −
                </button>
                <strong style={{ fontSize: 18 }}>{qty}</strong>
                <button
                  type="button"
                  className={theme.steakBtn}
                  onClick={() => setQty((q) => q + 1)}
                >
                  +
                </button>
              </div>
              <strong className={theme.priceWine} style={{ fontSize: 28 }}>
                {formatEur(unitPrice * qty)}
              </strong>
            </div>

            <div className={theme.fieldTwoCol}>
              <button
                type="button"
                className={theme.steakBtn}
                onClick={handleAddConfigured}
              >
                {added ? '✓ Đã Đưa Vào Khay' : '+ Đưa Vào Khay Steak'}
              </button>
              <button
                type="button"
                className={`${theme.steakBtn} ${theme.steakBtnWine}`}
                onClick={() => {
                  handleAddConfigured();
                  navigate('/templates/steakhouse/cart');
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
   3. CELLAR TRAY CART & CHECKOUT (/templates/steakhouse/cart & /checkout)
   ============================================================================ */
export const SteakhouseCartCheckoutView: React.FC = () => {
  useDocumentTheme('Khay Steak & Xác Nhận Bàn Tiệc — Iron & Ember', '#0a0809');
  const { user } = useSharedAuth();
  const cart = useTemplateCart('steakhouse');

  const [fulfillment, setFulfillment] = useState<FulfillmentType>('dine_in_table');
  const [cName, setCName] = useState(user?.fullName ?? '');
  const [cPhone, setCPhone] = useState(user?.phone ?? '');
  const [cEmail, setCEmail] = useState(user?.email ?? '');
  const [cAddress, setCAddress] = useState(user?.defaultAddress ?? '');
  const [cBookingRef, setCBookingRef] = useState('');
  const [cNote, setCNote] = useState('');

  const pricing = cart.getPricingForFulfillment(fulfillment);

  return (
    <section className={theme.sectionObsidian}>
      <div className={theme.container}>
        <span className={theme.wineEyebrow}>
          Khay Thịt Ủ Khô &amp; Rượu Vang · Phục Vụ Chuẩn Chuỗi Nhiệt Nóng
        </span>
        <h1 className={theme.cellarHeading}>Khay Steak Đã Tuyển Chọn &amp; Xác Nhận Đơn</h1>

        {cart.lastCreatedOrder ? (
          <div className={theme.cellarCard} style={{ maxWidth: 660 }}>
            <span className={theme.wineEyebrow}>
              Đã Chuyển Vào Lò Củi Sồi · Mã Đơn {cart.lastCreatedOrder.orderId}
            </span>
            <h2 style={{ fontFamily: 'var(--stk-display)', fontSize: 28, margin: 0 }}>
              TRÂN TRỌNG CẢM ƠN {cart.lastCreatedOrder.customerName}!
            </h2>
            <p style={{ color: 'var(--stk-parchment)', lineHeight: 1.72, margin: 0 }}>
              Phương thức phục vụ: <strong>{cart.lastCreatedOrder.addressOrPickupInfo}</strong> · Tổng
              thanh toán:{' '}
              <strong style={{ color: '#f3bcc6' }}>
                {formatEur(cart.lastCreatedOrder.totalAmount)}
              </strong>
              .
            </p>
            <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
              <Link
                to="/templates/steakhouse/menu"
                className={`${theme.steakBtn} ${theme.steakBtnWine}`}
              >
                Quay Lại Thực Đơn Steak
              </Link>
              <Link to="/templates/steakhouse/account" className={theme.steakBtn}>
                Xem Thẻ Cellar SSO
              </Link>
            </div>
          </div>
        ) : cart.items.length === 0 ? (
          <div className={theme.cellarCard} style={{ textAlign: 'center', padding: 48 }}>
            <p style={{ color: 'var(--stk-muted)', marginBottom: 16 }}>
              Khay Steak &amp; Rượu Vang của quý khách hiện đang trống.
            </p>
            <div>
              <Link
                to="/templates/steakhouse/menu"
                className={`${theme.steakBtn} ${theme.steakBtnWine}`}
              >
                Chọn Phần Cắt Dry-Aged 45 Ngày
              </Link>
            </div>
          </div>
        ) : (
          <div className={theme.twoColCellar}>
            <div className={theme.cellarCard}>
              <h2 style={{ fontFamily: 'var(--stk-display)', fontSize: 22, margin: 0 }}>
                DANH SÁCH PHẦN CẮT &amp; RƯỢU VANG ({cart.totalCount})
              </h2>

              {cart.items.map((item) => (
                <div
                  key={item.lineKey}
                  style={{
                    padding: '12px 0',
                    borderBottom: '1px solid var(--stk-border)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: 12,
                  }}
                >
                  <div>
                    <strong style={{ fontFamily: 'var(--stk-display)', fontSize: 17, display: 'block' }}>
                      {item.name}
                    </strong>
                    <span style={{ fontSize: 12.5, color: 'var(--stk-muted)' }}>
                      {item.selectedOptionsLabel}
                    </span>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <strong className={theme.priceWine} style={{ fontSize: 18 }}>
                      {formatEur((item.basePrice + item.optionsExtra) * item.quantity)}
                    </strong>
                    <div style={{ display: 'inline-flex', gap: 6, marginTop: 6 }}>
                      <button
                        type="button"
                        className={theme.steakBtn}
                        style={{ height: 28, padding: '0 9px' }}
                        onClick={() => cart.changeQty(item.lineKey, -1)}
                      >
                        −
                      </button>
                      <span style={{ padding: '3px 4px', fontWeight: 700 }}>{item.quantity}</span>
                      <button
                        type="button"
                        className={theme.steakBtn}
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
                  className={theme.cellarInput}
                  placeholder="Mã hầm rượu (VD: BORDEAUX15, WELCOME2EUR)"
                  value={cart.voucherCodeInput}
                  onChange={(e) => cart.setVoucherCodeInput(e.target.value)}
                />
                <button
                  type="button"
                  className={theme.steakBtn}
                  onClick={() => cart.applyVoucher()}
                >
                  Áp Mã
                </button>
              </div>
              {cart.appliedVoucher && (
                <div style={{ fontSize: 13.5, color: '#f3bcc6', fontWeight: 700 }}>
                  ✓ Đã kích hoạt mã {cart.appliedVoucher.code} (−{formatEur(cart.discountAmount)})
                </div>
              )}
            </div>

            <div className={theme.cellarCard}>
              <h2 style={{ fontFamily: 'var(--stk-display)', fontSize: 22, margin: 0 }}>
                PHƯƠNG THỨC THƯỞNG THỨC
              </h2>

              <select
                className={theme.cellarSelect}
                value={fulfillment}
                onChange={(e) => setFulfillment(e.target.value as FulfillmentType)}
              >
                <option value="dine_in_table">
                  Dùng tiệc trên đĩa gang nóng tại Hầm Rượu 09 Lê Quý Đôn (0,00 € phí đóng hộp)
                </option>
                <option value="delivery">
                  Giao Hộp Gỗ Giữ Nhiệt Chuyên Dụng Kèm Muối Vang &amp; Bơ Thảo Mộc
                </option>
                <option value="pickup">
                  Ghé Sảnh Biệt Thự 09 Lê Quý Đôn Nhận Phần Steak Nóng
                </option>
              </select>

              <div className={theme.fieldTwoCol}>
                <input
                  className={theme.cellarInput}
                  placeholder="Họ và tên quý khách *"
                  value={cName}
                  onChange={(e) => setCName(e.target.value)}
                />
                <input
                  className={theme.cellarInput}
                  placeholder="Số điện thoại *"
                  value={cPhone}
                  onChange={(e) => setCPhone(e.target.value)}
                />
              </div>

              <input
                className={theme.cellarInput}
                placeholder="Email nhận phiếu xác nhận (Tùy chọn)"
                value={cEmail}
                onChange={(e) => setCEmail(e.target.value)}
              />

              {fulfillment === 'delivery' && (
                <input
                  className={theme.cellarInput}
                  placeholder="Địa chỉ giao hộp Steak giữ nhiệt *"
                  value={cAddress}
                  onChange={(e) => setCAddress(e.target.value)}
                />
              )}

              {fulfillment === 'dine_in_table' && (
                <input
                  className={theme.cellarInput}
                  placeholder="Mã đặt bàn Hầm Rượu (nếu có)"
                  value={cBookingRef}
                  onChange={(e) => setCBookingRef(e.target.value)}
                />
              )}

              <input
                className={theme.cellarInput}
                placeholder="Ghi chú dao steak, mù tạt Dijon, tiêu xay..."
                value={cNote}
                onChange={(e) => setCNote(e.target.value)}
              />

              <div
                style={{
                  borderTop: '1px solid var(--stk-border)',
                  paddingTop: 12,
                  fontSize: 14,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Tạm tính phần cắt &amp; vang:</span>
                  <span>{formatEur(pricing.subtotal)}</span>
                </div>
                {cart.discountAmount > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#f3bcc6', fontWeight: 700 }}>
                    <span>Ưu đãi hầm rượu:</span>
                    <span>−{formatEur(cart.discountAmount)}</span>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Hộp giữ nhiệt cao cấp:</span>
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
                    fontFamily: 'var(--stk-display)',
                    fontSize: 22,
                    marginTop: 6,
                  }}
                >
                  <strong>TỔNG THANH TOÁN:</strong>
                  <strong className={theme.priceWine}>{formatEur(pricing.totalAmount)}</strong>
                </div>
              </div>

              {cart.cartError && (
                <div style={{ color: '#ff8fa3', fontSize: 13.5 }}>{cart.cartError}</div>
              )}

              <button
                type="button"
                className={`${theme.steakBtn} ${theme.steakBtnWine}`}
                style={{ height: 46 }}
                onClick={() =>
                  cart.placeOrder({
                    customerName: cName,
                    phone: cPhone,
                    email: cEmail,
                    fulfillmentType: fulfillment,
                    address: cAddress,
                    bookingRef: cBookingRef,
                    paymentMethod: 'Thanh toán Thẻ Tín Dụng / POS tại Hầm Rượu',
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
   4. SHARED SSO WINE CELLAR CLUB ACCOUNT (/templates/steakhouse/account)
   ============================================================================ */
export const SteakhouseAccountView: React.FC = () => {
  useDocumentTheme('Thẻ Thành Viên Cellar Club SSO — Iron & Ember', '#0a0809');
  const auth = useSharedAuth();
  const cart = useTemplateCart('steakhouse');
  const booking = useTemplateBooking('steakhouse');

  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');

  return (
    <section className={theme.sectionWineCellar}>
      <div className={theme.container}>
        <span className={theme.wineEyebrow}>
          The Cellar Club · Tài Khoản SSO Liên Thông 14 Nhà Hàng
        </span>
        <h1 className={theme.cellarHeading}>
          {auth.user
            ? `Kính Chào Thành Viên ${auth.user.fullName}`
            : 'Đăng Nhập Thẻ Thành Viên Iron & Ember Cellar'}
        </h1>

        {!auth.user ? (
          <div className={theme.cellarCard} style={{ maxWidth: 520 }}>
            <div style={{ display: 'flex', gap: 10 }}>
              <button
                type="button"
                className={`${theme.steakBtn} ${mode === 'login' ? theme.steakBtnWine : ''}`}
                onClick={() => {
                  setMode('login');
                  setErr('');
                }}
              >
                Đăng Nhập SSO
              </button>
              <button
                type="button"
                className={`${theme.steakBtn} ${mode === 'register' ? theme.steakBtnWine : ''}`}
                onClick={() => {
                  setMode('register');
                  setErr('');
                }}
              >
                Đăng Ký Cellar Club
              </button>
            </div>

            {mode === 'register' && (
              <>
                <input
                  className={theme.cellarInput}
                  placeholder="Họ và tên hội viên *"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
                <input
                  className={theme.cellarInput}
                  placeholder="Số điện thoại *"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </>
            )}

            <input
              type="email"
              className={theme.cellarInput}
              placeholder="Địa chỉ Email *"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              className={theme.cellarInput}
              placeholder="Mật khẩu (tối thiểu 6 ký tự) *"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {err && <div style={{ color: '#ff8fa3', fontSize: 13.5 }}>{err}</div>}
            <button
              type="button"
              className={`${theme.steakBtn} ${theme.steakBtnWine}`}
              onClick={() => {
                const res =
                  mode === 'login'
                    ? auth.login(email, password)
                    : auth.register({ fullName, email, phone, password });
                if (!res.ok) setErr(res.error ?? 'Không thể xác thực tài khoản.');
              }}
            >
              {mode === 'login' ? 'Đăng Nhập Hệ Thống SSO' : 'Kích Hoạt Thẻ Cellar Club'}
            </button>
          </div>
        ) : (
          <div className={theme.twoColCellar}>
            <div className={theme.cellarCard}>
              <span className={theme.wineEyebrow} style={{ marginBottom: 0 }}>
                {auth.user.memberTier}
              </span>
              <h2 style={{ fontFamily: 'var(--stk-display)', fontSize: 25, margin: 0 }}>
                {auth.user.fullName}
              </h2>
              <p style={{ margin: 0, color: 'var(--stk-muted)' }}>
                {auth.user.email} · {auth.user.phone}
              </p>
              <p style={{ margin: 0, fontSize: 13.5, color: 'var(--stk-parchment)' }}>
                Tài khoản SSO mở khóa đặc quyền{' '}
                <strong style={{ color: '#f3bcc6' }}>CELLARVIP</strong> tặng 6,00 € ly rượu vang
                Sommelier tại Iron &amp; Ember.
              </p>
              <div>
                <button type="button" className={theme.steakBtn} onClick={auth.logout}>
                  Đăng Xuất Phiên SSO
                </button>
              </div>
            </div>

            <div className={theme.cellarCard}>
              <h3 style={{ fontFamily: 'var(--stk-display)', fontSize: 21, margin: 0 }}>
                LỊCH ĐẶT HẦM RƯỢU ({booking.userBookings.length}) &amp; ĐƠN STEAK ({cart.userOrders.length})
              </h3>
              {booking.userBookings.map((bk) => (
                <div
                  key={bk.bookingRef}
                  style={{
                    borderTop: '1px solid var(--stk-border)',
                    paddingTop: 10,
                    fontSize: 13.5,
                  }}
                >
                  <strong style={{ color: '#f3bcc6' }}>{bk.bookingRef}</strong> · {bk.date} lúc{' '}
                  {bk.timeSlot} ({bk.guests} khách — {bk.seatingZoneName})
                </div>
              ))}
              {cart.userOrders.map((ord) => (
                <div
                  key={ord.orderId}
                  style={{
                    borderTop: '1px solid var(--stk-border)',
                    paddingTop: 10,
                    fontSize: 13.5,
                  }}
                >
                  <strong style={{ color: '#f3bcc6' }}>{ord.orderId}</strong> ·{' '}
                  {formatEur(ord.totalAmount)} ({ord.addressOrPickupInfo})
                </div>
              ))}
              {booking.userBookings.length === 0 && cart.userOrders.length === 0 && (
                <p style={{ margin: 0, fontSize: 13.5, color: 'var(--stk-muted)' }}>
                  Chưa có lịch đặt bàn hầm rượu hoặc đơn Steak nào trên tài khoản này.
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
