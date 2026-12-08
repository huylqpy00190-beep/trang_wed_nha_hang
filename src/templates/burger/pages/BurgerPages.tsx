import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Copy,
  Flame,
  Info,
  Layers,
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
import { BURGER_STACK_ADDONS } from '../data/burgerCatalog';
import theme from '../design/BurgerTheme.module.css';
import {
  BurgerHoverScale,
  BurgerInteractiveCard,
  BurgerProductParallax,
  BurgerZoomMedia,
} from '../motion/BurgerMotion';

/* ============================================================================
   INTERACTIVE LIVE BURGER LAYER STACK BUILDER
   ============================================================================ */
const BurgerStackBuilderSection: React.FC = () => {
  const cart = useTemplateCart('burger');
  const [pattyCount, setPattyCount] = useState<1 | 2 | 3>(2);
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['cheddar-double']);
  const [justStacked, setJustStacked] = useState(false);

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const baseSinglePrice = 165000;
  const extraPattyPrice = (pattyCount - 1) * 55000;
  const addonsObjects = BURGER_STACK_ADDONS.filter((a) => selectedAddons.includes(a.id));
  const addonsPrice = addonsObjects.reduce((s, a) => s + a.extraPrice, 0);
  const totalCustomPrice = baseSinglePrice + extraPattyPrice + addonsPrice;
  const totalKcal = 460 + (pattyCount - 1) * 210 + addonsObjects.reduce((s, a) => s + a.extraKcal, 0);

  const handleAddCustomStack = () => {
    const labelParts = [`${pattyCount}x Bò Wagyu Smash 260°C`];
    addonsObjects.forEach((a) => labelParts.push(a.label));

    const ok = cart.addConfiguredItem({
      dishId: 'bg-01',
      slug: 'triple-inferno-wagyu-smash-cheddar-burger',
      name: `Custom Smash Lab (${pattyCount} Tầng Bò Wagyu)`,
      image: IMG.street.burger,
      basePrice: baseSinglePrice,
      optionsExtra: extraPattyPrice + addonsPrice,
      selectedOptionsLabel: labelParts.join(' + '),
      kitchenNote: 'Ráp theo cấu hình Burger Stack Builder',
      quantity: 1,
    });
    if (ok) {
      setJustStacked(true);
      window.setTimeout(() => setJustStacked(false), 1400);
    }
  };

  return (
    <section id="ban-rap-burger" className={theme.sectionCharcoal}>
      <div className={theme.container}>
        <span className={theme.orangeBadge}>
          <Layers size={13} /> INTERACTIVE BURGER STACK LAB // TỰ TAY RÁP TẦNG BÁNH
        </span>
        <h2 className={theme.condensedHeading}>
          CHỌN SỐ LỚP BÒ WAGYU SMASH &amp; TOPPING — TÍNH KCAL VÀ GIÁ TỨC THÌ
        </h2>
        <p className={theme.smokeLead}>
          Tùy biến chiếc Burger mang dấu ấn riêng của bạn: từ 1 đến 3 lớp bò Wagyu ép vỉ gang cháy
          cạnh kết hợp phô mai Cheddar chảy tràn và ba rọi xông khói gỗ táo.
        </p>

        <div className={theme.stackBuilderGrid}>
          {/* Live Visual Layer Diagram */}
          <div className={theme.visualBurgerVisualizer} aria-label="Mô hình tầng bánh Burger trực quan">
            <div className={theme.bunCrown}>VỎ BÁNH BRIOCHE NƯỚNG BƠ</div>

            {addonsObjects.map((addon) => (
              <div
                key={addon.id}
                className={theme.burgerLayerBar}
                style={{ background: addon.layerColor }}
              >
                {addon.label}
              </div>
            ))}

            {Array.from({ length: pattyCount }).map((_, idx) => (
              <div key={idx} className={theme.pattySlab}>
                WAGYU SMASH PATTY #{idx + 1} · 260°C
              </div>
            ))}

            <div className={theme.bunHeel} />

            <div
              style={{
                marginTop: 14,
                fontFamily: 'var(--bg-mono)',
                fontSize: 12.5,
                color: 'var(--bg-orange-bright)',
              }}
            >
              TỔNG NĂNG LƯỢNG: <strong>{totalKcal} KCAL</strong> · GIÁ:{' '}
              <strong>{formatEur(totalCustomPrice)}</strong>
            </div>
          </div>

          {/* Interactive Controls */}
          <div className={theme.darkPanel}>
            <div>
              <label className={theme.fieldLabel}>1. Chọn số tầng bò Wagyu Smash áp vỉ gang</label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
                {([1, 2, 3] as const).map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setPattyCount(n)}
                    className={`${theme.flameBtn} ${
                      pattyCount === n ? theme.flameBtnOrange : ''
                    }`}
                  >
                    {n} Tầng Bò {n > 1 ? `(+${formatEur((n - 1) * 55000)})` : ''}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className={theme.fieldLabel}>2. Bấm chọn các lớp nhân &amp; Sốt đẫm vị</label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {BURGER_STACK_ADDONS.map((addon) => {
                  const active = selectedAddons.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      style={{
                        padding: '11px 14px',
                        borderRadius: 10,
                        border: active
                          ? '1.5px solid var(--bg-orange)'
                          : '1px solid var(--bg-border)',
                        background: active ? 'rgba(255, 94, 0, 0.14)' : 'var(--bg-black)',
                        color: 'var(--bg-ivory)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        cursor: 'pointer',
                        textAlign: 'left',
                      }}
                    >
                      <span style={{ fontWeight: 600, fontSize: 13.5 }}>
                        {active ? '✓ ' : '+ '}
                        {addon.label} <small style={{ color: 'var(--bg-muted)' }}>({addon.extraKcal} kcal)</small>
                      </span>
                      <strong style={{ color: 'var(--bg-orange)', fontSize: 13.5 }}>
                        +{formatEur(addon.extraPrice)}
                      </strong>
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingTop: 10,
                borderTop: '1px solid var(--bg-border)',
                gap: 12,
                flexWrap: 'wrap',
              }}
            >
              <div>
                <span style={{ fontSize: 12, color: 'var(--bg-muted)', display: 'block' }}>
                  Cấu hình {pattyCount} tầng bò · {totalKcal} Kcal
                </span>
                <strong className={theme.priceOrange}>{formatEur(totalCustomPrice)}</strong>
              </div>

              <ClickSpark
                sparkColor={['#ff5e00', '#ffa800', '#fff6eb']}
                sparkCount={10}
                style={{ width: 'auto', height: 'auto', display: 'inline-block' }}
              >
                <button
                  type="button"
                  className={`${theme.flameBtn} ${theme.flameBtnOrange}`}
                  style={{ height: 46, padding: '0 22px' }}
                  onClick={handleAddCustomStack}
                >
                  {justStacked ? '✓ Đã Đẩy Vào Khay Smash!' : 'Đẩy Vào Khay Smash →'}
                </button>
              </ClickSpark>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ============================================================================
   FEATURED PRODUCT MENU WITH INTERACTIVE 3D CARDS & HOVER SCALING
   ============================================================================ */
export const BurgerMenuSection: React.FC<{ standalone?: boolean }> = ({ standalone = false }) => {
  useDocumentTheme(
    standalone
      ? 'Menu Sản Phẩm Burger Nổi Bật — Smash & Stack Diner'
      : 'Smash & Stack — Modern Burger Lab & Wagyu Smash',
    '#0d0d0f'
  );
  const menu = useTemplateMenu('burger');
  const cart = useTemplateCart('burger');
  const [addedId, setAddedId] = useState<string | null>(null);
  const [xrayId, setXrayId] = useState<string | null>(null);

  const handleQuickAdd = (dish: (typeof menu.dishes)[number]) => {
    const ok = cart.quickAddDish(dish, 1);
    if (ok) {
      setAddedId(dish.id);
      window.setTimeout(() => setAddedId((p) => (p === dish.id ? null : p)), 1200);
    }
  };

  return (
    <section id="menu-burger-noi-bat" className={theme.section}>
      <div className={theme.container}>
        <span className={theme.orangeBadge}>
          <Flame size={13} /> FEATURED PRODUCT LINEUP // HIỆU ỨNG INTERACTIVE CARDS &amp; HOVER SCALING
        </span>
        <h2 className={theme.condensedHeading}>
          {standalone
            ? 'TOÀN BỘ MENU SẢN PHẨM BURGER, KHOAI VOLCANO & MILKSHAKE'
            : 'MENU SẢN PHẨM BURGER NỔI BẬT RA LÒ TỪ VỈ GANG 260°C'}
        </h2>
        <p className={theme.smokeLead}>
          Rê chuột trên từng thẻ sản phẩm để cảm nhận ánh đèn Spotlight cam rực và phóng đại chi
          tiết phô mai chảy, hoặc bấm <strong>Soi Tầng Nhân</strong> để xem bảng thành phần &amp; Protein.
        </p>

        <div className={theme.menuFilterBar}>
          <div className={theme.catButtonRow} role="tablist" aria-label="Danh mục sản phẩm Burger">
            <button
              type="button"
              className={`${theme.catPill} ${menu.category === 'all' ? theme.catPillActive : ''}`}
              onClick={() => menu.setCategory('all')}
            >
              Tất Cả Sản Phẩm
            </button>
            {menu.categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`${theme.catPill} ${
                  menu.category === cat.id ? theme.catPillActive : ''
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
                color="#a1a1aa"
                style={{ position: 'absolute', left: 12, top: 13 }}
              />
              <input
                type="search"
                className={theme.dinerInput}
                style={{ paddingLeft: 34 }}
                placeholder="Tìm Triple Wagyu, Truffle, Gà..."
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
                color: 'var(--bg-ivory)',
                cursor: 'pointer',
              }}
            >
              <input
                type="checkbox"
                checked={menu.onlyVegetarian}
                onChange={(e) => menu.setOnlyVegetarian(e.target.checked)}
              />
              <Leaf size={14} color="#ff5e00" />
              <span>Plant-Based (Chay)</span>
            </label>
          </div>
        </div>

        {cart.cartError && (
          <div
            style={{
              padding: 13,
              borderRadius: 10,
              border: '1px solid #ff5e00',
              background: 'rgba(255, 94, 0, 0.14)',
              marginBottom: 20,
            }}
          >
            {cart.cartError}
          </div>
        )}

        {menu.dishes.length === 0 ? (
          <div className={theme.darkPanel} style={{ textAlign: 'center', padding: 44 }}>
            <p style={{ color: 'var(--bg-muted)', margin: '0 0 14px' }}>
              Không tìm thấy sản phẩm Burger khớp bộ lọc hiện tại.
            </p>
            <div>
              <button
                type="button"
                className={`${theme.flameBtn} ${theme.flameBtnOrange}`}
                onClick={menu.resetFilters}
              >
                Hiển Thị Toàn Bộ Menu Sản Phẩm
              </button>
            </div>
          </div>
        ) : (
          <div className={theme.featuredProductGrid}>
            {menu.dishes.map((dish) => {
              const showXray = xrayId === dish.id;
              return (
                <BurgerInteractiveCard key={dish.id}>
                  <Link
                    to={`/templates/burger/menu/${dish.slug}`}
                    style={{ display: 'block', textDecoration: 'none' }}
                  >
                    <BurgerZoomMedia
                      src={dish.images[0]}
                      alt={dish.name}
                      aspectRatio="16 / 10"
                      badge={dish.badge || `${dish.kcal ?? 650} KCAL`}
                    />
                  </Link>

                  <div className={theme.cardBody}>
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
                          fontFamily: 'var(--bg-mono)',
                          fontSize: 11,
                          color: 'var(--bg-orange-bright)',
                          fontWeight: 700,
                        }}
                      >
                        {dish.subtitle}
                      </span>
                      <button
                        type="button"
                        onClick={() => setXrayId(showXray ? null : dish.id)}
                        style={{
                          background: 'transparent',
                          border: '1px solid var(--bg-border-orange)',
                          color: 'var(--bg-orange-bright)',
                          borderRadius: 6,
                          padding: '3px 8px',
                          fontSize: 11,
                          fontFamily: 'var(--bg-mono)',
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 4,
                        }}
                      >
                        <Info size={11} />
                        {showXray ? 'Đóng Tầng Nhân' : 'Soi Tầng Nhân'}
                      </button>
                    </div>

                    <Link
                      to={`/templates/burger/menu/${dish.slug}`}
                      className={theme.dishTitleLink}
                    >
                      {dish.name}
                    </Link>

                    {showXray ? (
                      <div className={theme.xrayDrawerBox}>
                        <div style={{ fontWeight: 700, color: 'var(--bg-orange-bright)', marginBottom: 6 }}>
                          Cấu trúc lớp nhân &amp; Dinh dưỡng ({dish.kcal} Kcal · {dish.proteinGrams ?? 32}g Protein):
                        </div>
                        <ul style={{ margin: 0, paddingLeft: 16, lineHeight: 1.55 }}>
                          {dish.ingredients.map((ing) => (
                            <li key={ing}>{ing}</li>
                          ))}
                        </ul>
                      </div>
                    ) : (
                      <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.62, color: 'var(--bg-muted)' }}>
                        {dish.shortDesc}
                      </p>
                    )}

                    <div className={theme.cardFooterRow}>
                      <div>
                        <span className={theme.priceOrange}>{formatEur(dish.price)}</span>
                        <small style={{ display: 'block', fontSize: 11.5, color: 'var(--bg-muted)' }}>
                          Ép nóng ~{dish.prepMinutes} phút
                        </small>
                      </div>

                      <div style={{ display: 'flex', gap: 8 }}>
                        <Link
                          to={`/templates/burger/menu/${dish.slug}`}
                          className={theme.flameBtn}
                          style={{ height: 38, padding: '0 13px', fontSize: 12.5 }}
                        >
                          Tùy Chỉnh
                        </Link>
                        <button
                          type="button"
                          className={`${theme.flameBtn} ${theme.flameBtnOrange}`}
                          style={{ height: 38, padding: '0 15px', fontSize: 12.5 }}
                          onClick={() => handleQuickAdd(dish)}
                        >
                          {addedId === dish.id ? '✓ Đã Vào Khay' : '+ Khay Smash'}
                        </button>
                      </div>
                    </div>
                  </div>
                </BurgerInteractiveCard>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export const BurgerBookingSection: React.FC = () => {
  const booking = useTemplateBooking('burger');

  return (
    <section id="dat-booth-diner" className={theme.sectionCharcoal}>
      <div className={theme.container}>
        <span className={theme.orangeBadge}>DINER BOOTH RESERVATION // GIỮ BÀN CAM – ĐEN</span>
        <h2 className={theme.condensedHeading}>
          ĐẶT GHẾ QUẦY VỈ GANG 260°C, SOFA BOOTH DA CAM HOẶC KHU ARCADE PARTY
        </h2>

        <div className={theme.twoColDiner} style={{ marginTop: 28 }}>
          <div>
            {booking.zones.map((zone) => {
              const selected = booking.seatingZoneId === zone.id;
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => booking.selectZone(zone.id)}
                  className={`${theme.zoneBoothBtn} ${
                    selected ? theme.zoneBoothSelected : ''
                  }`}
                >
                  <img src={zone.image} alt={zone.name} className={theme.zoneThumb} />
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                      <strong style={{ fontFamily: 'var(--bg-display)', fontSize: 17 }}>
                        {zone.name}
                      </strong>
                      <span style={{ fontFamily: 'var(--bg-mono)', fontSize: 11.5, color: 'var(--bg-orange)' }}>
                        {zone.capacityLabel}
                      </span>
                    </div>
                    <p style={{ margin: '5px 0 0', fontSize: 13, color: 'var(--bg-muted)', lineHeight: 1.55 }}>
                      {zone.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className={theme.darkPanel}>
            {booking.confirmedBooking ? (
              <div>
                <span className={theme.orangeBadge}>
                  BOOTH CONFIRMED // {booking.confirmedBooking.bookingRef}
                </span>
                <h3 style={{ fontFamily: 'var(--bg-display)', fontSize: 26, margin: '0 0 10px' }}>
                  HẸN GẶP {booking.confirmedBooking.guestName} TẠI SMASH LAB!
                </h3>
                <p style={{ color: 'var(--bg-muted)', lineHeight: 1.7 }}>
                  Đã giữ chỗ cho <strong>{booking.confirmedBooking.guests} khách</strong> tại{' '}
                  <strong style={{ color: 'var(--bg-orange)' }}>
                    {booking.confirmedBooking.seatingZoneName}
                  </strong>{' '}
                  vào lúc <strong>{booking.confirmedBooking.timeSlot}</strong> ngày{' '}
                  <strong>{booking.confirmedBooking.date}</strong>.
                </p>
                <button
                  type="button"
                  className={`${theme.flameBtn} ${theme.flameBtnOrange}`}
                  onClick={booking.resetConfirmedBooking}
                >
                  Đặt Thêm Booth Khác
                </button>
              </div>
            ) : (
              <form
                onSubmit={booking.submitBooking}
                style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
              >
                <div className={theme.fieldTwoCol}>
                  <div>
                    <label className={theme.fieldLabel}>Tên người đặt *</label>
                    <input
                      className={theme.dinerInput}
                      placeholder="VD: Tuấn Kiệt"
                      value={booking.guestName}
                      onChange={(e) => booking.setGuestName(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={theme.fieldLabel}>Số điện thoại *</label>
                    <input
                      className={theme.dinerInput}
                      placeholder="0909454545"
                      value={booking.phone}
                      onChange={(e) => booking.setPhone(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={theme.fieldLabel}>Ngày ghé Diner *</label>
                    <input
                      type="date"
                      min={booking.today}
                      className={theme.dinerInput}
                      value={booking.date}
                      onChange={(e) => booking.setDate(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={theme.fieldLabel}>Khung giờ *</label>
                    <select
                      className={theme.dinerSelect}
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
                      min={booking.activeZone?.minGuests ?? 1}
                      max={booking.activeZone?.maxGuests ?? 12}
                      className={theme.dinerInput}
                      value={booking.guests}
                      onChange={(e) => booking.setGuests(Number(e.target.value))}
                    />
                  </div>
                  <div>
                    <label className={theme.fieldLabel}>Dịp tụ họp</label>
                    <select
                      className={theme.dinerSelect}
                      value={booking.occasion}
                      onChange={(e) => booking.setOccasion(e.target.value)}
                    >
                      <option>Hẹn hò Burger &amp; Milkshake</option>
                      <option>Tiệc sinh nhật khu Arcade</option>
                      <option>Ăn trưa đồng nghiệp nhanh gọn</option>
                      <option>Thử thách Triple Wagyu Smash</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className={theme.fieldLabel}>Ghi chú thêm cho bếp</label>
                  <textarea
                    className={theme.dinerTextarea}
                    placeholder="VD: Chuẩn bị ghế trẻ em, không rắc hành tây sống..."
                    value={booking.specialRequest}
                    onChange={(e) => booking.setSpecialRequest(e.target.value)}
                  />
                </div>

                {booking.bookingError && (
                  <div style={{ color: '#ff7a29', fontSize: 13 }}>{booking.bookingError}</div>
                )}

                <button
                  type="submit"
                  className={`${theme.flameBtn} ${theme.flameBtnOrange}`}
                  style={{ height: 46 }}
                >
                  XÁC NHẬN GIỮ BOOTH SMASH &amp; STACK
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export const BurgerPromotionsSection: React.FC = () => {
  const cart = useTemplateCart('burger');
  const navigate = useNavigate();
  const [copied, setCopied] = useState<string | null>(null);
  const [msg, setMsg] = useState('');

  return (
    <section className={theme.section}>
      <div className={theme.container}>
        <span className={theme.orangeBadge}>COMBO &amp; SMASH CLUB DEALS</span>
        <h2 className={theme.condensedHeading}>MÃ ƯU ĐÃI HỘP CAM – ĐEN &amp; ĐẶC QUYỀN HỘI VIÊN</h2>

        {msg && (
          <div
            style={{
              padding: 13,
              borderRadius: 10,
              border: '1px solid var(--bg-orange)',
              background: 'var(--bg-orange-soft)',
              marginBottom: 20,
            }}
          >
            {msg}
          </div>
        )}

        <div className={theme.threeColDiner} style={{ marginTop: 24 }}>
          {cart.vouchers.map((v) => (
            <BurgerHoverScale key={v.code}>
              <article className={theme.darkPanel} style={{ height: '100%', boxSizing: 'border-box' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span
                    style={{
                      background: 'var(--bg-orange)',
                      color: '#0d0d0f',
                      fontFamily: 'var(--bg-mono)',
                      fontSize: 12,
                      fontWeight: 800,
                      padding: '4px 10px',
                      borderRadius: 6,
                    }}
                  >
                    <Ticket size={12} style={{ verticalAlign: 'middle', marginRight: 5 }} />
                    {v.code}
                  </span>
                  <small style={{ color: 'var(--bg-muted)' }}>
                    Từ {formatEur(v.minOrderAmount)}
                  </small>
                </div>
                <h3 style={{ fontFamily: 'var(--bg-display)', fontSize: 21, margin: 0 }}>
                  {v.title}
                </h3>
                <p style={{ margin: 0, fontSize: 13.5, color: 'var(--bg-muted)', lineHeight: 1.6 }}>
                  {v.subtitle}
                </p>
                <div style={{ display: 'flex', gap: 8, marginTop: 'auto', paddingTop: 10 }}>
                  <button
                    type="button"
                    className={theme.flameBtn}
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
                    className={`${theme.flameBtn} ${theme.flameBtnOrange}`}
                    onClick={() => {
                      const ok = cart.applyVoucher(v.code);
                      if (ok) {
                        navigate('/templates/burger/cart');
                      } else {
                        setMsg(
                          `Chọn sản phẩm đạt tối thiểu ${formatEur(
                            v.minOrderAmount
                          )} trước khi kích hoạt mã ${v.code}.`
                        );
                      }
                    }}
                  >
                    Áp Mã
                  </button>
                </div>
              </article>
            </BurgerHoverScale>
          ))}
        </div>
      </div>
    </section>
  );
};

export const BurgerReviewsAndContactSection: React.FC<{
  mode?: 'both' | 'reviews' | 'contact';
}> = ({ mode = 'both' }) => {
  const { user } = useSharedAuth();
  const engagement = useTemplateEngagement('burger');

  const [revName, setRevName] = useState(user?.fullName ?? '');
  const [revRole, setRevRole] = useState('Fan Smash Burger Phố Đi Bộ');
  const [revRating, setRevRating] = useState(5);
  const [revText, setRevText] = useState('');

  const [cName, setCName] = useState(user?.fullName ?? '');
  const [cInfo, setCInfo] = useState(user?.email ?? '');
  const [cTopic, setCTopic] = useState('Đặt 30 Hộp Burger Cam – Đen cho tiệc văn phòng');
  const [cMsg, setCMsg] = useState('');

  return (
    <>
      {(mode === 'both' || mode === 'reviews') && (
        <section className={theme.section}>
          <div className={theme.container}>
            <span className={theme.orangeBadge}>
              SMASH FAN CLUB // ĐIỂM ĐÁNH GIÁ {engagement.averageRating} / 5.0 ★
            </span>
            <h2 className={theme.condensedHeading}>CỘNG ĐỒNG MÊ BURGER NÓI GÌ VỀ VỈ GANG 260°C</h2>

            <div className={theme.twoColDiner} style={{ marginTop: 24 }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {engagement.reviews.map((rv) => (
                  <blockquote key={rv.id} className={theme.darkPanel} style={{ margin: 0 }}>
                    <div style={{ color: '#ff5e00' }}>
                      {Array.from({ length: rv.rating }).map((_, idx) => (
                        <Star key={idx} size={14} fill="#ff5e00" style={{ marginRight: 3 }} />
                      ))}
                    </div>
                    <p style={{ margin: 0, fontSize: 15.5, lineHeight: 1.6 }}>“{rv.comment}”</p>
                    <footer style={{ fontSize: 12.5, color: 'var(--bg-muted)' }}>
                      <strong style={{ color: 'var(--bg-orange-bright)' }}>{rv.authorName}</strong>{' '}
                      · {rv.occasionOrRole} ({rv.createdAt})
                    </footer>
                  </blockquote>
                ))}
              </div>

              <div className={theme.darkPanel}>
                <h3 style={{ fontFamily: 'var(--bg-display)', fontSize: 22, margin: 0 }}>
                  GỬI REVIEW TRẢI NGHIỆM BURGER CỦA BẠN
                </h3>
                <input
                  className={theme.dinerInput}
                  placeholder="Tên của bạn *"
                  value={revName}
                  onChange={(e) => setRevName(e.target.value)}
                />
                <div className={theme.fieldTwoCol}>
                  <input
                    className={theme.dinerInput}
                    placeholder="Món bạn thích nhất"
                    value={revRole}
                    onChange={(e) => setRevRole(e.target.value)}
                  />
                  <select
                    className={theme.dinerSelect}
                    value={revRating}
                    onChange={(e) => setRevRating(Number(e.target.value))}
                  >
                    {[5, 4, 3, 2, 1].map((n) => (
                      <option key={n} value={n}>
                        {n} Sao Giòn Rụm
                      </option>
                    ))}
                  </select>
                </div>
                <textarea
                  className={theme.dinerTextarea}
                  placeholder="Cảm nhận về độ giòn rìa bò Smash, vỏ bánh Brioche và Milkshake..."
                  value={revText}
                  onChange={(e) => setRevText(e.target.value)}
                />
                {engagement.reviewError && (
                  <div style={{ color: '#ff7a29', fontSize: 13 }}>{engagement.reviewError}</div>
                )}
                <button
                  type="button"
                  className={`${theme.flameBtn} ${theme.flameBtnOrange}`}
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
                  Đăng Đánh Giá Lên Bảng Diner
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {(mode === 'both' || mode === 'contact') && (
        <section className={theme.section} style={{ borderBottom: 'none' }}>
          <div className={theme.container}>
            <div className={theme.twoColDiner}>
              <div>
                <span className={theme.orangeBadge}>FLAGSHIP DINER STATION // NGUYỄN HUỆ</span>
                <h2 className={theme.condensedHeading}>TRẠM BURGER ĐÈN CAM GIỮA TRUNG TÂM QUẬN 1</h2>
                <p className={theme.smokeLead} style={{ marginBottom: 22 }}>
                  Ghé trực tiếp phố đi bộ Nguyễn Huệ để thưởng thức Burger vừa rời vỉ gang trong 15
                  giây, hoặc đặt gói Catering Burger Box cho sự kiện công ty.
                </p>
                <div className={theme.darkPanel}>
                  <div>
                    <MapPin size={15} color="#ff5e00" style={{ verticalAlign: 'middle', marginRight: 8 }} />
                    45 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh
                  </div>
                  <div>
                    <Phone size={15} color="#ff5e00" style={{ verticalAlign: 'middle', marginRight: 8 }} />
                    Hotline Diner: 028 3829 4545
                  </div>
                  <div>
                    <Clock size={15} color="#ff5e00" style={{ verticalAlign: 'middle', marginRight: 8 }} />
                    Mở cửa hàng ngày · 10:30 – 23:30
                  </div>
                </div>
              </div>

              <div className={theme.darkPanel}>
                <h3 style={{ fontFamily: 'var(--bg-display)', fontSize: 22, margin: 0 }}>
                  LIÊN HỆ ĐẶT TIỆC BURGER BOX SỐ LƯỢNG LỚN
                </h3>
                {engagement.lastSubmittedContact ? (
                  <div>
                    <p style={{ color: 'var(--bg-ivory)', lineHeight: 1.7 }}>
                      Đã nhận yêu cầu mã{' '}
                      <strong style={{ color: 'var(--bg-orange)' }}>
                        {engagement.lastSubmittedContact.inquiryId}
                      </strong>
                      . Quản lý Diner sẽ phản hồi tới{' '}
                      <strong>{engagement.lastSubmittedContact.emailOrPhone}</strong>.
                    </p>
                    <button
                      type="button"
                      className={theme.flameBtn}
                      onClick={engagement.resetContactSuccess}
                    >
                      Gửi Yêu Cầu Khác
                    </button>
                  </div>
                ) : (
                  <>
                    <input
                      className={theme.dinerInput}
                      placeholder="Họ và tên người liên hệ *"
                      value={cName}
                      onChange={(e) => setCName(e.target.value)}
                    />
                    <input
                      className={theme.dinerInput}
                      placeholder="Email hoặc Số điện thoại *"
                      value={cInfo}
                      onChange={(e) => setCInfo(e.target.value)}
                    />
                    <select
                      className={theme.dinerSelect}
                      value={cTopic}
                      onChange={(e) => setCTopic(e.target.value)}
                    >
                      <option>Đặt 30 Hộp Burger Cam – Đen cho tiệc văn phòng</option>
                      <option>Bao khu Bàn Dài Arcade tổ chức sinh nhật</option>
                      <option>Hợp tác sự kiện Food Truck lưu động</option>
                    </select>
                    <textarea
                      className={theme.dinerTextarea}
                      placeholder="Số lượng phần, thời gian giao và yêu cầu riêng (tối thiểu 10 ký tự) *"
                      value={cMsg}
                      onChange={(e) => setCMsg(e.target.value)}
                    />
                    {engagement.contactError && (
                      <div style={{ color: '#ff7a29', fontSize: 13 }}>
                        {engagement.contactError}
                      </div>
                    )}
                    <button
                      type="button"
                      className={`${theme.flameBtn} ${theme.flameBtnOrange}`}
                      onClick={() =>
                        engagement.sendContact({
                          name: cName,
                          emailOrPhone: cInfo,
                          topic: cTopic,
                          message: cMsg,
                        })
                      }
                    >
                      <Send size={14} /> GỬI TỚI TRẠM SMASH &amp; STACK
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
   1. FLAGSHIP HOMEPAGE (/templates/burger)
   ============================================================================ */
export const BurgerHomeView: React.FC = () => {
  useDocumentTheme('Smash & Stack — Modern Burger Lab (Cam & Đen)', '#0d0d0f');

  return (
    <div>
      {/* 1. MONUMENTAL 3D PRODUCT PARALLAX BURGER HERO */}
      <section className={theme.burgerHeroArena}>
        <div className={`${theme.container} ${theme.heroArenaGrid}`}>
          <div>
            <span className={theme.orangeBadge}>
              <Zap size={13} /> 260°C CAST-IRON SMASH CRAFT // ORANGE &amp; BLACK EDITION
            </span>

            <h1 className={theme.heroGiantTitle}>
              SIÊU PHẨM{' '}
              <span className={theme.heroOrangeHighlight}>TRIPLE WAGYU SMASH</span> ÉP CHÁY CẠNH &amp;
              PHÔ MAI CHEDDAR CAM CHẢY TRÀN
            </h1>

            <p className={theme.smokeLead} style={{ marginBottom: 28 }}>
              Từng viên bò Wagyu Úc xay tươi được ép dẹt trên mặt gang đen 260°C tạo lớp viền giòn
              rụm Maillard độc bản, khóa chặt độ mọng nước bên trong vỏ bánh Brioche nướng bơ vàng óng.
            </p>

            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <button
                type="button"
                className={`${theme.flameBtn} ${theme.flameBtnOrange}`}
                style={{ height: 48, padding: '0 24px', fontSize: 14.5 }}
                onClick={() => scrollToSection('menu-burger-noi-bat')}
              >
                XEM MENU SẢN PHẨM NỔI BẬT <ArrowRight size={16} />
              </button>
              <button
                type="button"
                className={theme.flameBtn}
                style={{ height: 48, padding: '0 22px', fontSize: 14.5 }}
                onClick={() => scrollToSection('ban-rap-burger')}
              >
                TỰ RÁP TẦNG BURGER RIÊNG
              </button>
            </div>

            <div className={theme.heroSpecCounters}>
              <div>
                <span className={theme.specNumber}>260°C</span>
                <span className={theme.specCaption}>Nhiệt độ vỉ gang ép cháy rìa thịt</span>
              </div>
              <div>
                <span className={theme.specNumber}>100%</span>
                <span className={theme.specCaption}>Bò Wagyu Úc tươi xay trong ngày</span>
              </div>
              <div>
                <span className={theme.specNumber}>9 Phút</span>
                <span className={theme.specCaption}>Ra lò nóng hổi từ lúc chốt phiếu</span>
              </div>
            </div>
          </div>

          {/* Monumental Multi-Layer Product Parallax Burger Showcase */}
          <BurgerProductParallax
            src={IMG.street.burger}
            alt="Triple Inferno Wagyu Smash Burger cỡ lớn"
            satellites={[
              'BRIOCHE KHOAI TÂY NƯỚNG BƠ',
              '3X BÒ WAGYU SMASH 260°C',
              '3X PHÔ MAI CHEDDAR CAM',
              'SỐT KHÓI INFERNO AIOLI',
            ]}
          />
        </div>
      </section>

      {/* 2. FEATURED PRODUCT MENU (Interactive 3D Spotlight Cards + Hover Scaling) */}
      <BurgerMenuSection />

      {/* 3. INTERACTIVE BURGER STACK BUILDER */}
      <BurgerStackBuilderSection />

      {/* 4. COMBO BOXES & COUPONS */}
      <BurgerPromotionsSection />

      {/* 5. MODERN DINER BOOTH RESERVATION */}
      <BurgerBookingSection />

      {/* 6 & 7. FAN REVIEWS & DOWNTOWN CONTACT */}
      <BurgerReviewsAndContactSection mode="both" />
    </div>
  );
};

/* ============================================================================
   2. DEDICATED PRODUCT DETAIL VIEW (/templates/burger/menu/:dishSlug)
   ============================================================================ */
export const BurgerDishDetailView: React.FC = () => {
  const { dishSlug } = useParams<{ dishSlug: string }>();
  const navigate = useNavigate();
  const menu = useTemplateMenu('burger');
  const cart = useTemplateCart('burger');

  const dish = dishSlug ? menu.findDishBySlug(dishSlug) : undefined;
  useDocumentTheme(
    dish ? `${dish.name} — Smash & Stack` : 'Menu Burger — Smash & Stack',
    '#0d0d0f'
  );

  const [choiceId, setChoiceId] = useState<string>(
    dish?.optionGroups[0]?.choices[0]?.id ?? ''
  );
  const [withShake, setWithShake] = useState(false);
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState('');
  const [added, setAdded] = useState(false);

  if (!dish) {
    return (
      <div className={theme.container} style={{ padding: '72px 26px' }}>
        <div className={theme.darkPanel} style={{ textAlign: 'center', padding: 48 }}>
          <h1 className={theme.condensedHeading}>KHÔNG TÌM THẤY SẢN PHẨM BURGER NÀY</h1>
          <div>
            <Link
              to="/templates/burger/menu"
              className={`${theme.flameBtn} ${theme.flameBtnOrange}`}
            >
              <ArrowLeft size={15} /> Quay Lại Menu Sản Phẩm
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const group = dish.optionGroups[0];
  const picked = group?.choices.find((c) => c.id === choiceId) ?? group?.choices[0];
  const choiceExtra = picked?.extraPrice ?? 0;
  const drinkExtra = withShake && dish.drinkPairing ? dish.drinkPairing.extraPrice : 0;
  const unitPrice = dish.price + choiceExtra + drinkExtra;

  const handleAddConfigured = () => {
    const parts: string[] = [];
    if (picked) parts.push(picked.label);
    if (withShake && dish.drinkPairing) parts.push(`Kèm ${dish.drinkPairing.name}`);

    const ok = cart.addConfiguredItem({
      dishId: dish.id,
      slug: dish.slug,
      name: dish.name,
      image: dish.images[0],
      basePrice: dish.price,
      optionsExtra: choiceExtra + drinkExtra,
      selectedOptionsLabel: parts.join(' · ') || 'Chuẩn Crispy Lace-Edge 260°C',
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
          className={theme.flameBtn}
          onClick={() => navigate('/templates/burger/menu')}
        >
          <ArrowLeft size={14} /> Menu Sản Phẩm Smash &amp; Stack
        </button>
      </div>

      <div className={theme.detailGrid}>
        <div>
          <div
            style={{
              borderRadius: 20,
              overflow: 'hidden',
              border: '2px solid var(--bg-border-orange)',
              background: '#16171c',
            }}
          >
            <DishZoomLens src={dish.images[0]} alt={dish.name} zoom={1.9} />
          </div>

          <div className={theme.darkPanel} style={{ marginTop: 20 }}>
            <span className={theme.fieldLabel}>CẤU TRÚC KỸ THUẬT PHÒNG LAB</span>
            <p style={{ margin: 0, color: 'var(--bg-muted)', lineHeight: 1.68 }}>
              {dish.storyDesc || dish.shortDesc}
            </p>
            <div className={theme.fieldTwoCol} style={{ marginTop: 8, fontSize: 13.5 }}>
              <div>
                <strong style={{ color: 'var(--bg-orange-bright)' }}>Lớp nguyên liệu:</strong>
                <ul style={{ paddingLeft: 18, color: 'var(--bg-muted)', margin: '6px 0 0' }}>
                  {dish.ingredients.map((ing) => (
                    <li key={ing}>{ing}</li>
                  ))}
                </ul>
              </div>
              <div>
                <strong style={{ color: 'var(--bg-orange-bright)' }}>Cảnh báo dị ứng:</strong>
                <ul style={{ paddingLeft: 18, color: 'var(--bg-muted)', margin: '6px 0 0' }}>
                  {dish.allergens.map((al) => (
                    <li key={al}>{al}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className={theme.darkPanel}>
          <span style={{ fontFamily: 'var(--bg-mono)', fontSize: 12, color: 'var(--bg-orange)' }}>
            {dish.subtitle}
          </span>
          <h1 style={{ fontFamily: 'var(--bg-display)', fontSize: 34, margin: 0, lineHeight: 1.15 }}>
            {dish.name}
          </h1>
          <p style={{ margin: 0, color: 'var(--bg-muted)', lineHeight: 1.65 }}>{dish.shortDesc}</p>

          <div style={{ display: 'flex', gap: 18, fontFamily: 'var(--bg-mono)', fontSize: 12.5, color: 'var(--bg-orange-bright)' }}>
            <span>⏱️ {dish.prepMinutes} PHÚT</span>
            {dish.kcal && <span>🔥 {dish.kcal} KCAL</span>}
            {dish.proteinGrams && <span>💪 {dish.proteinGrams}G PROTEIN</span>}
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
                          ? '1.5px solid var(--bg-orange)'
                          : '1px solid var(--bg-border)',
                        background: isPicked ? 'rgba(255, 94, 0, 0.14)' : 'var(--bg-black)',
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
                        <strong style={{ color: 'var(--bg-orange)' }}>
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
                border: '1px dashed var(--bg-border-orange)',
                background: 'rgba(255, 94, 0, 0.08)',
                cursor: 'pointer',
              }}
            >
              <input
                type="checkbox"
                checked={withShake}
                onChange={(e) => setWithShake(e.target.checked)}
                style={{ marginRight: 8 }}
              />
              <strong style={{ color: 'var(--bg-orange-bright)' }}>
                Combo kèm thức uống: {dish.drinkPairing.name} (+
                {formatEur(dish.drinkPairing.extraPrice)})
              </strong>
              <div style={{ fontSize: 12.5, color: 'var(--bg-muted)', marginTop: 4 }}>
                {dish.drinkPairing.note}
              </div>
            </label>
          )}

          <div>
            <label className={theme.fieldLabel}>Ghi chú cho bếp vỉ gang</label>
            <input
              className={theme.dinerInput}
              placeholder="VD: Không dưa chuột muối, cắt đôi chiếc Burger..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </div>

          {cart.cartError && (
            <div style={{ color: '#ff7a29', fontSize: 13 }}>{cart.cartError}</div>
          )}

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingTop: 12,
              borderTop: '1px solid var(--bg-border)',
            }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
              <button
                type="button"
                className={theme.flameBtn}
                onClick={() => setQty((q) => Math.max(1, q - 1))}
              >
                −
              </button>
              <strong style={{ fontFamily: 'var(--bg-mono)', fontSize: 18 }}>{qty}</strong>
              <button
                type="button"
                className={theme.flameBtn}
                onClick={() => setQty((q) => q + 1)}
              >
                +
              </button>
            </div>
            <strong className={theme.priceOrange} style={{ fontSize: 30 }}>
              {formatEur(unitPrice * qty)}
            </strong>
          </div>

          <div className={theme.fieldTwoCol}>
            <button
              type="button"
              className={`${theme.flameBtn} ${theme.flameBtnOrange}`}
              onClick={handleAddConfigured}
            >
              {added ? '✓ Đã Vào Khay Smash' : '+ Thêm Vào Khay Smash'}
            </button>
            <button
              type="button"
              className={theme.flameBtn}
              onClick={() => {
                handleAddConfigured();
                navigate('/templates/burger/cart');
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
   3. SMASH TRAY & CHECKOUT (/templates/burger/cart & /checkout)
   ============================================================================ */
export const BurgerCartCheckoutView: React.FC = () => {
  useDocumentTheme('Khay Smash & Thanh Toán — Smash & Stack Diner', '#0d0d0f');
  const { user } = useSharedAuth();
  const cart = useTemplateCart('burger');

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
        <span className={theme.orangeBadge}>CAST-IRON ORDER CHECKOUT</span>
        <h1 className={theme.condensedHeading}>KHAY SMASH ĐÃ CHỌN &amp; XÁC NHẬN ĐẶT MÓN</h1>

        {cart.lastCreatedOrder ? (
          <div className={theme.darkPanel} style={{ maxWidth: 660, borderColor: 'var(--bg-orange)' }}>
            <span className={theme.orangeBadge}>
              ORDER CONFIRMED // {cart.lastCreatedOrder.orderId}
            </span>
            <h2 style={{ fontFamily: 'var(--bg-display)', fontSize: 30, margin: 0 }}>
              VỈ GANG ĐÃ NHẬN PHIẾU CỦA {cart.lastCreatedOrder.customerName}!
            </h2>
            <p style={{ color: 'var(--bg-muted)', lineHeight: 1.7, margin: 0 }}>
              Hình thức nhận món: <strong>{cart.lastCreatedOrder.addressOrPickupInfo}</strong> ·
              Tổng thanh toán:{' '}
              <strong style={{ color: 'var(--bg-orange)' }}>
                {formatEur(cart.lastCreatedOrder.totalAmount)}
              </strong>
              .
            </p>
            <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
              <Link
                to="/templates/burger/menu"
                className={`${theme.flameBtn} ${theme.flameBtnOrange}`}
              >
                Tiếp Tục Xem Menu Sản Phẩm
              </Link>
              <Link to="/templates/burger/account" className={theme.flameBtn}>
                Xem Lịch Sử Hội Viên SSO
              </Link>
            </div>
          </div>
        ) : cart.items.length === 0 ? (
          <div className={theme.darkPanel} style={{ textAlign: 'center', padding: 48 }}>
            <p style={{ color: 'var(--bg-muted)', marginBottom: 16 }}>
              Khay Smash của bạn hiện chưa có chiếc Burger nào.
            </p>
            <div>
              <Link
                to="/templates/burger/menu"
                className={`${theme.flameBtn} ${theme.flameBtnOrange}`}
              >
                Khám Phá Menu Burger Nổi Bật
              </Link>
            </div>
          </div>
        ) : (
          <div className={theme.twoColDiner}>
            <div className={theme.darkPanel}>
              <h2 style={{ fontFamily: 'var(--bg-display)', fontSize: 23, margin: 0 }}>
                SẢN PHẨM TRONG KHAY ({cart.totalCount})
              </h2>
              {cart.items.map((item) => (
                <div
                  key={item.lineKey}
                  style={{
                    padding: '12px 0',
                    borderBottom: '1px solid var(--bg-border)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: 12,
                  }}
                >
                  <div>
                    <strong style={{ fontSize: 16.5, display: 'block' }}>{item.name}</strong>
                    <span style={{ fontSize: 12.5, color: 'var(--bg-muted)' }}>
                      {item.selectedOptionsLabel}
                    </span>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <strong className={theme.priceOrange} style={{ fontSize: 20 }}>
                      {formatEur((item.basePrice + item.optionsExtra) * item.quantity)}
                    </strong>
                    <div style={{ display: 'inline-flex', gap: 6, marginTop: 6 }}>
                      <button
                        type="button"
                        className={theme.flameBtn}
                        style={{ height: 28, padding: '0 9px' }}
                        onClick={() => cart.changeQty(item.lineKey, -1)}
                      >
                        −
                      </button>
                      <span style={{ fontFamily: 'var(--bg-mono)', padding: '3px 4px' }}>
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        className={theme.flameBtn}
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
                  className={theme.dinerInput}
                  placeholder="Mã ưu đãi (VD: SMASH15, WELCOME2EUR)"
                  value={cart.voucherCodeInput}
                  onChange={(e) => cart.setVoucherCodeInput(e.target.value)}
                />
                <button
                  type="button"
                  className={theme.flameBtn}
                  onClick={() => cart.applyVoucher()}
                >
                  Áp Mã
                </button>
              </div>
              {cart.appliedVoucher && (
                <div style={{ fontSize: 13.5, color: '#4ade80', fontWeight: 600 }}>
                  ✓ Đã kích hoạt {cart.appliedVoucher.code} (−{formatEur(cart.discountAmount)})
                </div>
              )}
            </div>

            <div className={theme.darkPanel}>
              <h2 style={{ fontFamily: 'var(--bg-display)', fontSize: 23, margin: 0 }}>
                HÌNH THỨC NHẬN BURGER NÓNG
              </h2>

              <select
                className={theme.dinerSelect}
                value={fulfillment}
                onChange={(e) => setFulfillment(e.target.value as FulfillmentType)}
              >
                <option value="dine_in_table">
                  Dùng nóng ngay tại Booth Diner Smash &amp; Stack (0,00 € phí hộp)
                </option>
                <option value="delivery">
                  Giao Hộp Cứng Giữ Nhiệt Cam – Đen tận nơi
                </option>
                <option value="pickup">
                  Nhận nhanh tại Quầy Express Phố Đi Bộ Nguyễn Huệ
                </option>
              </select>

              <div className={theme.fieldTwoCol}>
                <input
                  className={theme.dinerInput}
                  placeholder="Họ và tên *"
                  value={cName}
                  onChange={(e) => setCName(e.target.value)}
                />
                <input
                  className={theme.dinerInput}
                  placeholder="Số điện thoại *"
                  value={cPhone}
                  onChange={(e) => setCPhone(e.target.value)}
                />
              </div>

              <input
                className={theme.dinerInput}
                placeholder="Email nhận hóa đơn (Tùy chọn)"
                value={cEmail}
                onChange={(e) => setCEmail(e.target.value)}
              />

              {fulfillment === 'delivery' && (
                <input
                  className={theme.dinerInput}
                  placeholder="Địa chỉ nhận hộp Burger nóng *"
                  value={cAddress}
                  onChange={(e) => setCAddress(e.target.value)}
                />
              )}

              {fulfillment === 'dine_in_table' && (
                <input
                  className={theme.dinerInput}
                  placeholder="Mã đặt Booth trước (nếu có)"
                  value={cBookingRef}
                  onChange={(e) => setCBookingRef(e.target.value)}
                />
              )}

              <input
                className={theme.dinerInput}
                placeholder="Ghi chú thêm sốt chấm, găng tay đen ăn Burger..."
                value={cNote}
                onChange={(e) => setCNote(e.target.value)}
              />

              <div
                style={{
                  borderTop: '1px solid var(--bg-border)',
                  paddingTop: 12,
                  fontSize: 14,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Tạm tính:</span>
                  <span>{formatEur(pricing.subtotal)}</span>
                </div>
                {cart.discountAmount > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#4ade80' }}>
                    <span>Ưu đãi Smash Deal:</span>
                    <span>−{formatEur(cart.discountAmount)}</span>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Hộp giữ nhiệt Cam – Đen:</span>
                  <span>{formatEur(pricing.packagingFee)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Phí giao nóng:</span>
                  <span>{formatEur(pricing.deliveryFee)}</span>
                </div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontFamily: 'var(--bg-display)',
                    fontSize: 22,
                    marginTop: 6,
                  }}
                >
                  <span>TỔNG CỘNG:</span>
                  <span style={{ color: 'var(--bg-orange)' }}>{formatEur(pricing.totalAmount)}</span>
                </div>
              </div>

              {cart.cartError && (
                <div style={{ color: '#ff7a29', fontSize: 13 }}>{cart.cartError}</div>
              )}

              <button
                type="button"
                className={`${theme.flameBtn} ${theme.flameBtnOrange}`}
                style={{ height: 48 }}
                onClick={() =>
                  cart.placeOrder({
                    customerName: cName,
                    phone: cPhone,
                    email: cEmail,
                    fulfillmentType: fulfillment,
                    address: cAddress,
                    bookingRef: cBookingRef,
                    paymentMethod: 'Tiền mặt / Quẹt thẻ POS khi nhận Burger',
                    note: cNote,
                  })
                }
              >
                CHỐT ĐƠN ĐẨY VÀO VỈ GANG ({formatEur(pricing.totalAmount)})
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

/* ============================================================================
   4. SHARED SSO SMASH CLUB ACCOUNT (/templates/burger/account)
   ============================================================================ */
export const BurgerAccountView: React.FC = () => {
  useDocumentTheme('Hội Viên Smash Club SSO — Smash & Stack', '#0d0d0f');
  const auth = useSharedAuth();
  const cart = useTemplateCart('burger');
  const booking = useTemplateBooking('burger');

  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');

  return (
    <section className={theme.section}>
      <div className={theme.container}>
        <span className={theme.orangeBadge}>SMASH CLUB PASS // SHARED SSO 14 NHÀ HÀNG</span>
        <h1 className={theme.condensedHeading}>
          {auth.user ? `XIN CHÀO ${auth.user.fullName}!` : 'ĐĂNG NHẬP HỘI VIÊN SMASH & STACK'}
        </h1>

        {!auth.user ? (
          <div className={theme.darkPanel} style={{ maxWidth: 520 }}>
            <div style={{ display: 'flex', gap: 10 }}>
              <button
                type="button"
                className={`${theme.flameBtn} ${mode === 'login' ? theme.flameBtnOrange : ''}`}
                onClick={() => {
                  setMode('login');
                  setErr('');
                }}
              >
                Đăng Nhập SSO
              </button>
              <button
                type="button"
                className={`${theme.flameBtn} ${mode === 'register' ? theme.flameBtnOrange : ''}`}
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
                  className={theme.dinerInput}
                  placeholder="Họ và tên *"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
                <input
                  className={theme.dinerInput}
                  placeholder="Số điện thoại *"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </>
            )}

            <input
              type="email"
              className={theme.dinerInput}
              placeholder="Địa chỉ Email *"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              className={theme.dinerInput}
              placeholder="Mật khẩu (tối thiểu 6 ký tự) *"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {err && <div style={{ color: '#ff7a29', fontSize: 13 }}>{err}</div>}
            <button
              type="button"
              className={`${theme.flameBtn} ${theme.flameBtnOrange}`}
              onClick={() => {
                const res =
                  mode === 'login'
                    ? auth.login(email, password)
                    : auth.register({ fullName, email, phone, password });
                if (!res.ok) setErr(res.error ?? 'Không thể xác thực.');
              }}
            >
              {mode === 'login' ? 'ĐĂNG NHẬP TOÀN HỆ THỐNG' : 'TẠO THẺ SMASH CLUB SSO'}
            </button>
          </div>
        ) : (
          <div className={theme.twoColDiner}>
            <div className={theme.darkPanel}>
              <span className={theme.orangeBadge} style={{ marginBottom: 0 }}>
                {auth.user.memberTier}
              </span>
              <h2 style={{ fontFamily: 'var(--bg-display)', fontSize: 26, margin: 0 }}>
                {auth.user.fullName}
              </h2>
              <p style={{ margin: 0, color: 'var(--bg-muted)' }}>
                {auth.user.email} · {auth.user.phone}
              </p>
              <p style={{ margin: 0, fontSize: 13.5, color: '#e4e4e7' }}>
                Phiên đăng nhập SSO dùng chung cho toàn bộ 14 nhà hàng — mở khóa mã ưu đãi hội viên{' '}
                <strong style={{ color: 'var(--bg-orange)' }}>STACKVIP</strong> giảm 4,00 €!
              </p>
              <div>
                <button type="button" className={theme.flameBtn} onClick={auth.logout}>
                  Đăng Xuất Phiên SSO
                </button>
              </div>
            </div>

            <div className={theme.darkPanel}>
              <h3 style={{ fontFamily: 'var(--bg-display)', fontSize: 21, margin: 0 }}>
                BOOTH ĐÃ GIỮ ({booking.userBookings.length}) &amp; ĐƠN BURGER ({cart.userOrders.length})
              </h3>
              {booking.userBookings.map((bk) => (
                <div
                  key={bk.bookingRef}
                  style={{
                    borderTop: '1px solid var(--bg-border)',
                    paddingTop: 10,
                    fontSize: 13.5,
                  }}
                >
                  <strong style={{ color: 'var(--bg-orange)' }}>{bk.bookingRef}</strong> · {bk.date}{' '}
                  lúc {bk.timeSlot} ({bk.guests} khách — {bk.seatingZoneName})
                </div>
              ))}
              {cart.userOrders.map((ord) => (
                <div
                  key={ord.orderId}
                  style={{
                    borderTop: '1px solid var(--bg-border)',
                    paddingTop: 10,
                    fontSize: 13.5,
                  }}
                >
                  <strong style={{ color: 'var(--bg-orange)' }}>{ord.orderId}</strong> ·{' '}
                  {formatEur(ord.totalAmount)} ({ord.addressOrPickupInfo})
                </div>
              ))}
              {booking.userBookings.length === 0 && cart.userOrders.length === 0 && (
                <p style={{ margin: 0, fontSize: 13.5, color: 'var(--bg-muted)' }}>
                  Chưa có lịch đặt Booth hoặc đơn Burger nào tại Smash &amp; Stack cho tài khoản này.
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
