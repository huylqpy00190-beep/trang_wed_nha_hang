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
import { formatEur } from '../../../shared/utils/currency';
import { ITALIAN_TRADITION_PILLARS } from '../data/italianCatalog';
import theme from '../design/ItalianTheme.module.css';
import {
  TuscanArchImageReveal,
  TuscanOrganicMotion,
  TuscanStaggerText,
} from '../motion/ItalianMotion';

/* ============================================================================
   REUSABLE ITALIAN RUSTIC SECTIONS
   ============================================================================ */

export const ItalianMenuSection: React.FC<{ standalone?: boolean }> = ({
  standalone = false,
}) => {
  useDocumentTheme(
    standalone
      ? 'Thực Đơn Lò Củi 450°C & Pasta Tươi — Villa Toscana'
      : 'Villa Toscana — Italian Rustic Trattoria & Forno a Legna',
    '#f7f1e5'
  );
  const menu = useTemplateMenu('italian');
  const cart = useTemplateCart('italian');
  const [addedDishId, setAddedDishId] = useState<string | null>(null);

  const handleQuickAdd = (dish: (typeof menu.dishes)[number]) => {
    const ok = cart.quickAddDish(dish, 1);
    if (ok) {
      setAddedDishId(dish.id);
      window.setTimeout(() => setAddedDishId((p) => (p === dish.id ? null : p)), 1300);
    }
  };

  return (
    <section id="thuc-don-toscana" className={theme.section}>
      <div className={theme.container}>
        <TuscanOrganicMotion>
          <span className={theme.eyebrow}>La Carta della Famiglia · Bốn Chặng Bàn Ăn Xứ Tuscany</span>
          <h2 className={theme.rusticHeading}>
            <TuscanStaggerText
              text={
                standalone
                  ? 'Thực Đơn Lò Gạch Củi Sồi 450°C & Mì Trứng Tươi Cán Tay'
                  : 'Món Ngon Ấm Áp Ra Lò Từ Gian Bếp Đá Vùng Đồi Florence'
              }
            />
          </h2>
          <p className={theme.warmLead}>
            Từ quả phô mai Burrata kem sữa tươi đáp chuyến bay sớm từ Puglia đến sợi mì Tagliatelle
            cán tay mỗi sáng và chiếc Pizza men tự nhiên ủ suốt 72 giờ.
          </p>
        </TuscanOrganicMotion>

        <div className={theme.menuControlBox}>
          <div className={theme.courseTabs} role="tablist" aria-label="Danh mục thực đơn Ý">
            <button
              type="button"
              className={`${theme.courseTab} ${
                menu.category === 'all' ? theme.courseTabActive : ''
              }`}
              onClick={() => menu.setCategory('all')}
            >
              Tất Cả Các Chặng
            </button>
            {menu.categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`${theme.courseTab} ${
                  menu.category === cat.id ? theme.courseTabActive : ''
                }`}
                onClick={() => menu.setCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ position: 'relative', minWidth: 235 }}>
              <Search
                size={14}
                color="#735c4d"
                style={{ position: 'absolute', left: 12, top: 13 }}
              />
              <input
                type="search"
                className={theme.rusticInput}
                style={{ paddingLeft: 34 }}
                placeholder="Tìm Burrata, Truffle, Pizza, Bistecca..."
                value={menu.search}
                onChange={(e) => menu.setSearch(e.target.value)}
              />
            </div>

            <label
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                fontSize: 13.5,
                fontWeight: 600,
                color: 'var(--it-olive)',
                cursor: 'pointer',
              }}
            >
              <input
                type="checkbox"
                checked={menu.onlyVegetarian}
                onChange={(e) => menu.setOnlyVegetarian(e.target.checked)}
              />
              <Leaf size={14} />
              <span>Món Chay Điền Trang (Vegetariano)</span>
            </label>
          </div>
        </div>

        {cart.cartError && (
          <div
            style={{
              padding: 12,
              borderRadius: 12,
              border: '1px solid var(--it-terracotta)',
              background: 'var(--it-terracotta-soft)',
              color: 'var(--it-terracotta-dark)',
              marginBottom: 20,
              fontSize: 14,
            }}
          >
            {cart.cartError}
          </div>
        )}

        {menu.dishes.length === 0 ? (
          <div className={theme.parchmentCard} style={{ textAlign: 'center', padding: 44 }}>
            <p style={{ margin: '0 0 14px', color: 'var(--it-muted)' }}>
              Chưa tìm thấy món ăn phù hợp với bộ lọc hiện tại.
            </p>
            <div>
              <button type="button" className={theme.terracottaBtn} onClick={menu.resetFilters}>
                Xem Lại Toàn Bộ Thực Đơn Villa Toscana
              </button>
            </div>
          </div>
        ) : (
          <div className={theme.dishRusticGrid}>
            {menu.dishes.map((dish, idx) => (
              <TuscanOrganicMotion key={dish.id} delayMs={(idx % 2) * 80}>
                <article className={theme.dishRusticCard}>
                  <Link
                    to={`/templates/italian/menu/${dish.slug}`}
                    style={{ display: 'block', textDecoration: 'none' }}
                  >
                    <TuscanArchImageReveal
                      src={dish.images[0]}
                      alt={dish.name}
                      aspectRatio="16 / 10"
                      shape="card"
                    />
                  </Link>

                  <div className={theme.dishCardBody}>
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
                          fontFamily: 'var(--it-story)',
                          fontStyle: 'italic',
                          fontSize: 13.5,
                          color: 'var(--it-terracotta)',
                          fontWeight: 600,
                        }}
                      >
                        {dish.badge || dish.subtitle}
                      </span>
                      {dish.availability === 'limited' && (
                        <span
                          style={{
                            fontSize: 12,
                            background: 'var(--it-travertine)',
                            color: 'var(--it-brown-warm)',
                            padding: '2px 10px',
                            borderRadius: 999,
                            fontWeight: 600,
                          }}
                        >
                          Còn {dish.remainingPortions} phần lò tối nay
                        </span>
                      )}
                    </div>

                    <Link
                      to={`/templates/italian/menu/${dish.slug}`}
                      className={theme.dishTitleLink}
                    >
                      {dish.name}
                    </Link>

                    <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.66, color: 'var(--it-muted)' }}>
                      {dish.shortDesc}
                    </p>

                    {dish.drinkPairing && (
                      <div className={theme.chiantiPairingPill}>
                        <Wine size={13} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                        Vang Ý đồng điệu: <strong>{dish.drinkPairing.name}</strong> (+
                        {formatEur(dish.drinkPairing.extraPrice)})
                      </div>
                    )}

                    <div className={theme.dishCardFooter}>
                      <div>
                        <span className={theme.priceTerracotta}>{formatEur(dish.price)}</span>
                        <small style={{ display: 'block', fontSize: 12, color: 'var(--it-muted)' }}>
                          Ra lò ~{dish.prepMinutes} phút
                        </small>
                      </div>

                      <div style={{ display: 'flex', gap: 8 }}>
                        <Link
                          to={`/templates/italian/menu/${dish.slug}`}
                          className={theme.terracottaBtn}
                          style={{ height: 38, padding: '0 14px' }}
                        >
                          Chi Tiết
                        </Link>
                        <button
                          type="button"
                          className={`${theme.terracottaBtn} ${theme.terracottaBtnSolid}`}
                          style={{ height: 38, padding: '0 16px' }}
                          onClick={() => handleQuickAdd(dish)}
                        >
                          {addedDishId === dish.id ? '✓ Đã Vào Giỏ Mây' : '+ Vào Giỏ Mây'}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              </TuscanOrganicMotion>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export const ItalianBookingSection: React.FC = () => {
  const booking = useTemplateBooking('italian');

  return (
    <section id="dat-ban-vuon-nho" className={theme.sectionTravertine}>
      <div className={theme.container}>
        <TuscanOrganicMotion>
          <span className={theme.eyebrow}>Prenotazione Tavolo · Giữ Bàn Sum Họp Dưới Vòm Nho</span>
          <h2 className={theme.rusticHeading}>
            <TuscanStaggerText text="Chọn Góc Ngồi Ấm Cúng — Giàn Nho Pergola, Cạnh Lò Củi Đỏ Lửa Hoặc Hầm Vang Đá" />
          </h2>
          <p className={theme.warmLead}>
            Mỗi bàn tiệc kỷ niệm đều được gia đình Bellini chuẩn bị sẵn bánh mì Focaccia hương thảo
            nướng nóng và đĩa dầu ô-liu xanh ép lạnh chào đón.
          </p>
        </TuscanOrganicMotion>

        <div className={theme.twoColVilla} style={{ marginTop: 30 }}>
          <div>
            {booking.zones.map((zone) => {
              const selected = booking.seatingZoneId === zone.id;
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => booking.selectZone(zone.id)}
                  className={`${theme.zoneArchButton} ${
                    selected ? theme.zoneArchButtonSelected : ''
                  }`}
                >
                  <img src={zone.image} alt={zone.name} className={theme.zoneArchThumb} />
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                      <strong style={{ fontFamily: 'var(--it-serif)', fontSize: 17, color: 'var(--it-brown)' }}>
                        {zone.name}
                      </strong>
                      <span style={{ fontSize: 12, color: 'var(--it-terracotta)', fontWeight: 700, flexShrink: 0 }}>
                        {zone.capacityLabel}
                      </span>
                    </div>
                    <p style={{ margin: '5px 0 0', fontSize: 13.5, color: 'var(--it-muted)', lineHeight: 1.55 }}>
                      {zone.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className={theme.parchmentCard}>
            {booking.confirmedBooking ? (
              <div>
                <span className={theme.eyebrow}>
                  Tavolo Riservato · Phiếu Hẹn {booking.confirmedBooking.bookingRef}
                </span>
                <h3 style={{ fontFamily: 'var(--it-serif)', fontSize: 26, margin: '0 0 12px' }}>
                  Benvenuti, {booking.confirmedBooking.guestName}!
                </h3>
                <p style={{ color: 'var(--it-brown-warm)', lineHeight: 1.75, margin: '0 0 18px' }}>
                  Gia đình Villa Toscana đã dành sẵn bàn{' '}
                  <strong>{booking.confirmedBooking.guests} thực khách</strong> tại{' '}
                  <strong style={{ color: 'var(--it-terracotta)' }}>
                    {booking.confirmedBooking.seatingZoneName}
                  </strong>{' '}
                  lúc <strong>{booking.confirmedBooking.timeSlot}</strong> ngày{' '}
                  <strong>{booking.confirmedBooking.date}</strong>.
                </p>
                <button
                  type="button"
                  className={`${theme.terracottaBtn} ${theme.terracottaBtnSolid}`}
                  onClick={booking.resetConfirmedBooking}
                >
                  Đặt Thêm Bàn Khác
                </button>
              </div>
            ) : (
              <form
                onSubmit={booking.submitBooking}
                style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
              >
                <div className={theme.fieldTwoCol}>
                  <div>
                    <label className={theme.fieldLabel}>Tên người đặt bàn *</label>
                    <input
                      className={theme.rusticInput}
                      placeholder="VD: Chị Lan Anh / Marco"
                      value={booking.guestName}
                      onChange={(e) => booking.setGuestName(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={theme.fieldLabel}>Số điện thoại liên hệ *</label>
                    <input
                      className={theme.rusticInput}
                      placeholder="0909861986"
                      value={booking.phone}
                      onChange={(e) => booking.setPhone(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={theme.fieldLabel}>Ngày ghé điền trang *</label>
                    <input
                      type="date"
                      min={booking.today}
                      className={theme.rusticInput}
                      value={booking.date}
                      onChange={(e) => booking.setDate(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={theme.fieldLabel}>Khung giờ dùng bữa *</label>
                    <select
                      className={theme.rusticSelect}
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
                      Số khách ({booking.activeZone?.minGuests}–{booking.activeZone?.maxGuests}) *
                    </label>
                    <input
                      type="number"
                      min={booking.activeZone?.minGuests ?? 2}
                      max={booking.activeZone?.maxGuests ?? 12}
                      className={theme.rusticInput}
                      value={booking.guests}
                      onChange={(e) => booking.setGuests(Number(e.target.value))}
                    />
                  </div>
                  <div>
                    <label className={theme.fieldLabel}>Dịp sum họp</label>
                    <select
                      className={theme.rusticSelect}
                      value={booking.occasion}
                      onChange={(e) => booking.setOccasion(e.target.value)}
                    >
                      <option>Hẹn hò lãng mạn dưới ánh nến sân vườn</option>
                      <option>Bữa tối sum họp đại gia đình</option>
                      <option>Sinh nhật (Viết chữ Sô-cô-la lên Tiramisù)</option>
                      <option>Thưởng thức rượu vang hầm đá Chianti</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className={theme.fieldLabel}>
                    Lời nhắn gửi Bếp củi (ghế trẻ em, viết chữ kỷ niệm, lưu ý dị ứng...)
                  </label>
                  <textarea
                    className={theme.rusticTextarea}
                    placeholder="VD: Chuẩn bị 1 ghế em bé, viết chữ Buon Compleanno lên đĩa bánh Tiramisù..."
                    value={booking.specialRequest}
                    onChange={(e) => booking.setSpecialRequest(e.target.value)}
                  />
                </div>

                {booking.bookingError && (
                  <div style={{ color: 'var(--it-terracotta-dark)', fontSize: 13.5, fontWeight: 600 }}>
                    {booking.bookingError}
                  </div>
                )}

                <button
                  type="submit"
                  className={`${theme.terracottaBtn} ${theme.terracottaBtnSolid}`}
                  style={{ height: 46 }}
                >
                  Xác Nhận Giữ Bàn Tại Villa Toscana
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export const ItalianPromotionsSection: React.FC = () => {
  const cart = useTemplateCart('italian');
  const navigate = useNavigate();
  const [copied, setCopied] = useState<string | null>(null);
  const [msg, setMsg] = useState('');

  return (
    <section className={theme.section}>
      <div className={theme.container}>
        <TuscanOrganicMotion>
          <span className={theme.eyebrow}>Offerte della Cantina · Quà Tặng Từ Điền Trang</span>
          <h2 className={theme.rusticHeading}>
            <TuscanStaggerText text="Phong Bì Sáp Đỏ Ưu Đãi Tiệc Gia Đình & Hầm Rượu Vang Ý" />
          </h2>
        </TuscanOrganicMotion>

        {msg && (
          <div
            style={{
              padding: 13,
              borderRadius: 14,
              border: '1px solid var(--it-terracotta)',
              background: 'var(--it-terracotta-soft)',
              color: 'var(--it-terracotta-dark)',
              marginBottom: 20,
              fontSize: 14,
            }}
          >
            {msg}
          </div>
        )}

        <div className={theme.threeArchGrid} style={{ marginTop: 26 }}>
          {cart.vouchers.map((v) => (
            <article key={v.code} className={theme.parchmentCard}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span
                  style={{
                    background: 'var(--it-terracotta)',
                    color: '#fff',
                    padding: '4px 12px',
                    borderRadius: 999,
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                  }}
                >
                  <Ticket size={12} style={{ verticalAlign: 'middle', marginRight: 5 }} />
                  {v.code}
                </span>
                <small style={{ color: 'var(--it-muted)', fontWeight: 600 }}>
                  Đơn từ {formatEur(v.minOrderAmount)}
                </small>
              </div>

              <h3 style={{ fontFamily: 'var(--it-serif)', fontSize: 20, margin: 0, lineHeight: 1.38 }}>
                {v.title}
              </h3>
              <p style={{ margin: 0, fontSize: 14, color: 'var(--it-muted)', lineHeight: 1.6 }}>
                {v.subtitle}
              </p>

              <div style={{ display: 'flex', gap: 8, marginTop: 'auto', paddingTop: 10 }}>
                <button
                  type="button"
                  className={theme.terracottaBtn}
                  onClick={() => {
                    navigator.clipboard?.writeText(v.code).catch(() => {});
                    setCopied(v.code);
                    window.setTimeout(() => setCopied(null), 1400);
                  }}
                >
                  <Copy size={13} /> {copied === v.code ? 'Đã Chép' : 'Chép Mã'}
                </button>
                <button
                  type="button"
                  className={`${theme.terracottaBtn} ${theme.terracottaBtnSolid}`}
                  onClick={() => {
                    const ok = cart.applyVoucher(v.code);
                    if (ok) {
                      navigate('/templates/italian/cart');
                    } else {
                      setMsg(
                        `Hãy thêm món vào Giỏ Mây đạt từ ${formatEur(
                          v.minOrderAmount
                        )} để dùng phong bì mã ${v.code}.`
                      );
                    }
                  }}
                >
                  Dùng Ngay
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export const ItalianReviewsAndContactSection: React.FC<{
  mode?: 'both' | 'reviews' | 'contact';
}> = ({ mode = 'both' }) => {
  const { user } = useSharedAuth();
  const engagement = useTemplateEngagement('italian');

  const [revName, setRevName] = useState(user?.fullName ?? '');
  const [revRole, setRevRole] = useState('Bữa tối gia đình tại Sân Vườn Pergola');
  const [revRating, setRevRating] = useState(5);
  const [revText, setRevText] = useState('');

  const [cName, setCName] = useState(user?.fullName ?? '');
  const [cInfo, setCInfo] = useState(user?.email ?? '');
  const [cTopic, setCTopic] = useState('Đặt tiệc dài đại gia đình tại Hầm Đá Chianti');
  const [cMsg, setCMsg] = useState('');

  return (
    <>
      {(mode === 'both' || mode === 'reviews') && (
        <section className={theme.section}>
          <div className={theme.container}>
            <TuscanOrganicMotion>
              <span className={theme.eyebrow}>
                Le Voci degli Ospiti · Điểm Yêu Thích {engagement.averageRating} / 5.0 ★
              </span>
              <h2 className={theme.rusticHeading}>
                <TuscanStaggerText text="Thẻ Lưu Bút Treo Trên Vách Gạch Hầm Rượu Chianti" />
              </h2>
            </TuscanOrganicMotion>

            <div className={theme.twoColVilla} style={{ marginTop: 26 }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {engagement.reviews.map((rv) => (
                  <blockquote key={rv.id} className={theme.travertineCard} style={{ margin: 0 }}>
                    <div style={{ color: '#b6462a' }}>
                      {Array.from({ length: rv.rating }).map((_, idx) => (
                        <Star key={idx} size={14} fill="#b6462a" style={{ marginRight: 3 }} />
                      ))}
                    </div>
                    <p
                      style={{
                        fontFamily: 'var(--it-serif)',
                        fontStyle: 'italic',
                        fontSize: 18,
                        lineHeight: 1.6,
                        margin: 0,
                      }}
                    >
                      “{rv.comment}”
                    </p>
                    <footer style={{ fontSize: 13, color: 'var(--it-muted)' }}>
                      <strong style={{ color: 'var(--it-brown)' }}>{rv.authorName}</strong> ·{' '}
                      {rv.occasionOrRole} ({rv.createdAt})
                    </footer>
                  </blockquote>
                ))}
              </div>

              <div className={theme.parchmentCard}>
                <h3 style={{ fontFamily: 'var(--it-serif)', fontSize: 22, margin: 0 }}>
                  Viết Lưu Bút Gửi Gia Đình Nonna Elena
                </h3>
                <input
                  className={theme.rusticInput}
                  placeholder="Tên của bạn *"
                  value={revName}
                  onChange={(e) => setRevName(e.target.value)}
                />
                <div className={theme.fieldTwoCol}>
                  <input
                    className={theme.rusticInput}
                    placeholder="Dịp dùng bữa"
                    value={revRole}
                    onChange={(e) => setRevRole(e.target.value)}
                  />
                  <select
                    className={theme.rusticSelect}
                    value={revRating}
                    onChange={(e) => setRevRating(Number(e.target.value))}
                  >
                    {[5, 4, 3, 2, 1].map((n) => (
                      <option key={n} value={n}>
                        {n} Sao Ấm Áp
                      </option>
                    ))}
                  </select>
                </div>
                <textarea
                  className={theme.rusticTextarea}
                  placeholder="Cảm nhận về đế Pizza ủ 72 giờ, sợi mì cán tay hay không gian giàn nho..."
                  value={revText}
                  onChange={(e) => setRevText(e.target.value)}
                />
                {engagement.reviewError && (
                  <div style={{ color: 'var(--it-terracotta-dark)', fontSize: 13.5 }}>
                    {engagement.reviewError}
                  </div>
                )}
                <button
                  type="button"
                  className={`${theme.terracottaBtn} ${theme.terracottaBtnSolid}`}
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
                  Treo Lưu Bút Lên Hầm Rượu
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {(mode === 'both' || mode === 'contact') && (
        <section className={theme.section} style={{ borderBottom: 'none' }}>
          <div className={theme.container}>
            <div className={theme.twoColVilla}>
              <div>
                <span className={theme.eyebrow}>Dove Siamo · Lối Về Điền Trang Thảo Điền</span>
                <h2 className={theme.rusticHeading}>
                  <TuscanStaggerText text="Ghé Thăm Khu Vườn Ô-Liu & Lò Củi Đỏ Lửa Mỗi Ngày" />
                </h2>
                <p className={theme.warmLead} style={{ marginBottom: 22 }}>
                  Cổng vòm gạch nung phủ dây thường xuân mở rộng đón quý khách từ 11 giờ trưa đến 11
                  giờ khuya cho những buổi sum họp đầm ấm nhất.
                </p>

                <div className={theme.travertineCard}>
                  <div>
                    <MapPin size={15} color="#b6462a" style={{ verticalAlign: 'middle', marginRight: 8 }} />
                    26 Thảo Điền, Khu Vườn Địa Trung Hải, TP. Hồ Chí Minh
                  </div>
                  <div>
                    <Phone size={15} color="#b6462a" style={{ verticalAlign: 'middle', marginRight: 8 }} />
                    Điện thoại lễ tân gia đình: 0909 861 986
                  </div>
                  <div>
                    <Clock size={15} color="#b6462a" style={{ verticalAlign: 'middle', marginRight: 8 }} />
                    Mở cửa hàng ngày · 11:00 – 23:00 (Aperitivo 17:00 – 19:00)
                  </div>
                </div>
              </div>

              <div className={theme.parchmentCard}>
                <h3 style={{ fontFamily: 'var(--it-serif)', fontSize: 22, margin: 0 }}>
                  Gửi Lời Nhắn Đặt Tiệc Gia Đình &amp; Rượu Vang
                </h3>

                {engagement.lastSubmittedContact ? (
                  <div>
                    <p style={{ color: 'var(--it-brown-warm)', lineHeight: 1.7 }}>
                      Grazie mille! Thư liên hệ mã{' '}
                      <strong style={{ color: 'var(--it-terracotta)' }}>
                        {engagement.lastSubmittedContact.inquiryId}
                      </strong>{' '}
                      đã được gửi tới quản lý điền trang. Chúng tôi sẽ phản hồi sớm tới{' '}
                      <strong>{engagement.lastSubmittedContact.emailOrPhone}</strong>.
                    </p>
                    <button
                      type="button"
                      className={theme.terracottaBtn}
                      onClick={engagement.resetContactSuccess}
                    >
                      Gửi Lời Nhắn Khác
                    </button>
                  </div>
                ) : (
                  <>
                    <input
                      className={theme.rusticInput}
                      placeholder="Họ và tên quý khách *"
                      value={cName}
                      onChange={(e) => setCName(e.target.value)}
                    />
                    <input
                      className={theme.rusticInput}
                      placeholder="Email hoặc Số điện thoại *"
                      value={cInfo}
                      onChange={(e) => setCInfo(e.target.value)}
                    />
                    <select
                      className={theme.rusticSelect}
                      value={cTopic}
                      onChange={(e) => setCTopic(e.target.value)}
                    >
                      <option>Đặt tiệc dài đại gia đình tại Hầm Đá Chianti</option>
                      <option>Tiệc cầu hôn / Sinh nhật ngoài Sân Vườn Pergola</option>
                      <option>Đặt mâm Tiệc Ý Catering tận nhà</option>
                    </select>
                    <textarea
                      className={theme.rusticTextarea}
                      placeholder="Chi tiết số khách, ngày dự kiến và mong muốn của bạn (tối thiểu 10 ký tự) *"
                      value={cMsg}
                      onChange={(e) => setCMsg(e.target.value)}
                    />
                    {engagement.contactError && (
                      <div style={{ color: 'var(--it-terracotta-dark)', fontSize: 13.5 }}>
                        {engagement.contactError}
                      </div>
                    )}
                    <button
                      type="button"
                      className={`${theme.terracottaBtn} ${theme.terracottaBtnSolid}`}
                      onClick={() =>
                        engagement.sendContact({
                          name: cName,
                          emailOrPhone: cInfo,
                          topic: cTopic,
                          message: cMsg,
                        })
                      }
                    >
                      <Send size={14} /> Gửi Thư Cho Gia Đình Bellini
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
   1. FLAGSHIP HOMEPAGE (/templates/italian)
   ============================================================================ */
export const ItalianHomeView: React.FC = () => {
  useDocumentTheme('Villa Toscana — Italian Rustic Trattoria & Forno a Legna 450°C', '#f7f1e5');

  return (
    <div>
      {/* 1. TWIN TUSCAN ARCHWAYS HERO (Staggered Text + Organic Motion + Arch Image Reveal) */}
      <section className={theme.heroSection}>
        <div className={`${theme.container} ${theme.heroVillaGrid}`}>
          <div>
            <span className={theme.eyebrow}>
              <Flame size={15} /> Tradizione Toscana Dal 1986 · Lò Gạch Củi Sồi Đỏ
            </span>

            <h1 className={theme.heroDisplayTitle}>
              <TuscanStaggerText
                text="Nơi Bột Men Ủ Chậm 72 Giờ Gặp Lửa Gỗ Sồi Đỏ 450°C & Ly Vang Chianti Ấm Nồng"
                staggerMs={46}
              />
            </h1>

            <TuscanOrganicMotion delayMs={160}>
              <p className={theme.warmLead} style={{ marginBottom: 28 }}>
                Dưới mái vòm gạch nung màu đất Terracotta và bóng mát giàn nho xanh, Villa Toscana
                gìn giữ trọn vẹn hơi ấm căn bếp gia truyền vùng Florence: sợi mì trứng gà đồi cán
                tay mỗi sớm và chiếc Pizza nướng củi thơm lừng.
              </p>

              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className={`${theme.terracottaBtn} ${theme.terracottaBtnSolid}`}
                  style={{ height: 48, padding: '0 24px' }}
                  onClick={() => scrollToSection('dat-ban-vuon-nho')}
                >
                  Đặt Bàn Dưới Giàn Nho <ArrowRight size={15} />
                </button>
                <button
                  type="button"
                  className={theme.terracottaBtn}
                  style={{ height: 48, padding: '0 22px' }}
                  onClick={() => scrollToSection('thuc-don-toscana')}
                >
                  Khám Phá Thực Đơn Lò Củi
                </button>
              </div>

              <div className={theme.heroStatsRow}>
                <div>
                  <span className={theme.statBig}>72 Giờ</span>
                  <span className={theme.statLabel}>Ủ chậm bột men cái Lievito Madre</span>
                </div>
                <div>
                  <span className={theme.statBig}>450°C</span>
                  <span className={theme.statLabel}>Nhiệt độ lò gạch củi sồi Napoli</span>
                </div>
                <div>
                  <span className={theme.statBig}>180+</span>
                  <span className={theme.statLabel}>Nhãn vang Ý DOCG trong hầm đá</span>
                </div>
              </div>
            </TuscanOrganicMotion>
          </div>

          <div className={theme.twinArchesComposition}>
            {/* Organic Morphing Wax Seal Badge */}
            <TuscanOrganicMotion mode="morphBadge" className={theme.organicWaxSeal}>
              <span style={{ fontSize: 10.5, letterSpacing: '0.1em', opacity: 0.9 }}>
                LIEVITO MADRE
              </span>
              <strong style={{ fontSize: 21, lineHeight: 1.15 }}>72h</strong>
              <span style={{ fontSize: 10.5, fontStyle: 'italic' }}>Forno 450°C</span>
            </TuscanOrganicMotion>

            <TuscanArchImageReveal
              src={IMG.italian.hero}
              alt="Pizza nướng lò củi gỗ sồi 450 độ C tại Villa Toscana"
              aspectRatio="3 / 4.1"
              shape="arch"
              showStitch
            />

            <TuscanOrganicMotion mode="float" durationSec={7.2}>
              <TuscanArchImageReveal
                src={IMG.italian.pasta1}
                alt="Mì trứng tươi Tagliatelle cán tay nấm Truffle đen"
                aspectRatio="3 / 3.7"
                shape="arch"
                showStitch
                delayMs={180}
              />
            </TuscanOrganicMotion>
          </div>
        </div>
      </section>

      {/* 2. THREE TUSCAN CRAFT PILLARS */}
      <section className={theme.sectionTravertine}>
        <div className={theme.container}>
          <TuscanOrganicMotion>
            <span className={theme.eyebrow}>L’Arte Artigiana · Ba Di Sản Thủ Công Gia Tộc Bellini</span>
            <h2 className={theme.rusticHeading}>
              <TuscanStaggerText text="Chậm Rãi Ủ Men, Tỉ Mỉ Cán Bột & Trân Quý Từng Mùa Thu Hoạch Nho" />
            </h2>
          </TuscanOrganicMotion>

          <div className={theme.threeArchGrid} style={{ marginTop: 28 }}>
            {ITALIAN_TRADITION_PILLARS.map((item, idx) => {
              const pillarImgs = [IMG.italian.hero, IMG.italian.pasta2, IMG.italian.trattoria];
              return (
                <TuscanOrganicMotion key={item.id} delayMs={idx * 100}>
                  <article className={theme.parchmentCard}>
                    <TuscanArchImageReveal
                      src={pillarImgs[idx] ?? IMG.italian.trattoria}
                      alt={item.title}
                      aspectRatio="16 / 10"
                      shape="arch"
                    />
                    <span
                      style={{
                        fontSize: 11.5,
                        letterSpacing: '0.14em',
                        color: 'var(--it-terracotta)',
                        fontWeight: 700,
                        marginTop: 6,
                      }}
                    >
                      {item.italianTag}
                    </span>
                    <h3 style={{ fontFamily: 'var(--it-serif)', fontSize: 21, margin: 0 }}>
                      {item.title}
                    </h3>
                    <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.65, color: 'var(--it-muted)' }}>
                      {item.detail}
                    </p>
                  </article>
                </TuscanOrganicMotion>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. PARCHMENT FOUR-COURSE MENU */}
      <ItalianMenuSection />

      {/* 4. COURTYARD & WINE CELLAR RESERVATION */}
      <ItalianBookingSection />

      {/* 5. WAX-SEAL VOUCHERS */}
      <ItalianPromotionsSection />

      {/* 6 & 7. CELLAR GUESTBOOK & DIRECTIONS */}
      <ItalianReviewsAndContactSection mode="both" />
    </div>
  );
};

/* ============================================================================
   2. DEDICATED DISH DETAIL VIEW (/templates/italian/menu/:dishSlug)
   ============================================================================ */
export const ItalianDishDetailView: React.FC = () => {
  const { dishSlug } = useParams<{ dishSlug: string }>();
  const navigate = useNavigate();
  const menu = useTemplateMenu('italian');
  const cart = useTemplateCart('italian');

  const dish = dishSlug ? menu.findDishBySlug(dishSlug) : undefined;
  useDocumentTheme(
    dish ? `${dish.name} — Villa Toscana` : 'Thực Đơn Điền Trang — Villa Toscana',
    '#f7f1e5'
  );

  const [choiceId, setChoiceId] = useState<string>(
    dish?.optionGroups[0]?.choices[0]?.id ?? ''
  );
  const [withWine, setWithWine] = useState(false);
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState('');
  const [added, setAdded] = useState(false);

  if (!dish) {
    return (
      <div className={theme.container} style={{ padding: '72px 28px' }}>
        <div className={theme.parchmentCard} style={{ textAlign: 'center', padding: 48 }}>
          <h1 className={theme.rusticHeading}>Không tìm thấy món ăn trong thực đơn điền trang</h1>
          <div>
            <Link
              to="/templates/italian/menu"
              className={`${theme.terracottaBtn} ${theme.terracottaBtnSolid}`}
            >
              <ArrowLeft size={14} /> Quay Lại Thực Đơn Villa Toscana
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const group = dish.optionGroups[0];
  const picked = group?.choices.find((c) => c.id === choiceId) ?? group?.choices[0];
  const choiceExtra = picked?.extraPrice ?? 0;
  const wineExtra = withWine && dish.drinkPairing ? dish.drinkPairing.extraPrice : 0;
  const unitPrice = dish.price + choiceExtra + wineExtra;

  const handleAddConfigured = () => {
    const parts: string[] = [];
    if (picked) parts.push(picked.label);
    if (withWine && dish.drinkPairing) parts.push(`Kèm ${dish.drinkPairing.name}`);

    const ok = cart.addConfiguredItem({
      dishId: dish.id,
      slug: dish.slug,
      name: dish.name,
      image: dish.images[0],
      basePrice: dish.price,
      optionsExtra: choiceExtra + wineExtra,
      selectedOptionsLabel: parts.join(' · ') || 'Công thức gia truyền Nonna Elena',
      kitchenNote: note,
      quantity: qty,
    });
    if (ok) {
      setAdded(true);
      window.setTimeout(() => setAdded(false), 1400);
    }
  };

  return (
    <div className={theme.container}>
      <div style={{ paddingTop: 28 }}>
        <button
          type="button"
          className={theme.terracottaBtn}
          onClick={() => navigate('/templates/italian/menu')}
        >
          <ArrowLeft size={14} /> Thực Đơn Lò Củi Villa Toscana
        </button>
      </div>

      <div className={theme.detailSplit}>
        <div>
          <div
            style={{
              borderRadius: 22,
              overflow: 'hidden',
              border: '2px solid var(--it-border-strong)',
              background: 'var(--it-travertine)',
            }}
          >
            <DishZoomLens src={dish.images[0]} alt={dish.name} zoom={1.9} />
          </div>

          <div className={theme.travertineCard} style={{ marginTop: 20 }}>
            <span className={theme.eyebrow} style={{ marginBottom: 2 }}>
              Storia del Piatto · Câu Chuyện Gian Bếp Gia Tộc
            </span>
            <p style={{ margin: 0, fontSize: 15, lineHeight: 1.72, color: 'var(--it-brown-warm)' }}>
              {dish.storyDesc || dish.shortDesc}
            </p>
            <div className={theme.fieldTwoCol} style={{ marginTop: 10, fontSize: 13.5 }}>
              <div>
                <strong>Nguyên liệu DOP chính gốc:</strong>
                <ul style={{ paddingLeft: 18, color: 'var(--it-muted)', margin: '6px 0 0' }}>
                  {dish.ingredients.map((ing) => (
                    <li key={ing}>{ing}</li>
                  ))}
                </ul>
              </div>
              <div>
                <strong>Lưu ý dị ứng:</strong>
                <ul style={{ paddingLeft: 18, color: 'var(--it-muted)', margin: '6px 0 0' }}>
                  {dish.allergens.map((al) => (
                    <li key={al}>{al}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className={theme.parchmentCard}>
          <span className={theme.eyebrow} style={{ marginBottom: 0 }}>
            {dish.subtitle}
          </span>
          <h1 style={{ fontFamily: 'var(--it-serif)', fontSize: 32, margin: 0, lineHeight: 1.28 }}>
            {dish.name}
          </h1>
          <p style={{ margin: 0, fontSize: 15, lineHeight: 1.68, color: 'var(--it-muted)' }}>
            {dish.shortDesc}
          </p>

          <div style={{ display: 'flex', gap: 18, fontSize: 13.5, color: 'var(--it-brown-warm)' }}>
            <span>
              <Clock size={14} color="#b6462a" style={{ verticalAlign: 'middle' }} /> Ra lò{' '}
              {dish.prepMinutes} phút
            </span>
            {dish.kcal && (
              <span>
                <Flame size={14} color="#b6462a" style={{ verticalAlign: 'middle' }} /> {dish.kcal}{' '}
                kcal
              </span>
            )}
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
                        padding: '10px 14px',
                        borderRadius: 12,
                        border: isPicked
                          ? '1.5px solid var(--it-terracotta)'
                          : '1px solid var(--it-border)',
                        background: isPicked ? '#fff5ec' : '#fffdf9',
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
                      {ch.extraPrice > 0 && (
                        <strong style={{ color: 'var(--it-terracotta)' }}>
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
                padding: 13,
                borderRadius: 14,
                background: 'rgba(110, 31, 42, 0.06)',
                border: '1px solid rgba(110, 31, 42, 0.22)',
                cursor: 'pointer',
              }}
            >
              <input
                type="checkbox"
                checked={withWine}
                onChange={(e) => setWithWine(e.target.checked)}
                style={{ marginRight: 8 }}
              />
              <strong style={{ color: 'var(--it-chianti)' }}>
                Ghép đôi rượu vang Ý: {dish.drinkPairing.name} (+
                {formatEur(dish.drinkPairing.extraPrice)})
              </strong>
              <div style={{ fontSize: 13, color: 'var(--it-muted)', marginTop: 4 }}>
                {dish.drinkPairing.note}
              </div>
            </label>
          )}

          <div>
            <label className={theme.fieldLabel}>Lời nhắn riêng gửi Bếp trưởng Lò Củi</label>
            <input
              className={theme.rusticInput}
              placeholder="VD: Cắt Pizza làm 8 miếng, để riêng phô mai Parmigiano..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </div>

          {cart.cartError && (
            <div style={{ color: 'var(--it-terracotta-dark)', fontSize: 13.5 }}>{cart.cartError}</div>
          )}

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingTop: 10,
              borderTop: '1px dashed var(--it-border-strong)',
            }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
              <button
                type="button"
                className={theme.terracottaBtn}
                onClick={() => setQty((q) => Math.max(1, q - 1))}
              >
                −
              </button>
              <strong style={{ fontSize: 18 }}>{qty}</strong>
              <button
                type="button"
                className={theme.terracottaBtn}
                onClick={() => setQty((q) => q + 1)}
              >
                +
              </button>
            </div>
            <strong className={theme.priceTerracotta} style={{ fontSize: 28 }}>
              {formatEur(unitPrice * qty)}
            </strong>
          </div>

          <div className={theme.fieldTwoCol}>
            <button
              type="button"
              className={`${theme.terracottaBtn} ${theme.terracottaBtnSolid}`}
              onClick={handleAddConfigured}
            >
              {added ? '✓ Đã Vào Giỏ Mây' : 'Thêm Vào Giỏ Mây'}
            </button>
            <button
              type="button"
              className={`${theme.terracottaBtn} ${theme.terracottaBtnEspresso}`}
              onClick={() => {
                handleAddConfigured();
                navigate('/templates/italian/cart');
              }}
            >
              Đặt Món Ngay →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   3. WOVEN BASKET & CHECKOUT (/templates/italian/cart & /checkout)
   ============================================================================ */
export const ItalianCartCheckoutView: React.FC = () => {
  useDocumentTheme('Giỏ Mây & Đặt Bàn Tiệc Ý — Villa Toscana', '#f7f1e5');
  const { user } = useSharedAuth();
  const cart = useTemplateCart('italian');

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
        <span className={theme.eyebrow}>Il Cestino Toscano · Giỏ Mây Món Nóng Ra Lò</span>
        <h1 className={theme.rusticHeading}>Giỏ Mây Của Gia Đình &amp; Xác Nhận Đặt Món</h1>

        {cart.lastCreatedOrder ? (
          <div className={theme.parchmentCard} style={{ maxWidth: 660 }}>
            <span className={theme.eyebrow}>
              Ordine Confermato · Mã Đơn {cart.lastCreatedOrder.orderId}
            </span>
            <h2 style={{ fontFamily: 'var(--it-serif)', fontSize: 28, margin: 0 }}>
              Grazie Mille, {cart.lastCreatedOrder.customerName}!
            </h2>
            <p style={{ color: 'var(--it-brown-warm)', lineHeight: 1.75, margin: 0 }}>
              Hình thức phục vụ: <strong>{cart.lastCreatedOrder.addressOrPickupInfo}</strong> · Tổng
              cộng:{' '}
              <strong style={{ color: 'var(--it-terracotta)' }}>
                {formatEur(cart.lastCreatedOrder.totalAmount)}
              </strong>
              .
            </p>
            <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
              <Link
                to="/templates/italian/menu"
                className={`${theme.terracottaBtn} ${theme.terracottaBtnSolid}`}
              >
                Tiếp Tục Xem Thực Đơn Lò Củi
              </Link>
              <Link to="/templates/italian/account" className={theme.terracottaBtn}>
                Xem Lịch Sử Hội Viên SSO
              </Link>
            </div>
          </div>
        ) : cart.items.length === 0 ? (
          <div className={theme.travertineCard} style={{ textAlign: 'center', padding: 48 }}>
            <p style={{ color: 'var(--it-muted)', marginBottom: 16 }}>
              Giỏ mây của bạn đang trống. Hương bánh Pizza nướng củi sồi và Pasta tươi đang chờ bạn!
            </p>
            <div>
              <Link
                to="/templates/italian/menu"
                className={`${theme.terracottaBtn} ${theme.terracottaBtnSolid}`}
              >
                Chọn Món Nóng Từ Lò Củi 450°C
              </Link>
            </div>
          </div>
        ) : (
          <div className={theme.twoColVilla}>
            <div className={theme.travertineCard}>
              <h2 style={{ fontFamily: 'var(--it-serif)', fontSize: 23, margin: 0 }}>
                Các Món Trong Giỏ Mây ({cart.totalCount})
              </h2>

              {cart.items.map((item) => (
                <div
                  key={item.lineKey}
                  style={{
                    padding: '12px 0',
                    borderBottom: '1px dashed var(--it-border-strong)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: 12,
                  }}
                >
                  <div>
                    <strong style={{ fontFamily: 'var(--it-serif)', fontSize: 18, display: 'block' }}>
                      {item.name}
                    </strong>
                    <span style={{ fontSize: 13, color: 'var(--it-muted)' }}>
                      {item.selectedOptionsLabel}
                    </span>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <strong className={theme.priceTerracotta} style={{ fontSize: 18 }}>
                      {formatEur((item.basePrice + item.optionsExtra) * item.quantity)}
                    </strong>
                    <div style={{ display: 'inline-flex', gap: 6, marginTop: 6 }}>
                      <button
                        type="button"
                        className={theme.terracottaBtn}
                        style={{ height: 28, padding: '0 10px' }}
                        onClick={() => cart.changeQty(item.lineKey, -1)}
                      >
                        −
                      </button>
                      <span style={{ padding: '3px 4px', fontWeight: 600 }}>{item.quantity}</span>
                      <button
                        type="button"
                        className={theme.terracottaBtn}
                        style={{ height: 28, padding: '0 10px' }}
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
                  className={theme.rusticInput}
                  placeholder="Mã ưu đãi điền trang (VD: TOSCANA15, WELCOME2EUR)"
                  value={cart.voucherCodeInput}
                  onChange={(e) => cart.setVoucherCodeInput(e.target.value)}
                />
                <button
                  type="button"
                  className={theme.terracottaBtn}
                  onClick={() => cart.applyVoucher()}
                >
                  Áp Mã
                </button>
              </div>
              {cart.appliedVoucher && (
                <div style={{ fontSize: 13.5, color: 'var(--it-olive)', fontWeight: 600 }}>
                  Đã áp dụng {cart.appliedVoucher.code} (−{formatEur(cart.discountAmount)})
                </div>
              )}
            </div>

            <div className={theme.parchmentCard}>
              <h2 style={{ fontFamily: 'var(--it-serif)', fontSize: 23, margin: 0 }}>
                Thông Tin Bàn Tiệc / Giao Món Nóng
              </h2>

              <select
                className={theme.rusticSelect}
                value={fulfillment}
                onChange={(e) => setFulfillment(e.target.value as FulfillmentType)}
              >
                <option value="dine_in_table">
                  Dọn sẵn tại Bàn Sân Vườn / Hầm Rượu Villa Toscana (0,00 € phí hộp)
                </option>
                <option value="delivery">
                  Giao Hộp Giấy Kraft Giữ Nhiệt Lò Củi tận nhà
                </option>
                <option value="pickup">
                  Ghé lấy trực tiếp tại Quầy Lò Gạch Villa Toscana
                </option>
              </select>

              <div className={theme.fieldTwoCol}>
                <input
                  className={theme.rusticInput}
                  placeholder="Họ và tên quý khách *"
                  value={cName}
                  onChange={(e) => setCName(e.target.value)}
                />
                <input
                  className={theme.rusticInput}
                  placeholder="Số điện thoại *"
                  value={cPhone}
                  onChange={(e) => setCPhone(e.target.value)}
                />
              </div>

              <input
                className={theme.rusticInput}
                placeholder="Email nhận hóa đơn điền trang (Tùy chọn)"
                value={cEmail}
                onChange={(e) => setCEmail(e.target.value)}
              />

              {fulfillment === 'delivery' && (
                <input
                  className={theme.rusticInput}
                  placeholder="Địa chỉ nhận món nóng chi tiết *"
                  value={cAddress}
                  onChange={(e) => setCAddress(e.target.value)}
                />
              )}

              {fulfillment === 'dine_in_table' && (
                <input
                  className={theme.rusticInput}
                  placeholder="Mã đặt bàn vườn nho (nếu có)"
                  value={cBookingRef}
                  onChange={(e) => setCBookingRef(e.target.value)}
                />
              )}

              <input
                className={theme.rusticInput}
                placeholder="Ghi chú dầu ớt Calabria, lá Oregano khô..."
                value={cNote}
                onChange={(e) => setCNote(e.target.value)}
              />

              <div
                style={{
                  borderTop: '1px dashed var(--it-border-strong)',
                  paddingTop: 12,
                  fontSize: 14.5,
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
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--it-olive)', fontWeight: 600 }}>
                    <span>Ưu đãi điền trang:</span>
                    <span>−{formatEur(cart.discountAmount)}</span>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Hộp giữ nhiệt lò củi:</span>
                  <span>{formatEur(pricing.packagingFee)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Phí giao tận nhà:</span>
                  <span>{formatEur(pricing.deliveryFee)}</span>
                </div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: 20,
                    fontFamily: 'var(--it-serif)',
                    marginTop: 6,
                  }}
                >
                  <strong>Tổng thanh toán:</strong>
                  <strong className={theme.priceTerracotta}>{formatEur(pricing.totalAmount)}</strong>
                </div>
              </div>

              {cart.cartError && (
                <div style={{ color: 'var(--it-terracotta-dark)', fontSize: 13.5 }}>
                  {cart.cartError}
                </div>
              )}

              <button
                type="button"
                className={`${theme.terracottaBtn} ${theme.terracottaBtnSolid}`}
                style={{ height: 46 }}
                onClick={() =>
                  cart.placeOrder({
                    customerName: cName,
                    phone: cPhone,
                    email: cEmail,
                    fulfillmentType: fulfillment,
                    address: cAddress,
                    bookingRef: cBookingRef,
                    paymentMethod: 'Thanh toán tiền mặt / POS khi nhận món',
                    note: cNote,
                  })
                }
              >
                Gửi Đơn Vào Lò Củi ({formatEur(pricing.totalAmount)})
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

/* ============================================================================
   4. SHARED SSO FAMILY MEMBERSHIP (/templates/italian/account)
   ============================================================================ */
export const ItalianAccountView: React.FC = () => {
  useDocumentTheme('Gia Đình Thân Thiết SSO — Villa Toscana', '#f7f1e5');
  const auth = useSharedAuth();
  const cart = useTemplateCart('italian');
  const booking = useTemplateBooking('italian');

  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');

  return (
    <section className={theme.section}>
      <div className={theme.container}>
        <span className={theme.eyebrow}>Amici della Famiglia · Tài Khoản Hội Viên SSO Dùng Chung</span>
        <h1 className={theme.rusticHeading}>
          {auth.user ? `Bentornato, ${auth.user.fullName}!` : 'Gia Nhập Gia Đình Villa Toscana'}
        </h1>

        {!auth.user ? (
          <div className={theme.parchmentCard} style={{ maxWidth: 520 }}>
            <div style={{ display: 'flex', gap: 10 }}>
              <button
                type="button"
                className={`${theme.terracottaBtn} ${
                  mode === 'login' ? theme.terracottaBtnSolid : ''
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
                className={`${theme.terracottaBtn} ${
                  mode === 'register' ? theme.terracottaBtnSolid : ''
                }`}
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
                  className={theme.rusticInput}
                  placeholder="Họ và tên hội viên *"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
                <input
                  className={theme.rusticInput}
                  placeholder="Số điện thoại *"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </>
            )}

            <input
              type="email"
              className={theme.rusticInput}
              placeholder="Địa chỉ Email *"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              className={theme.rusticInput}
              placeholder="Mật khẩu (tối thiểu 6 ký tự) *"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {err && (
              <div style={{ color: 'var(--it-terracotta-dark)', fontSize: 13.5 }}>{err}</div>
            )}
            <button
              type="button"
              className={`${theme.terracottaBtn} ${theme.terracottaBtnSolid}`}
              onClick={() => {
                const res =
                  mode === 'login'
                    ? auth.login(email, password)
                    : auth.register({ fullName, email, phone, password });
                if (!res.ok) setErr(res.error ?? 'Không thể xác thực tài khoản.');
              }}
            >
              {mode === 'login' ? 'Đăng Nhập Toàn Hệ Thống 14 Nhà Hàng' : 'Tạo Thẻ Hội Viên SSO'}
            </button>
          </div>
        ) : (
          <div className={theme.twoColVilla}>
            <div className={theme.travertineCard}>
              <span className={theme.eyebrow} style={{ marginBottom: 0 }}>
                {auth.user.memberTier}
              </span>
              <h2 style={{ fontFamily: 'var(--it-serif)', fontSize: 25, margin: 0 }}>
                {auth.user.fullName}
              </h2>
              <p style={{ margin: 0, color: 'var(--it-muted)' }}>
                {auth.user.email} · {auth.user.phone}
              </p>
              <p style={{ margin: 0, fontSize: 13.5, color: 'var(--it-brown-warm)' }}>
                Phiên SSO đồng bộ xuyên suốt 14 nhà hàng, mở khóa mã hầm rượu hội viên{' '}
                <strong>CHIANTIVIP</strong> tại Villa Toscana.
              </p>
              <div>
                <button type="button" className={theme.terracottaBtn} onClick={auth.logout}>
                  Đăng Xuất Phiên SSO
                </button>
              </div>
            </div>

            <div className={theme.parchmentCard}>
              <h3 style={{ fontFamily: 'var(--it-serif)', fontSize: 21, margin: 0 }}>
                Bàn Đã Giữ ({booking.userBookings.length}) &amp; Đơn Lò Củi ({cart.userOrders.length}) Tại Villa Toscana
              </h3>
              {booking.userBookings.map((bk) => (
                <div
                  key={bk.bookingRef}
                  style={{
                    borderTop: '1px dashed var(--it-border)',
                    paddingTop: 10,
                    fontSize: 14,
                  }}
                >
                  <strong style={{ color: 'var(--it-terracotta)' }}>{bk.bookingRef}</strong> ·{' '}
                  {bk.date} lúc {bk.timeSlot} ({bk.guests} khách — {bk.seatingZoneName})
                </div>
              ))}
              {cart.userOrders.map((ord) => (
                <div
                  key={ord.orderId}
                  style={{
                    borderTop: '1px dashed var(--it-border)',
                    paddingTop: 10,
                    fontSize: 14,
                  }}
                >
                  <strong style={{ color: 'var(--it-terracotta)' }}>{ord.orderId}</strong> ·{' '}
                  {formatEur(ord.totalAmount)} ({ord.addressOrPickupInfo})
                </div>
              ))}
              {booking.userBookings.length === 0 && cart.userOrders.length === 0 && (
                <p style={{ margin: 0, fontSize: 14, color: 'var(--it-muted)' }}>
                  Chưa có lịch đặt bàn hoặc đơn món nào tại Villa Toscana cho tài khoản này.
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
