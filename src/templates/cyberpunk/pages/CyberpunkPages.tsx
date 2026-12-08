import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Copy,
  Cpu,
  Flame,
  Leaf,
  MapPin,
  Phone,
  Search,
  Send,
  Sliders,
  Star,
  Ticket,
  Zap,
} from 'lucide-react';
import { IMG } from '../../../data/conceptsCatalog';
import { useSharedAuth } from '../../../shared/auth';
import { DishZoomLens, StarBorder } from '../../../shared/components';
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
import { CYBER_SYNTH_BROTHS } from '../data/cyberpunkCatalog';
import theme from '../design/CyberpunkTheme.module.css';
import {
  CyberHudGlitch,
  CyberNeonCard,
  CyberParticleCanvas,
} from '../motion/CyberpunkMotion';

/* ============================================================================
   INTERACTIVE RAMEN TELEMETRY SYNTHESIZER
   ============================================================================ */
const CyberBrothSynthesizerSection: React.FC = () => {
  const cart = useTemplateCart('cyberpunk');
  const [brothIdx, setBrothIdx] = useState(0);
  const [firmness, setFirmness] = useState<'Katame (Dai giòn)' | 'Futsu (Chuẩn)' | 'Yawarakame (Mềm)'>('Katame (Dai giòn)');
  const [chiliVoltage, setChiliVoltage] = useState<0 | 120 | 240>(120);
  const [uploaded, setUploaded] = useState(false);

  const selectedBroth = CYBER_SYNTH_BROTHS[brothIdx] ?? CYBER_SYNTH_BROTHS[0];
  const baseBowlPrice = 225000;
  const voltageExtra = chiliVoltage === 240 ? 15000 : 0;
  const totalPrice = baseBowlPrice + selectedBroth.extraPrice + voltageExtra;

  const handleSynthesizeBowl = () => {
    const ok = cart.addConfiguredItem({
      dishId: 'cp-01',
      slug: 'plasma-black-garlic-tonkotsu-ramen-2099',
      name: `Custom Synth-Ramen (${selectedBroth.code})`,
      image: IMG.japanese.ramen,
      basePrice: baseBowlPrice,
      optionsExtra: selectedBroth.extraPrice + voltageExtra,
      selectedOptionsLabel: `${selectedBroth.label} · Sợi ${firmness} · Dầu ớt ${chiliVoltage}V`,
      kitchenNote: 'Cấu hình từ Buồng Broth Synthesizer',
      quantity: 1,
    });
    if (ok) {
      setUploaded(true);
      window.setTimeout(() => setUploaded(false), 1400);
    }
  };

  return (
    <section id="buong-pha-che-ramen" className={theme.sectionMatrix}>
      <div className={theme.container}>
        <span className={theme.hudChipEyebrow}>
          <Sliders size={13} /> BROTH TELEMETRY SYNTHESIZER // TÙY BIẾN THÔNG SỐ TÔ RAMEN
        </span>
        <h2 className={theme.futuristicHeading}>
          Hiệu Chỉnh Nồng Độ Nước Dùng, Độ Đàn Hồi Sợi Mì &amp; Điện Áp Dầu Ớt
        </h2>
        <p className={theme.readableLead}>
          Thiết kế công thức tô Ramen đêm theo đúng khẩu vị cá nhân của bạn — mọi thông số hiển thị
          trực quan, rõ ràng và đẩy thẳng vào Data Cartridge chỉ với một thao tác.
        </p>

        <div className={theme.synthConsoleGrid}>
          <div className={theme.hudPanel}>
            <div>
              <label className={theme.fieldLabel}>1. CHỌN LÕI NƯỚC DÙNG (BROTH CORE)</label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {CYBER_SYNTH_BROTHS.map((b, idx) => {
                  const active = idx === brothIdx;
                  return (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setBrothIdx(idx)}
                      style={{
                        padding: '11px 14px',
                        borderRadius: 8,
                        border: active
                          ? '1.5px solid var(--cp-cyan)'
                          : '1px solid rgba(148, 163, 184, 0.25)',
                        background: active
                          ? 'rgba(0, 240, 255, 0.11)'
                          : '#070918',
                        color: '#f8fafc',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        cursor: 'pointer',
                        textAlign: 'left',
                      }}
                    >
                      <span>
                        <strong style={{ fontFamily: 'var(--cp-mono)', color: 'var(--cp-purple-soft)', marginRight: 8 }}>
                          {b.code}
                        </strong>
                        {b.label}
                      </span>
                      {b.extraPrice > 0 && (
                        <strong style={{ fontFamily: 'var(--cp-mono)', color: 'var(--cp-cyan)' }}>
                          +{formatEur(b.extraPrice)}
                        </strong>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className={theme.fieldTwoCol}>
              <div>
                <label className={theme.fieldLabel}>2. ĐỘ ĐÀN HỒI SỢI MÌ</label>
                <select
                  className={theme.hudSelect}
                  value={firmness}
                  onChange={(e) => setFirmness(e.target.value as typeof firmness)}
                >
                  <option value="Katame (Dai giòn)">Katame (Dai giòn)</option>
                  <option value="Futsu (Chuẩn)">Futsu (Chuẩn)</option>
                  <option value="Yawarakame (Mềm)">Yawarakame (Mềm)</option>
                </select>
              </div>

              <div>
                <label className={theme.fieldLabel}>3. ĐIỆN ÁP DẦU ỚT RAYU</label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
                  {([0, 120, 240] as const).map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setChiliVoltage(v)}
                      className={`${theme.neonBtn} ${
                        chiliVoltage === v ? theme.neonBtnCyan : ''
                      }`}
                    >
                      {v}V
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Live Telemetry Readout Monitor */}
          <CyberNeonCard>
            <div style={{ padding: 26, display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontFamily: 'var(--cp-mono)', fontSize: 12, color: 'var(--cp-cyan)' }}>
                  LIVE TELEMETRY MONITOR
                </span>
                <span style={{ fontFamily: 'var(--cp-mono)', fontSize: 12, color: 'var(--cp-purple-soft)' }}>
                  {selectedBroth.code}
                </span>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                  <span>Độ sánh Umami (Collagen Density)</span>
                  <strong>{selectedBroth.densityPct}%</strong>
                </div>
                <div className={theme.telemetryGaugeBar}>
                  <div
                    className={theme.telemetryGaugeFill}
                    style={{ width: `${selectedBroth.densityPct}%` }}
                  />
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                  <span>Cường độ cay (Thermal Voltage)</span>
                  <strong>{chiliVoltage}V / 240V</strong>
                </div>
                <div className={theme.telemetryGaugeBar}>
                  <div
                    className={theme.telemetryGaugeFill}
                    style={{ width: `${Math.max(12, Math.round((chiliVoltage / 240) * 100))}%` }}
                  />
                </div>
              </div>

              <p style={{ margin: 0, fontSize: 14, color: 'var(--cp-copy)', lineHeight: 1.6 }}>
                Cấu hình hiện tại: <strong>{selectedBroth.label}</strong>, sợi mì{' '}
                <strong>{firmness}</strong>, dầu ớt <strong>{chiliVoltage}V</strong>.
              </p>

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingTop: 12,
                  borderTop: '1px solid rgba(148, 163, 184, 0.2)',
                }}
              >
                <strong className={theme.priceElectric}>{formatEur(totalPrice)}</strong>
                <button
                  type="button"
                  className={`${theme.neonBtn} ${theme.neonBtnPurple}`}
                  onClick={handleSynthesizeBowl}
                >
                  {uploaded ? '✓ ĐÃ NẠP CARTRIDGE' : '+ NẠP VÀO CARTRIDGE'}
                </button>
              </div>
            </div>
          </CyberNeonCard>
        </div>
      </div>
    </section>
  );
};

/* ============================================================================
   REUSABLE CYBERPUNK RESTAURANT SECTIONS
   ============================================================================ */

export const CyberpunkMenuSection: React.FC<{ standalone?: boolean }> = ({
  standalone = false,
}) => {
  useDocumentTheme(
    standalone
      ? 'Synth Menu 2099 — Neo-Tokyo Cyberpunk Restaurant'
      : 'Neo-Tokyo 2099 — Cyberpunk Ramen & Neon Izakaya',
    '#060713'
  );
  const menu = useTemplateMenu('cyberpunk');
  const cart = useTemplateCart('cyberpunk');
  const [addedId, setAddedId] = useState<string | null>(null);

  const handleQuickAdd = (dish: (typeof menu.dishes)[number]) => {
    const ok = cart.quickAddDish(dish, 1);
    if (ok) {
      setAddedId(dish.id);
      window.setTimeout(() => setAddedId((p) => (p === dish.id ? null : p)), 1200);
    }
  };

  return (
    <section id="synth-menu-2099" className={theme.sectionVoid}>
      <div className={theme.container}>
        <span className={theme.hudChipEyebrow}>
          <Cpu size={13} /> CULINARY DATABASE // HIỆU ỨNG NEON HOVER &amp; ĐỘ TƯƠNG PHẢN CAO
        </span>
        <h2 className={theme.futuristicHeading}>
          {standalone
            ? 'Toàn Bộ Thực Đơn Synth-Ramen, Plasma Izakaya & Neon Elixirs'
            : 'Thực Đơn Đêm Neo-Tokyo — Trình Bày Rõ Ràng, Bắt Sáng Viền Neon'}
        </h2>
        <p className={theme.readableLead}>
          Mỗi thẻ món sử dụng nền tối lì độ tương phản cao giúp đọc rõ từng thành phần và giá tiền,
          kết hợp viền hào quang Tím – Xanh Điện phát sáng mượt mà khi di chuột.
        </p>

        <div className={theme.cyberFilterDeck}>
          <div className={theme.cyberCatRow} role="tablist" aria-label="Danh mục món Neo-Tokyo">
            <button
              type="button"
              className={`${theme.cyberCatTab} ${
                menu.category === 'all' ? theme.cyberCatTabActive : ''
              }`}
              onClick={() => menu.setCategory('all')}
            >
              [ALL] TOÀN BỘ MÓN
            </button>
            {menu.categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`${theme.cyberCatTab} ${
                  menu.category === cat.id ? theme.cyberCatTabActive : ''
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
                color="#7dd3fc"
                style={{ position: 'absolute', left: 12, top: 13 }}
              />
              <input
                type="search"
                className={theme.hudInput}
                style={{ paddingLeft: 34 }}
                placeholder="Tìm Tonkotsu, Yuzu, Gyoza..."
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
                fontWeight: 600,
                color: 'var(--cp-cyan-soft)',
                cursor: 'pointer',
              }}
            >
              <input
                type="checkbox"
                checked={menu.onlyVegetarian}
                onChange={(e) => menu.setOnlyVegetarian(e.target.checked)}
              />
              <Leaf size={14} color="#c084fc" />
              <span>Plant-Synth (Chay)</span>
            </label>
          </div>
        </div>

        {cart.cartError && (
          <div
            style={{
              padding: 13,
              borderRadius: 8,
              border: '1px solid #f472b6',
              background: 'rgba(244, 114, 182, 0.12)',
              color: '#fbcfe8',
              marginBottom: 20,
              fontSize: 14,
            }}
          >
            {cart.cartError}
          </div>
        )}

        {menu.dishes.length === 0 ? (
          <div className={theme.hudPanel} style={{ textAlign: 'center', padding: 44 }}>
            <p style={{ color: 'var(--cp-copy)', margin: '0 0 14px' }}>
              Không tìm thấy dữ liệu món ăn khớp bộ lọc hiện tại.
            </p>
            <div>
              <button
                type="button"
                className={`${theme.neonBtn} ${theme.neonBtnCyan}`}
                onClick={menu.resetFilters}
              >
                Khôi Phục Toàn Bộ Danh Mục
              </button>
            </div>
          </div>
        ) : (
          <div className={theme.cyberDishGrid}>
            {menu.dishes.map((dish) => (
              <CyberNeonCard key={dish.id}>
                <div style={{ padding: 12, display: 'flex', flexDirection: 'column', height: '100%' }}>
                  <Link
                    to={`/templates/cyberpunk/menu/${dish.slug}`}
                    className={theme.cyberDishImgWrap}
                    style={{ display: 'block' }}
                  >
                    <img
                      src={dish.images[0]}
                      alt={dish.name}
                      loading="lazy"
                      className={theme.cyberDishImg}
                    />
                    {dish.badge && (
                      <span
                        style={{
                          position: 'absolute',
                          top: 10,
                          left: 10,
                          background: 'rgba(6, 7, 19, 0.9)',
                          border: '1px solid var(--cp-cyan)',
                          color: 'var(--cp-cyan)',
                          fontFamily: 'var(--cp-mono)',
                          fontSize: 11,
                          fontWeight: 700,
                          padding: '3px 9px',
                          borderRadius: 4,
                        }}
                      >
                        {dish.badge}
                      </span>
                    )}
                  </Link>

                  <div className={theme.cyberCardBody}>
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
                          fontFamily: 'var(--cp-mono)',
                          fontSize: 11,
                          color: 'var(--cp-purple-soft)',
                        }}
                      >
                        {dish.subtitle}
                      </span>
                      {dish.availability === 'limited' && (
                        <span
                          style={{
                            fontFamily: 'var(--cp-mono)',
                            fontSize: 11,
                            color: '#fde047',
                          }}
                        >
                          CÒN {dish.remainingPortions} SUẤT
                        </span>
                      )}
                    </div>

                    <Link
                      to={`/templates/cyberpunk/menu/${dish.slug}`}
                      className={theme.cyberDishLink}
                    >
                      {dish.name}
                    </Link>

                    <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.65, color: 'var(--cp-copy)' }}>
                      {dish.shortDesc}
                    </p>

                    {dish.drinkPairing && (
                      <div className={theme.elixirPairingBox}>
                        Elixir gợi ý: <strong>{dish.drinkPairing.name}</strong> (+
                        {formatEur(dish.drinkPairing.extraPrice)})
                      </div>
                    )}

                    <div className={theme.cyberCardFooter}>
                      <div>
                        <span className={theme.priceElectric}>{formatEur(dish.price)}</span>
                        <small style={{ display: 'block', fontSize: 11.5, color: 'var(--cp-muted)' }}>
                          Chiết xuất ~{dish.prepMinutes} phút
                        </small>
                      </div>

                      <div style={{ display: 'flex', gap: 8 }}>
                        <Link
                          to={`/templates/cyberpunk/menu/${dish.slug}`}
                          className={theme.neonBtn}
                          style={{ height: 38, padding: '0 12px', fontSize: 12 }}
                        >
                          Thông Số
                        </Link>
                        <button
                          type="button"
                          className={`${theme.neonBtn} ${theme.neonBtnPurple}`}
                          style={{ height: 38, padding: '0 14px', fontSize: 12 }}
                          onClick={() => handleQuickAdd(dish)}
                        >
                          {addedId === dish.id ? '✓ ĐÃ NẠP' : '+ NẠP MÓN'}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </CyberNeonCard>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export const CyberpunkBookingSection: React.FC = () => {
  const booking = useTemplateBooking('cyberpunk');

  return (
    <section id="dat-khoang-pod" className={theme.sectionMatrix}>
      <div className={theme.container}>
        <span className={theme.hudChipEyebrow}>POD RESERVATION // GIỮ KHOANG ÁNH SÁNG NEON</span>
        <h2 className={theme.futuristicHeading}>
          Đặt Ghế Quầy Bar Xanh Điện, Khoang Pod Kính Mờ Neon Tím Hoặc Command Lounge
        </h2>

        <div className={theme.twoColHud} style={{ marginTop: 28 }}>
          <div>
            {booking.zones.map((zone) => {
              const selected = booking.seatingZoneId === zone.id;
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => booking.selectZone(zone.id)}
                  className={`${theme.podZoneBtn} ${
                    selected ? theme.podZoneSelected : ''
                  }`}
                >
                  <img src={zone.image} alt={zone.name} className={theme.podZoneThumb} />
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                      <strong style={{ fontFamily: 'var(--cp-display)', fontSize: 16.5 }}>
                        {zone.name}
                      </strong>
                      <span style={{ fontFamily: 'var(--cp-mono)', fontSize: 11.5, color: 'var(--cp-cyan)', flexShrink: 0 }}>
                        {zone.capacityLabel}
                      </span>
                    </div>
                    <p style={{ margin: '5px 0 0', fontSize: 13.5, color: 'var(--cp-copy)', lineHeight: 1.55 }}>
                      {zone.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className={theme.hudPanel}>
            {booking.confirmedBooking ? (
              <div>
                <span className={theme.hudChipEyebrow}>
                  POD LOCKED // {booking.confirmedBooking.bookingRef}
                </span>
                <h3 style={{ fontFamily: 'var(--cp-display)', fontSize: 25, margin: '0 0 10px' }}>
                  Xác Nhận Kết Nối, {booking.confirmedBooking.guestName}!
                </h3>
                <p style={{ color: 'var(--cp-copy)', lineHeight: 1.75, margin: '0 0 18px' }}>
                  Khoang dành cho <strong>{booking.confirmedBooking.guests} khách</strong> tại{' '}
                  <strong style={{ color: 'var(--cp-cyan)' }}>
                    {booking.confirmedBooking.seatingZoneName}
                  </strong>{' '}
                  lúc <strong>{booking.confirmedBooking.timeSlot}</strong> ngày{' '}
                  <strong>{booking.confirmedBooking.date}</strong> đã được kích hoạt.
                </p>
                <button
                  type="button"
                  className={`${theme.neonBtn} ${theme.neonBtnPurple}`}
                  onClick={booking.resetConfirmedBooking}
                >
                  Đặt Thêm Khoang Khác
                </button>
              </div>
            ) : (
              <form
                onSubmit={booking.submitBooking}
                style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
              >
                <div className={theme.fieldTwoCol}>
                  <div>
                    <label className={theme.fieldLabel}>TÊN NGƯỜI ĐẶT KHOANG *</label>
                    <input
                      className={theme.hudInput}
                      placeholder="VD: Kiệt Lâm"
                      value={booking.guestName}
                      onChange={(e) => booking.setGuestName(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={theme.fieldLabel}>SỐ ĐIỆN THOẠI *</label>
                    <input
                      className={theme.hudInput}
                      placeholder="0909209900"
                      value={booking.phone}
                      onChange={(e) => booking.setPhone(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={theme.fieldLabel}>NGÀY KẾT NỐI *</label>
                    <input
                      type="date"
                      min={booking.today}
                      className={theme.hudInput}
                      value={booking.date}
                      onChange={(e) => booking.setDate(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={theme.fieldLabel}>KHUNG GIỜ *</label>
                    <select
                      className={theme.hudSelect}
                      value={booking.timeSlot}
                      onChange={(e) => booking.setTimeSlot(e.target.value)}
                    >
                      {booking.timeSlots.map((slot) => (
                        <option key={slot.time} value={slot.time} disabled={slot.isFull}>
                          {slot.label} (còn {slot.remainingTables} khoang)
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className={theme.fieldLabel}>
                      SỐ KHÁCH ({booking.activeZone?.minGuests}–{booking.activeZone?.maxGuests}) *
                    </label>
                    <input
                      type="number"
                      min={booking.activeZone?.minGuests ?? 1}
                      max={booking.activeZone?.maxGuests ?? 12}
                      className={theme.hudInput}
                      value={booking.guests}
                      onChange={(e) => booking.setGuests(Number(e.target.value))}
                    />
                  </div>
                  <div>
                    <label className={theme.fieldLabel}>CHẾ ĐỘ TRẢI NGHIỆM</label>
                    <select
                      className={theme.hudSelect}
                      value={booking.occasion}
                      onChange={(e) => booking.setOccasion(e.target.value)}
                    >
                      <option>Ăn đêm Ramen &amp; Neon Mocktail</option>
                      <option>Hẹn hò Khoang Pod Kính Mờ riêng tư</option>
                      <option>Họp nhóm sáng tạo / Game Dev</option>
                      <option>Tiệc sinh nhật Cyber Lounge</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className={theme.fieldLabel}>GHI CHÚ CẤU HÌNH BÀN</label>
                  <textarea
                    className={theme.hudTextarea}
                    placeholder="VD: Chọn khoang có ổ cắm sạc Laptop, giảm ánh sáng đèn trần..."
                    value={booking.specialRequest}
                    onChange={(e) => booking.setSpecialRequest(e.target.value)}
                  />
                </div>

                {booking.bookingError && (
                  <div style={{ color: '#f472b6', fontSize: 13.5 }}>{booking.bookingError}</div>
                )}

                <button
                  type="submit"
                  className={`${theme.neonBtn} ${theme.neonBtnPurple}`}
                  style={{ height: 46 }}
                >
                  XÁC NHẬN KÍCH HOẠT KHOANG POD
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export const CyberpunkPromotionsSection: React.FC = () => {
  const cart = useTemplateCart('cyberpunk');
  const navigate = useNavigate();
  const [copied, setCopied] = useState<string | null>(null);
  const [msg, setMsg] = useState('');

  return (
    <section className={theme.sectionVoid}>
      <div className={theme.container}>
        <span className={theme.hudChipEyebrow}>ENCRYPTED CREDITS // MÃ TÍN DỤNG SECTOR-08</span>
        <h2 className={theme.futuristicHeading}>Thẻ Giải Mã Ưu Đãi Đêm Neo-Tokyo</h2>

        {msg && (
          <div
            style={{
              padding: 13,
              borderRadius: 8,
              border: '1px solid var(--cp-cyan)',
              background: 'rgba(0, 240, 255, 0.1)',
              color: '#ffffff',
              marginBottom: 20,
              fontSize: 14,
            }}
          >
            {msg}
          </div>
        )}

        <div className={theme.threeColHud} style={{ marginTop: 24 }}>
          {cart.vouchers.map((v) => (
            <CyberNeonCard key={v.code}>
              <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 12, height: '100%', boxSizing: 'border-box' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span
                    style={{
                      background: 'rgba(176, 38, 255, 0.24)',
                      border: '1px solid var(--cp-purple-soft)',
                      color: '#ffffff',
                      fontFamily: 'var(--cp-mono)',
                      fontSize: 12,
                      fontWeight: 700,
                      padding: '4px 10px',
                      borderRadius: 4,
                    }}
                  >
                    <Ticket size={12} style={{ verticalAlign: 'middle', marginRight: 5 }} />
                    {v.code}
                  </span>
                  <small style={{ fontFamily: 'var(--cp-mono)', color: 'var(--cp-cyan-soft)' }}>
                    MIN {formatEur(v.minOrderAmount)}
                  </small>
                </div>

                <h3 style={{ fontFamily: 'var(--cp-display)', fontSize: 19.5, margin: 0, lineHeight: 1.35 }}>
                  {v.title}
                </h3>
                <p style={{ margin: 0, fontSize: 13.8, color: 'var(--cp-copy)', lineHeight: 1.6 }}>
                  {v.subtitle}
                </p>

                <div style={{ display: 'flex', gap: 8, marginTop: 'auto', paddingTop: 10 }}>
                  <button
                    type="button"
                    className={theme.neonBtn}
                    onClick={() => {
                      navigator.clipboard?.writeText(v.code).catch(() => {});
                      setCopied(v.code);
                      window.setTimeout(() => setCopied(null), 1300);
                    }}
                  >
                    <Copy size={13} /> {copied === v.code ? 'COPIED' : 'COPY'}
                  </button>
                  <button
                    type="button"
                    className={`${theme.neonBtn} ${theme.neonBtnCyan}`}
                    onClick={() => {
                      const ok = cart.applyVoucher(v.code);
                      if (ok) {
                        navigate('/templates/cyberpunk/cart');
                      } else {
                        setMsg(
                          `Hãy nạp món vào Data Cartridge từ ${formatEur(
                            v.minOrderAmount
                          )} trước khi kích hoạt mã ${v.code}.`
                        );
                      }
                    }}
                  >
                    KÍCH HOẠT
                  </button>
                </div>
              </div>
            </CyberNeonCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export const CyberpunkReviewsAndContactSection: React.FC<{
  mode?: 'both' | 'reviews' | 'contact';
}> = ({ mode = 'both' }) => {
  const { user } = useSharedAuth();
  const engagement = useTemplateEngagement('cyberpunk');

  const [revName, setRevName] = useState(user?.fullName ?? '');
  const [revRole, setRevRole] = useState('Netrunner tại Khoang Pod Tím');
  const [revRating, setRevRating] = useState(5);
  const [revText, setRevText] = useState('');

  const [cName, setCName] = useState(user?.fullName ?? '');
  const [cInfo, setCInfo] = useState(user?.email ?? '');
  const [cTopic, setCTopic] = useState('Đặt trọn Command Lounge cho sự kiện ra mắt Game/Tech');
  const [cMsg, setCMsg] = useState('');

  return (
    <>
      {(mode === 'both' || mode === 'reviews') && (
        <section className={theme.sectionMatrix}>
          <div className={theme.container}>
            <span className={theme.hudChipEyebrow}>
              NETRUNNER LOGS // ĐIỂM TÍN NHIỆM {engagement.averageRating} / 5.0 ★
            </span>
            <h2 className={theme.futuristicHeading}>Nhật Ký Truyền Tin Từ Thực Khách Đêm</h2>

            <div className={theme.twoColHud} style={{ marginTop: 24 }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {engagement.reviews.map((rv) => (
                  <blockquote key={rv.id} className={theme.hudPanel} style={{ margin: 0 }}>
                    <div style={{ color: '#00f0ff' }}>
                      {Array.from({ length: rv.rating }).map((_, idx) => (
                        <Star key={idx} size={14} fill="#00f0ff" style={{ marginRight: 3 }} />
                      ))}
                    </div>
                    <p style={{ margin: 0, fontSize: 15.5, lineHeight: 1.65, color: '#f8fafc' }}>
                      “{rv.comment}”
                    </p>
                    <footer style={{ fontFamily: 'var(--cp-mono)', fontSize: 12, color: 'var(--cp-copy)' }}>
                      <strong style={{ color: 'var(--cp-purple-soft)' }}>{rv.authorName}</strong> //{' '}
                      {rv.occasionOrRole} ({rv.createdAt})
                    </footer>
                  </blockquote>
                ))}
              </div>

              <div className={theme.hudPanel}>
                <h3 style={{ fontFamily: 'var(--cp-display)', fontSize: 21, margin: 0 }}>
                  Ghi Nhật Ký Trải Nghiệm Mới
                </h3>
                <input
                  className={theme.hudInput}
                  placeholder="Tên hoặc Callsign của bạn *"
                  value={revName}
                  onChange={(e) => setRevName(e.target.value)}
                />
                <div className={theme.fieldTwoCol}>
                  <input
                    className={theme.hudInput}
                    placeholder="Khoang Pod đã ngồi"
                    value={revRole}
                    onChange={(e) => setRevRole(e.target.value)}
                  />
                  <select
                    className={theme.hudSelect}
                    value={revRating}
                    onChange={(e) => setRevRating(Number(e.target.value))}
                  >
                    {[5, 4, 3, 2, 1].map((n) => (
                      <option key={n} value={n}>
                        {n} Sao Tín Nhiệm
                      </option>
                    ))}
                  </select>
                </div>
                <textarea
                  className={theme.hudTextarea}
                  placeholder="Chia sẻ cảm nhận về nước hầm Ramen, Gyoza đế lưới và không gian ánh sáng..."
                  value={revText}
                  onChange={(e) => setRevText(e.target.value)}
                />
                {engagement.reviewError && (
                  <div style={{ color: '#f472b6', fontSize: 13.5 }}>{engagement.reviewError}</div>
                )}
                <button
                  type="button"
                  className={`${theme.neonBtn} ${theme.neonBtnPurple}`}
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
                  Truyền Nhật Ký Lên Hệ Thống
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {(mode === 'both' || mode === 'contact') && (
        <section className={theme.sectionVoid} style={{ borderBottom: 'none' }}>
          <div className={theme.container}>
            <div className={theme.twoColHud}>
              <div>
                <span className={theme.hudChipEyebrow}>UPLINK &amp; COORDINATES // SECTOR-08</span>
                <h2 className={theme.futuristicHeading}>Tọa Độ Trạm Bờ Sông &amp; Kênh Kết Nối Sự Kiện</h2>
                <p className={theme.readableLead} style={{ marginBottom: 22 }}>
                  Tọa lạc ngay trục đường ven sông Tôn Đức Thắng rực ánh đèn cao ốc, mở cửa đón khách
                  đến tận 04:00 sáng mỗi ngày.
                </p>

                <div className={theme.hudPanel}>
                  <div>
                    <MapPin size={15} color="#00f0ff" style={{ verticalAlign: 'middle', marginRight: 8 }} />
                    Sector 07 — 209 Tôn Đức Thắng, Quận 1, TP. Hồ Chí Minh
                  </div>
                  <div>
                    <Phone size={15} color="#00f0ff" style={{ verticalAlign: 'middle', marginRight: 8 }} />
                    Hotline Trực Đêm: 028 2099 7700
                  </div>
                  <div>
                    <Clock size={15} color="#00f0ff" style={{ verticalAlign: 'middle', marginRight: 8 }} />
                    Hàng ngày · 17:00 chiều – 04:00 rạng sáng
                  </div>
                </div>
              </div>

              <div className={theme.hudPanel}>
                <h3 style={{ fontFamily: 'var(--cp-display)', fontSize: 21, margin: 0 }}>
                  Gửi Tín Hiệu Đặt Tiệc Tech / Sự Kiện Riêng
                </h3>
                {engagement.lastSubmittedContact ? (
                  <div>
                    <p style={{ color: 'var(--cp-copy)', lineHeight: 1.7 }}>
                      Đã tiếp nhận gói tin mã{' '}
                      <strong style={{ color: 'var(--cp-cyan)' }}>
                        {engagement.lastSubmittedContact.inquiryId}
                      </strong>
                      . Điều phối viên Sector-08 sẽ liên hệ qua{' '}
                      <strong>{engagement.lastSubmittedContact.emailOrPhone}</strong>.
                    </p>
                    <button
                      type="button"
                      className={theme.neonBtn}
                      onClick={engagement.resetContactSuccess}
                    >
                      Gửi Tín Hiệu Mới
                    </button>
                  </div>
                ) : (
                  <>
                    <input
                      className={theme.hudInput}
                      placeholder="Họ và tên người liên hệ *"
                      value={cName}
                      onChange={(e) => setCName(e.target.value)}
                    />
                    <input
                      className={theme.hudInput}
                      placeholder="Email hoặc Số điện thoại *"
                      value={cInfo}
                      onChange={(e) => setCInfo(e.target.value)}
                    />
                    <select
                      className={theme.hudSelect}
                      value={cTopic}
                      onChange={(e) => setCTopic(e.target.value)}
                    >
                      <option>Đặt trọn Command Lounge cho sự kiện ra mắt Game/Tech</option>
                      <option>Đặt phần ăn đêm Ramen Box cho team trực dự án</option>
                      <option>Tư vấn thực đơn riêng tư cho nhóm đông</option>
                    </select>
                    <textarea
                      className={theme.hudTextarea}
                      placeholder="Chi tiết yêu cầu, số lượng khách và khung giờ (tối thiểu 10 ký tự) *"
                      value={cMsg}
                      onChange={(e) => setCMsg(e.target.value)}
                    />
                    {engagement.contactError && (
                      <div style={{ color: '#f472b6', fontSize: 13.5 }}>
                        {engagement.contactError}
                      </div>
                    )}
                    <button
                      type="button"
                      className={`${theme.neonBtn} ${theme.neonBtnCyan}`}
                      onClick={() =>
                        engagement.sendContact({
                          name: cName,
                          emailOrPhone: cInfo,
                          topic: cTopic,
                          message: cMsg,
                        })
                      }
                    >
                      <Send size={14} /> TRUYỀN TÍN HIỆU TỚI SECTOR-08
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
   1. FLAGSHIP HOMEPAGE (/templates/cyberpunk)
   ============================================================================ */
export const CyberpunkHomeView: React.FC = () => {
  useDocumentTheme('Neo-Tokyo 2099 — Cyberpunk Ramen & Neon Izakaya', '#060713');

  return (
    <div>
      {/* 1. CYBERPUNK HOLOGRAPHIC TERMINAL HERO (Particle Background + Controlled Glitch + Neon Hover) */}
      <section className={theme.cyberHeroSection}>
        <CyberParticleCanvas particleCount={36} />

        <div className={`${theme.container} ${theme.heroHudGrid}`}>
          <div>
            <span className={theme.hudChipEyebrow}>
              <Zap size={13} /> NEO-TOKYO SECTOR 08 // NEON PURPLE &amp; ELECTRIC BLUE
            </span>

            <h1 className={theme.heroSciFiTitle}>
              <CyberHudGlitch text="TRẠM MÌ ĐÊM TƯƠNG LAI 2099 — HẦM XƯƠNG PLASMA 24 GIỜ & ÁNH SÁNG NEON TÍM" />
            </h1>

            <p className={theme.readableLead} style={{ marginBottom: 28 }}>
              Trải nghiệm ẩm thực đêm Neo-Tokyo trong khoang Pod kính mờ hiện đại: nước hầm xương
              Tonkotsu dầu tỏi đen sánh quyện, Gyoza đế lưới giòn tan và thức uống Ultraviolet đổi
              màu rực rỡ.
            </p>

            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'center' }}>
              <StarBorder
                as="button"
                type="button"
                color="#00f0ff"
                trailColor="#b026ff"
                radius={8}
                thickness={1.5}
                hover="brighten"
                backgroundColor="#151030"
                textColor="#ffffff"
                style={{
                  height: 48,
                  padding: '0 22px',
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 13,
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                }}
                onClick={() => scrollToSection('synth-menu-2099')}
              >
                TRUY CẬP SYNTH MENU <ArrowRight size={15} />
              </StarBorder>

              <button
                type="button"
                className={`${theme.neonBtn} ${theme.neonBtnCyan}`}
                style={{ height: 48, padding: '0 20px' }}
                onClick={() => scrollToSection('buong-pha-che-ramen')}
              >
                TỰ PHA THÔNG SỐ TÔ RAMEN
              </button>
            </div>

            <div className={theme.telemetryReadoutRow}>
              <div>
                <strong style={{ fontFamily: 'var(--cp-mono)', fontSize: 24, color: 'var(--cp-cyan)', display: 'block' }}>
                  24.0H
                </strong>
                <span style={{ fontSize: 12.5, color: 'var(--cp-copy)' }}>
                  Chiết xuất nước hầm xương áp suất cao
                </span>
              </div>
              <div>
                <strong style={{ fontFamily: 'var(--cp-mono)', fontSize: 24, color: 'var(--cp-purple-soft)', display: 'block' }}>
                  04:00 AM
                </strong>
                <span style={{ fontSize: 12.5, color: 'var(--cp-copy)' }}>
                  Đón thực khách xuyên màn đêm
                </span>
              </div>
              <div>
                <strong style={{ fontFamily: 'var(--cp-mono)', fontSize: 24, color: 'var(--cp-cyan)', display: 'block' }}>
                  AAA+
                </strong>
                <span style={{ fontSize: 12.5, color: 'var(--cp-copy)' }}>
                  Ánh sáng HUD dịu mắt dễ đọc
                </span>
              </div>
            </div>
          </div>

          <div className={theme.holoViewportFrame}>
            <img
              src={IMG.japanese.ramen}
              alt="Tô mì Plasma Black-Garlic Tonkotsu Ramen 2099"
              className={theme.holoHeroImg}
            />
            <div
              style={{
                marginTop: 12,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                fontFamily: 'var(--cp-mono)',
                fontSize: 12,
                color: 'var(--cp-copy)',
              }}
            >
              <span>UNIT #CP-01 // PLASMA TONKOTSU</span>
              <span style={{ color: 'var(--cp-cyan)', fontWeight: 700 }}>TEMP: 88.5°C</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. HIGH-LEGIBILITY CYBER MENU WITH NEON HOVER */}
      <CyberpunkMenuSection />

      {/* 3. INTERACTIVE RAMEN TELEMETRY SYNTHESIZER */}
      <CyberBrothSynthesizerSection />

      {/* 4. ENCRYPTED CREDIT VOUCHERS */}
      <CyberpunkPromotionsSection />

      {/* 5. NEON POD & COMMAND LOUNGE BOOKING */}
      <CyberpunkBookingSection />

      {/* 6 & 7. NETRUNNER LOGS & SECTOR COORDINATES */}
      <CyberpunkReviewsAndContactSection mode="both" />
    </div>
  );
};

/* ============================================================================
   2. DEDICATED DISH DETAIL VIEW (/templates/cyberpunk/menu/:dishSlug)
   ============================================================================ */
export const CyberpunkDishDetailView: React.FC = () => {
  const { dishSlug } = useParams<{ dishSlug: string }>();
  const navigate = useNavigate();
  const menu = useTemplateMenu('cyberpunk');
  const cart = useTemplateCart('cyberpunk');

  const dish = dishSlug ? menu.findDishBySlug(dishSlug) : undefined;
  useDocumentTheme(
    dish ? `${dish.name} — Neo-Tokyo 2099` : 'Synth Menu — Neo-Tokyo 2099',
    '#060713'
  );

  const [choiceId, setChoiceId] = useState<string>(
    dish?.optionGroups[0]?.choices[0]?.id ?? ''
  );
  const [withElixir, setWithElixir] = useState(false);
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState('');
  const [added, setAdded] = useState(false);

  if (!dish) {
    return (
      <div className={theme.container} style={{ padding: '72px 26px' }}>
        <div className={theme.hudPanel} style={{ textAlign: 'center', padding: 48 }}>
          <h1 className={theme.futuristicHeading}>404 // KHÔNG TÌM THẤY MÃ MÓN TRONG CƠ SỞ DỮ LIỆU</h1>
          <div>
            <Link
              to="/templates/cyberpunk/menu"
              className={`${theme.neonBtn} ${theme.neonBtnCyan}`}
            >
              <ArrowLeft size={14} /> Quay Lại Synth Menu
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const group = dish.optionGroups[0];
  const picked = group?.choices.find((c) => c.id === choiceId) ?? group?.choices[0];
  const choiceExtra = picked?.extraPrice ?? 0;
  const drinkExtra = withElixir && dish.drinkPairing ? dish.drinkPairing.extraPrice : 0;
  const unitPrice = dish.price + choiceExtra + drinkExtra;

  const handleAddConfigured = () => {
    const parts: string[] = [];
    if (picked) parts.push(picked.label);
    if (withElixir && dish.drinkPairing) parts.push(`Kèm ${dish.drinkPairing.name}`);

    const ok = cart.addConfiguredItem({
      dishId: dish.id,
      slug: dish.slug,
      name: dish.name,
      image: dish.images[0],
      basePrice: dish.price,
      optionsExtra: choiceExtra + drinkExtra,
      selectedOptionsLabel: parts.join(' · ') || 'Cấu hình chuẩn Neo-Tokyo 2099',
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
          className={theme.neonBtn}
          onClick={() => navigate('/templates/cyberpunk/menu')}
        >
          <ArrowLeft size={14} /> Synth Menu 2099
        </button>
      </div>

      <div className={theme.detailSplit}>
        <div>
          <div
            style={{
              borderRadius: 10,
              overflow: 'hidden',
              border: '1.5px solid var(--cp-cyan)',
              background: '#0c0f24',
            }}
          >
            <DishZoomLens src={dish.images[0]} alt={dish.name} zoom={1.9} />
          </div>

          <div className={theme.hudPanel} style={{ marginTop: 20 }}>
            <span className={theme.fieldLabel}>SPECS &amp; INGREDIENT MATRIX</span>
            <p style={{ margin: 0, color: 'var(--cp-copy)', lineHeight: 1.7 }}>
              {dish.storyDesc || dish.shortDesc}
            </p>
            <div className={theme.fieldTwoCol} style={{ marginTop: 8, fontSize: 13.5 }}>
              <div>
                <strong style={{ color: 'var(--cp-cyan-soft)' }}>Thành phần:</strong>
                <ul style={{ paddingLeft: 18, color: 'var(--cp-copy)', margin: '6px 0 0' }}>
                  {dish.ingredients.map((ing) => (
                    <li key={ing}>{ing}</li>
                  ))}
                </ul>
              </div>
              <div>
                <strong style={{ color: 'var(--cp-cyan-soft)' }}>Cảnh báo dị ứng:</strong>
                {dish.allergens.length === 0 ? (
                  <p style={{ color: 'var(--cp-copy)', margin: '6px 0 0' }}>
                    Không chứa thành phần dị ứng phổ biến.
                  </p>
                ) : (
                  <ul style={{ paddingLeft: 18, color: 'var(--cp-copy)', margin: '6px 0 0' }}>
                    {dish.allergens.map((al) => (
                      <li key={al}>{al}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className={theme.hudPanel}>
          <span style={{ fontFamily: 'var(--cp-mono)', fontSize: 12, color: 'var(--cp-purple-soft)' }}>
            {dish.subtitle}
          </span>
          <h1 style={{ fontFamily: 'var(--cp-display)', fontSize: 30, margin: 0, lineHeight: 1.24 }}>
            {dish.name}
          </h1>
          <p style={{ margin: 0, color: 'var(--cp-copy)', lineHeight: 1.68 }}>{dish.shortDesc}</p>

          <div style={{ display: 'flex', gap: 18, fontFamily: 'var(--cp-mono)', fontSize: 12.5, color: 'var(--cp-cyan)' }}>
            <span>
              <Clock size={14} style={{ verticalAlign: 'middle' }} /> {dish.prepMinutes} PHÚT
            </span>
            {dish.kcal && (
              <span>
                <Flame size={14} style={{ verticalAlign: 'middle' }} /> {dish.kcal} KCAL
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
                        borderRadius: 8,
                        border: isPicked
                          ? '1.5px solid var(--cp-cyan)'
                          : '1px solid rgba(148, 163, 184, 0.25)',
                        background: isPicked ? 'rgba(0, 240, 255, 0.11)' : '#070918',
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
                        <strong style={{ fontFamily: 'var(--cp-mono)', color: 'var(--cp-cyan)' }}>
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
                borderRadius: 8,
                background: 'rgba(176, 38, 255, 0.12)',
                border: '1px solid var(--cp-border-purple)',
                cursor: 'pointer',
              }}
            >
              <input
                type="checkbox"
                checked={withElixir}
                onChange={(e) => setWithElixir(e.target.checked)}
                style={{ marginRight: 8 }}
              />
              <strong style={{ color: '#ffffff' }}>
                Ghép đôi Elixir: {dish.drinkPairing.name} (+
                {formatEur(dish.drinkPairing.extraPrice)})
              </strong>
              <div style={{ fontSize: 12.5, color: 'var(--cp-copy)', marginTop: 4 }}>
                {dish.drinkPairing.note}
              </div>
            </label>
          )}

          <div>
            <label className={theme.fieldLabel}>GHI CHÚ TRUYỀN TỚI BUỒNG BẾP</label>
            <input
              className={theme.hudInput}
              placeholder="VD: Không hành xanh, để riêng dầu tỏi đen..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </div>

          {cart.cartError && (
            <div style={{ color: '#f472b6', fontSize: 13.5 }}>{cart.cartError}</div>
          )}

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingTop: 12,
              borderTop: '1px solid rgba(148, 163, 184, 0.2)',
            }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
              <button
                type="button"
                className={theme.neonBtn}
                onClick={() => setQty((q) => Math.max(1, q - 1))}
              >
                −
              </button>
              <strong style={{ fontFamily: 'var(--cp-mono)', fontSize: 18 }}>{qty}</strong>
              <button
                type="button"
                className={theme.neonBtn}
                onClick={() => setQty((q) => q + 1)}
              >
                +
              </button>
            </div>
            <strong className={theme.priceElectric} style={{ fontSize: 28 }}>
              {formatEur(unitPrice * qty)}
            </strong>
          </div>

          <div className={theme.fieldTwoCol}>
            <button
              type="button"
              className={`${theme.neonBtn} ${theme.neonBtnPurple}`}
              onClick={handleAddConfigured}
            >
              {added ? '✓ ĐÃ NẠP CARTRIDGE' : '+ NẠP CARTRIDGE'}
            </button>
            <button
              type="button"
              className={`${theme.neonBtn} ${theme.neonBtnCyan}`}
              onClick={() => {
                handleAddConfigured();
                navigate('/templates/cyberpunk/cart');
              }}
            >
              TRUYỀN LỆNH ĐẶT →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   3. DATA CARTRIDGE CART & CHECKOUT (/templates/cyberpunk/cart & /checkout)
   ============================================================================ */
export const CyberpunkCartCheckoutView: React.FC = () => {
  useDocumentTheme('Data Cartridge & Thanh Toán — Neo-Tokyo 2099', '#060713');
  const { user } = useSharedAuth();
  const cart = useTemplateCart('cyberpunk');

  const [fulfillment, setFulfillment] = useState<FulfillmentType>('dine_in_table');
  const [cName, setCName] = useState(user?.fullName ?? '');
  const [cPhone, setCPhone] = useState(user?.phone ?? '');
  const [cEmail, setCEmail] = useState(user?.email ?? '');
  const [cAddress, setCAddress] = useState(user?.defaultAddress ?? '');
  const [cBookingRef, setCBookingRef] = useState('');
  const [cNote, setCNote] = useState('');

  const pricing = cart.getPricingForFulfillment(fulfillment);

  return (
    <section className={theme.sectionVoid}>
      <div className={theme.container}>
        <span className={theme.hudChipEyebrow}>DATA CARTRIDGE CHECKOUT // SECTOR-08</span>
        <h1 className={theme.futuristicHeading}>Khoang Món Đã Nạp &amp; Xác Nhận Truyền Lệnh</h1>

        {cart.lastCreatedOrder ? (
          <div className={theme.hudPanel} style={{ maxWidth: 660, borderColor: 'var(--cp-cyan)' }}>
            <span className={theme.hudChipEyebrow}>
              TRANSMISSION COMPLETE // {cart.lastCreatedOrder.orderId}
            </span>
            <h2 style={{ fontFamily: 'var(--cp-display)', fontSize: 28, margin: 0 }}>
              Cảm Ơn Netrunner {cart.lastCreatedOrder.customerName}!
            </h2>
            <p style={{ color: 'var(--cp-copy)', lineHeight: 1.75, margin: 0 }}>
              Chế độ nhận món: <strong>{cart.lastCreatedOrder.addressOrPickupInfo}</strong> · Tổng
              giá trị:{' '}
              <strong style={{ color: 'var(--cp-cyan)' }}>
                {formatEur(cart.lastCreatedOrder.totalAmount)}
              </strong>
              .
            </p>
            <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
              <Link
                to="/templates/cyberpunk/menu"
                className={`${theme.neonBtn} ${theme.neonBtnPurple}`}
              >
                Quay Lại Synth Menu
              </Link>
              <Link to="/templates/cyberpunk/account" className={theme.neonBtn}>
                Xem Hồ Sơ SSO
              </Link>
            </div>
          </div>
        ) : cart.items.length === 0 ? (
          <div className={theme.hudPanel} style={{ textAlign: 'center', padding: 48 }}>
            <p style={{ color: 'var(--cp-copy)', marginBottom: 16 }}>
              Data Cartridge hiện chưa có dữ liệu món ăn nào.
            </p>
            <div>
              <Link
                to="/templates/cyberpunk/menu"
                className={`${theme.neonBtn} ${theme.neonBtnPurple}`}
              >
                Truy Cập Synth Menu 2099
              </Link>
            </div>
          </div>
        ) : (
          <div className={theme.twoColHud}>
            <div className={theme.hudPanel}>
              <h2 style={{ fontFamily: 'var(--cp-display)', fontSize: 22, margin: 0 }}>
                Danh Sách Món Đã Nạp ({cart.totalCount})
              </h2>

              {cart.items.map((item) => (
                <div
                  key={item.lineKey}
                  style={{
                    padding: '12px 0',
                    borderBottom: '1px solid rgba(148, 163, 184, 0.18)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: 12,
                  }}
                >
                  <div>
                    <strong style={{ fontSize: 16.5, display: 'block', color: '#ffffff' }}>
                      {item.name}
                    </strong>
                    <span style={{ fontSize: 12.5, color: 'var(--cp-copy)' }}>
                      {item.selectedOptionsLabel}
                    </span>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <strong className={theme.priceElectric} style={{ fontSize: 18 }}>
                      {formatEur((item.basePrice + item.optionsExtra) * item.quantity)}
                    </strong>
                    <div style={{ display: 'inline-flex', gap: 6, marginTop: 6 }}>
                      <button
                        type="button"
                        className={theme.neonBtn}
                        style={{ height: 28, padding: '0 9px' }}
                        onClick={() => cart.changeQty(item.lineKey, -1)}
                      >
                        −
                      </button>
                      <span style={{ fontFamily: 'var(--cp-mono)', padding: '3px 4px' }}>
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        className={theme.neonBtn}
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
                  className={theme.hudInput}
                  placeholder="Mã tín dụng (VD: NEON2099, WELCOME2EUR)"
                  value={cart.voucherCodeInput}
                  onChange={(e) => cart.setVoucherCodeInput(e.target.value)}
                />
                <button
                  type="button"
                  className={theme.neonBtn}
                  onClick={() => cart.applyVoucher()}
                >
                  ÁP MÃ
                </button>
              </div>
              {cart.appliedVoucher && (
                <div style={{ fontSize: 13.5, color: 'var(--cp-cyan)', fontWeight: 700 }}>
                  ✓ Đã giải mã {cart.appliedVoucher.code} (−{formatEur(cart.discountAmount)})
                </div>
              )}
            </div>

            <div className={theme.hudPanel}>
              <h2 style={{ fontFamily: 'var(--cp-display)', fontSize: 22, margin: 0 }}>
                Giao Thức Phục Vụ &amp; Xác Nhận
              </h2>

              <select
                className={theme.hudSelect}
                value={fulfillment}
                onChange={(e) => setFulfillment(e.target.value as FulfillmentType)}
              >
                <option value="dine_in_table">
                  Phục vụ tại Khoang Pod / Quầy Bar Sector-08 (0,00 € phí capsule)
                </option>
                <option value="delivery">
                  Giao Capsule Giữ Nhiệt 2 Ngăn Xuyên Đêm (Tách mì &amp; súp nóng)
                </option>
                <option value="pickup">
                  Nhận nhanh tại Cổng Express 209 Tôn Đức Thắng
                </option>
              </select>

              <div className={theme.fieldTwoCol}>
                <input
                  className={theme.hudInput}
                  placeholder="Họ và tên người nhận *"
                  value={cName}
                  onChange={(e) => setCName(e.target.value)}
                />
                <input
                  className={theme.hudInput}
                  placeholder="Số điện thoại *"
                  value={cPhone}
                  onChange={(e) => setCPhone(e.target.value)}
                />
              </div>

              <input
                className={theme.hudInput}
                placeholder="Email nhận biên nhận số (Tùy chọn)"
                value={cEmail}
                onChange={(e) => setCEmail(e.target.value)}
              />

              {fulfillment === 'delivery' && (
                <input
                  className={theme.hudInput}
                  placeholder="Địa chỉ nhận Capsule giữ nhiệt *"
                  value={cAddress}
                  onChange={(e) => setCAddress(e.target.value)}
                />
              )}

              {fulfillment === 'dine_in_table' && (
                <input
                  className={theme.hudInput}
                  placeholder="Mã đặt Khoang Pod trước (nếu có)"
                  value={cBookingRef}
                  onChange={(e) => setCBookingRef(e.target.value)}
                />
              )}

              <input
                className={theme.hudInput}
                placeholder="Ghi chú thêm đũa, giấy ăn, giảm cay..."
                value={cNote}
                onChange={(e) => setCNote(e.target.value)}
              />

              <div
                style={{
                  borderTop: '1px solid rgba(148, 163, 184, 0.2)',
                  paddingTop: 12,
                  fontSize: 14,
                  color: 'var(--cp-copy)',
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
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--cp-cyan)' }}>
                    <span>Tín dụng ưu đãi:</span>
                    <span>−{formatEur(cart.discountAmount)}</span>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Capsule giữ nhiệt 2 ngăn:</span>
                  <span>{formatEur(pricing.packagingFee)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Phí vận chuyển đêm:</span>
                  <span>{formatEur(pricing.deliveryFee)}</span>
                </div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontFamily: 'var(--cp-mono)',
                    fontSize: 20,
                    color: '#ffffff',
                    marginTop: 6,
                  }}
                >
                  <strong>TỔNG CỘNG:</strong>
                  <strong className={theme.priceElectric}>{formatEur(pricing.totalAmount)}</strong>
                </div>
              </div>

              {cart.cartError && (
                <div style={{ color: '#f472b6', fontSize: 13.5 }}>{cart.cartError}</div>
              )}

              <button
                type="button"
                className={`${theme.neonBtn} ${theme.neonBtnPurple}`}
                style={{ height: 46 }}
                onClick={() =>
                  cart.placeOrder({
                    customerName: cName,
                    phone: cPhone,
                    email: cEmail,
                    fulfillmentType: fulfillment,
                    address: cAddress,
                    bookingRef: cBookingRef,
                    paymentMethod: 'Thanh toán trực tiếp / Quẹt thẻ POS khi nhận món',
                    note: cNote,
                  })
                }
              >
                XÁC NHẬN TRUYỀN LỆNH ({formatEur(pricing.totalAmount)})
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

/* ============================================================================
   4. SHARED SSO NETRUNNER PROFILE (/templates/cyberpunk/account)
   ============================================================================ */
export const CyberpunkAccountView: React.FC = () => {
  useDocumentTheme('Hồ Sơ Netrunner SSO — Neo-Tokyo 2099', '#060713');
  const auth = useSharedAuth();
  const cart = useTemplateCart('cyberpunk');
  const booking = useTemplateBooking('cyberpunk');

  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');

  return (
    <section className={theme.sectionMatrix}>
      <div className={theme.container}>
        <span className={theme.hudChipEyebrow}>NETRUNNER IDENTITY // SHARED SSO 14 NHÀ HÀNG</span>
        <h1 className={theme.futuristicHeading}>
          {auth.user ? `XIN CHÀO NETRUNNER ${auth.user.fullName}` : 'XÁC THỰC TÀI KHOẢN SSO'}
        </h1>

        {!auth.user ? (
          <div className={theme.hudPanel} style={{ maxWidth: 520 }}>
            <div style={{ display: 'flex', gap: 10 }}>
              <button
                type="button"
                className={`${theme.neonBtn} ${mode === 'login' ? theme.neonBtnPurple : ''}`}
                onClick={() => {
                  setMode('login');
                  setErr('');
                }}
              >
                Đăng Nhập SSO
              </button>
              <button
                type="button"
                className={`${theme.neonBtn} ${mode === 'register' ? theme.neonBtnCyan : ''}`}
                onClick={() => {
                  setMode('register');
                  setErr('');
                }}
              >
                Đăng Ký ID Mới
              </button>
            </div>

            {mode === 'register' && (
              <>
                <input
                  className={theme.hudInput}
                  placeholder="Họ và tên hội viên *"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
                <input
                  className={theme.hudInput}
                  placeholder="Số điện thoại *"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </>
            )}

            <input
              type="email"
              className={theme.hudInput}
              placeholder="Địa chỉ Email *"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              className={theme.hudInput}
              placeholder="Mật khẩu (tối thiểu 6 ký tự) *"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {err && <div style={{ color: '#f472b6', fontSize: 13.5 }}>{err}</div>}
            <button
              type="button"
              className={`${theme.neonBtn} ${theme.neonBtnPurple}`}
              onClick={() => {
                const res =
                  mode === 'login'
                    ? auth.login(email, password)
                    : auth.register({ fullName, email, phone, password });
                if (!res.ok) setErr(res.error ?? 'Không thể xác thực tài khoản.');
              }}
            >
              {mode === 'login' ? 'KẾT NỐI SSO TOÀN HỆ THỐNG' : 'KHỞI TẠO HỒ SƠ SSO'}
            </button>
          </div>
        ) : (
          <div className={theme.twoColHud}>
            <div className={theme.hudPanel}>
              <span className={theme.hudChipEyebrow} style={{ marginBottom: 0 }}>
                {auth.user.memberTier}
              </span>
              <h2 style={{ fontFamily: 'var(--cp-display)', fontSize: 25, margin: 0 }}>
                {auth.user.fullName}
              </h2>
              <p style={{ margin: 0, color: 'var(--cp-copy)' }}>
                {auth.user.email} · {auth.user.phone}
              </p>
              <p style={{ margin: 0, fontSize: 13.5, color: 'var(--cp-copy)' }}>
                Định danh SSO đồng bộ trên toàn bộ 14 nhà hàng, mở khóa mã tín dụng hội viên{' '}
                <strong style={{ color: 'var(--cp-cyan)' }}>CYBERVIP</strong> giảm 4,40 € tại Neo-Tokyo 2099!
              </p>
              <div>
                <button type="button" className={theme.neonBtn} onClick={auth.logout}>
                  Ngắt Phiên SSO
                </button>
              </div>
            </div>

            <div className={theme.hudPanel}>
              <h3 style={{ fontFamily: 'var(--cp-display)', fontSize: 20, margin: 0 }}>
                KHOANG POD ĐÃ ĐẶT ({booking.userBookings.length}) &amp; ĐƠN ĐÃ TRUYỀN ({cart.userOrders.length})
              </h3>
              {booking.userBookings.map((bk) => (
                <div
                  key={bk.bookingRef}
                  style={{
                    borderTop: '1px solid rgba(148, 163, 184, 0.18)',
                    paddingTop: 10,
                    fontSize: 13.5,
                  }}
                >
                  <strong style={{ color: 'var(--cp-cyan)' }}>{bk.bookingRef}</strong> · {bk.date}{' '}
                  lúc {bk.timeSlot} ({bk.guests} khách — {bk.seatingZoneName})
                </div>
              ))}
              {cart.userOrders.map((ord) => (
                <div
                  key={ord.orderId}
                  style={{
                    borderTop: '1px solid rgba(148, 163, 184, 0.18)',
                    paddingTop: 10,
                    fontSize: 13.5,
                  }}
                >
                  <strong style={{ color: 'var(--cp-purple-soft)' }}>{ord.orderId}</strong> ·{' '}
                  {formatEur(ord.totalAmount)} ({ord.addressOrPickupInfo})
                </div>
              ))}
              {booking.userBookings.length === 0 && cart.userOrders.length === 0 && (
                <p style={{ margin: 0, fontSize: 13.5, color: 'var(--cp-muted)' }}>
                  Chưa có dữ liệu đặt khoang hoặc đơn món tại Neo-Tokyo 2099 cho tài khoản này.
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
