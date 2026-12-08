import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Coffee,
  Copy,
  Gift,
  MapPin,
  Phone,
  Search,
  Send,
  Sparkles,
  Star,
  Ticket,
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
import { CAFE_LOOKBOOK_SLIDES, COFFEE_PASTRY_PAIRINGS } from '../data/cafeCatalog';
import theme from '../design/CafeTheme.module.css';
import {
  EditorialLookbookGallery,
  EditorialTextReveal,
  VitrinePastryPhoto,
  VitrineSmoothCard,
} from '../motion/CafeMotion';

/* ============================================================================
   CHAPITRE I — SINGLE-ORIGIN POUR-OVER & PASTRY PAIRING STUDIO (UNIQUE TO 10)
   ============================================================================ */
const CoffeePastryPairingStudioSection: React.FC = () => {
  const [ritualId, setRitualId] = useState<'pour-over' | 'oat-cortado' | 'bergamot-coldbrew'>(
    'pour-over'
  );
  const [addedPair, setAddedPair] = useState(false);
  const cart = useTemplateCart('cafe');

  const current =
    COFFEE_PASTRY_PAIRINGS.find((r) => r.id === ritualId) ?? COFFEE_PASTRY_PAIRINGS[0];

  const handleOrderPairingSet = () => {
    const coffeeDish = getDishBySlug('cafe', current.coffeeSlug);
    const pastryDish = getDishBySlug('cafe', current.pastrySlug);
    let ok = false;
    if (coffeeDish) ok = cart.quickAddDish(coffeeDish, 1) || ok;
    if (pastryDish) ok = cart.quickAddDish(pastryDish, 1) || ok;
    if (ok) {
      setAddedPair(true);
      window.setTimeout(() => setAddedPair(false), 1500);
    }
  };

  return (
    <section id="nghe-thuat-ghep-doi" className={theme.sectionPastelBlush}>
      <div className={theme.container}>
        <EditorialTextReveal>
          <span className={theme.chapterRubric}>
            Chapitre I · L&apos;Accord Parfait du Café &amp; de la Pâtisserie
          </span>
          <h2 className={theme.editorialTitle}>
            Nghệ Thuật Ghép Đôi Tách Cà Phê Đặc Sản &amp; Chiếc Bánh Ngọt Vừa Ra Lò
          </h2>
          <p className={theme.editorialCopy}>
            Mỗi phương pháp chiết xuất mang một tầng hương riêng biệt. Chọn gu thưởng thức cà phê
            yêu thích của bạn để khám phá chiếc bánh Pháp đồng điệu nhất từ Bếp trưởng Pâtissier.
          </p>
        </EditorialTextReveal>

        <div className={theme.pairingTabsRow} role="tablist" aria-label="Chọn phương pháp pha chế cà phê">
          {COFFEE_PASTRY_PAIRINGS.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={item.id === ritualId}
              className={`${theme.pairingTab} ${item.id === ritualId ? theme.pairingTabActive : ''}`}
              onClick={() => setRitualId(item.id)}
            >
              {item.methodLabel}
            </button>
          ))}
        </div>

        <div className={theme.pairingEditorialCard} key={current.id}>
          <div>
            <span
              style={{
                fontFamily: 'var(--cf-editorial)',
                fontStyle: 'italic',
                fontSize: 13.5,
                color: 'var(--cf-pastel-berry)',
                display: 'block',
                marginBottom: 4,
              }}
            >
              {current.roastLevel} · {current.originBean}
            </span>
            <h3 style={{ fontFamily: 'var(--cf-display)', fontSize: 25, margin: '0 0 12px', lineHeight: 1.28 }}>
              {current.coffeeTitle}
            </h3>

            <div className={theme.pastelTagRow} style={{ marginBottom: 16 }}>
              {current.aromaNotes.map((note) => (
                <span key={note} className={theme.pastelPill}>
                  ✦ {note}
                </span>
              ))}
            </div>

            {/* Sensory Flavor Bars */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 18 }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, fontWeight: 700 }}>
                  <span>Hương Hoa &amp; Trái Chín (Floral &amp; Fruit)</span>
                  <span>{current.floralScore}%</span>
                </div>
                <div className={theme.flavorBarTrack}>
                  <div className={theme.flavorBarFill} style={{ width: `${current.floralScore}%` }} />
                </div>
              </div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, fontWeight: 700 }}>
                  <span>Hậu Ngọt Bơ Nâu &amp; Mật Ong (Sweetness)</span>
                  <span>{current.sweetnessScore}%</span>
                </div>
                <div className={theme.flavorBarTrack}>
                  <div className={theme.flavorBarFill} style={{ width: `${current.sweetnessScore}%` }} />
                </div>
              </div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, fontWeight: 700 }}>
                  <span>Độ Sánh Mượt Crema (Velvet Body)</span>
                  <span>{current.bodyScore}%</span>
                </div>
                <div className={theme.flavorBarTrack}>
                  <div className={theme.flavorBarFill} style={{ width: `${current.bodyScore}%` }} />
                </div>
              </div>
            </div>

            <div
              style={{
                background: 'var(--cf-cream-bg)',
                border: '1px solid var(--cf-rule)',
                borderRadius: 14,
                padding: '13px 15px',
                marginBottom: 18,
              }}
            >
              <strong style={{ fontFamily: 'var(--cf-display)', fontSize: 16, display: 'block', marginBottom: 4 }}>
                Bánh ngọt ghép đôi: {current.pairedPastryName}
              </strong>
              <p style={{ margin: 0, fontSize: 13.5, color: 'var(--cf-muted)', lineHeight: 1.65 }}>
                {current.pairingHarmony}
              </p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <button
                type="button"
                className={`${theme.cafeBtn} ${theme.cafeBtnEspresso}`}
                onClick={handleOrderPairingSet}
              >
                {addedPair ? '✓ Đã Xếp Cả Cà Phê & Bánh Vào Khay' : '+ Đặt Bộ Đôi Cà Phê & Bánh Này'}
              </button>
              <Link
                to={`/templates/cafe/menu/${current.pastrySlug}`}
                className={`${theme.cafeBtn} ${theme.cafeBtnPastel}`}
              >
                Xem Chi Tiết Bánh <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          <VitrinePastryPhoto
            src={current.image}
            alt={current.pairedPastryName}
            aspectRatio="4 / 3.4"
            pastelLabel={`GHÉP ĐÔI CÙNG: ${current.pairedPastryName}`}
          />
        </div>
      </div>
    </section>
  );
};

/* ============================================================================
   CHAPITRE II — EDITORIAL PATISSERIE VITRINE & ROASTERY MENU
   ============================================================================ */
export const CafeMenuSection: React.FC<{ standalone?: boolean }> = ({ standalone = false }) => {
  useDocumentTheme(
    standalone
      ? 'Tủ Kính Bánh Ngọt Pháp & Quầy Cà Phê Đặc Sản — Atelier Roastery'
      : 'Atelier Roastery & Pâtisserie — Cafe & Bakery',
    '#faf5ee'
  );
  const menu = useTemplateMenu('cafe');
  const cart = useTemplateCart('cafe');
  const [addedId, setAddedId] = useState<string | null>(null);

  const handleQuickAdd = (dish: (typeof menu.dishes)[number]) => {
    const ok = cart.quickAddDish(dish, 1);
    if (ok) {
      setAddedId(dish.id);
      window.setTimeout(() => setAddedId((prev) => (prev === dish.id ? null : prev)), 1300);
    }
  };

  return (
    <section id="tu-banh-va-ca-phe" className={theme.sectionCream}>
      <div className={theme.container}>
        <EditorialTextReveal>
          <span className={theme.chapterRubric}>
            Chapitre II · La Vitrine du Jour &amp; Torréfaction Artisanale
          </span>
          <h2 className={theme.editorialTitle}>
            {standalone
              ? 'Thực Đơn Cà Phê Single-Origin, Viennoiserie Bơ Pháp & Hộp Bánh Pastel'
              : 'Tủ Kính Bánh Nướng Thơm Bơ & Những Tách Cà Phê Rang Thủ Công'}
          </h2>
          <p className={theme.editorialCopy}>
            Bánh nướng ngàn lớp cán bơ Pháp Isigny mới mỗi sáng, bánh ngọt Pâtisserie giảm 30% độ
            ngọt truyền thống và những mẻ hạt Arabica rang tươi ngay tại xưởng.
          </p>
        </EditorialTextReveal>

        <div className={theme.vitrineFilterBar}>
          <div className={theme.vitrineCategoryRibbon} role="tablist" aria-label="Danh mục tủ bánh và cà phê">
            <button
              type="button"
              className={`${theme.vitrineCatBtn} ${
                menu.category === 'all' ? theme.vitrineCatBtnActive : ''
              }`}
              onClick={() => menu.setCategory('all')}
            >
              Tất Cả Tủ Bánh &amp; Quầy Bar
            </button>
            {menu.categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`${theme.vitrineCatBtn} ${
                  menu.category === cat.id ? theme.vitrineCatBtnActive : ''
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
              color="#6b5648"
              style={{ position: 'absolute', left: 12, top: 13 }}
            />
            <input
              className={theme.cafeInput}
              style={{ paddingLeft: 36, height: 40 }}
              placeholder="Tìm croissant, macaron, V60, cortado..."
              value={menu.search}
              onChange={(e) => menu.setSearch(e.target.value)}
              aria-label="Tìm món cà phê hoặc bánh ngọt"
            />
          </div>
        </div>

        {menu.dishes.length === 0 ? (
          <div className={theme.patisserieCard} style={{ textAlign: 'center', padding: 44 }}>
            <p style={{ color: 'var(--cf-muted)', marginBottom: 14 }}>
              Không tìm thấy bánh hoặc thức uống khớp với từ khóa của bạn.
            </p>
            <div>
              <button
                type="button"
                className={`${theme.cafeBtn} ${theme.cafeBtnEspresso}`}
                onClick={menu.resetFilters}
              >
                Xem Toàn Bộ Tủ Bánh Hôm Nay
              </button>
            </div>
          </div>
        ) : (
          <div className={theme.editorialVitrineGrid}>
            {menu.dishes.map((dish, idx) => (
              <EditorialTextReveal key={dish.id} delayMs={(idx % 3) * 65}>
                <VitrineSmoothCard
                  className={theme.patisserieCard}
                  style={{ height: '100%', boxSizing: 'border-box' }}
                >
                  <Link
                    to={`/templates/cafe/menu/${dish.slug}`}
                    style={{ textDecoration: 'none' }}
                  >
                    <VitrinePastryPhoto
                      src={dish.images[0]}
                      alt={dish.name}
                      aspectRatio="4 / 3"
                      pastelLabel={dish.badge}
                    />
                  </Link>

                  <div className={theme.pastelTagRow}>
                    {(dish.dietaryTags ?? []).map((tag, tIdx) => (
                      <span
                        key={tag}
                        className={tIdx === 0 ? theme.pastelPill : theme.roastPill}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h3 style={{ fontFamily: 'var(--cf-display)', fontSize: 19.5, margin: 0, lineHeight: 1.32 }}>
                    <Link
                      to={`/templates/cafe/menu/${dish.slug}`}
                      style={{ color: 'var(--cf-espresso)', textDecoration: 'none' }}
                    >
                      {dish.name}
                    </Link>
                  </h3>

                  <p style={{ margin: 0, fontSize: 13.8, color: 'var(--cf-muted)', lineHeight: 1.66 }}>
                    {dish.shortDesc}
                  </p>

                  <div
                    style={{
                      marginTop: 'auto',
                      paddingTop: 12,
                      borderTop: '1px solid var(--cf-rule)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 8,
                    }}
                  >
                    <span className={theme.priceEspresso}>{formatEur(dish.price)}</span>
                    <div style={{ display: 'flex', gap: 7 }}>
                      <Link
                        to={`/templates/cafe/menu/${dish.slug}`}
                        className={theme.cafeBtn}
                        style={{ height: 35, padding: '0 12px', fontSize: 12 }}
                      >
                        Thưởng Vị
                      </Link>
                      <button
                        type="button"
                        className={`${theme.cafeBtn} ${theme.cafeBtnEspresso}`}
                        style={{ height: 35, padding: '0 13px', fontSize: 12 }}
                        onClick={() => handleQuickAdd(dish)}
                      >
                        {addedId === dish.id ? '✓ Đã Xếp' : '+ Hộp Bánh'}
                      </button>
                    </div>
                  </div>
                </VitrineSmoothCard>
              </EditorialTextReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

/* ============================================================================
   CHAPITRE III — PARISIAN SALON & ROASTERY BAR BOOKING (/templates/cafe/booking)
   ============================================================================ */
export const CafeBookingSection: React.FC = () => {
  useDocumentTheme('Đặt Bàn Trà Chiều & Quầy Hand-Brew — Atelier Roastery', '#faf5ee');
  const booking = useTemplateBooking('cafe');

  return (
    <section id="dat-ban-salon" className={theme.sectionParchment}>
      <div className={theme.container}>
        <EditorialTextReveal>
          <span className={theme.chapterRubric}>
            Chapitre III · Réservation Salon de Thé &amp; Comptoir Barista
          </span>
          <h2 className={theme.editorialTitle}>
            Đặt Bàn Cửa Sổ Kính Vòm, Quầy Pour-Over Hoặc Phòng Salon Trà Chiều Pastel
          </h2>
        </EditorialTextReveal>

        <div className={theme.twoColEditorial} style={{ marginTop: 26 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {booking.zones.map((zone) => {
              const selected = zone.id === booking.seatingZoneId;
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => booking.selectZone(zone.id)}
                  className={theme.patisserieCard}
                  style={{
                    textAlign: 'left',
                    cursor: 'pointer',
                    borderColor: selected ? 'var(--cf-espresso)' : undefined,
                    boxShadow: selected ? '0 0 0 2px var(--cf-espresso)' : undefined,
                  }}
                >
                  <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: 14, alignItems: 'center' }}>
                    <img
                      src={zone.image}
                      alt={zone.name}
                      style={{ width: 120, height: 88, objectFit: 'cover', borderRadius: 12 }}
                    />
                    <div>
                      <strong style={{ fontFamily: 'var(--cf-display)', fontSize: 17.5, display: 'block' }}>
                        {zone.name}
                      </strong>
                      <span style={{ fontSize: 12, color: 'var(--cf-pastel-berry)', fontWeight: 700 }}>
                        {zone.capacityLabel}
                      </span>
                      <p style={{ margin: '6px 0 0', fontSize: 13, color: 'var(--cf-muted)', lineHeight: 1.55 }}>
                        {zone.description}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className={theme.patisserieCard}>
            {booking.confirmedBooking ? (
              <div>
                <span className={theme.chapterRubric}>
                  <CheckCircle2 size={13} /> Đã Giữ Bàn Salon · Mã {booking.confirmedBooking.bookingRef}
                </span>
                <h3 style={{ fontFamily: 'var(--cf-display)', fontSize: 24, margin: '0 0 10px' }}>
                  Hân Hạnh Đón Chào {booking.confirmedBooking.guestName} Tới Atelier!
                </h3>
                <p style={{ color: 'var(--cf-muted)', lineHeight: 1.7 }}>
                  Không gian: <strong>{booking.confirmedBooking.seatingZoneName}</strong> · Ngày{' '}
                  <strong>{booking.confirmedBooking.date}</strong> lúc{' '}
                  <strong>{booking.confirmedBooking.timeSlot}</strong> ({booking.confirmedBooking.guests} khách).
                </p>
                <button
                  type="button"
                  className={`${theme.cafeBtn} ${theme.cafeBtnEspresso}`}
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
                <h3 style={{ fontFamily: 'var(--cf-display)', fontSize: 22, margin: 0 }}>
                  Thiệp Giữ Chỗ Thưởng Cà Phê &amp; Trà Chiều
                </h3>

                <div className={theme.fieldTwoCol}>
                  <div>
                    <label className={theme.fieldLabel}>Tên quý khách *</label>
                    <input
                      className={theme.cafeInput}
                      placeholder="VD: Lê Minh Thư"
                      value={booking.guestName}
                      onChange={(e) => booking.setGuestName(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={theme.fieldLabel}>Số điện thoại *</label>
                    <input
                      className={theme.cafeInput}
                      placeholder="0903 234 567"
                      value={booking.phone}
                      onChange={(e) => booking.setPhone(e.target.value)}
                    />
                  </div>
                </div>

                <div className={theme.fieldTwoCol}>
                  <div>
                    <label className={theme.fieldLabel}>Ngày ghé Salon *</label>
                    <input
                      type="date"
                      className={theme.cafeInput}
                      value={booking.date}
                      onChange={(e) => booking.setDate(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={theme.fieldLabel}>Khung giờ thưởng bánh *</label>
                    <select
                      className={theme.cafeSelect}
                      value={booking.timeSlot}
                      onChange={(e) => booking.setTimeSlot(e.target.value)}
                    >
                      {booking.timeSlots.map((slot) => (
                        <option key={slot.time} value={slot.time} disabled={slot.isFull}>
                          {slot.time} ({slot.isFull ? 'Đã kín chỗ' : `Còn ${slot.remainingTables} bàn`})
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
                      className={theme.cafeInput}
                      value={booking.guests}
                      onChange={(e) => booking.setGuests(Number(e.target.value))}
                    />
                  </div>
                  <div>
                    <label className={theme.fieldLabel}>Trải nghiệm mong muốn</label>
                    <select
                      className={theme.cafeSelect}
                      value={booking.occasion}
                      onChange={(e) => booking.setOccasion(e.target.value)}
                    >
                      <option>Cà phê sáng &amp; Bánh Croissant mới ra lò</option>
                      <option>Trà chiều Parisian Tháp Bánh Pastel 2 Tầng</option>
                      <option>Thưởng thức Pour-Over tại Quầy Barista</option>
                      <option>Tiệc sinh nhật ấm cúng &amp; Bánh Entremet viết chữ</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className={theme.fieldLabel}>
                    Yêu cầu chuẩn bị trước (viết chữ lên đĩa sô-cô-la, giữ trước mẻ bánh nóng...)
                  </label>
                  <textarea
                    className={theme.cafeTextarea}
                    placeholder="VD: Xin giữ sẵn 2 bánh Croissant Pistachio mẻ 09:00 và bàn cạnh cửa sổ nắng nhẹ..."
                    value={booking.specialRequest}
                    onChange={(e) => booking.setSpecialRequest(e.target.value)}
                  />
                </div>

                {booking.bookingError && (
                  <div style={{ color: '#9e475b', fontSize: 13.5, fontWeight: 700 }}>
                    {booking.bookingError}
                  </div>
                )}

                <button
                  type="submit"
                  className={`${theme.cafeBtn} ${theme.cafeBtnEspresso}`}
                  style={{ height: 46 }}
                >
                  Xác Nhận Đặt Bàn Tại Atelier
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
   PROMOTIONS SECTION (/templates/cafe/promotions)
   ============================================================================ */
export const CafePromotionsSection: React.FC = () => {
  useDocumentTheme('Thẻ Ưu Đãi Thưởng Cà Phê & Bánh Ngọt — Atelier Roastery', '#faf5ee');
  const cart = useTemplateCart('cafe');
  const navigate = useNavigate();
  const [copied, setCopied] = useState<string | null>(null);
  const [msg, setMsg] = useState('');

  return (
    <section className={theme.sectionCream}>
      <div className={theme.container}>
        <EditorialTextReveal>
          <span className={theme.chapterRubric}>
            <Sparkles size={13} /> Privilèges du Salon · Quà Tặng Dành Cho Người Yêu Cà Phê &amp; Bánh
          </span>
          <h2 className={theme.editorialTitle}>
            Thẻ Ưu Đãi Buổi Trà Chiều &amp; Đặc Quyền Khách Quen SSO
          </h2>
        </EditorialTextReveal>

        {msg && (
          <div
            style={{
              padding: 14,
              borderRadius: 14,
              border: '1px solid var(--cf-pastel-berry)',
              background: 'var(--cf-pastel-rose)',
              color: 'var(--cf-espresso)',
              marginBottom: 18,
              fontSize: 14,
              fontWeight: 700,
            }}
          >
            {msg}
          </div>
        )}

        <div className={theme.threeColEditorial} style={{ marginTop: 24 }}>
          {cart.vouchers.map((v, idx) => (
            <EditorialTextReveal key={v.code} delayMs={idx * 70}>
              <VitrineSmoothCard
                className={theme.patisserieCard}
                style={{ height: '100%', boxSizing: 'border-box' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span
                    style={{
                      background: 'var(--cf-pastel-rose)',
                      color: 'var(--cf-espresso)',
                      border: '1px solid rgba(158, 71, 91, 0.3)',
                      padding: '4px 12px',
                      borderRadius: 999,
                      fontSize: 12,
                      fontWeight: 700,
                      letterSpacing: '0.06em',
                    }}
                  >
                    <Ticket size={12} style={{ verticalAlign: 'middle', marginRight: 5 }} />
                    {v.code}
                  </span>
                  <small style={{ color: 'var(--cf-muted)', fontWeight: 700 }}>
                    Đơn từ {formatEur(v.minOrderAmount)}
                  </small>
                </div>

                <h3 style={{ fontFamily: 'var(--cf-display)', fontSize: 20, margin: 0, lineHeight: 1.35 }}>
                  {v.title}
                </h3>
                <p style={{ margin: 0, fontSize: 14, color: 'var(--cf-muted)', lineHeight: 1.62 }}>
                  {v.subtitle}
                </p>

                <div style={{ display: 'flex', gap: 8, marginTop: 'auto', paddingTop: 10 }}>
                  <button
                    type="button"
                    className={theme.cafeBtn}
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
                    className={`${theme.cafeBtn} ${theme.cafeBtnEspresso}`}
                    onClick={() => {
                      const ok = cart.applyVoucher(v.code);
                      if (ok) {
                        navigate('/templates/cafe/cart');
                      } else {
                        setMsg(
                          `Mời quý khách chọn bánh & cà phê đạt từ ${formatEur(
                            v.minOrderAmount
                          )} để áp dụng thẻ ${v.code}.`
                        );
                      }
                    }}
                  >
                    Dùng Thẻ
                  </button>
                </div>
              </VitrineSmoothCard>
            </EditorialTextReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ============================================================================
   REVIEWS & SALON CONTACT (/templates/cafe/reviews & /contact)
   ============================================================================ */
export const CafeReviewsAndContactSection: React.FC<{
  mode?: 'both' | 'reviews' | 'contact';
}> = ({ mode = 'both' }) => {
  const { user } = useSharedAuth();
  const engagement = useTemplateEngagement('cafe');

  const [revName, setRevName] = useState(user?.fullName ?? '');
  const [revRole, setRevRole] = useState('Thưởng cà phê sáng & Croissant bơ Pháp');
  const [revRating, setRevRating] = useState(5);
  const [revText, setRevText] = useState('');

  const [cName, setCName] = useState(user?.fullName ?? '');
  const [cInfo, setCInfo] = useState(user?.email ?? '');
  const [cTopic, setCTopic] = useState('Đặt Hộp Quà Bánh Macaron Pastel Doanh Nghiệp / Sự Kiện');
  const [cMsg, setCMsg] = useState('');

  return (
    <>
      {(mode === 'both' || mode === 'reviews') && (
        <section className={theme.sectionPastelBlush}>
          <div className={theme.container}>
            <EditorialTextReveal>
              <span className={theme.chapterRubric}>
                Lưu Bút Khách Quen Salon · Điểm Yêu Mến {engagement.averageRating} / 5.0 ★
              </span>
              <h2 className={theme.editorialTitle}>
                Những Trang Viết Ngọt Ngào Bên Tách Cà Phê Ấm &amp; Đĩa Bánh Ngàn Lớp
              </h2>
            </EditorialTextReveal>

            <div className={theme.twoColEditorial} style={{ marginTop: 26 }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {engagement.reviews.map((rv) => (
                  <blockquote key={rv.id} className={theme.patisserieCard} style={{ margin: 0 }}>
                    <div style={{ color: '#9e6234' }}>
                      {Array.from({ length: rv.rating }).map((_, idx) => (
                        <Star key={idx} size={14} fill="#9e6234" style={{ marginRight: 3 }} />
                      ))}
                    </div>
                    <p style={{ fontFamily: 'var(--cf-display)', fontSize: 17.5, lineHeight: 1.62, margin: 0 }}>
                      “{rv.comment}”
                    </p>
                    <footer style={{ fontSize: 13, color: 'var(--cf-muted)' }}>
                      <strong style={{ color: 'var(--cf-espresso)' }}>{rv.authorName}</strong> ·{' '}
                      {rv.occasionOrRole} ({rv.createdAt})
                    </footer>
                  </blockquote>
                ))}
              </div>

              <div className={theme.patisserieCard}>
                <h3 style={{ fontFamily: 'var(--cf-display)', fontSize: 22, margin: 0 }}>
                  Ghi Lại Dư Vị Tách Cà Phê &amp; Bánh Ngọt Hôm Nay
                </h3>
                <input
                  className={theme.cafeInput}
                  placeholder="Tên của quý khách *"
                  value={revName}
                  onChange={(e) => setRevName(e.target.value)}
                />
                <div className={theme.fieldTwoCol}>
                  <input
                    className={theme.cafeInput}
                    placeholder="Món yêu thích / Khung giờ ghé tiệm"
                    value={revRole}
                    onChange={(e) => setRevRole(e.target.value)}
                  />
                  <select
                    className={theme.cafeSelect}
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
                  className={theme.cafeTextarea}
                  placeholder="Chia sẻ cảm nhận về hương cà phê V60, lớp vỏ croissant hay không gian Salon..."
                  value={revText}
                  onChange={(e) => setRevText(e.target.value)}
                />
                {engagement.reviewError && (
                  <div style={{ color: '#9e475b', fontSize: 13.5 }}>{engagement.reviewError}</div>
                )}
                <button
                  type="button"
                  className={`${theme.cafeBtn} ${theme.cafeBtnEspresso}`}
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
                  Lưu Vào Sổ Tay Atelier
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {(mode === 'both' || mode === 'contact') && (
        <section className={theme.sectionCream} style={{ borderBottom: 'none' }}>
          <div className={theme.container}>
            <div className={theme.twoColEditorial}>
              <div>
                <span className={theme.chapterRubric}>Địa Chỉ Tiệm Bánh &amp; Xưởng Rang · Quận 1</span>
                <h2 className={theme.editorialTitle}>
                  Ô Cửa Kính Vòm Thơm Mùi Bơ Nướng Trên Phố Mạc Thị Bưởi
                </h2>
                <p className={theme.editorialCopy} style={{ marginBottom: 20 }}>
                  Ghé tiệm từ 7 giờ sáng để đón mẻ bánh nướng đầu tiên trong ngày, hoặc liên hệ
                  đặt thiết kế riêng hộp bánh quà tặng Coffret Pastel kèm thiệp in tên.
                </p>

                <div className={theme.patisserieCard} style={{ background: 'var(--cf-pastel-apricot)' }}>
                  <div>
                    <MapPin size={15} color="#3c2415" style={{ verticalAlign: 'middle', marginRight: 8 }} />
                    62 Mạc Thị Bưởi, Quận 1, TP. Hồ Chí Minh
                  </div>
                  <div>
                    <Phone size={15} color="#3c2415" style={{ verticalAlign: 'middle', marginRight: 8 }} />
                    Điện thoại Salon &amp; Đặt bánh: 028 3823 6262
                  </div>
                  <div>
                    <Clock size={15} color="#3c2415" style={{ verticalAlign: 'middle', marginRight: 8 }} />
                    Hàng ngày · 07:00 – 22:00 (Ra lò bánh mới mỗi 45 phút)
                  </div>
                </div>
              </div>

              <div className={theme.patisserieCard}>
                <h3 style={{ fontFamily: 'var(--cf-display)', fontSize: 22, margin: 0 }}>
                  Đặt Hộp Bánh Quà Tặng Coffret &amp; Tiệc Trà Riêng
                </h3>
                {engagement.lastSubmittedContact ? (
                  <div>
                    <p style={{ color: 'var(--cf-mocha)', lineHeight: 1.7 }}>
                      Merci! Thư đặt hàng mã{' '}
                      <strong style={{ color: 'var(--cf-pastel-berry)' }}>
                        {engagement.lastSubmittedContact.inquiryId}
                      </strong>{' '}
                      đã được gửi tới Bếp trưởng Pâtissier. Salon sẽ liên hệ qua{' '}
                      <strong>{engagement.lastSubmittedContact.emailOrPhone}</strong> sớm nhất.
                    </p>
                    <button
                      type="button"
                      className={theme.cafeBtn}
                      onClick={engagement.resetContactSuccess}
                    >
                      Gửi Thư Khác
                    </button>
                  </div>
                ) : (
                  <>
                    <input
                      className={theme.cafeInput}
                      placeholder="Họ và tên quý khách *"
                      value={cName}
                      onChange={(e) => setCName(e.target.value)}
                    />
                    <input
                      className={theme.cafeInput}
                      placeholder="Email hoặc Số điện thoại *"
                      value={cInfo}
                      onChange={(e) => setCInfo(e.target.value)}
                    />
                    <select
                      className={theme.cafeSelect}
                      value={cTopic}
                      onChange={(e) => setCTopic(e.target.value)}
                    >
                      <option>Đặt Hộp Quà Bánh Macaron Pastel Doanh Nghiệp / Sự Kiện</option>
                      <option>Đặt Tiệc Trà Chiều Riêng Tư Tại Salon Hồng Pastel</option>
                      <option>Đặt Mua Hạt Cà Phê Rang Mộc Single-Origin Theo Gói</option>
                    </select>
                    <textarea
                      className={theme.cafeTextarea}
                      placeholder="Số lượng hộp bánh, màu ruy-băng hoặc lời chúc cần viết tay (tối thiểu 10 ký tự) *"
                      value={cMsg}
                      onChange={(e) => setCMsg(e.target.value)}
                    />
                    {engagement.contactError && (
                      <div style={{ color: '#9e475b', fontSize: 13.5 }}>{engagement.contactError}</div>
                    )}
                    <button
                      type="button"
                      className={`${theme.cafeBtn} ${theme.cafeBtnEspresso}`}
                      onClick={() =>
                        engagement.sendContact({
                          name: cName,
                          emailOrPhone: cInfo,
                          topic: cTopic,
                          message: cMsg,
                        })
                      }
                    >
                      <Send size={14} /> Gửi Thư Tới Salon Atelier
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
   1. FLAGSHIP EDITORIAL HOMEPAGE (/templates/cafe)
   ============================================================================ */
export const CafeHomeView: React.FC = () => {
  useDocumentTheme(
    'Atelier Roastery & Pâtisserie — Trải Nghiệm Cà Phê Đặc Sản & Bánh Ngọt Pháp',
    '#faf5ee'
  );

  return (
    <div>
      {/* 1. EDITORIAL MAGAZINE COVER SPREAD HERO (Text Reveal + Interactive Gallery Transition) */}
      <section className={theme.editorialSpreadHero}>
        <div className={`${theme.container} ${theme.editorialHeroGrid}`}>
          <div>
            <EditorialTextReveal>
              <span className={theme.chapterRubric}>
                Journal du Matin · Single-Origin Coffee &amp; Haute Pâtisserie
              </span>
              <h1 className={theme.editorialCoverTitle}>
                Hương Cà Phê Mới Xay Quyện Cùng{' '}
                <span className={theme.editorialCoverItalic}>Hai Mươi Bảy Lớp Bơ Pháp</span> Nướng
                Vàng
              </h1>
              <p className={theme.editorialCopy}>
                Một khoảng lặng dịu dàng mang sắc nâu cà phê, hồng phấn pastel và kem vani giữa lòng
                Sài Gòn — nơi bạn thong thả thưởng thức bình Pour-Over hoa nhài trong trẻo bên chiếc
                bánh ngọt thủ công vừa rời lò đá.
              </p>
            </EditorialTextReveal>

            <EditorialTextReveal delayMs={110}>
              <blockquote className={theme.editorialPullQuote}>
                “Cà phê ngon không vội vã, và chiếc bánh croissant hoàn mỹ luôn cần đủ 24 giờ ủ lạnh
                cùng sự nâng niu trong từng nhịp cán bơ.”
              </blockquote>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <Link
                  to="/templates/cafe/menu"
                  className={`${theme.cafeBtn} ${theme.cafeBtnEspresso}`}
                  style={{ height: 46, padding: '0 22px' }}
                >
                  Mở Tủ Bánh &amp; Quầy Bar <ArrowRight size={15} />
                </Link>
                <button
                  type="button"
                  className={`${theme.cafeBtn} ${theme.cafeBtnPastel}`}
                  style={{ height: 46, padding: '0 20px' }}
                  onClick={() => scrollToSection('nghe-thuat-ghep-doi')}
                >
                  Ghép Đôi Cà Phê &amp; Bánh Ngọt
                </button>
              </div>

              <div className={theme.bakeClockStrip}>
                <div>
                  <strong style={{ fontFamily: 'var(--cf-display)', fontSize: 15, display: 'block' }}>
                    07:15 · Viennoiserie
                  </strong>
                  <span style={{ fontSize: 12.5, color: 'var(--cf-muted)' }}>
                    Mẻ Croissant bơ Isigny đầu tiên ra lò
                  </span>
                </div>
                <div>
                  <strong style={{ fontFamily: 'var(--cf-display)', fontSize: 15, display: 'block' }}>
                    10:00 · Hand-Brew
                  </strong>
                  <span style={{ fontSize: 12.5, color: 'var(--cf-muted)' }}>
                    Khui mẻ hạt Ethiopia &amp; Colombia mới rang
                  </span>
                </div>
                <div>
                  <strong style={{ fontFamily: 'var(--cf-display)', fontSize: 15, display: 'block' }}>
                    14:30 · Salon de Thé
                  </strong>
                  <span style={{ fontSize: 12.5, color: 'var(--cf-muted)' }}>
                    Bày tủ Macaron Pastel &amp; Tart dâu tươi
                  </span>
                </div>
              </div>
            </EditorialTextReveal>
          </div>

          {/* Interactive Gallery Transition Lookbook */}
          <div>
            <EditorialLookbookGallery slides={CAFE_LOOKBOOK_SLIDES} />
          </div>
        </div>
      </section>

      {/* 2. CHAPITRE I: COFFEE & PASTRY PAIRING STUDIO */}
      <CoffeePastryPairingStudioSection />

      {/* 3. CHAPITRE II: EDITORIAL PATISSERIE VITRINE & COFFEE MENU */}
      <CafeMenuSection />

      {/* 4. CHAPITRE III: SALON & BARISTA COUNTER BOOKING */}
      <CafeBookingSection />

      {/* 5. SALON PROMOTIONS */}
      <CafePromotionsSection />

      {/* 6. REVIEWS & SALON CONTACT */}
      <CafeReviewsAndContactSection mode="both" />
    </div>
  );
};

/* ============================================================================
   2. DISH DETAIL VIEW (/templates/cafe/menu/:dishSlug)
   ============================================================================ */
export const CafeDishDetailView: React.FC = () => {
  const { dishSlug } = useParams<{ dishSlug: string }>();
  const navigate = useNavigate();
  const cart = useTemplateCart('cafe');

  const dish = dishSlug ? getDishBySlug('cafe', dishSlug) : undefined;
  useDocumentTheme(
    dish ? `${dish.name} — Atelier Roastery & Pâtisserie` : 'Tủ Bánh — Atelier Roastery',
    '#faf5ee'
  );

  const [selectedChoices, setSelectedChoices] = useState<Record<string, string>>(() => {
    const map: Record<string, string> = {};
    dish?.optionGroups.forEach((g) => {
      if (g.choices[0]) map[g.id] = g.choices[0].id;
    });
    return map;
  });
  const [withPairedDrink, setWithPairedDrink] = useState(false);
  const [note, setNote] = useState('');
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  if (!dish) {
    return (
      <section className={theme.sectionCream}>
        <div className={theme.container}>
          <div className={theme.patisserieCard} style={{ textAlign: 'center', padding: 48 }}>
            <h1 style={{ fontFamily: 'var(--cf-display)', fontSize: 28 }}>
              Mẻ bánh hoặc thức uống này hiện chưa có trên tủ kính
            </h1>
            <div>
              <Link
                to="/templates/cafe/menu"
                className={`${theme.cafeBtn} ${theme.cafeBtnEspresso}`}
              >
                Quay Lại Tủ Bánh &amp; Quầy Bar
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
    }, 0) + (withPairedDrink && dish.drinkPairing ? dish.drinkPairing.extraPrice : 0);

  const unitPrice = dish.price + optionsExtra;

  const handleAddConfigured = () => {
    const labels = dish.optionGroups
      .map((g) => g.choices.find((c) => c.id === selectedChoices[g.id])?.label)
      .filter(Boolean) as string[];
    if (withPairedDrink && dish.drinkPairing) {
      labels.push(`Dùng kèm: ${dish.drinkPairing.name}`);
    }
    const ok = cart.addConfiguredItem({
      dishId: dish.id,
      slug: dish.slug,
      name: dish.name,
      image: dish.images[0] ?? '',
      basePrice: dish.price,
      quantity: qty,
      optionsExtra,
      selectedOptionsLabel: labels.length > 0 ? labels.join(' · ') : 'Chuẩn công thức Salon Atelier',
      kitchenNote: note,
    });
    if (ok) {
      setAdded(true);
      window.setTimeout(() => setAdded(false), 1400);
    }
  };

  return (
    <section className={theme.sectionCream}>
      <div className={theme.container}>
        <Link
          to="/templates/cafe/menu"
          className={theme.cafeBtn}
          style={{ marginBottom: 22 }}
        >
          <ArrowLeft size={14} /> Quay Lại Tủ Bánh &amp; Quầy Bar
        </Link>

        <div className={theme.twoColEditorial}>
          <div>
            <DishZoomLens
              src={dish.images[0]}
              alt={dish.name}
              zoom={1.9}
              className={theme.patisserieCard}
            />
          </div>

          <div className={theme.patisserieCard}>
            <div className={theme.pastelTagRow}>
              {(dish.dietaryTags ?? []).map((t, idx) => (
                <span key={t} className={idx === 0 ? theme.pastelPill : theme.roastPill}>
                  {t}
                </span>
              ))}
              <span className={theme.roastPill}>Chuẩn bị {dish.prepMinutes} phút</span>
            </div>

            <h1 style={{ fontFamily: 'var(--cf-display)', fontSize: 30, margin: 0, lineHeight: 1.24 }}>
              {dish.name}
            </h1>
            {dish.subtitle && (
              <p
                style={{
                  margin: 0,
                  fontFamily: 'var(--cf-editorial)',
                  fontStyle: 'italic',
                  color: 'var(--cf-pastel-berry)',
                  fontSize: 15,
                }}
              >
                {dish.subtitle}
              </p>
            )}
            <p style={{ margin: 0, color: 'var(--cf-muted)', lineHeight: 1.74 }}>
              {dish.storyDesc ?? dish.shortDesc}
            </p>

            <div style={{ background: 'var(--cf-cream-bg)', borderRadius: 14, padding: 14 }}>
              <strong style={{ fontSize: 13, display: 'block', marginBottom: 6 }}>
                Nguyên liệu tuyển chọn tại xưởng bánh &amp; quầy bar:
              </strong>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13.5, color: 'var(--cf-mocha)' }}>
                {dish.ingredients.map((ing) => (
                  <li key={ing}>{ing}</li>
                ))}
              </ul>
              {dish.allergens.length > 0 && (
                <div style={{ marginTop: 8, fontSize: 12, color: 'var(--cf-pastel-berry)' }}>
                  Thành phần lưu ý dị ứng: {dish.allergens.join(', ')}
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
                            ? '1.5px solid var(--cf-espresso)'
                            : '1px solid var(--cf-rule)',
                        background:
                          selectedChoices[group.id] === ch.id ? 'var(--cf-pastel-rose)' : '#fffdf9',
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
                  background: 'var(--cf-pastel-apricot)',
                  border: '1px solid var(--cf-rule-strong)',
                  cursor: 'pointer',
                }}
              >
                <input
                  type="checkbox"
                  checked={withPairedDrink}
                  onChange={(e) => setWithPairedDrink(e.target.checked)}
                  style={{ marginRight: 8 }}
                />
                <strong>
                  Thưởng kèm gợi ý từ Barista: {dish.drinkPairing.name} (+
                  {formatEur(dish.drinkPairing.extraPrice)})
                </strong>
                <div style={{ fontSize: 12.5, color: 'var(--cf-muted)', marginTop: 4 }}>
                  {dish.drinkPairing.note}
                </div>
              </label>
            )}

            <div>
              <label className={theme.fieldLabel}>Lời nhắn cho Barista / Pâtissier</label>
              <input
                className={theme.cafeInput}
                placeholder="VD: Ghi lời chúc sinh nhật lên thiệp, giảm đá, thêm giấy nến..."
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
                borderTop: '1px solid var(--cf-rule)',
              }}
            >
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                <button
                  type="button"
                  className={theme.cafeBtn}
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                >
                  −
                </button>
                <strong style={{ fontSize: 18 }}>{qty}</strong>
                <button
                  type="button"
                  className={theme.cafeBtn}
                  onClick={() => setQty((q) => q + 1)}
                >
                  +
                </button>
              </div>
              <strong className={theme.priceEspresso} style={{ fontSize: 27 }}>
                {formatEur(unitPrice * qty)}
              </strong>
            </div>

            <div className={theme.fieldTwoCol}>
              <button
                type="button"
                className={`${theme.cafeBtn} ${theme.cafeBtnPastel}`}
                onClick={handleAddConfigured}
              >
                {added ? '✓ Đã Xếp Vào Hộp Bánh' : '+ Xếp Vào Hộp Bánh'}
              </button>
              <button
                type="button"
                className={`${theme.cafeBtn} ${theme.cafeBtnEspresso}`}
                onClick={() => {
                  handleAddConfigured();
                  navigate('/templates/cafe/cart');
                }}
              >
                Thưởng Thức Ngay →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ============================================================================
   3. PASTEL PASTRY BOX & COFFEE TRAY CHECKOUT (/templates/cafe/cart & /checkout)
   ============================================================================ */
export const CafeCartCheckoutView: React.FC = () => {
  useDocumentTheme('Hộp Bánh Pastel & Thanh Toán — Atelier Roastery', '#faf5ee');
  const { user } = useSharedAuth();
  const cart = useTemplateCart('cafe');

  const [fulfillment, setFulfillment] = useState<FulfillmentType>('dine_in_table');
  const [cName, setCName] = useState(user?.fullName ?? '');
  const [cPhone, setCPhone] = useState(user?.phone ?? '');
  const [cEmail, setCEmail] = useState(user?.email ?? '');
  const [cAddress, setCAddress] = useState(user?.defaultAddress ?? '');
  const [cBookingRef, setCBookingRef] = useState('');
  const [cNote, setCNote] = useState('');

  const pricing = cart.getPricingForFulfillment(fulfillment);
  const coffretSlots = Math.min(6, cart.totalCount);

  return (
    <section className={theme.sectionCream}>
      <div className={theme.container}>
        <span className={theme.chapterRubric}>
          <Gift size={13} /> Le Coffret &amp; Plateau · Đóng Hộp Mỹ Thuật Pastel &amp; Khay Sứ Salon
        </span>
        <h1 className={theme.editorialTitle}>Hộp Bánh &amp; Khay Cà Phê Của Quý Khách</h1>

        {cart.lastCreatedOrder ? (
          <div className={theme.patisserieCard} style={{ maxWidth: 660 }}>
            <span className={theme.chapterRubric}>
              Đã Chuyển Tới Quầy Barista &amp; Lò Bánh · Mã Phiếu {cart.lastCreatedOrder.orderId}
            </span>
            <h2 style={{ fontFamily: 'var(--cf-display)', fontSize: 27, margin: 0 }}>
              Merci, {cart.lastCreatedOrder.customerName}!
            </h2>
            <p style={{ color: 'var(--cf-muted)', lineHeight: 1.72, margin: 0 }}>
              Hình thức phục vụ: <strong>{cart.lastCreatedOrder.addressOrPickupInfo}</strong> · Tổng
              thanh toán:{' '}
              <strong style={{ color: 'var(--cf-espresso)' }}>
                {formatEur(cart.lastCreatedOrder.totalAmount)}
              </strong>
              .
            </p>
            <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
              <Link
                to="/templates/cafe/menu"
                className={`${theme.cafeBtn} ${theme.cafeBtnEspresso}`}
              >
                Quay Lại Tủ Bánh &amp; Quầy Bar
              </Link>
              <Link to="/templates/cafe/account" className={theme.cafeBtn}>
                Xem Thẻ Khách Quen SSO
              </Link>
            </div>
          </div>
        ) : cart.items.length === 0 ? (
          <div className={theme.patisserieCard} style={{ textAlign: 'center', padding: 48 }}>
            <p style={{ color: 'var(--cf-muted)', marginBottom: 16 }}>
              Hộp bánh &amp; khay cà phê của quý khách hiện đang trống.
            </p>
            <div>
              <Link
                to="/templates/cafe/menu"
                className={`${theme.cafeBtn} ${theme.cafeBtnEspresso}`}
              >
                Khám Phá Croissant Bơ Pháp &amp; Cà Phê Đặc Sản
              </Link>
            </div>
          </div>
        ) : (
          <div className={theme.twoColEditorial}>
            <div className={theme.patisserieCard}>
              <div className={theme.coffretProgressCard}>
                <strong style={{ fontSize: 13.5, color: 'var(--cf-espresso)', display: 'block' }}>
                  Tiến độ Hộp Quà Coffret Pastel 6 Ngăn: {coffretSlots}/6 phần
                </strong>
                <span style={{ fontSize: 12.5, color: 'var(--cf-pastel-berry)' }}>
                  {cart.totalCount >= 6
                    ? '✓ Đơn hàng được buộc ruy-băng lụa hồng pastel & tặng kèm túi đá khô bảo quản kem tươi.'
                    : `Chọn thêm ${6 - coffretSlots} phần bánh/cà phê để hoàn thiện hộp quà Coffret 6 ngăn.`}
                </span>
              </div>

              {cart.items.map((item) => (
                <div
                  key={item.lineKey}
                  style={{
                    padding: '12px 0',
                    borderBottom: '1px solid var(--cf-rule)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: 12,
                  }}
                >
                  <div>
                    <strong style={{ fontFamily: 'var(--cf-display)', fontSize: 17, display: 'block' }}>
                      {item.name}
                    </strong>
                    <span style={{ fontSize: 12.5, color: 'var(--cf-muted)' }}>
                      {item.selectedOptionsLabel}
                    </span>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <strong className={theme.priceEspresso} style={{ fontSize: 18 }}>
                      {formatEur((item.basePrice + item.optionsExtra) * item.quantity)}
                    </strong>
                    <div style={{ display: 'inline-flex', gap: 6, marginTop: 6 }}>
                      <button
                        type="button"
                        className={theme.cafeBtn}
                        style={{ height: 28, padding: '0 9px' }}
                        onClick={() => cart.changeQty(item.lineKey, -1)}
                      >
                        −
                      </button>
                      <span style={{ padding: '3px 4px', fontWeight: 700 }}>{item.quantity}</span>
                      <button
                        type="button"
                        className={theme.cafeBtn}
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
                  className={theme.cafeInput}
                  placeholder="Mã thẻ ưu đãi (VD: CAFEPASTEL15, WELCOME2EUR)"
                  value={cart.voucherCodeInput}
                  onChange={(e) => cart.setVoucherCodeInput(e.target.value)}
                />
                <button
                  type="button"
                  className={theme.cafeBtn}
                  onClick={() => cart.applyVoucher()}
                >
                  Áp Mã
                </button>
              </div>
              {cart.appliedVoucher && (
                <div style={{ fontSize: 13.5, color: 'var(--cf-pastel-berry)', fontWeight: 700 }}>
                  ✓ Đã áp dụng thẻ {cart.appliedVoucher.code} (−{formatEur(cart.discountAmount)})
                </div>
              )}
            </div>

            <div className={theme.patisserieCard}>
              <h2 style={{ fontFamily: 'var(--cf-display)', fontSize: 23, margin: 0 }}>
                Phương Thức Phục Vụ Tại Salon Hoặc Giao Hộp Bánh
              </h2>

              <select
                className={theme.cafeSelect}
                value={fulfillment}
                onChange={(e) => setFulfillment(e.target.value as FulfillmentType)}
              >
                <option value="dine_in_table">
                  Bày khay sứ viền vàng &amp; ấm thủy tinh tại Salon 62 Mạc Thị Bưởi (0,00 € phí hộp)
                </option>
                <option value="delivery">
                  Giao Hộp Bánh Pastel Ruy-Băng Lụa Kèm Túi Giữ Lạnh Bảo Quản Kem
                </option>
                <option value="pickup">
                  Ghé Quầy Tiệm Bánh Nhận Hộp Mang Đi Nhanh (Grab &amp; Go)
                </option>
              </select>

              <div className={theme.fieldTwoCol}>
                <input
                  className={theme.cafeInput}
                  placeholder="Tên quý khách *"
                  value={cName}
                  onChange={(e) => setCName(e.target.value)}
                />
                <input
                  className={theme.cafeInput}
                  placeholder="Số điện thoại *"
                  value={cPhone}
                  onChange={(e) => setCPhone(e.target.value)}
                />
              </div>

              <input
                className={theme.cafeInput}
                placeholder="Email nhận hóa đơn Salon (Tùy chọn)"
                value={cEmail}
                onChange={(e) => setCEmail(e.target.value)}
              />

              {fulfillment === 'delivery' && (
                <input
                  className={theme.cafeInput}
                  placeholder="Địa chỉ nhận hộp bánh & cà phê *"
                  value={cAddress}
                  onChange={(e) => setCAddress(e.target.value)}
                />
              )}

              {fulfillment === 'dine_in_table' && (
                <input
                  className={theme.cafeInput}
                  placeholder="Mã đặt bàn Salon (nếu có)"
                  value={cBookingRef}
                  onChange={(e) => setCBookingRef(e.target.value)}
                />
              )}

              <input
                className={theme.cafeInput}
                placeholder="Ghi chú nến sinh nhật, thiệp viết tay, đường riêng..."
                value={cNote}
                onChange={(e) => setCNote(e.target.value)}
              />

              <div
                style={{
                  borderTop: '1px solid var(--cf-rule)',
                  paddingTop: 12,
                  fontSize: 14,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Tạm tính cà phê &amp; bánh:</span>
                  <span>{formatEur(pricing.subtotal)}</span>
                </div>
                {cart.discountAmount > 0 && (
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      color: 'var(--cf-pastel-berry)',
                      fontWeight: 700,
                    }}
                  >
                    <span>Ưu đãi Salon:</span>
                    <span>−{formatEur(cart.discountAmount)}</span>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Hộp Pastel &amp; Đá lạnh giữ kem:</span>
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
                    fontFamily: 'var(--cf-display)',
                    fontSize: 21,
                    marginTop: 6,
                  }}
                >
                  <strong>Tổng thanh toán:</strong>
                  <strong className={theme.priceEspresso}>{formatEur(pricing.totalAmount)}</strong>
                </div>
              </div>

              {cart.cartError && (
                <div style={{ color: '#9e475b', fontSize: 13.5 }}>{cart.cartError}</div>
              )}

              <button
                type="button"
                className={`${theme.cafeBtn} ${theme.cafeBtnEspresso}`}
                style={{ height: 46 }}
                onClick={() =>
                  cart.placeOrder({
                    customerName: cName,
                    phone: cPhone,
                    email: cEmail,
                    fulfillmentType: fulfillment,
                    address: cAddress,
                    bookingRef: cBookingRef,
                    paymentMethod: 'Thanh toán thẻ / Apple Pay / Tiền mặt tại Salon',
                    note: cNote,
                  })
                }
              >
                Xác Nhận Đặt Bánh &amp; Cà Phê ({formatEur(pricing.totalAmount)})
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

/* ============================================================================
   4. SHARED SSO SALON MEMBER ACCOUNT (/templates/cafe/account)
   ============================================================================ */
export const CafeAccountView: React.FC = () => {
  useDocumentTheme('Thẻ Khách Quen Salon SSO — Atelier Roastery & Pâtisserie', '#faf5ee');
  const auth = useSharedAuth();
  const cart = useTemplateCart('cafe');
  const booking = useTemplateBooking('cafe');

  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');

  return (
    <section className={theme.sectionPastelBlush}>
      <div className={theme.container}>
        <span className={theme.chapterRubric}>
          Le Cercle Atelier · Tài Khoản SSO Dùng Chung Toàn Hệ Thống 14 Nhà Hàng
        </span>
        <h1 className={theme.editorialTitle}>
          {auth.user
            ? `Bonjour, ${auth.user.fullName}`
            : 'Đăng Nhập Thẻ Khách Quen Atelier Salon'}
        </h1>

        {!auth.user ? (
          <div className={theme.patisserieCard} style={{ maxWidth: 520 }}>
            <div style={{ display: 'flex', gap: 10 }}>
              <button
                type="button"
                className={`${theme.cafeBtn} ${mode === 'login' ? theme.cafeBtnEspresso : ''}`}
                onClick={() => {
                  setMode('login');
                  setErr('');
                }}
              >
                Đăng Nhập SSO
              </button>
              <button
                type="button"
                className={`${theme.cafeBtn} ${mode === 'register' ? theme.cafeBtnEspresso : ''}`}
                onClick={() => {
                  setMode('register');
                  setErr('');
                }}
              >
                Mở Thẻ Thành Viên
              </button>
            </div>

            {mode === 'register' && (
              <>
                <input
                  className={theme.cafeInput}
                  placeholder="Họ và tên quý khách *"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
                <input
                  className={theme.cafeInput}
                  placeholder="Số điện thoại *"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </>
            )}

            <input
              type="email"
              className={theme.cafeInput}
              placeholder="Địa chỉ Email *"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              className={theme.cafeInput}
              placeholder="Mật khẩu (tối thiểu 6 ký tự) *"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {err && <div style={{ color: '#9e475b', fontSize: 13.5 }}>{err}</div>}
            <button
              type="button"
              className={`${theme.cafeBtn} ${theme.cafeBtnEspresso}`}
              onClick={() => {
                const res =
                  mode === 'login'
                    ? auth.login(email, password)
                    : auth.register({ fullName, email, phone, password });
                if (!res.ok) setErr(res.error ?? 'Không thể xác thực tài khoản.');
              }}
            >
              {mode === 'login' ? 'Đăng Nhập Toàn Hệ Thống' : 'Khởi Tạo Thẻ Khách Quen SSO'}
            </button>
          </div>
        ) : (
          <div className={theme.twoColEditorial}>
            <div className={theme.patisserieCard}>
              <span className={theme.chapterRubric} style={{ marginBottom: 0 }}>
                {auth.user.memberTier}
              </span>
              <h2 style={{ fontFamily: 'var(--cf-display)', fontSize: 25, margin: 0 }}>
                {auth.user.fullName}
              </h2>
              <p style={{ margin: 0, color: 'var(--cf-muted)' }}>
                {auth.user.email} · {auth.user.phone}
              </p>
              <p style={{ margin: 0, fontSize: 13.5, color: 'var(--cf-mocha)' }}>
                Thẻ SSO của quý khách mở khóa mã đặc quyền{' '}
                <strong style={{ color: 'var(--cf-pastel-berry)' }}>ATELIERVIP</strong> giảm 4,00 €
                cho hộp quà Coffret &amp; khay trà chiều tại Atelier.
              </p>
              <div>
                <button type="button" className={theme.cafeBtn} onClick={auth.logout}>
                  Đăng Xuất Phiên SSO
                </button>
              </div>
            </div>

            <div className={theme.patisserieCard}>
              <h3 style={{ fontFamily: 'var(--cf-display)', fontSize: 21, margin: 0 }}>
                Bàn Salon Đã Đặt ({booking.userBookings.length}) &amp; Hộp Bánh ({cart.userOrders.length})
              </h3>
              {booking.userBookings.map((bk) => (
                <div
                  key={bk.bookingRef}
                  style={{
                    borderTop: '1px solid var(--cf-rule)',
                    paddingTop: 10,
                    fontSize: 13.5,
                  }}
                >
                  <strong style={{ color: 'var(--cf-pastel-berry)' }}>{bk.bookingRef}</strong> ·{' '}
                  {bk.date} lúc {bk.timeSlot} ({bk.guests} khách — {bk.seatingZoneName})
                </div>
              ))}
              {cart.userOrders.map((ord) => (
                <div
                  key={ord.orderId}
                  style={{
                    borderTop: '1px solid var(--cf-rule)',
                    paddingTop: 10,
                    fontSize: 13.5,
                  }}
                >
                  <strong style={{ color: 'var(--cf-espresso)' }}>{ord.orderId}</strong> ·{' '}
                  {formatEur(ord.totalAmount)} ({ord.addressOrPickupInfo})
                </div>
              ))}
              {booking.userBookings.length === 0 && cart.userOrders.length === 0 && (
                <p style={{ margin: 0, fontSize: 13.5, color: 'var(--cf-muted)' }}>
                  Chưa có lịch đặt bàn trà chiều hoặc đơn bánh nào tại Atelier cho tài khoản này.
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
