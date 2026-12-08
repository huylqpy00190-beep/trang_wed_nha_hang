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
import { VIETNAMESE_REGION_TRAYS } from '../data/vietnameseCatalog';
import theme from '../design/VietnameseTheme.module.css';
import {
  BambooOrganicReveal,
  LanternSoftFloat,
  WovenImageFrame,
} from '../motion/VietnameseMotion';

/* ============================================================================
   INTERACTIVE THREE-REGION WOODEN TRAY EXPLORER (MÂM CƠM BA MIỀN)
   ============================================================================ */
const ThreeRegionWoodenTraySection: React.FC = () => {
  const [activeRegionId, setActiveRegionId] = useState<'bac' | 'trung' | 'nam'>('bac');
  const currentTray =
    VIETNAMESE_REGION_TRAYS.find((r) => r.id === activeRegionId) ?? VIETNAMESE_REGION_TRAYS[0];

  return (
    <section id="mam-com-ba-mien" className={theme.sectionRattan}>
      <div className={theme.container}>
        <BambooOrganicReveal>
          <span className={theme.bambooEyebrow}>
            <Leaf size={13} /> Phong Vị Quê Hương · Mâm Gỗ Ba Miền Bắc – Trung – Nam
          </span>
          <h2 className={theme.heritageHeading}>
            Hành Trình Dọc Dải Đất Hình Chữ S Trên Một Mâm Cơm Gỗ Ấm
          </h2>
          <p className={theme.warmCopy}>
            Chạm nhẹ từng thẻ tre bên dưới để khám phá nét tinh tế riêng biệt của ẩm thực Kinh Kỳ,
            Cố Đô Huế và miệt vườn sông nước Cửu Long.
          </p>
        </BambooOrganicReveal>

        <div className={theme.regionSelectorTabs} role="tablist" aria-label="Chọn vùng miền ẩm thực">
          {VIETNAMESE_REGION_TRAYS.map((tray) => (
            <button
              key={tray.id}
              type="button"
              role="tab"
              aria-selected={tray.id === activeRegionId}
              className={`${theme.regionBambooTab} ${
                tray.id === activeRegionId ? theme.regionBambooTabActive : ''
              }`}
              onClick={() => setActiveRegionId(tray.id)}
            >
              {tray.regionLabel}
            </button>
          ))}
        </div>

        <div className={theme.regionShowcaseCard} key={currentTray.id}>
          <WovenImageFrame
            src={currentTray.image}
            alt={currentTray.headline}
            aspectRatio="16 / 10.5"
            showTrim
          />

          <div>
            <span
              style={{
                fontSize: 12,
                letterSpacing: '0.14em',
                fontWeight: 700,
                color: 'var(--vn-claypot)',
                display: 'block',
                marginBottom: 8,
              }}
            >
              {currentTray.bambooTag}
            </span>
            <h3 style={{ fontFamily: 'var(--vn-serif)', fontSize: 26, margin: '0 0 12px', lineHeight: 1.3 }}>
              {currentTray.headline}
            </h3>
            <p style={{ margin: '0 0 20px', fontSize: 15, lineHeight: 1.75, color: 'var(--vn-wood-warm)' }}>
              {currentTray.description}
            </p>
            <Link
              to={`/templates/vietnamese/menu/${currentTray.signatureSlug}`}
              className={`${theme.timberBtn} ${theme.timberBtnClay}`}
            >
              Thưởng Thức Món Tiêu Biểu Vùng Này <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ============================================================================
   REUSABLE VIETNAMESE TRADITIONAL SECTIONS
   ============================================================================ */

export const VietnameseMenuSection: React.FC<{ standalone?: boolean }> = ({
  standalone = false,
}) => {
  useDocumentTheme(
    standalone
      ? 'Thực Đơn Mâm Cơm Ba Miền & Niêu Đất — Mộc Tre Quán'
      : 'Mộc Tre Quán — Ẩm Thực Truyền Thống Việt Nam',
    '#fbf6ec'
  );
  const menu = useTemplateMenu('vietnamese');
  const cart = useTemplateCart('vietnamese');
  const [addedId, setAddedId] = useState<string | null>(null);

  const handleQuickAdd = (dish: (typeof menu.dishes)[number]) => {
    const ok = cart.quickAddDish(dish, 1);
    if (ok) {
      setAddedId(dish.id);
      window.setTimeout(() => setAddedId((p) => (p === dish.id ? null : p)), 1300);
    }
  };

  return (
    <section id="thuc-don-com-nha" className={theme.sectionIvory}>
      <div className={theme.container}>
        <BambooOrganicReveal>
          <span className={theme.bambooEyebrow}>Thực Đơn Mộc Bản · Bếp Củi &amp; Mẹt Tre Lót Lá</span>
          <h2 className={theme.heritageHeading}>
            {standalone
              ? 'Thực Đơn Cơm Nhà Niêu Đất, Bún Truyền Thống & Trà Sen'
              : 'Những Món Ngon Quê Hương Chế Biến Tỉ Mỉ Mỗi Sớm'}
          </h2>
          <p className={theme.warmCopy}>
            Mỗi món ăn giữ trọn lối nêm nếm tự nhiên từ nước mắm nhĩ ủ chượp thùng gỗ, mật mía, nước
            dừa xiêm tươi và thảo mộc vườn nhà.
          </p>
        </BambooOrganicReveal>

        <div className={theme.menuFilterBox}>
          <div className={theme.catBambooPills} role="tablist" aria-label="Danh mục món Việt">
            <button
              type="button"
              className={`${theme.catBambooBtn} ${
                menu.category === 'all' ? theme.catBambooBtnActive : ''
              }`}
              onClick={() => menu.setCategory('all')}
            >
              Tất Cả Món Quê
            </button>
            {menu.categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`${theme.catBambooBtn} ${
                  menu.category === cat.id ? theme.catBambooBtnActive : ''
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
                size={14}
                color="#755844"
                style={{ position: 'absolute', left: 12, top: 13 }}
              />
              <input
                type="search"
                className={theme.bambooInput}
                style={{ paddingLeft: 34 }}
                placeholder="Tìm bún chả, cá kho tộ, cơm lá sen..."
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
                fontWeight: 700,
                color: 'var(--vn-bamboo-leaf)',
                cursor: 'pointer',
              }}
            >
              <input
                type="checkbox"
                checked={menu.onlyVegetarian}
                onChange={(e) => menu.setOnlyVegetarian(e.target.checked)}
              />
              <Leaf size={14} />
              <span>Món Chay Thanh Tịnh</span>
            </label>
          </div>
        </div>

        {cart.cartError && (
          <div
            style={{
              padding: 12,
              borderRadius: 10,
              border: '1px solid var(--vn-claypot)',
              background: 'rgba(154, 68, 36, 0.08)',
              color: 'var(--vn-claypot)',
              marginBottom: 20,
              fontSize: 14,
            }}
          >
            {cart.cartError}
          </div>
        )}

        {menu.dishes.length === 0 ? (
          <div className={theme.woodCard} style={{ textAlign: 'center', padding: 44 }}>
            <p style={{ color: 'var(--vn-wood-muted)', margin: '0 0 14px' }}>
              Chưa tìm thấy món ăn phù hợp với lựa chọn hiện tại.
            </p>
            <div>
              <button
                type="button"
                className={`${theme.timberBtn} ${theme.timberBtnClay}`}
                onClick={menu.resetFilters}
              >
                Xem Lại Toàn Bộ Thực Đơn Mộc Tre
              </button>
            </div>
          </div>
        ) : (
          <div className={theme.bambooDishGrid}>
            {menu.dishes.map((dish, idx) => (
              <BambooOrganicReveal key={dish.id} delayMs={(idx % 2) * 65}>
                <article className={theme.bambooDishCard}>
                  <Link
                    to={`/templates/vietnamese/menu/${dish.slug}`}
                    style={{ display: 'block', textDecoration: 'none' }}
                  >
                    <WovenImageFrame
                      src={dish.images[0]}
                      alt={dish.name}
                      aspectRatio="16 / 10"
                      showTrim
                    />
                  </Link>

                  <div className={theme.dishBody}>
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
                          fontFamily: 'var(--vn-accent)',
                          fontStyle: 'italic',
                          fontSize: 13,
                          color: 'var(--vn-claypot)',
                          fontWeight: 600,
                        }}
                      >
                        {dish.badge || dish.subtitle}
                      </span>
                      {dish.availability === 'limited' && (
                        <span
                          style={{
                            fontSize: 11.5,
                            background: 'var(--vn-rattan)',
                            color: 'var(--vn-wood-dark)',
                            padding: '2px 9px',
                            borderRadius: 999,
                            fontWeight: 700,
                          }}
                        >
                          Còn {dish.remainingPortions} phần hôm nay
                        </span>
                      )}
                    </div>

                    <Link
                      to={`/templates/vietnamese/menu/${dish.slug}`}
                      className={theme.dishTitleLink}
                    >
                      {dish.name}
                    </Link>

                    <p
                      style={{
                        margin: 0,
                        fontSize: 14.5,
                        lineHeight: 1.66,
                        color: 'var(--vn-wood-muted)',
                      }}
                    >
                      {dish.shortDesc}
                    </p>

                    {dish.drinkPairing && (
                      <div className={theme.teaNoteStrip}>
                        Trà thưởng kèm: <strong>{dish.drinkPairing.name}</strong> (+
                        {formatEur(dish.drinkPairing.extraPrice)})
                      </div>
                    )}

                    <div className={theme.dishBottomBar}>
                      <div>
                        <span className={theme.priceWood}>{formatEur(dish.price)}</span>
                        <small
                          style={{
                            display: 'block',
                            fontSize: 12,
                            color: 'var(--vn-wood-muted)',
                          }}
                        >
                          Dọn nóng ~{dish.prepMinutes} phút
                        </small>
                      </div>

                      <div style={{ display: 'flex', gap: 8 }}>
                        <Link
                          to={`/templates/vietnamese/menu/${dish.slug}`}
                          className={theme.timberBtn}
                          style={{ height: 38, padding: '0 13px', fontSize: 13 }}
                        >
                          Chi Tiết
                        </Link>
                        <button
                          type="button"
                          className={`${theme.timberBtn} ${theme.timberBtnClay}`}
                          style={{ height: 38, padding: '0 15px', fontSize: 13 }}
                          onClick={() => handleQuickAdd(dish)}
                        >
                          {addedId === dish.id ? '✓ Đã Vào Mẹt' : '+ Vào Mẹt Tre'}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              </BambooOrganicReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export const VietnameseBookingSection: React.FC = () => {
  const booking = useTemplateBooking('vietnamese');

  return (
    <section id="dat-ban-nha-go" className={theme.sectionRattan}>
      <div className={theme.container}>
        <BambooOrganicReveal>
          <span className={theme.bambooEyebrow}>Đặt Bàn Sum Vầy · Nếp Nhà Gỗ Xoan &amp; Hồ Sen</span>
          <h2 className={theme.heritageHeading}>
            Giữ Chỗ Bàn Gỗ Dưới Hiên Tre Rì Rào Hoặc Phòng Riêng Thủy Tạ Hồ Sen
          </h2>
          <p className={theme.warmCopy}>
            Mỗi bàn đặt trước đều được Mộc Tre Quán châm sẵn bình trà vối ấm và chuẩn bị khăn lạnh
            hương sả chanh đón khách.
          </p>
        </BambooOrganicReveal>

        <div className={theme.twoColVeranda} style={{ marginTop: 28 }}>
          <div>
            {booking.zones.map((zone) => {
              const selected = booking.seatingZoneId === zone.id;
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => booking.selectZone(zone.id)}
                  className={`${theme.zoneTimberBtn} ${
                    selected ? theme.zoneTimberSelected : ''
                  }`}
                >
                  <img src={zone.image} alt={zone.name} className={theme.zoneThumb} />
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                      <strong style={{ fontFamily: 'var(--vn-serif)', fontSize: 17 }}>
                        {zone.name}
                      </strong>
                      <span style={{ fontSize: 12, color: 'var(--vn-claypot)', fontWeight: 700, flexShrink: 0 }}>
                        {zone.capacityLabel}
                      </span>
                    </div>
                    <p style={{ margin: '5px 0 0', fontSize: 13.5, color: 'var(--vn-wood-muted)', lineHeight: 1.55 }}>
                      {zone.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className={theme.woodCard}>
            {booking.confirmedBooking ? (
              <div>
                <span className={theme.bambooEyebrow}>
                  Đã Ghi Sổ Đặt Bàn · Mã {booking.confirmedBooking.bookingRef}
                </span>
                <h3 style={{ fontFamily: 'var(--vn-serif)', fontSize: 25, margin: '0 0 10px' }}>
                  Hân Hạnh Đón Tiếp Gia Đình {booking.confirmedBooking.guestName}
                </h3>
                <p style={{ color: 'var(--vn-wood-warm)', lineHeight: 1.75, margin: '0 0 18px' }}>
                  Bàn gỗ dành cho <strong>{booking.confirmedBooking.guests} thực khách</strong> tại{' '}
                  <strong style={{ color: 'var(--vn-claypot)' }}>
                    {booking.confirmedBooking.seatingZoneName}
                  </strong>{' '}
                  vào lúc <strong>{booking.confirmedBooking.timeSlot}</strong> ngày{' '}
                  <strong>{booking.confirmedBooking.date}</strong> đã sẵn sàng.
                </p>
                <button
                  type="button"
                  className={`${theme.timberBtn} ${theme.timberBtnClay}`}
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
                    <label className={theme.fieldLabel}>Họ và tên quý khách *</label>
                    <input
                      className={theme.bambooInput}
                      placeholder="VD: Bác Minh Đức / Chị Thảo"
                      value={booking.guestName}
                      onChange={(e) => booking.setGuestName(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={theme.fieldLabel}>Số điện thoại liên hệ *</label>
                    <input
                      className={theme.bambooInput}
                      placeholder="0909193030"
                      value={booking.phone}
                      onChange={(e) => booking.setPhone(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={theme.fieldLabel}>Ngày dùng bữa *</label>
                    <input
                      type="date"
                      min={booking.today}
                      className={theme.bambooInput}
                      value={booking.date}
                      onChange={(e) => booking.setDate(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={theme.fieldLabel}>Khung giờ *</label>
                    <select
                      className={theme.bambooSelect}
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
                      max={booking.activeZone?.maxGuests ?? 14}
                      className={theme.bambooInput}
                      value={booking.guests}
                      onChange={(e) => booking.setGuests(Number(e.target.value))}
                    />
                  </div>
                  <div>
                    <label className={theme.fieldLabel}>Dịp sum họp</label>
                    <select
                      className={theme.bambooSelect}
                      value={booking.occasion}
                      onChange={(e) => booking.setOccasion(e.target.value)}
                    >
                      <option>Bữa cơm sum họp gia đình ấm cúng</option>
                      <option>Đãi khách quý quốc tế thưởng thức món Việt</option>
                      <option>Mừng thọ / Sinh nhật ông bà cha mẹ</option>
                      <option>Họp mặt thân tình cuối tuần</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className={theme.fieldLabel}>
                    Dặn dò nhà bếp (ghế em bé, nấu mềm cho người lớn tuổi, ăn chay...)
                  </label>
                  <textarea
                    className={theme.bambooTextarea}
                    placeholder="VD: Gia đình có 2 cụ lớn tuổi xin xếp bàn tầng trệt ít bậc thang, giảm cay..."
                    value={booking.specialRequest}
                    onChange={(e) => booking.setSpecialRequest(e.target.value)}
                  />
                </div>

                {booking.bookingError && (
                  <div style={{ color: 'var(--vn-claypot)', fontSize: 13.5, fontWeight: 700 }}>
                    {booking.bookingError}
                  </div>
                )}

                <button
                  type="submit"
                  className={`${theme.timberBtn} ${theme.timberBtnClay}`}
                  style={{ height: 46 }}
                >
                  Xác Nhận Giữ Bàn Tại Mộc Tre Quán
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export const VietnamesePromotionsSection: React.FC = () => {
  const cart = useTemplateCart('vietnamese');
  const navigate = useNavigate();
  const [copied, setCopied] = useState<string | null>(null);
  const [msg, setMsg] = useState('');

  return (
    <section className={theme.sectionIvory}>
      <div className={theme.container}>
        <BambooOrganicReveal>
          <span className={theme.bambooEyebrow}>Quà Quê Thảo Thơm · Ưu Đãi Mâm Cơm Việt</span>
          <h2 className={theme.heritageHeading}>Thẻ Lộc Cơm Nhà &amp; Đặc Quyền Khách Quý SSO</h2>
        </BambooOrganicReveal>

        {msg && (
          <div
            style={{
              padding: 13,
              borderRadius: 10,
              border: '1px solid var(--vn-claypot)',
              background: 'rgba(154, 68, 36, 0.08)',
              color: 'var(--vn-claypot)',
              marginBottom: 20,
              fontSize: 14,
            }}
          >
            {msg}
          </div>
        )}

        <div className={theme.threeColBamboo} style={{ marginTop: 24 }}>
          {cart.vouchers.map((v, idx) => (
            <BambooOrganicReveal key={v.code} delayMs={idx * 70}>
              <article className={theme.woodCard} style={{ height: '100%', boxSizing: 'border-box' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span
                    style={{
                      background: 'var(--vn-wood-dark)',
                      color: '#f9d99a',
                      padding: '4px 11px',
                      borderRadius: 8,
                      fontSize: 12,
                      fontWeight: 700,
                      letterSpacing: '0.08em',
                    }}
                  >
                    <Ticket size={12} style={{ verticalAlign: 'middle', marginRight: 5 }} />
                    {v.code}
                  </span>
                  <small style={{ color: 'var(--vn-wood-muted)', fontWeight: 700 }}>
                    Đơn từ {formatEur(v.minOrderAmount)}
                  </small>
                </div>

                <h3 style={{ fontFamily: 'var(--vn-serif)', fontSize: 20, margin: 0, lineHeight: 1.38 }}>
                  {v.title}
                </h3>
                <p style={{ margin: 0, fontSize: 14, color: 'var(--vn-wood-muted)', lineHeight: 1.6 }}>
                  {v.subtitle}
                </p>

                <div style={{ display: 'flex', gap: 8, marginTop: 'auto', paddingTop: 10 }}>
                  <button
                    type="button"
                    className={theme.timberBtn}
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
                    className={`${theme.timberBtn} ${theme.timberBtnClay}`}
                    onClick={() => {
                      const ok = cart.applyVoucher(v.code);
                      if (ok) {
                        navigate('/templates/vietnamese/cart');
                      } else {
                        setMsg(
                          `Mời quý khách chọn món vào Mẹt Tre đạt từ ${formatEur(
                            v.minOrderAmount
                          )} để dùng thẻ lộc ${v.code}.`
                        );
                      }
                    }}
                  >
                    Nhận Lộc
                  </button>
                </div>
              </article>
            </BambooOrganicReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export const VietnameseReviewsAndContactSection: React.FC<{
  mode?: 'both' | 'reviews' | 'contact';
}> = ({ mode = 'both' }) => {
  const { user } = useSharedAuth();
  const engagement = useTemplateEngagement('vietnamese');

  const [revName, setRevName] = useState(user?.fullName ?? '');
  const [revRole, setRevRole] = useState('Bữa cơm gia đình tại Hiên Tre');
  const [revRating, setRevRating] = useState(5);
  const [revText, setRevText] = useState('');

  const [cName, setCName] = useState(user?.fullName ?? '');
  const [cInfo, setCInfo] = useState(user?.email ?? '');
  const [cTopic, setCTopic] = useState('Đặt tiệc sum họp gia đình tại Phòng Thủy Tạ Hồ Sen');
  const [cMsg, setCMsg] = useState('');

  return (
    <>
      {(mode === 'both' || mode === 'reviews') && (
        <section className={theme.sectionRattan}>
          <div className={theme.container}>
            <BambooOrganicReveal>
              <span className={theme.bambooEyebrow}>
                Tình Thân Thực Khách · Điểm Yêu Mến {engagement.averageRating} / 5.0 ★
              </span>
              <h2 className={theme.heritageHeading}>Lời Thương Nhớ Gửi Lại Dưới Mái Hiên Nhà Gỗ</h2>
            </BambooOrganicReveal>

            <div className={theme.twoColVeranda} style={{ marginTop: 26 }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {engagement.reviews.map((rv) => (
                  <blockquote key={rv.id} className={theme.woodCard} style={{ margin: 0 }}>
                    <div style={{ color: '#b88238' }}>
                      {Array.from({ length: rv.rating }).map((_, idx) => (
                        <Star key={idx} size={14} fill="#b88238" style={{ marginRight: 3 }} />
                      ))}
                    </div>
                    <p style={{ fontFamily: 'var(--vn-serif)', fontSize: 18, lineHeight: 1.6, margin: 0 }}>
                      “{rv.comment}”
                    </p>
                    <footer style={{ fontSize: 13, color: 'var(--vn-wood-muted)' }}>
                      <strong style={{ color: 'var(--vn-wood-dark)' }}>{rv.authorName}</strong> ·{' '}
                      {rv.occasionOrRole} ({rv.createdAt})
                    </footer>
                  </blockquote>
                ))}
              </div>

              <div className={theme.woodCard}>
                <h3 style={{ fontFamily: 'var(--vn-serif)', fontSize: 22, margin: 0 }}>
                  Gửi Đôi Lời Cảm Nhận Cơm Nhà
                </h3>
                <input
                  className={theme.bambooInput}
                  placeholder="Tên của quý khách *"
                  value={revName}
                  onChange={(e) => setRevName(e.target.value)}
                />
                <div className={theme.fieldTwoCol}>
                  <input
                    className={theme.bambooInput}
                    placeholder="Dịp dùng bữa"
                    value={revRole}
                    onChange={(e) => setRevRole(e.target.value)}
                  />
                  <select
                    className={theme.bambooSelect}
                    value={revRating}
                    onChange={(e) => setRevRating(Number(e.target.value))}
                  >
                    {[5, 4, 3, 2, 1].map((n) => (
                      <option key={n} value={n}>
                        {n} Sao Đậm Đà
                      </option>
                    ))}
                  </select>
                </div>
                <textarea
                  className={theme.bambooTextarea}
                  placeholder="Chia sẻ cảm nhận về tộ cá kho, mẹt bún chả kẹp tre hay không gian quán..."
                  value={revText}
                  onChange={(e) => setRevText(e.target.value)}
                />
                {engagement.reviewError && (
                  <div style={{ color: 'var(--vn-claypot)', fontSize: 13.5 }}>
                    {engagement.reviewError}
                  </div>
                )}
                <button
                  type="button"
                  className={`${theme.timberBtn} ${theme.timberBtnClay}`}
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
                  Lưu Vào Sổ Gỗ Mộc Tre
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {(mode === 'both' || mode === 'contact') && (
        <section className={theme.sectionIvory} style={{ borderBottom: 'none' }}>
          <div className={theme.container}>
            <div className={theme.twoColVeranda}>
              <div>
                <span className={theme.bambooEyebrow}>Lối Về Quán Quê · Trung Tâm Quận 1</span>
                <h2 className={theme.heritageHeading}>Cổng Tre Rợp Bóng Trúc Xanh Trên Đường Pasteur</h2>
                <p className={theme.warmCopy} style={{ marginBottom: 22 }}>
                  Bước qua cổng gỗ mái ngói rêu phong là khoảng sân gạch tàu yên ả thơm mùi khói bếp
                  và hương trà sen dịu ngọt.
                </p>

                <div className={theme.woodCard} style={{ background: 'var(--vn-rattan)' }}>
                  <div>
                    <MapPin size={15} color="#9a4424" style={{ verticalAlign: 'middle', marginRight: 8 }} />
                    112 Pasteur, Quận 1, TP. Hồ Chí Minh
                  </div>
                  <div>
                    <Phone size={15} color="#9a4424" style={{ verticalAlign: 'middle', marginRight: 8 }} />
                    Điện thoại đặt mâm gia đình: 028 3822 1930
                  </div>
                  <div>
                    <Clock size={15} color="#9a4424" style={{ verticalAlign: 'middle', marginRight: 8 }} />
                    Mở cửa hàng ngày · 10:30 – 22:30
                  </div>
                </div>
              </div>

              <div className={theme.woodCard}>
                <h3 style={{ fontFamily: 'var(--vn-serif)', fontSize: 22, margin: 0 }}>
                  Liên Hệ Đặt Mâm Tiệc Truyền Thống &amp; Đãi Khách
                </h3>
                {engagement.lastSubmittedContact ? (
                  <div>
                    <p style={{ color: 'var(--vn-wood-warm)', lineHeight: 1.7 }}>
                      Đa tạ quý khách! Thư liên hệ mã{' '}
                      <strong style={{ color: 'var(--vn-claypot)' }}>
                        {engagement.lastSubmittedContact.inquiryId}
                      </strong>{' '}
                      đã được ghi nhận. Quản gia Mộc Tre sẽ gọi lại tới{' '}
                      <strong>{engagement.lastSubmittedContact.emailOrPhone}</strong> sớm nhất.
                    </p>
                    <button
                      type="button"
                      className={theme.timberBtn}
                      onClick={engagement.resetContactSuccess}
                    >
                      Gửi Lời Nhắn Khác
                    </button>
                  </div>
                ) : (
                  <>
                    <input
                      className={theme.bambooInput}
                      placeholder="Họ và tên quý khách *"
                      value={cName}
                      onChange={(e) => setCName(e.target.value)}
                    />
                    <input
                      className={theme.bambooInput}
                      placeholder="Email hoặc Số điện thoại *"
                      value={cInfo}
                      onChange={(e) => setCInfo(e.target.value)}
                    />
                    <select
                      className={theme.bambooSelect}
                      value={cTopic}
                      onChange={(e) => setCTopic(e.target.value)}
                    >
                      <option>Đặt tiệc sum họp gia đình tại Phòng Thủy Tạ Hồ Sen</option>
                      <option>Thiết kế thực đơn Việt đãi đoàn khách nước ngoài</option>
                      <option>Đặt mâm cỗ truyền thống giao tận nhà</option>
                    </select>
                    <textarea
                      className={theme.bambooTextarea}
                      placeholder="Số khách dự kiến, ngày giờ và yêu cầu riêng của gia đình (tối thiểu 10 ký tự) *"
                      value={cMsg}
                      onChange={(e) => setCMsg(e.target.value)}
                    />
                    {engagement.contactError && (
                      <div style={{ color: 'var(--vn-claypot)', fontSize: 13.5 }}>
                        {engagement.contactError}
                      </div>
                    )}
                    <button
                      type="button"
                      className={`${theme.timberBtn} ${theme.timberBtnClay}`}
                      onClick={() =>
                        engagement.sendContact({
                          name: cName,
                          emailOrPhone: cInfo,
                          topic: cTopic,
                          message: cMsg,
                        })
                      }
                    >
                      <Send size={14} /> Gửi Thư Tới Mộc Tre Quán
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
   1. FLAGSHIP HOMEPAGE (/templates/vietnamese)
   ============================================================================ */
export const VietnameseHomeView: React.FC = () => {
  useDocumentTheme('Mộc Tre Quán — Ẩm Thực Truyền Thống Việt Nam (Tre & Gỗ Ấm)', '#fbf6ec');

  return (
    <div>
      {/* 1. BAMBOO VERANDA & TIMBER COURTYARD HERO (Lightweight Organic Reveal + Soft Floating + Natural Image) */}
      <section className={theme.courtyardHero}>
        <div className={`${theme.container} ${theme.heroCourtyardGrid}`}>
          <div>
            <BambooOrganicReveal>
              <span className={theme.bambooEyebrow}>
                <Leaf size={13} /> Nếp Nhà Tre Gỗ · Hương Vị Quê Hương Ba Miền
              </span>
              <h1 className={theme.heroTitle}>
                Hơi Ấm Mâm Cơm Nhà Dưới Mái Hiên Tre Xanh &amp; Tộ Đất Kho Lửa Rơm Đượm Vị
              </h1>
            </BambooOrganicReveal>

            <BambooOrganicReveal delayMs={110}>
              <p className={theme.warmCopy}>
                Giữa nhịp sống phố thị vội vã, Mộc Tre Quán mở ra khoảng sân gạch tàu mộc mạc với cột
                gỗ nâu trầm, mẹt tre đan tay lót lá chuối tươi và những thức quà ẩm thực Việt vẹn
                nguyên hồn cốt xưa.
              </p>

              <div className={theme.bambooDividerJoints} aria-hidden="true">
                <span className={theme.bambooSegment} />
                <span className={theme.bambooKnot} />
                <span className={theme.bambooSegment} />
                <span className={theme.bambooKnot} />
                <span className={theme.bambooSegment} />
              </div>

              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className={`${theme.timberBtn} ${theme.timberBtnClay}`}
                  style={{ height: 46, padding: '0 22px' }}
                  onClick={() => scrollToSection('dat-ban-nha-go')}
                >
                  Đặt Bàn Hiên Tre <ArrowRight size={15} />
                </button>
                <button
                  type="button"
                  className={theme.timberBtn}
                  style={{ height: 46, padding: '0 20px' }}
                  onClick={() => scrollToSection('mam-com-ba-mien')}
                >
                  Khám Phá Mâm Gỗ Ba Miền
                </button>
              </div>

              <div className={theme.heroPillarsRow}>
                <div>
                  <strong style={{ fontFamily: 'var(--vn-serif)', fontSize: 23, color: 'var(--vn-claypot)', display: 'block' }}>
                    Ba Miền
                  </strong>
                  <span style={{ fontSize: 12.5, color: 'var(--vn-wood-muted)' }}>
                    Tinh hoa Bắc – Trung – Nam hội tụ
                  </span>
                </div>
                <div>
                  <strong style={{ fontFamily: 'var(--vn-serif)', fontSize: 23, color: 'var(--vn-claypot)', display: 'block' }}>
                    Tộ Đất Nung
                  </strong>
                  <span style={{ fontSize: 12.5, color: 'var(--vn-wood-muted)' }}>
                    Kho hai lửa giữ trọn vị quê xưa
                  </span>
                </div>
                <div>
                  <strong style={{ fontFamily: 'var(--vn-serif)', fontSize: 23, color: 'var(--vn-claypot)', display: 'block' }}>
                    Trà Sen Sớm
                  </strong>
                  <span style={{ fontSize: 12.5, color: 'var(--vn-wood-muted)' }}>
                    Sen Bách Diệp ủ sương Tây Hồ
                  </span>
                </div>
              </div>
            </BambooOrganicReveal>
          </div>

          <BambooOrganicReveal delayMs={150}>
            <div className={theme.heroTimberCollage}>
              <LanternSoftFloat durationSec={7.8} className={theme.floatingLanternTag}>
                🏮 Tre Xanh · Gỗ Ấm · Cơm Nhà
              </LanternSoftFloat>
              <WovenImageFrame
                src={IMG.vietnamese.claypot}
                alt="Mâm cơm truyền thống niêu đất và mẹt tre Việt Nam"
                aspectRatio="4 / 3.6"
                showTrim
              />
              <div
                style={{
                  marginTop: 12,
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: 13,
                  color: 'var(--vn-wood-warm)',
                  padding: '0 4px',
                }}
              >
                <span>Niêu Cá Bống Sông Kho Nước Dừa Tươi</span>
                <strong style={{ color: 'var(--vn-claypot)' }}>Gạo Mới ST25</strong>
              </div>
            </div>
          </BambooOrganicReveal>
        </div>
      </section>

      {/* 2. INTERACTIVE THREE-REGION WOODEN TRAY */}
      <ThreeRegionWoodenTraySection />

      {/* 3. FULL WOVEN BAMBOO MENU */}
      <VietnameseMenuSection />

      {/* 4. TIMBER PAVILION & LOTUS POND RESERVATION */}
      <VietnameseBookingSection />

      {/* 5. FAMILY FEAST VOUCHERS */}
      <VietnamesePromotionsSection />

      {/* 6 & 7. GUEST REFLECTIONS & COURTYARD CONTACT */}
      <VietnameseReviewsAndContactSection mode="both" />
    </div>
  );
};

/* ============================================================================
   2. DEDICATED DISH DETAIL VIEW (/templates/vietnamese/menu/:dishSlug)
   ============================================================================ */
export const VietnameseDishDetailView: React.FC = () => {
  const { dishSlug } = useParams<{ dishSlug: string }>();
  const navigate = useNavigate();
  const menu = useTemplateMenu('vietnamese');
  const cart = useTemplateCart('vietnamese');

  const dish = dishSlug ? menu.findDishBySlug(dishSlug) : undefined;
  useDocumentTheme(
    dish ? `${dish.name} — Mộc Tre Quán` : 'Thực Đơn Quê Hương — Mộc Tre Quán',
    '#fbf6ec'
  );

  const [choiceId, setChoiceId] = useState<string>(
    dish?.optionGroups[0]?.choices[0]?.id ?? ''
  );
  const [withLotusTea, setWithLotusTea] = useState(false);
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState('');
  const [added, setAdded] = useState(false);

  if (!dish) {
    return (
      <div className={theme.container} style={{ padding: '72px 26px' }}>
        <div className={theme.woodCard} style={{ textAlign: 'center', padding: 48 }}>
          <h1 className={theme.heritageHeading}>Không tìm thấy món ăn này trong thực đơn</h1>
          <div>
            <Link
              to="/templates/vietnamese/menu"
              className={`${theme.timberBtn} ${theme.timberBtnClay}`}
            >
              <ArrowLeft size={14} /> Quay Lại Thực Đơn Mộc Tre
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const group = dish.optionGroups[0];
  const picked = group?.choices.find((c) => c.id === choiceId) ?? group?.choices[0];
  const choiceExtra = picked?.extraPrice ?? 0;
  const teaExtra = withLotusTea && dish.drinkPairing ? dish.drinkPairing.extraPrice : 0;
  const unitPrice = dish.price + choiceExtra + teaExtra;

  const handleAddConfigured = () => {
    const parts: string[] = [];
    if (picked) parts.push(picked.label);
    if (withLotusTea && dish.drinkPairing) parts.push(`Kèm ${dish.drinkPairing.name}`);

    const ok = cart.addConfiguredItem({
      dishId: dish.id,
      slug: dish.slug,
      name: dish.name,
      image: dish.images[0],
      basePrice: dish.price,
      optionsExtra: choiceExtra + teaExtra,
      selectedOptionsLabel: parts.join(' · ') || 'Chuẩn vị bếp củi truyền thống',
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
          className={theme.timberBtn}
          onClick={() => navigate('/templates/vietnamese/menu')}
        >
          <ArrowLeft size={14} /> Thực Đơn Mộc Tre Quán
        </button>
      </div>

      <div className={theme.detailSplit}>
        <div>
          <div
            style={{
              borderRadius: 18,
              overflow: 'hidden',
              border: '2px solid var(--vn-border-wood)',
              background: 'var(--vn-rattan)',
            }}
          >
            <DishZoomLens src={dish.images[0]} alt={dish.name} zoom={1.9} />
          </div>

          <div className={theme.woodCard} style={{ marginTop: 20 }}>
            <span className={theme.bambooEyebrow} style={{ marginBottom: 2 }}>
              Câu Chuyện Món Quê &amp; Nguyên Liệu
            </span>
            <p style={{ margin: 0, color: 'var(--vn-wood-warm)', lineHeight: 1.72 }}>
              {dish.storyDesc || dish.shortDesc}
            </p>
            <div className={theme.fieldTwoCol} style={{ marginTop: 8, fontSize: 13.5 }}>
              <div>
                <strong>Thành phần truyền thống:</strong>
                <ul style={{ paddingLeft: 18, color: 'var(--vn-wood-muted)', margin: '6px 0 0' }}>
                  {dish.ingredients.map((ing) => (
                    <li key={ing}>{ing}</li>
                  ))}
                </ul>
              </div>
              <div>
                <strong>Lưu ý dị ứng:</strong>
                {dish.allergens.length === 0 ? (
                  <p style={{ color: 'var(--vn-wood-muted)', margin: '6px 0 0' }}>
                    Thanh lành tự nhiên, không chứa chất gây dị ứng phổ biến.
                  </p>
                ) : (
                  <ul style={{ paddingLeft: 18, color: 'var(--vn-wood-muted)', margin: '6px 0 0' }}>
                    {dish.allergens.map((al) => (
                      <li key={al}>{al}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className={theme.woodCard}>
          <span style={{ fontFamily: 'var(--vn-accent)', fontStyle: 'italic', color: 'var(--vn-claypot)' }}>
            {dish.subtitle}
          </span>
          <h1 style={{ fontFamily: 'var(--vn-serif)', fontSize: 31, margin: 0, lineHeight: 1.28 }}>
            {dish.name}
          </h1>
          <p style={{ margin: 0, color: 'var(--vn-wood-muted)', lineHeight: 1.68 }}>{dish.shortDesc}</p>

          <div style={{ display: 'flex', gap: 18, fontSize: 13.5, color: 'var(--vn-wood-warm)', fontWeight: 700 }}>
            <span>
              <Clock size={14} color="#9a4424" style={{ verticalAlign: 'middle' }} /> Dọn nóng{' '}
              {dish.prepMinutes} phút
            </span>
            {dish.kcal && (
              <span>
                <Flame size={14} color="#9a4424" style={{ verticalAlign: 'middle' }} /> {dish.kcal}{' '}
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
                        borderRadius: 10,
                        border: isPicked
                          ? '1.5px solid var(--vn-claypot)'
                          : '1px solid var(--vn-border)',
                        background: isPicked ? '#fdf3e7' : '#ffffff',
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
                        <strong style={{ color: 'var(--vn-claypot)' }}>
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
                borderRadius: 12,
                background: 'rgba(79, 104, 62, 0.09)',
                border: '1px solid rgba(79, 104, 62, 0.28)',
                cursor: 'pointer',
              }}
            >
              <input
                type="checkbox"
                checked={withLotusTea}
                onChange={(e) => setWithLotusTea(e.target.checked)}
                style={{ marginRight: 8 }}
              />
              <strong>
                Thưởng kèm Trà Sen: {dish.drinkPairing.name} (+
                {formatEur(dish.drinkPairing.extraPrice)})
              </strong>
              <div style={{ fontSize: 12.5, color: 'var(--vn-wood-muted)', marginTop: 4 }}>
                {dish.drinkPairing.note}
              </div>
            </label>
          )}

          <div>
            <label className={theme.fieldLabel}>Lời dặn riêng cho Bếp Quê</label>
            <input
              className={theme.bambooInput}
              placeholder="VD: Pha nước chấm ít ớt, để riêng hành phi..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </div>

          {cart.cartError && (
            <div style={{ color: 'var(--vn-claypot)', fontSize: 13.5 }}>{cart.cartError}</div>
          )}

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingTop: 12,
              borderTop: '1px dashed var(--vn-border-wood)',
            }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
              <button
                type="button"
                className={theme.timberBtn}
                onClick={() => setQty((q) => Math.max(1, q - 1))}
              >
                −
              </button>
              <strong style={{ fontSize: 18 }}>{qty}</strong>
              <button
                type="button"
                className={theme.timberBtn}
                onClick={() => setQty((q) => q + 1)}
              >
                +
              </button>
            </div>
            <strong className={theme.priceWood} style={{ fontSize: 28 }}>
              {formatEur(unitPrice * qty)}
            </strong>
          </div>

          <div className={theme.fieldTwoCol}>
            <button
              type="button"
              className={`${theme.timberBtn} ${theme.timberBtnClay}`}
              onClick={handleAddConfigured}
            >
              {added ? '✓ Đã Vào Mẹt Tre' : '+ Đưa Lên Mẹt Tre'}
            </button>
            <button
              type="button"
              className={`${theme.timberBtn} ${theme.timberBtnPrimary}`}
              onClick={() => {
                handleAddConfigured();
                navigate('/templates/vietnamese/cart');
              }}
            >
              Đặt Mâm Ngay →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   3. WOVEN RATTAN TRAY CART & CHECKOUT (/templates/vietnamese/cart & /checkout)
   ============================================================================ */
export const VietnameseCartCheckoutView: React.FC = () => {
  useDocumentTheme('Mẹt Tre & Đặt Mâm Cơm — Mộc Tre Quán', '#fbf6ec');
  const { user } = useSharedAuth();
  const cart = useTemplateCart('vietnamese');

  const [fulfillment, setFulfillment] = useState<FulfillmentType>('dine_in_table');
  const [cName, setCName] = useState(user?.fullName ?? '');
  const [cPhone, setCPhone] = useState(user?.phone ?? '');
  const [cEmail, setCEmail] = useState(user?.email ?? '');
  const [cAddress, setCAddress] = useState(user?.defaultAddress ?? '');
  const [cBookingRef, setCBookingRef] = useState('');
  const [cNote, setCNote] = useState('');

  const pricing = cart.getPricingForFulfillment(fulfillment);

  return (
    <section className={theme.sectionIvory}>
      <div className={theme.container}>
        <span className={theme.bambooEyebrow}>Mâm Cơm Đã Chọn · Dọn Nóng Tận Tâm</span>
        <h1 className={theme.heritageHeading}>Mẹt Tre Của Gia Đình &amp; Xác Nhận Đặt Món</h1>

        {cart.lastCreatedOrder ? (
          <div className={theme.woodCard} style={{ maxWidth: 660 }}>
            <span className={theme.bambooEyebrow}>
              Đã Vào Bếp Củi · Mã Phiếu {cart.lastCreatedOrder.orderId}
            </span>
            <h2 style={{ fontFamily: 'var(--vn-serif)', fontSize: 28, margin: 0 }}>
              Đa Tạ Quý Khách {cart.lastCreatedOrder.customerName}!
            </h2>
            <p style={{ color: 'var(--vn-wood-warm)', lineHeight: 1.75, margin: 0 }}>
              Hình thức phục vụ: <strong>{cart.lastCreatedOrder.addressOrPickupInfo}</strong> · Tổng
              thanh toán:{' '}
              <strong style={{ color: 'var(--vn-claypot)' }}>
                {formatEur(cart.lastCreatedOrder.totalAmount)}
              </strong>
              .
            </p>
            <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
              <Link
                to="/templates/vietnamese/menu"
                className={`${theme.timberBtn} ${theme.timberBtnClay}`}
              >
                Quay Lại Thực Đơn Cơm Nhà
              </Link>
              <Link to="/templates/vietnamese/account" className={theme.timberBtn}>
                Xem Sổ Khách Quý SSO
              </Link>
            </div>
          </div>
        ) : cart.items.length === 0 ? (
          <div className={theme.woodCard} style={{ textAlign: 'center', padding: 48 }}>
            <p style={{ color: 'var(--vn-wood-muted)', marginBottom: 16 }}>
              Mẹt tre của quý khách hiện đang trống.
            </p>
            <div>
              <Link
                to="/templates/vietnamese/menu"
                className={`${theme.timberBtn} ${theme.timberBtnClay}`}
              >
                Chọn Món Ngon Ba Miền
              </Link>
            </div>
          </div>
        ) : (
          <div className={theme.twoColVeranda}>
            <div className={theme.woodCard}>
              <h2 style={{ fontFamily: 'var(--vn-serif)', fontSize: 23, margin: 0 }}>
                Các Món Trên Mẹt Tre ({cart.totalCount})
              </h2>
              {cart.items.map((item) => (
                <div
                  key={item.lineKey}
                  style={{
                    padding: '12px 0',
                    borderBottom: '1px dashed var(--vn-border)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: 12,
                  }}
                >
                  <div>
                    <strong style={{ fontFamily: 'var(--vn-serif)', fontSize: 17.5, display: 'block' }}>
                      {item.name}
                    </strong>
                    <span style={{ fontSize: 12.5, color: 'var(--vn-wood-muted)' }}>
                      {item.selectedOptionsLabel}
                    </span>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <strong className={theme.priceWood} style={{ fontSize: 18 }}>
                      {formatEur((item.basePrice + item.optionsExtra) * item.quantity)}
                    </strong>
                    <div style={{ display: 'inline-flex', gap: 6, marginTop: 6 }}>
                      <button
                        type="button"
                        className={theme.timberBtn}
                        style={{ height: 28, padding: '0 9px' }}
                        onClick={() => cart.changeQty(item.lineKey, -1)}
                      >
                        −
                      </button>
                      <span style={{ padding: '3px 4px', fontWeight: 700 }}>{item.quantity}</span>
                      <button
                        type="button"
                        className={theme.timberBtn}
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
                  className={theme.bambooInput}
                  placeholder="Mã thẻ lộc (VD: COMNHA15, WELCOME2EUR)"
                  value={cart.voucherCodeInput}
                  onChange={(e) => cart.setVoucherCodeInput(e.target.value)}
                />
                <button
                  type="button"
                  className={theme.timberBtn}
                  onClick={() => cart.applyVoucher()}
                >
                  Áp Mã
                </button>
              </div>
              {cart.appliedVoucher && (
                <div style={{ fontSize: 13.5, color: 'var(--vn-bamboo-leaf)', fontWeight: 700 }}>
                  ✓ Đã nhận lộc {cart.appliedVoucher.code} (−{formatEur(cart.discountAmount)})
                </div>
              )}
            </div>

            <div className={theme.woodCard}>
              <h2 style={{ fontFamily: 'var(--vn-serif)', fontSize: 23, margin: 0 }}>
                Phương Thức Thưởng Thức
              </h2>

              <select
                className={theme.bambooSelect}
                value={fulfillment}
                onChange={(e) => setFulfillment(e.target.value as FulfillmentType)}
              >
                <option value="dine_in_table">
                  Dọn mâm nóng tại Bàn Gỗ Hiên Tre / Phòng Hồ Sen (0,00 € phí giỏ tre)
                </option>
                <option value="delivery">
                  Giao Giỏ Mây Lót Lá Chuối Giữ Nhiệt Tận Nhà
                </option>
                <option value="pickup">
                  Ghé nhận mâm cơm tại Cổng Tre 112 Pasteur
                </option>
              </select>

              <div className={theme.fieldTwoCol}>
                <input
                  className={theme.bambooInput}
                  placeholder="Họ và tên quý khách *"
                  value={cName}
                  onChange={(e) => setCName(e.target.value)}
                />
                <input
                  className={theme.bambooInput}
                  placeholder="Số điện thoại *"
                  value={cPhone}
                  onChange={(e) => setCPhone(e.target.value)}
                />
              </div>

              <input
                className={theme.bambooInput}
                placeholder="Email nhận phiếu xác nhận (Tùy chọn)"
                value={cEmail}
                onChange={(e) => setCEmail(e.target.value)}
              />

              {fulfillment === 'delivery' && (
                <input
                  className={theme.bambooInput}
                  placeholder="Địa chỉ giao mâm cơm nóng *"
                  value={cAddress}
                  onChange={(e) => setCAddress(e.target.value)}
                />
              )}

              {fulfillment === 'dine_in_table' && (
                <input
                  className={theme.bambooInput}
                  placeholder="Mã đặt bàn nhà gỗ (nếu có)"
                  value={cBookingRef}
                  onChange={(e) => setCBookingRef(e.target.value)}
                />
              )}

              <input
                className={theme.bambooInput}
                placeholder="Ghi chú thêm đũa tre, ớt tươi thái lát..."
                value={cNote}
                onChange={(e) => setCNote(e.target.value)}
              />

              <div
                style={{
                  borderTop: '1px dashed var(--vn-border-wood)',
                  paddingTop: 12,
                  fontSize: 14,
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
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--vn-bamboo-leaf)', fontWeight: 700 }}>
                    <span>Lộc ưu đãi cơm nhà:</span>
                    <span>−{formatEur(cart.discountAmount)}</span>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Giỏ tre &amp; Lá chuối bảo ôn:</span>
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
                    fontFamily: 'var(--vn-serif)',
                    fontSize: 20,
                    marginTop: 6,
                  }}
                >
                  <strong>Tổng thanh toán:</strong>
                  <strong className={theme.priceWood}>{formatEur(pricing.totalAmount)}</strong>
                </div>
              </div>

              {cart.cartError && (
                <div style={{ color: 'var(--vn-claypot)', fontSize: 13.5 }}>{cart.cartError}</div>
              )}

              <button
                type="button"
                className={`${theme.timberBtn} ${theme.timberBtnClay}`}
                style={{ height: 46 }}
                onClick={() =>
                  cart.placeOrder({
                    customerName: cName,
                    phone: cPhone,
                    email: cEmail,
                    fulfillmentType: fulfillment,
                    address: cAddress,
                    bookingRef: cBookingRef,
                    paymentMethod: 'Thanh toán tiền mặt / POS khi nhận mâm cơm',
                    note: cNote,
                  })
                }
              >
                Xác Nhận Đặt Mâm Cơm ({formatEur(pricing.totalAmount)})
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

/* ============================================================================
   4. SHARED SSO GUEST OF HONOR ACCOUNT (/templates/vietnamese/account)
   ============================================================================ */
export const VietnameseAccountView: React.FC = () => {
  useDocumentTheme('Thẻ Khách Quý SSO — Mộc Tre Quán', '#fbf6ec');
  const auth = useSharedAuth();
  const cart = useTemplateCart('vietnamese');
  const booking = useTemplateBooking('vietnamese');

  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');

  return (
    <section className={theme.sectionRattan}>
      <div className={theme.container}>
        <span className={theme.bambooEyebrow}>Sổ Khách Quý Thân Thiết · Shared SSO 14 Nhà Hàng</span>
        <h1 className={theme.heritageHeading}>
          {auth.user
            ? `Kính Chào Khách Quý ${auth.user.fullName}`
            : 'Đăng Nhập Hội Viên Mộc Tre Quán'}
        </h1>

        {!auth.user ? (
          <div className={theme.woodCard} style={{ maxWidth: 520 }}>
            <div style={{ display: 'flex', gap: 10 }}>
              <button
                type="button"
                className={`${theme.timberBtn} ${mode === 'login' ? theme.timberBtnClay : ''}`}
                onClick={() => {
                  setMode('login');
                  setErr('');
                }}
              >
                Đăng Nhập SSO
              </button>
              <button
                type="button"
                className={`${theme.timberBtn} ${mode === 'register' ? theme.timberBtnClay : ''}`}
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
                  className={theme.bambooInput}
                  placeholder="Họ và tên quý khách *"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
                <input
                  className={theme.bambooInput}
                  placeholder="Số điện thoại *"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </>
            )}

            <input
              type="email"
              className={theme.bambooInput}
              placeholder="Địa chỉ Email *"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              className={theme.bambooInput}
              placeholder="Mật khẩu (tối thiểu 6 ký tự) *"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {err && <div style={{ color: 'var(--vn-claypot)', fontSize: 13.5 }}>{err}</div>}
            <button
              type="button"
              className={`${theme.timberBtn} ${theme.timberBtnClay}`}
              onClick={() => {
                const res =
                  mode === 'login'
                    ? auth.login(email, password)
                    : auth.register({ fullName, email, phone, password });
                if (!res.ok) setErr(res.error ?? 'Không thể xác thực tài khoản.');
              }}
            >
              {mode === 'login' ? 'Đăng Nhập Toàn Hệ Thống' : 'Khởi Tạo Thẻ Khách Quý SSO'}
            </button>
          </div>
        ) : (
          <div className={theme.twoColVeranda}>
            <div className={theme.woodCard}>
              <span className={theme.bambooEyebrow} style={{ marginBottom: 0 }}>
                {auth.user.memberTier}
              </span>
              <h2 style={{ fontFamily: 'var(--vn-serif)', fontSize: 25, margin: 0 }}>
                {auth.user.fullName}
              </h2>
              <p style={{ margin: 0, color: 'var(--vn-wood-muted)' }}>
                {auth.user.email} · {auth.user.phone}
              </p>
              <p style={{ margin: 0, fontSize: 13.5, color: 'var(--vn-wood-warm)' }}>
                Tài khoản SSO đồng bộ xuyên suốt 14 nhà hàng, mở khóa thẻ lộc khách quý{' '}
                <strong style={{ color: 'var(--vn-claypot)' }}>TRASENVIP</strong> giảm 4,00 € tại Mộc Tre Quán.
              </p>
              <div>
                <button type="button" className={theme.timberBtn} onClick={auth.logout}>
                  Đăng Xuất Phiên SSO
                </button>
              </div>
            </div>

            <div className={theme.woodCard}>
              <h3 style={{ fontFamily: 'var(--vn-serif)', fontSize: 21, margin: 0 }}>
                Bàn Gỗ Đã Đặt ({booking.userBookings.length}) &amp; Mâm Cơm ({cart.userOrders.length})
              </h3>
              {booking.userBookings.map((bk) => (
                <div
                  key={bk.bookingRef}
                  style={{
                    borderTop: '1px dashed var(--vn-border)',
                    paddingTop: 10,
                    fontSize: 13.5,
                  }}
                >
                  <strong style={{ color: 'var(--vn-claypot)' }}>{bk.bookingRef}</strong> ·{' '}
                  {bk.date} lúc {bk.timeSlot} ({bk.guests} khách — {bk.seatingZoneName})
                </div>
              ))}
              {cart.userOrders.map((ord) => (
                <div
                  key={ord.orderId}
                  style={{
                    borderTop: '1px dashed var(--vn-border)',
                    paddingTop: 10,
                    fontSize: 13.5,
                  }}
                >
                  <strong style={{ color: 'var(--vn-claypot)' }}>{ord.orderId}</strong> ·{' '}
                  {formatEur(ord.totalAmount)} ({ord.addressOrPickupInfo})
                </div>
              ))}
              {booking.userBookings.length === 0 && cart.userOrders.length === 0 && (
                <p style={{ margin: 0, fontSize: 13.5, color: 'var(--vn-wood-muted)' }}>
                  Chưa có lịch đặt bàn hoặc đơn mâm cơm nào tại Mộc Tre Quán cho tài khoản này.
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
