import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  Anchor,
  ArrowLeft,
  ArrowRight,
  Clock,
  Compass,
  Copy,
  Flame,
  Leaf,
  MapPin,
  Phone,
  Scale,
  Search,
  Send,
  Star,
  Ticket,
  Waves,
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
import { resolveDefaultDishOptions } from '../../../shared/services';
import { BOAT_CATCH_LOG } from '../data/seafoodCatalog';
import theme from '../design/SeafoodTheme.module.css';
import {
  OceanFloatingElement,
  OceanFluidReveal,
  OceanWaveBackdrop,
} from '../motion/SeafoodMotion';

const WEIGHT_CHOICES_KG = [0.5, 1.0, 1.5, 2.0] as const;

/* ============================================================================
   REUSABLE SEAFOOD OCEAN SECTIONS
   ============================================================================ */

export const SeafoodMenuSection: React.FC<{ standalone?: boolean }> = ({
  standalone = false,
}) => {
  useDocumentTheme(
    standalone
      ? 'Bể Hải Sản Đang Bơi & Raw Oyster Bar — Hải Trình Đại Dương'
      : 'Hải Trình Đại Dương — Seafood Ocean & Live Raw Bar',
    '#f2f9fc'
  );
  const menu = useTemplateMenu('seafood');
  const cart = useTemplateCart('seafood');

  const [weightMap, setWeightMap] = useState<Record<string, number>>({});
  const [rawViewMap, setRawViewMap] = useState<Record<string, boolean>>({});
  const [addedId, setAddedId] = useState<string | null>(null);

  const handleAddSeafood = (dish: (typeof menu.dishes)[number]) => {
    const isPerKg = Boolean(dish.unitLabel);
    const kg = isPerKg ? (weightMap[dish.id] ?? 1.0) : undefined;
    const defaults = resolveDefaultDishOptions(dish);

    const ok = cart.addConfiguredItem({
      dishId: dish.id,
      slug: dish.slug,
      name: dish.name,
      image: dish.images[0],
      basePrice: dish.price,
      optionsExtra: defaults.optionsExtra,
      weightKg: kg,
      selectedOptionsLabel: defaults.selectedOptionsLabel,
      kitchenNote: '',
      quantity: 1,
    });
    if (ok) {
      setAddedId(dish.id);
      window.setTimeout(() => setAddedId((p) => (p === dish.id ? null : p)), 1300);
    }
  };

  return (
    <section id="be-hai-san-song" className={theme.sectionWhite}>
      <div className={theme.container}>
        <OceanFluidReveal>
          <span className={theme.oceanEyebrow}>
            <Waves size={14} /> LIVE OCEAN MARKET &amp; CHILLED RAW BAR
          </span>
          <h2 className={theme.maritimeHeading}>
            {standalone
              ? 'Thực Đơn Bể Hải Sản Đang Bơi, Hàu Pháp Đá Tuyết & Lửa Than Bến Cảng'
              : 'Tuyển Chọn Hải Sản Đánh Bắt Trong Ngày — Minh Bạch Cân Nặng & Cách Chế Biến'}
          </h2>
          <p className={theme.coastalLead}>
            Với các món tại bể kính, quý khách có thể gạt xem ảnh <strong>Tươi Sống ↔ Thành Phẩm</strong>{' '}
            và chọn trực tiếp trọng lượng <strong>0.5 kg – 2.0 kg</strong> để ước tính giá chính xác ngay trên thẻ.
          </p>
        </OceanFluidReveal>

        <div className={theme.menuToolbar}>
          <div className={theme.harborCatTabs} role="tablist" aria-label="Danh mục hải sản">
            <button
              type="button"
              className={`${theme.harborCatBtn} ${
                menu.category === 'all' ? theme.harborCatBtnActive : ''
              }`}
              onClick={() => menu.setCategory('all')}
            >
              Toàn Bộ Bến Cảng
            </button>
            {menu.categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`${theme.harborCatBtn} ${
                  menu.category === cat.id ? theme.harborCatBtnActive : ''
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
                color="#4b667c"
                style={{ position: 'absolute', left: 12, top: 13 }}
              />
              <input
                type="search"
                className={theme.oceanInput}
                style={{ paddingLeft: 34 }}
                placeholder="Tìm tôm hùm, hàu Pháp, cá mú..."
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
                fontWeight: 700,
                color: 'var(--sf-teal)',
                cursor: 'pointer',
              }}
            >
              <input
                type="checkbox"
                checked={menu.onlyVegetarian}
                onChange={(e) => menu.setOnlyVegetarian(e.target.checked)}
              />
              <Leaf size={14} />
              <span>Thanh Mát Thuần Chay</span>
            </label>
          </div>
        </div>

        {cart.cartError && (
          <div
            style={{
              padding: 13,
              borderRadius: 12,
              border: '1px solid #e85d3f',
              background: 'rgba(232, 93, 63, 0.09)',
              color: '#b91c1c',
              marginBottom: 20,
              fontSize: 14,
            }}
          >
            {cart.cartError}
          </div>
        )}

        {menu.dishes.length === 0 ? (
          <div className={theme.pearlPanel} style={{ textAlign: 'center', padding: 44 }}>
            <p style={{ color: 'var(--sf-muted)', margin: '0 0 14px' }}>
              Chưa tìm thấy hải sản phù hợp với tiêu chí lọc hiện tại.
            </p>
            <div>
              <button
                type="button"
                className={`${theme.oceanBtn} ${theme.oceanBtnPrimary}`}
                onClick={menu.resetFilters}
              >
                Xem Toàn Bộ Hải Sản Bến Cảng
              </button>
            </div>
          </div>
        ) : (
          <div className={theme.seafoodMarketGrid}>
            {menu.dishes.map((dish, idx) => {
              const isPerKg = Boolean(dish.unitLabel);
              const selectedKg = weightMap[dish.id] ?? 1.0;
              const showingRaw = Boolean(rawViewMap[dish.id]) && dish.images.length > 1;
              const displayImage = showingRaw ? dish.images[1] : dish.images[0];
              const displayPrice = isPerKg ? dish.price * selectedKg : dish.price;

              return (
                <OceanFluidReveal key={dish.id} delayMs={(idx % 2) * 80}>
                  <article className={theme.seafoodTankCard}>
                    <div className={theme.tankImageBox}>
                      <Link
                        to={`/templates/seafood/menu/${dish.slug}`}
                        style={{ display: 'block', width: '100%', height: '100%' }}
                      >
                        <img
                          src={displayImage}
                          alt={dish.name}
                          loading="lazy"
                          className={theme.tankImg}
                        />
                      </Link>

                      {dish.badge && (
                        <span
                          style={{
                            position: 'absolute',
                            top: 12,
                            left: 12,
                            background: 'rgba(255, 255, 255, 0.94)',
                            color: 'var(--sf-navy)',
                            fontFamily: 'var(--sf-mono)',
                            fontSize: 11,
                            fontWeight: 700,
                            padding: '4px 10px',
                            borderRadius: 999,
                            boxShadow: '0 6px 14px rgba(7, 29, 51, 0.16)',
                          }}
                        >
                          {dish.badge}
                        </span>
                      )}

                      {dish.images.length > 1 && (
                        <button
                          type="button"
                          className={theme.rawCookedTogglePill}
                          onClick={() =>
                            setRawViewMap((prev) => ({
                              ...prev,
                              [dish.id]: !prev[dish.id],
                            }))
                          }
                        >
                          {showingRaw ? '🌊 Đang xem: Tươi Sống ↔' : '🍽️ Đang xem: Thành Phẩm ↔'}
                        </button>
                      )}
                    </div>

                    <div className={theme.tankCardBody}>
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
                            fontFamily: 'var(--sf-mono)',
                            fontSize: 11,
                            color: 'var(--sf-ocean)',
                            fontWeight: 600,
                          }}
                        >
                          {dish.subtitle}
                        </span>
                        {dish.availability === 'limited' && (
                          <span
                            style={{
                              fontSize: 11.5,
                              background: '#fef3c7',
                              color: '#92400e',
                              padding: '2px 9px',
                              borderRadius: 999,
                              fontWeight: 700,
                            }}
                          >
                            Còn {dish.remainingPortions} con tại bể
                          </span>
                        )}
                      </div>

                      <Link
                        to={`/templates/seafood/menu/${dish.slug}`}
                        className={theme.dishOceanTitle}
                      >
                        {dish.name}
                      </Link>

                      <p style={{ margin: 0, fontSize: 14.3, lineHeight: 1.65, color: 'var(--sf-muted)' }}>
                        {dish.shortDesc}
                      </p>

                      {/* Live Per-Kilogram Weight Selector for Live-Tank Dishes */}
                      {isPerKg && (
                        <div className={theme.weightSelectorStrip}>
                          <span style={{ fontSize: 12, fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                            <Scale size={13} color="#0284c7" />
                            Chọn cân nặng:
                          </span>
                          <div style={{ display: 'inline-flex', gap: 6, flexWrap: 'wrap' }}>
                            {WEIGHT_CHOICES_KG.map((kg) => (
                              <button
                                key={kg}
                                type="button"
                                onClick={() =>
                                  setWeightMap((prev) => ({ ...prev, [dish.id]: kg }))
                                }
                                className={`${theme.kgChip} ${
                                  selectedKg === kg ? theme.kgChipActive : ''
                                }`}
                              >
                                {kg.toFixed(1)} kg
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {dish.drinkPairing && (
                        <div
                          style={{
                            padding: '8px 12px',
                            borderRadius: 10,
                            background: 'var(--sf-foam)',
                            fontSize: 12.5,
                            color: 'var(--sf-navy-mid)',
                          }}
                        >
                          <Wine size={13} color="#0284c7" style={{ verticalAlign: 'middle', marginRight: 6 }} />
                          Vang trắng gợi ý: <strong>{dish.drinkPairing.name}</strong> (+
                          {formatEur(dish.drinkPairing.extraPrice)})
                        </div>
                      )}

                      <div className={theme.cardBottomBar}>
                        <div>
                          <span className={theme.priceNavy}>{formatEur(displayPrice)}</span>
                          <small style={{ display: 'block', fontSize: 11.5, color: 'var(--sf-muted)' }}>
                            {isPerKg
                              ? `Tạm tính ${selectedKg.toFixed(1)} kg (${formatEur(dish.price)}/kg)`
                              : `Chế biến ~${dish.prepMinutes} phút`}
                          </small>
                        </div>

                        <div style={{ display: 'flex', gap: 8 }}>
                          <Link
                            to={`/templates/seafood/menu/${dish.slug}`}
                            className={theme.oceanBtn}
                            style={{ height: 38, padding: '0 13px', fontSize: 12.5 }}
                          >
                            Chọn Sốt
                          </Link>
                          <button
                            type="button"
                            className={`${theme.oceanBtn} ${theme.oceanBtnPrimary}`}
                            style={{ height: 38, padding: '0 15px', fontSize: 12.5 }}
                            onClick={() => handleAddSeafood(dish)}
                          >
                            {addedId === dish.id ? '✓ Đã Vào Thùng' : '+ Thùng Đá'}
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                </OceanFluidReveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export const SeafoodBookingSection: React.FC = () => {
  const booking = useTemplateBooking('seafood');

  return (
    <section id="dat-ban-boong-bien" className={theme.sectionFoam}>
      <div className={theme.container}>
        <OceanFluidReveal>
          <span className={theme.oceanEyebrow}>
            <Compass size={14} /> HARBOR BOARDING PASS // ĐẶT BÀN HƯỚNG BIỂN
          </span>
          <h2 className={theme.maritimeHeading}>
            Giữ Bàn Boong Gỗ Đón Gió Sông, Sảnh Bể Kính Đại Dương Hoặc Khoang VIP Thuyền Trưởng
          </h2>
          <p className={theme.coastalLead}>
            Khung giờ hoàng hôn 17:30 – 19:30 ngoài Boong Gỗ luôn được đặt sớm — hãy giữ bàn trước để
            đội ngũ chuẩn bị tháp đá lạnh chào đón đoàn của bạn.
          </p>
        </OceanFluidReveal>

        <div className={theme.twoColHarbor} style={{ marginTop: 30 }}>
          <div>
            {booking.zones.map((zone) => {
              const selected = booking.seatingZoneId === zone.id;
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => booking.selectZone(zone.id)}
                  className={`${theme.zoneDeckCard} ${
                    selected ? theme.zoneDeckCardSelected : ''
                  }`}
                >
                  <img src={zone.image} alt={zone.name} className={theme.zoneDeckThumb} />
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                      <strong style={{ fontFamily: 'var(--sf-serif)', fontSize: 16.5 }}>
                        {zone.name}
                      </strong>
                      <span style={{ fontFamily: 'var(--sf-mono)', fontSize: 11.5, color: 'var(--sf-ocean)', flexShrink: 0 }}>
                        {zone.capacityLabel}
                      </span>
                    </div>
                    <p style={{ margin: '5px 0 0', fontSize: 13.2, color: 'var(--sf-muted)', lineHeight: 1.55 }}>
                      {zone.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className={theme.pearlPanel}>
            {booking.confirmedBooking ? (
              <div>
                <span className={theme.oceanEyebrow}>
                  THẺ LÊN BOONG ĐÃ XÁC NHẬN // {booking.confirmedBooking.bookingRef}
                </span>
                <h3 style={{ fontFamily: 'var(--sf-serif)', fontSize: 26, margin: '0 0 12px' }}>
                  Chào Mừng Lên Hải Trình, {booking.confirmedBooking.guestName}!
                </h3>
                <p style={{ color: 'var(--sf-muted)', lineHeight: 1.75, margin: '0 0 18px' }}>
                  Bến cảng đã dành sẵn bàn <strong>{booking.confirmedBooking.guests} khách</strong>{' '}
                  tại{' '}
                  <strong style={{ color: 'var(--sf-ocean-deep)' }}>
                    {booking.confirmedBooking.seatingZoneName}
                  </strong>{' '}
                  lúc <strong>{booking.confirmedBooking.timeSlot}</strong> ngày{' '}
                  <strong>{booking.confirmedBooking.date}</strong>.
                </p>
                <button
                  type="button"
                  className={`${theme.oceanBtn} ${theme.oceanBtnPrimary}`}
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
                      className={theme.oceanInput}
                      placeholder="VD: Anh Hải Đăng"
                      value={booking.guestName}
                      onChange={(e) => booking.setGuestName(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={theme.fieldLabel}>Số điện thoại liên hệ *</label>
                    <input
                      className={theme.oceanInput}
                      placeholder="0909889900"
                      value={booking.phone}
                      onChange={(e) => booking.setPhone(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={theme.fieldLabel}>Ngày dùng bữa *</label>
                    <input
                      type="date"
                      min={booking.today}
                      className={theme.oceanInput}
                      value={booking.date}
                      onChange={(e) => booking.setDate(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={theme.fieldLabel}>Ca phục vụ *</label>
                    <select
                      className={theme.oceanSelect}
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
                      className={theme.oceanInput}
                      value={booking.guests}
                      onChange={(e) => booking.setGuests(Number(e.target.value))}
                    />
                  </div>
                  <div>
                    <label className={theme.fieldLabel}>Dịp tiệc biển</label>
                    <select
                      className={theme.oceanSelect}
                      value={booking.occasion}
                      onChange={(e) => booking.setOccasion(e.target.value)}
                    >
                      <option>Ngắm hoàng hôn &amp; Thưởng thức Raw Oyster Bar</option>
                      <option>Tiệc hải sản chiêu đãi đối tác</option>
                      <option>Sum họp đại gia đình cuối tuần</option>
                      <option>Sinh nhật trên Boong Cảng</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className={theme.fieldLabel}>
                    Yêu cầu giữ trước hải sản sống tại bể (Tôm hùm bông, Cá mú đỏ...)
                  </label>
                  <textarea
                    className={theme.oceanTextarea}
                    placeholder="VD: Giữ trước 1 con Tôm Hùm Bông khoảng 1.5kg, bàn sát lan can sông..."
                    value={booking.specialRequest}
                    onChange={(e) => booking.setSpecialRequest(e.target.value)}
                  />
                </div>

                {booking.bookingError && (
                  <div style={{ color: '#b91c1c', fontSize: 13.5, fontWeight: 600 }}>
                    {booking.bookingError}
                  </div>
                )}

                <button
                  type="submit"
                  className={`${theme.oceanBtn} ${theme.oceanBtnPrimary}`}
                  style={{ height: 46 }}
                >
                  Xác Nhận Giữ Bàn Tại Hải Trình Đại Dương
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export const SeafoodPromotionsSection: React.FC = () => {
  const cart = useTemplateCart('seafood');
  const navigate = useNavigate();
  const [copied, setCopied] = useState<string | null>(null);
  const [notice, setNotice] = useState('');

  return (
    <section className={theme.sectionWhite}>
      <div className={theme.container}>
        <OceanFluidReveal>
          <span className={theme.oceanEyebrow}>MARITIME PRIVILEGES // LỘC BIỂN SÁNG SỚM</span>
          <h2 className={theme.maritimeHeading}>Ưu Đãi Mùa Hải Sản &amp; Thẻ Hải Trình Hội Viên</h2>
        </OceanFluidReveal>

        {notice && (
          <div
            style={{
              padding: 13,
              borderRadius: 12,
              border: '1px solid var(--sf-ocean)',
              background: 'var(--sf-ocean-soft)',
              color: 'var(--sf-navy)',
              marginBottom: 20,
              fontSize: 14,
            }}
          >
            {notice}
          </div>
        )}

        <div className={theme.catchManifestGrid} style={{ marginTop: 26 }}>
          {cart.vouchers.map((v, idx) => (
            <OceanFluidReveal key={v.code} delayMs={idx * 90}>
              <article className={theme.pearlPanel} style={{ height: '100%', boxSizing: 'border-box' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span
                    style={{
                      background: 'var(--sf-navy)',
                      color: '#7dd3fc',
                      fontFamily: 'var(--sf-mono)',
                      fontSize: 12,
                      fontWeight: 700,
                      padding: '4px 11px',
                      borderRadius: 999,
                    }}
                  >
                    <Ticket size={12} style={{ verticalAlign: 'middle', marginRight: 5 }} />
                    {v.code}
                  </span>
                  <small style={{ color: 'var(--sf-muted)', fontWeight: 600 }}>
                    Đơn từ {formatEur(v.minOrderAmount)}
                  </small>
                </div>

                <h3 style={{ fontFamily: 'var(--sf-serif)', fontSize: 20, margin: 0, lineHeight: 1.38 }}>
                  {v.title}
                </h3>
                <p style={{ margin: 0, fontSize: 13.8, color: 'var(--sf-muted)', lineHeight: 1.6 }}>
                  {v.subtitle}
                </p>

                <div style={{ display: 'flex', gap: 8, marginTop: 'auto', paddingTop: 10 }}>
                  <button
                    type="button"
                    className={theme.oceanBtn}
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
                    className={`${theme.oceanBtn} ${theme.oceanBtnPrimary}`}
                    onClick={() => {
                      const ok = cart.applyVoucher(v.code);
                      if (ok) {
                        navigate('/templates/seafood/cart');
                      } else {
                        setNotice(
                          `Mời quý khách chọn hải sản vào Thùng Đá từ ${formatEur(
                            v.minOrderAmount
                          )} để áp dụng mã ${v.code}.`
                        );
                      }
                    }}
                  >
                    Áp Dụng
                  </button>
                </div>
              </article>
            </OceanFluidReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export const SeafoodReviewsAndContactSection: React.FC<{
  mode?: 'both' | 'reviews' | 'contact';
}> = ({ mode = 'both' }) => {
  const { user } = useSharedAuth();
  const engagement = useTemplateEngagement('seafood');

  const [revName, setRevName] = useState(user?.fullName ?? '');
  const [revRole, setRevRole] = useState('Thực khách Boong Gỗ Ven Sông');
  const [revRating, setRevRating] = useState(5);
  const [revText, setRevText] = useState('');

  const [cName, setCName] = useState(user?.fullName ?? '');
  const [cInfo, setCInfo] = useState(user?.email ?? '');
  const [cTopic, setCTopic] = useState('Đặt tiệc hải sản riêng tại Khoang VIP Thuyền Trưởng');
  const [cMsg, setCMsg] = useState('');

  return (
    <>
      {(mode === 'both' || mode === 'reviews') && (
        <section className={theme.sectionFoam}>
          <div className={theme.container}>
            <OceanFluidReveal>
              <span className={theme.oceanEyebrow}>
                VOYAGE LOGBOOK // ĐÁNH GIÁ THỰC KHÁCH {engagement.averageRating} / 5.0 ★
              </span>
              <h2 className={theme.maritimeHeading}>Nhật Ký Hải Trình Từ Những Bàn Tiệc Hướng Biển</h2>
            </OceanFluidReveal>

            <div className={theme.twoColHarbor} style={{ marginTop: 26 }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {engagement.reviews.map((rv) => (
                  <blockquote key={rv.id} className={theme.pearlPanel} style={{ margin: 0 }}>
                    <div style={{ color: '#0284c7' }}>
                      {Array.from({ length: rv.rating }).map((_, idx) => (
                        <Star key={idx} size={14} fill="#0284c7" style={{ marginRight: 3 }} />
                      ))}
                    </div>
                    <p style={{ fontFamily: 'var(--sf-serif)', fontSize: 17.5, lineHeight: 1.6, margin: 0 }}>
                      “{rv.comment}”
                    </p>
                    <footer style={{ fontSize: 13, color: 'var(--sf-muted)' }}>
                      <strong style={{ color: 'var(--sf-navy)' }}>{rv.authorName}</strong> ·{' '}
                      {rv.occasionOrRole} ({rv.createdAt})
                    </footer>
                  </blockquote>
                ))}
              </div>

              <div className={theme.pearlPanel}>
                <h3 style={{ fontFamily: 'var(--sf-serif)', fontSize: 22, margin: 0 }}>
                  Ghi Lại Trải Nghiệm Hải Sản Của Quý Khách
                </h3>
                <input
                  className={theme.oceanInput}
                  placeholder="Quý danh của bạn *"
                  value={revName}
                  onChange={(e) => setRevName(e.target.value)}
                />
                <div className={theme.fieldTwoCol}>
                  <input
                    className={theme.oceanInput}
                    placeholder="Khu vực bàn đã ngồi"
                    value={revRole}
                    onChange={(e) => setRevRole(e.target.value)}
                  />
                  <select
                    className={theme.oceanSelect}
                    value={revRating}
                    onChange={(e) => setRevRating(Number(e.target.value))}
                  >
                    {[5, 4, 3, 2, 1].map((n) => (
                      <option key={n} value={n}>
                        {n} Sao Tươi Ngọt
                      </option>
                    ))}
                  </select>
                </div>
                <textarea
                  className={theme.oceanTextarea}
                  placeholder="Chia sẻ cảm nhận về độ tươi của tôm hùm, hàu Pháp và không gian bến cảng..."
                  value={revText}
                  onChange={(e) => setRevText(e.target.value)}
                />
                {engagement.reviewError && (
                  <div style={{ color: '#b91c1c', fontSize: 13.5 }}>{engagement.reviewError}</div>
                )}
                <button
                  type="button"
                  className={`${theme.oceanBtn} ${theme.oceanBtnPrimary}`}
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
                  Lưu Vào Nhật Ký Hải Trình
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {(mode === 'both' || mode === 'contact') && (
        <section className={theme.sectionWhite}>
          <div className={theme.container}>
            <div className={theme.twoColHarbor}>
              <div>
                <span className={theme.oceanEyebrow}>MARINA COORDINATES // BẾN CẢNG VEN SÔNG</span>
                <h2 className={theme.maritimeHeading}>Tọa Độ Bến Du Thuyền &amp; Liên Hệ Đặt Tiệc Hải Sản</h2>
                <p className={theme.coastalLead} style={{ marginBottom: 22 }}>
                  Có cầu cảng riêng đón khách đi tàu cano đường sông và bãi đậu ô tô rộng rãi ngay
                  trước sảnh bể hải sản đại dương.
                </p>

                <div className={theme.pearlPanel} style={{ background: 'var(--sf-foam)' }}>
                  <div>
                    <MapPin size={15} color="#0284c7" style={{ verticalAlign: 'middle', marginRight: 8 }} />
                    88 Đại Lộ Ven Sông, TP. Thủ Đức, TP. Hồ Chí Minh
                  </div>
                  <div>
                    <Phone size={15} color="#0284c7" style={{ verticalAlign: 'middle', marginRight: 8 }} />
                    Hotline Quản Lý Bể Hải Sản: 028 3740 8899
                  </div>
                  <div>
                    <Clock size={15} color="#0284c7" style={{ verticalAlign: 'middle', marginRight: 8 }} />
                    Mở cửa hàng ngày · 10:00 – 23:00
                  </div>
                </div>
              </div>

              <div className={theme.pearlPanel}>
                <h3 style={{ fontFamily: 'var(--sf-serif)', fontSize: 22, margin: 0 }}>
                  Gửi Yêu Cầu Đặt Tiệc Hải Sản Cao Cấp
                </h3>
                {engagement.lastSubmittedContact ? (
                  <div>
                    <p style={{ color: 'var(--sf-navy)', lineHeight: 1.7 }}>
                      Đã ghi nhận yêu cầu mã{' '}
                      <strong style={{ color: 'var(--sf-ocean-deep)' }}>
                        {engagement.lastSubmittedContact.inquiryId}
                      </strong>
                      . Ban quản lý bến cảng sẽ liên hệ tới{' '}
                      <strong>{engagement.lastSubmittedContact.emailOrPhone}</strong> ngay trong ngày.
                    </p>
                    <button
                      type="button"
                      className={theme.oceanBtn}
                      onClick={engagement.resetContactSuccess}
                    >
                      Gửi Yêu Cầu Khác
                    </button>
                  </div>
                ) : (
                  <>
                    <input
                      className={theme.oceanInput}
                      placeholder="Họ và tên quý khách *"
                      value={cName}
                      onChange={(e) => setCName(e.target.value)}
                    />
                    <input
                      className={theme.oceanInput}
                      placeholder="Email hoặc Số điện thoại *"
                      value={cInfo}
                      onChange={(e) => setCInfo(e.target.value)}
                    />
                    <select
                      className={theme.oceanSelect}
                      value={cTopic}
                      onChange={(e) => setCTopic(e.target.value)}
                    >
                      <option>Đặt tiệc hải sản riêng tại Khoang VIP Thuyền Trưởng</option>
                      <option>Đặt trước Tôm Hùm Bông / Cua Hoàng Đế cỡ lớn</option>
                      <option>Tổ chức sự kiện Gala ngoài Boong Gỗ Ven Sông</option>
                    </select>
                    <textarea
                      className={theme.oceanTextarea}
                      placeholder="Chi tiết số khách, loại hải sản mong muốn và ngày dự kiến (tối thiểu 10 ký tự) *"
                      value={cMsg}
                      onChange={(e) => setCMsg(e.target.value)}
                    />
                    {engagement.contactError && (
                      <div style={{ color: '#b91c1c', fontSize: 13.5 }}>
                        {engagement.contactError}
                      </div>
                    )}
                    <button
                      type="button"
                      className={`${theme.oceanBtn} ${theme.oceanBtnPrimary}`}
                      onClick={() =>
                        engagement.sendContact({
                          name: cName,
                          emailOrPhone: cInfo,
                          topic: cTopic,
                          message: cMsg,
                        })
                      }
                    >
                      <Send size={14} /> Gửi Thư Tới Bến Cảng Hải Trình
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
   1. FLAGSHIP HOMEPAGE (/templates/seafood)
   ============================================================================ */
export const SeafoodHomeView: React.FC = () => {
  useDocumentTheme('Hải Trình Đại Dương — Seafood Ocean & Raw Oyster Bar', '#071d33');

  return (
    <div>
      {/* 1. PANORAMIC COASTAL WAVE HORIZON HERO (Centered Triptych + Multi-Layer Waves + Floating Buoys) */}
      <section className={theme.coastalHorizonHero}>
        <div className={theme.container}>
          {/* Floating Buoyant Telemetry Pills (Effect #3: Floating Elements) */}
          <div className={theme.buoyRow}>
            <OceanFloatingElement durationSec={5.2} delaySec={0} amplitudePx={-8}>
              <span className={theme.floatingBuoyPill}>
                <Anchor size={14} color="#0284c7" />
                100% Hải Sản Đang Bơi Tại Bể Kính
              </span>
            </OceanFloatingElement>

            <OceanFloatingElement durationSec={6.1} delaySec={0.8} amplitudePx={-10}>
              <span className={theme.floatingBuoyPill}>
                <Waves size={14} color="#0d9488" />
                Quầy Hàu Pháp Đá Tuyết 2°C
              </span>
            </OceanFloatingElement>

            <OceanFloatingElement durationSec={5.6} delaySec={1.4} amplitudePx={-7}>
              <span className={theme.floatingBuoyPill}>
                <Compass size={14} color="#071d33" />
                Tàu Hải Sản Cập Cảng 05:15 Sáng
              </span>
            </OceanFloatingElement>
          </div>

          <div className={theme.horizonTopBanner}>
            <h1 className={theme.horizonHeroTitle}>
              Hơi Thở Đại Dương Tươi Mát Trên Bàn Tiệc — Từ Bể Nước Biển Lạnh Đến Lửa Than Bến Cảng
            </h1>
            <p style={{ fontSize: 16.5, lineHeight: 1.72, color: '#bae6fd', margin: '0 auto 26px', maxWidth: 690 }}>
              Tận hưởng vị ngọt giòn nguyên bản của Tôm Hùm Bông Vịnh Cam Ranh, Cá Mú Đỏ Sao Phú Quốc
              và khay Hàu Pháp Fine de Claire ướp đá tuyết bên boong gỗ lộng gió ven sông.
            </p>

            <div style={{ display: 'flex', justifyContent: 'center', gap: 14, flexWrap: 'wrap' }}>
              <button
                type="button"
                className={theme.oceanBtn}
                style={{
                  height: 48,
                  padding: '0 24px',
                  background: '#ffffff',
                  color: '#071d33',
                  borderColor: '#ffffff',
                }}
                onClick={() => scrollToSection('be-hai-san-song')}
              >
                Chọn Hải Sản Tại Bể &amp; Cân Kg <ArrowRight size={15} />
              </button>
              <button
                type="button"
                className={theme.oceanBtn}
                style={{
                  height: 48,
                  padding: '0 22px',
                  background: 'rgba(7, 29, 51, 0.55)',
                  color: '#ffffff',
                  borderColor: 'rgba(125, 211, 252, 0.5)',
                }}
                onClick={() => scrollToSection('dat-ban-boong-bien')}
              >
                Đặt Bàn Boong Gỗ Hoàng Hôn
              </button>
            </div>
          </div>

          {/* 3-Window Coastal Porthole Triptych */}
          <div className={theme.coastalTriptychWindow}>
            <div className={theme.portholeCard} style={{ aspectRatio: '16 / 10.5' }}>
              <img
                src={IMG.seafood.hero}
                alt="Tháp hải sản đá tuyết Hải Trình Đại Dương"
                className={theme.portholeImg}
              />
              <div className={theme.portholeOverlayTag}>
                <small style={{ fontFamily: 'var(--sf-mono)', color: '#7dd3fc', display: 'block' }}>
                  GRAND PLATEAU DE MER
                </small>
                <strong style={{ fontFamily: 'var(--sf-serif)', fontSize: 17 }}>
                  Tháp Hải Sản Đá Tuyết Đại Dương
                </strong>
              </div>
            </div>

            <div className={theme.portholeCard} style={{ aspectRatio: '4 / 3.5' }}>
              <img
                src={IMG.seafood.lobster}
                alt="Tôm hùm bông Cam Ranh nướng bơ tỏi"
                className={theme.portholeImg}
              />
              <div className={theme.portholeOverlayTag}>
                <small style={{ fontFamily: 'var(--sf-mono)', color: '#7dd3fc', display: 'block' }}>
                  VỊNH CAM RANH · ĐANG BƠI
                </small>
                <strong style={{ fontFamily: 'var(--sf-serif)', fontSize: 16 }}>
                  Tôm Hùm Bông Cân Tại Bể
                </strong>
              </div>
            </div>

            <div className={theme.portholeCard} style={{ aspectRatio: '4 / 3.5' }}>
              <img
                src={IMG.seafood.oyster}
                alt="Hàu sữa Pháp Fine de Claire trên đá lạnh"
                className={theme.portholeImg}
              />
              <div className={theme.portholeOverlayTag}>
                <small style={{ fontFamily: 'var(--sf-mono)', color: '#7dd3fc', display: 'block' }}>
                  RAW BAR 2°C · BRETAGNE
                </small>
                <strong style={{ fontFamily: 'var(--sf-serif)', fontSize: 16 }}>
                  Hàu Sữa Pháp Fine de Claire
                </strong>
              </div>
            </div>
          </div>
        </div>

        {/* Effect #1: Multi-Layer Animated Ocean Wave Horizon Transition */}
        <OceanWaveBackdrop
          backFill="rgba(186, 230, 253, 0.28)"
          frontFill="#e8f5fb"
        />
      </section>

      {/* 2. DAILY BOAT CATCH TELEMETRY BOARD */}
      <section className={theme.sectionFoam} style={{ paddingTop: 44, paddingBottom: 68 }}>
        <div className={theme.container}>
          <OceanFluidReveal>
            <span className={theme.oceanEyebrow}>DAILY HARBOR LANDINGS // NHẬT KÝ TÀU CẬP BẾN HÔM NAY</span>
            <h2 className={theme.maritimeHeading}>Nguồn Hải Sản Rõ Từng Con Tàu &amp; Nhiệt Độ Nước Biển</h2>
          </OceanFluidReveal>

          <div className={theme.catchManifestGrid} style={{ marginTop: 24 }}>
            {BOAT_CATCH_LOG.map((entry, idx) => (
              <OceanFluidReveal key={entry.vessel} delayMs={idx * 90}>
                <article className={theme.manifestCard}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span
                      style={{
                        fontFamily: 'var(--sf-mono)',
                        fontSize: 11.5,
                        fontWeight: 700,
                        color: 'var(--sf-ocean)',
                      }}
                    >
                      ⚓ {entry.vessel}
                    </span>
                    <OceanFloatingElement durationSec={4.8 + idx * 0.5} amplitudePx={-4}>
                      <span
                        style={{
                          background: '#e0f2fe',
                          color: 'var(--sf-navy)',
                          fontFamily: 'var(--sf-mono)',
                          fontSize: 11,
                          fontWeight: 700,
                          padding: '3px 9px',
                          borderRadius: 999,
                        }}
                      >
                        {entry.temp}
                      </span>
                    </OceanFloatingElement>
                  </div>
                  <strong style={{ fontFamily: 'var(--sf-serif)', fontSize: 19 }}>
                    {entry.catchItem}
                  </strong>
                  <span style={{ fontSize: 13.5, color: 'var(--sf-muted)' }}>
                    Vùng đánh bắt: {entry.origin}
                  </span>
                </article>
              </OceanFluidReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE LIVE TANK & RAW BAR MENU */}
      <SeafoodMenuSection />

      {/* Wave Divider */}
      <div style={{ background: '#ffffff' }}>
        <OceanWaveBackdrop backFill="rgba(2, 132, 199, 0.14)" frontFill="#e8f5fb" />
      </div>

      {/* 4. HARBOR DECK & CAPTAIN CABIN RESERVATION */}
      <SeafoodBookingSection />

      {/* 5. SEASONAL OCEAN VOUCHERS */}
      <SeafoodPromotionsSection />

      {/* 6 & 7. VOYAGE LOGBOOK REVIEWS & MARINA CONTACT */}
      <SeafoodReviewsAndContactSection mode="both" />
    </div>
  );
};

/* ============================================================================
   2. DEDICATED SEAFOOD DETAIL VIEW (/templates/seafood/menu/:dishSlug)
   ============================================================================ */
export const SeafoodDishDetailView: React.FC = () => {
  const { dishSlug } = useParams<{ dishSlug: string }>();
  const navigate = useNavigate();
  const menu = useTemplateMenu('seafood');
  const cart = useTemplateCart('seafood');

  const dish = dishSlug ? menu.findDishBySlug(dishSlug) : undefined;
  useDocumentTheme(
    dish ? `${dish.name} — Hải Trình Đại Dương` : 'Thực Đơn Biển — Hải Trình Đại Dương',
    '#f2f9fc'
  );

  const [weightKg, setWeightKg] = useState<number>(1.0);
  const [choiceId, setChoiceId] = useState<string>(
    dish?.optionGroups[0]?.choices[0]?.id ?? ''
  );
  const [withWhiteWine, setWithWhiteWine] = useState(false);
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState('');
  const [added, setAdded] = useState(false);

  if (!dish) {
    return (
      <div className={theme.container} style={{ padding: '72px 26px' }}>
        <div className={theme.pearlPanel} style={{ textAlign: 'center', padding: 48 }}>
          <h1 className={theme.maritimeHeading}>Không tìm thấy món hải sản này tại bến cảng</h1>
          <div>
            <Link
              to="/templates/seafood/menu"
              className={`${theme.oceanBtn} ${theme.oceanBtnPrimary}`}
            >
              <ArrowLeft size={14} /> Quay Lại Thực Đơn Hải Sản
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const isPerKg = Boolean(dish.unitLabel);
  const effectiveWeight = isPerKg ? weightKg : undefined;
  const group = dish.optionGroups[0];
  const picked = group?.choices.find((c) => c.id === choiceId) ?? group?.choices[0];
  const choiceExtra = picked?.extraPrice ?? 0;
  const wineExtra = withWhiteWine && dish.drinkPairing ? dish.drinkPairing.extraPrice : 0;
  const unitPrice = dish.price * (effectiveWeight ?? 1) + choiceExtra + wineExtra;

  const handleAddConfigured = () => {
    const parts: string[] = [];
    if (picked) parts.push(picked.label);
    if (withWhiteWine && dish.drinkPairing) parts.push(`Kèm ${dish.drinkPairing.name}`);

    const ok = cart.addConfiguredItem({
      dishId: dish.id,
      slug: dish.slug,
      name: dish.name,
      image: dish.images[0],
      basePrice: dish.price,
      optionsExtra: choiceExtra + wineExtra,
      weightKg: effectiveWeight,
      selectedOptionsLabel: parts.join(' · ') || 'Chế biến tươi ngay từ bể kính',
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
          className={theme.oceanBtn}
          onClick={() => navigate('/templates/seafood/menu')}
        >
          <ArrowLeft size={14} /> Thực Đơn Bể Hải Sản Sống
        </button>
      </div>

      <div className={theme.detailOceanSplit}>
        <div>
          <div
            style={{
              borderRadius: 20,
              overflow: 'hidden',
              border: '2px solid var(--sf-border-ocean)',
              background: '#ffffff',
            }}
          >
            <DishZoomLens src={dish.images[0]} alt={dish.name} zoom={1.9} />
          </div>

          <div className={theme.pearlPanel} style={{ marginTop: 20 }}>
            <span className={theme.oceanEyebrow} style={{ marginBottom: 2 }}>
              NGUỒN GỐC VÙNG BIỂN &amp; CÁCH CHẾ BIẾN
            </span>
            <p style={{ margin: 0, color: 'var(--sf-muted)', lineHeight: 1.72 }}>
              {dish.storyDesc || dish.shortDesc}
            </p>
            <div className={theme.fieldTwoCol} style={{ marginTop: 8, fontSize: 13.5 }}>
              <div>
                <strong>Nguyên liệu tươi sống:</strong>
                <ul style={{ paddingLeft: 18, color: 'var(--sf-muted)', margin: '6px 0 0' }}>
                  {dish.ingredients.map((ing) => (
                    <li key={ing}>{ing}</li>
                  ))}
                </ul>
              </div>
              <div>
                <strong>Lưu ý dị ứng:</strong>
                <ul style={{ paddingLeft: 18, color: 'var(--sf-muted)', margin: '6px 0 0' }}>
                  {dish.allergens.map((al) => (
                    <li key={al}>{al}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className={theme.pearlPanel}>
          <span style={{ fontFamily: 'var(--sf-mono)', fontSize: 11.5, color: 'var(--sf-ocean)' }}>
            {dish.subtitle}
          </span>
          <h1 style={{ fontFamily: 'var(--sf-serif)', fontSize: 31, margin: 0, lineHeight: 1.28 }}>
            {dish.name}
          </h1>
          <p style={{ margin: 0, color: 'var(--sf-muted)', lineHeight: 1.68 }}>{dish.shortDesc}</p>

          <div style={{ display: 'flex', gap: 18, fontSize: 13, color: 'var(--sf-navy-mid)', fontWeight: 600 }}>
            <span>
              <Clock size={14} color="#0284c7" style={{ verticalAlign: 'middle' }} /> Chế biến{' '}
              {dish.prepMinutes} phút
            </span>
            {dish.kcal && (
              <span>
                <Flame size={14} color="#0284c7" style={{ verticalAlign: 'middle' }} /> {dish.kcal}{' '}
                kcal
              </span>
            )}
          </div>

          {isPerKg && (
            <div>
              <label className={theme.fieldLabel}>
                Chọn trọng lượng hải sản bắt tại bể ({formatEur(dish.price)}/kg)
              </label>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {WEIGHT_CHOICES_KG.map((kg) => (
                  <button
                    key={kg}
                    type="button"
                    onClick={() => setWeightKg(kg)}
                    className={`${theme.kgChip} ${weightKg === kg ? theme.kgChipActive : ''}`}
                    style={{ padding: '7px 14px', fontSize: 13 }}
                  >
                    {kg.toFixed(1)} kg
                  </button>
                ))}
              </div>
            </div>
          )}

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
                          ? '1.5px solid var(--sf-ocean)'
                          : '1px solid var(--sf-border)',
                        background: isPicked ? '#f0f9ff' : '#ffffff',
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
                        <strong style={{ color: 'var(--sf-ocean-deep)' }}>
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
                background: 'var(--sf-foam)',
                border: '1px solid var(--sf-border-ocean)',
                cursor: 'pointer',
              }}
            >
              <input
                type="checkbox"
                checked={withWhiteWine}
                onChange={(e) => setWithWhiteWine(e.target.checked)}
                style={{ marginRight: 8 }}
              />
              <strong>
                Thưởng cùng Vang trắng biển: {dish.drinkPairing.name} (+
                {formatEur(dish.drinkPairing.extraPrice)})
              </strong>
              <div style={{ fontSize: 12.5, color: 'var(--sf-muted)', marginTop: 4 }}>
                {dish.drinkPairing.note}
              </div>
            </label>
          )}

          <div>
            <label className={theme.fieldLabel}>Yêu cầu riêng gửi Bếp Hải Sản</label>
            <input
              className={theme.oceanInput}
              placeholder="VD: Tách sẵn vỏ càng tôm hùm, để riêng sốt muối ớt xanh..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </div>

          {cart.cartError && (
            <div style={{ color: '#b91c1c', fontSize: 13.5 }}>{cart.cartError}</div>
          )}

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingTop: 12,
              borderTop: '1px solid var(--sf-border)',
            }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
              <button
                type="button"
                className={theme.oceanBtn}
                onClick={() => setQty((q) => Math.max(1, q - 1))}
              >
                −
              </button>
              <strong style={{ fontSize: 18 }}>{qty}</strong>
              <button
                type="button"
                className={theme.oceanBtn}
                onClick={() => setQty((q) => q + 1)}
              >
                +
              </button>
            </div>
            <strong className={theme.priceNavy} style={{ fontSize: 28 }}>
              {formatEur(unitPrice * qty)}
            </strong>
          </div>

          <div className={theme.fieldTwoCol}>
            <button
              type="button"
              className={`${theme.oceanBtn} ${theme.oceanBtnPrimary}`}
              onClick={handleAddConfigured}
            >
              {added ? '✓ Đã Vào Thùng Đá' : '+ Đưa Vào Thùng Đá'}
            </button>
            <button
              type="button"
              className={`${theme.oceanBtn} ${theme.oceanBtnNavy}`}
              onClick={() => {
                handleAddConfigured();
                navigate('/templates/seafood/cart');
              }}
            >
              Đặt Hải Sản Ngay →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   3. CHILLED ICE-CHEST CART & CHECKOUT (/templates/seafood/cart & /checkout)
   ============================================================================ */
export const SeafoodCartCheckoutView: React.FC = () => {
  useDocumentTheme('Thùng Đá Hải Sản & Đặt Bàn Tiệc — Hải Trình Đại Dương', '#f2f9fc');
  const { user } = useSharedAuth();
  const cart = useTemplateCart('seafood');

  const [fulfillment, setFulfillment] = useState<FulfillmentType>('dine_in_table');
  const [cName, setCName] = useState(user?.fullName ?? '');
  const [cPhone, setCPhone] = useState(user?.phone ?? '');
  const [cEmail, setCEmail] = useState(user?.email ?? '');
  const [cAddress, setCAddress] = useState(user?.defaultAddress ?? '');
  const [cBookingRef, setCBookingRef] = useState('');
  const [cNote, setCNote] = useState('');

  const pricing = cart.getPricingForFulfillment(fulfillment);

  return (
    <section className={theme.sectionFoam}>
      <div className={theme.container}>
        <span className={theme.oceanEyebrow}>CHILLED SEAFOOD ORDER // THÙNG ĐÁ BẢO ÔN</span>
        <h1 className={theme.maritimeHeading}>Hải Sản Đã Chọn &amp; Xác Nhận Phục Vụ</h1>

        {cart.lastCreatedOrder ? (
          <div className={theme.pearlPanel} style={{ maxWidth: 660 }}>
            <span className={theme.oceanEyebrow}>
              PHIẾU HẢI SẢN ĐÃ XÁC NHẬN // {cart.lastCreatedOrder.orderId}
            </span>
            <h2 style={{ fontFamily: 'var(--sf-serif)', fontSize: 28, margin: 0 }}>
              Trân Trọng Cảm Ơn Quý Khách {cart.lastCreatedOrder.customerName}!
            </h2>
            <p style={{ color: 'var(--sf-muted)', lineHeight: 1.75, margin: 0 }}>
              Hình thức nhận hải sản: <strong>{cart.lastCreatedOrder.addressOrPickupInfo}</strong> ·
              Tổng thanh toán:{' '}
              <strong style={{ color: 'var(--sf-ocean-deep)' }}>
                {formatEur(cart.lastCreatedOrder.totalAmount)}
              </strong>
              .
            </p>
            <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
              <Link
                to="/templates/seafood/menu"
                className={`${theme.oceanBtn} ${theme.oceanBtnPrimary}`}
              >
                Quay Lại Bể Hải Sản Sống
              </Link>
              <Link to="/templates/seafood/account" className={theme.oceanBtn}>
                Xem Thẻ Hải Trình SSO
              </Link>
            </div>
          </div>
        ) : cart.items.length === 0 ? (
          <div className={theme.pearlPanel} style={{ textAlign: 'center', padding: 48 }}>
            <p style={{ color: 'var(--sf-muted)', marginBottom: 16 }}>
              Thùng đá hải sản của quý khách hiện đang trống.
            </p>
            <div>
              <Link
                to="/templates/seafood/menu"
                className={`${theme.oceanBtn} ${theme.oceanBtnPrimary}`}
              >
                Chọn Tôm Hùm &amp; Hàu Pháp Tại Bể
              </Link>
            </div>
          </div>
        ) : (
          <div className={theme.twoColHarbor}>
            <div className={theme.pearlPanel}>
              <h2 style={{ fontFamily: 'var(--sf-serif)', fontSize: 23, margin: 0 }}>
                Danh Sách Hải Sản ({cart.totalCount})
              </h2>

              {cart.items.map((item) => {
                const lineUnit = item.basePrice * (item.weightKg ?? 1) + item.optionsExtra;
                return (
                  <div
                    key={item.lineKey}
                    style={{
                      padding: '12px 0',
                      borderBottom: '1px solid var(--sf-border)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: 12,
                    }}
                  >
                    <div>
                      <strong style={{ fontFamily: 'var(--sf-serif)', fontSize: 17.5, display: 'block' }}>
                        {item.name}
                      </strong>
                      <span style={{ fontSize: 12.5, color: 'var(--sf-muted)' }}>
                        {item.weightKg ? `Cân nặng: ${item.weightKg.toFixed(1)} kg · ` : ''}
                        {item.selectedOptionsLabel}
                      </span>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <strong className={theme.priceNavy} style={{ fontSize: 18 }}>
                        {formatEur(lineUnit * item.quantity)}
                      </strong>
                      <div style={{ display: 'inline-flex', gap: 6, marginTop: 6 }}>
                        <button
                          type="button"
                          className={theme.oceanBtn}
                          style={{ height: 28, padding: '0 10px' }}
                          onClick={() => cart.changeQty(item.lineKey, -1)}
                        >
                          −
                        </button>
                        <span style={{ padding: '3px 4px', fontWeight: 700 }}>{item.quantity}</span>
                        <button
                          type="button"
                          className={theme.oceanBtn}
                          style={{ height: 28, padding: '0 10px' }}
                          onClick={() => cart.changeQty(item.lineKey, 1)}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}

              <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                <input
                  className={theme.oceanInput}
                  placeholder="Mã ưu đãi biển (VD: OCEAN15, WELCOME2EUR)"
                  value={cart.voucherCodeInput}
                  onChange={(e) => cart.setVoucherCodeInput(e.target.value)}
                />
                <button
                  type="button"
                  className={theme.oceanBtn}
                  onClick={() => cart.applyVoucher()}
                >
                  Áp Mã
                </button>
              </div>
              {cart.appliedVoucher && (
                <div style={{ fontSize: 13.5, color: 'var(--sf-teal)', fontWeight: 700 }}>
                  ✓ Đã áp dụng {cart.appliedVoucher.code} (−{formatEur(cart.discountAmount)})
                </div>
              )}
            </div>

            <div className={theme.pearlPanel}>
              <h2 style={{ fontFamily: 'var(--sf-serif)', fontSize: 23, margin: 0 }}>
                Phương Thức Phục Vụ &amp; Giao Thùng Bảo Ôn
              </h2>

              <select
                className={theme.oceanSelect}
                value={fulfillment}
                onChange={(e) => setFulfillment(e.target.value as FulfillmentType)}
              >
                <option value="dine_in_table">
                  Chế biến sẵn cho Bàn Boong Gỗ / Khoang VIP (0,00 € phí thùng bảo ôn)
                </option>
                <option value="delivery">
                  Giao Thùng Đá Giữ Nhiệt Chuyên Dụng tận nhà
                </option>
                <option value="pickup">
                  Ghé nhận trực tiếp tại Cầu Cảng Hải Trình Đại Dương
                </option>
              </select>

              <div className={theme.fieldTwoCol}>
                <input
                  className={theme.oceanInput}
                  placeholder="Họ và tên quý khách *"
                  value={cName}
                  onChange={(e) => setCName(e.target.value)}
                />
                <input
                  className={theme.oceanInput}
                  placeholder="Số điện thoại *"
                  value={cPhone}
                  onChange={(e) => setCPhone(e.target.value)}
                />
              </div>

              <input
                className={theme.oceanInput}
                placeholder="Email nhận biên nhận (Tùy chọn)"
                value={cEmail}
                onChange={(e) => setCEmail(e.target.value)}
              />

              {fulfillment === 'delivery' && (
                <input
                  className={theme.oceanInput}
                  placeholder="Địa chỉ giao thùng hải sản nóng/đá lạnh *"
                  value={cAddress}
                  onChange={(e) => setCAddress(e.target.value)}
                />
              )}

              {fulfillment === 'dine_in_table' && (
                <input
                  className={theme.oceanInput}
                  placeholder="Mã thẻ giữ bàn Boong Cảng (nếu có)"
                  value={cBookingRef}
                  onChange={(e) => setCBookingRef(e.target.value)}
                />
              )}

              <input
                className={theme.oceanInput}
                placeholder="Ghi chú kìm kẹp cua, thêm sốt muối ớt xanh Nha Trang..."
                value={cNote}
                onChange={(e) => setCNote(e.target.value)}
              />

              <div
                style={{
                  borderTop: '1px solid var(--sf-border)',
                  paddingTop: 12,
                  fontSize: 14,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Tạm tính hải sản:</span>
                  <span>{formatEur(pricing.subtotal)}</span>
                </div>
                {cart.discountAmount > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--sf-teal)', fontWeight: 700 }}>
                    <span>Lộc ưu đãi đại dương:</span>
                    <span>−{formatEur(cart.discountAmount)}</span>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Thùng đá gel &amp; Khay bạc giữ nhiệt:</span>
                  <span>{formatEur(pricing.packagingFee)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Phí giao bảo ôn:</span>
                  <span>{formatEur(pricing.deliveryFee)}</span>
                </div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontFamily: 'var(--sf-serif)',
                    fontSize: 20,
                    marginTop: 6,
                  }}
                >
                  <strong>Tổng thanh toán:</strong>
                  <strong className={theme.priceNavy}>{formatEur(pricing.totalAmount)}</strong>
                </div>
              </div>

              {cart.cartError && (
                <div style={{ color: '#b91c1c', fontSize: 13.5 }}>{cart.cartError}</div>
              )}

              <button
                type="button"
                className={`${theme.oceanBtn} ${theme.oceanBtnPrimary}`}
                style={{ height: 46 }}
                onClick={() =>
                  cart.placeOrder({
                    customerName: cName,
                    phone: cPhone,
                    email: cEmail,
                    fulfillmentType: fulfillment,
                    address: cAddress,
                    bookingRef: cBookingRef,
                    paymentMethod: 'Thanh toán tiền mặt / POS khi nhận hải sản',
                    note: cNote,
                  })
                }
              >
                Xác Nhận Phiếu Đặt Hải Sản ({formatEur(pricing.totalAmount)})
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

/* ============================================================================
   4. SHARED SSO CAPTAIN CLUB ACCOUNT (/templates/seafood/account)
   ============================================================================ */
export const SeafoodAccountView: React.FC = () => {
  useDocumentTheme('Thẻ Hải Trình SSO — Hải Trình Đại Dương', '#f2f9fc');
  const auth = useSharedAuth();
  const cart = useTemplateCart('seafood');
  const booking = useTemplateBooking('seafood');

  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');

  return (
    <section className={theme.sectionFoam}>
      <div className={theme.container}>
        <span className={theme.oceanEyebrow}>CAPTAIN&apos;S CLUB // SHARED SSO 14 NHÀ HÀNG</span>
        <h1 className={theme.maritimeHeading}>
          {auth.user
            ? `Kính Chào Hải Khách ${auth.user.fullName}!`
            : 'Đăng Nhập Thẻ Hải Trình Hội Viên'}
        </h1>

        {!auth.user ? (
          <div className={theme.pearlPanel} style={{ maxWidth: 520 }}>
            <div style={{ display: 'flex', gap: 10 }}>
              <button
                type="button"
                className={`${theme.oceanBtn} ${mode === 'login' ? theme.oceanBtnPrimary : ''}`}
                onClick={() => {
                  setMode('login');
                  setErr('');
                }}
              >
                Đăng Nhập SSO
              </button>
              <button
                type="button"
                className={`${theme.oceanBtn} ${mode === 'register' ? theme.oceanBtnPrimary : ''}`}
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
                  className={theme.oceanInput}
                  placeholder="Họ và tên hội viên *"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
                <input
                  className={theme.oceanInput}
                  placeholder="Số điện thoại *"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </>
            )}

            <input
              type="email"
              className={theme.oceanInput}
              placeholder="Địa chỉ Email *"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              className={theme.oceanInput}
              placeholder="Mật khẩu (tối thiểu 6 ký tự) *"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {err && <div style={{ color: '#b91c1c', fontSize: 13.5 }}>{err}</div>}
            <button
              type="button"
              className={`${theme.oceanBtn} ${theme.oceanBtnPrimary}`}
              onClick={() => {
                const res =
                  mode === 'login'
                    ? auth.login(email, password)
                    : auth.register({ fullName, email, phone, password });
                if (!res.ok) setErr(res.error ?? 'Không thể xác thực tài khoản.');
              }}
            >
              {mode === 'login' ? 'Đăng Nhập SSO Toàn Hệ Thống' : 'Khởi Tạo Thẻ Hải Trình SSO'}
            </button>
          </div>
        ) : (
          <div className={theme.twoColHarbor}>
            <div className={theme.pearlPanel}>
              <span className={theme.oceanEyebrow} style={{ marginBottom: 0 }}>
                {auth.user.memberTier}
              </span>
              <h2 style={{ fontFamily: 'var(--sf-serif)', fontSize: 25, margin: 0 }}>
                {auth.user.fullName}
              </h2>
              <p style={{ margin: 0, color: 'var(--sf-muted)' }}>
                {auth.user.email} · {auth.user.phone}
              </p>
              <p style={{ margin: 0, fontSize: 13.5, color: 'var(--sf-navy-mid)' }}>
                Tài khoản SSO dùng chung xuyên suốt 14 nhà hàng, mở khóa mã ưu đãi hội viên{' '}
                <strong style={{ color: 'var(--sf-ocean-deep)' }}>CAPTAINVIP</strong> giảm 6,00 €
                tại Hải Trình Đại Dương!
              </p>
              <div>
                <button type="button" className={theme.oceanBtn} onClick={auth.logout}>
                  Đăng Xuất Phiên SSO
                </button>
              </div>
            </div>

            <div className={theme.pearlPanel}>
              <h3 style={{ fontFamily: 'var(--sf-serif)', fontSize: 21, margin: 0 }}>
                Bàn Boong Đã Giữ ({booking.userBookings.length}) &amp; Đơn Hải Sản ({cart.userOrders.length})
              </h3>
              {booking.userBookings.map((bk) => (
                <div
                  key={bk.bookingRef}
                  style={{
                    borderTop: '1px solid var(--sf-border)',
                    paddingTop: 10,
                    fontSize: 13.5,
                  }}
                >
                  <strong style={{ color: 'var(--sf-ocean-deep)' }}>{bk.bookingRef}</strong> ·{' '}
                  {bk.date} lúc {bk.timeSlot} ({bk.guests} khách — {bk.seatingZoneName})
                </div>
              ))}
              {cart.userOrders.map((ord) => (
                <div
                  key={ord.orderId}
                  style={{
                    borderTop: '1px solid var(--sf-border)',
                    paddingTop: 10,
                    fontSize: 13.5,
                  }}
                >
                  <strong style={{ color: 'var(--sf-ocean-deep)' }}>{ord.orderId}</strong> ·{' '}
                  {formatEur(ord.totalAmount)} ({ord.addressOrPickupInfo})
                </div>
              ))}
              {booking.userBookings.length === 0 && cart.userOrders.length === 0 && (
                <p style={{ margin: 0, fontSize: 13.5, color: 'var(--sf-muted)' }}>
                  Chưa có lịch đặt bàn hoặc đơn hải sản nào tại Hải Trình Đại Dương cho tài khoản này.
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
