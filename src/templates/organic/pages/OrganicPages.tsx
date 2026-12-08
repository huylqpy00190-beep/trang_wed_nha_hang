import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Copy,
  HeartPulse,
  Leaf,
  MapPin,
  Phone,
  Search,
  Send,
  Sparkles,
  Sprout,
  Star,
  Sun,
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
import { getDishById, getDishBySlug } from '../../../shared/services';
import { formatEur } from '../../../shared/utils/currency';
import { ORGANIC_WELLNESS_GOALS } from '../data/organicCatalog';
import theme from '../design/OrganicTheme.module.css';
import {
  BotanicalFoodPhoto,
  BotanicalSoftReveal,
  LeafBreezeFloat,
  OrganicPebbleFrame,
} from '../motion/OrganicMotion';

type DietaryFilterMode = 'all' | 'plant-based' | 'high-protein' | 'light-kcal';

/* ============================================================================
   INTERACTIVE MINDFUL MACRO & WELLNESS GOAL PLANNER (UNIQUE TO TEMPLATE 09)
   ============================================================================ */
const MindfulWellnessPlannerSection: React.FC = () => {
  const [goalId, setGoalId] = useState<'eat-clean' | 'high-protein' | 'plant-based' | 'keto-green'>(
    'eat-clean'
  );
  const [addedGoal, setAddedGoal] = useState(false);
  const cart = useTemplateCart('organic');

  const activeGoal =
    ORGANIC_WELLNESS_GOALS.find((g) => g.id === goalId) ?? ORGANIC_WELLNESS_GOALS[0];
  const matchedDish = getDishBySlug('organic', activeGoal.signatureSlug);

  const handleAddGoalBowl = () => {
    if (!matchedDish) return;
    const ok = cart.quickAddDish(matchedDish, 1);
    if (ok) {
      setAddedGoal(true);
      window.setTimeout(() => setAddedGoal(false), 1400);
    }
  };

  return (
    <section id="ban-can-dinh-duong" className={theme.sectionSage}>
      <div className={theme.container}>
        <BotanicalSoftReveal>
          <span className={theme.botanicalEyebrow}>
            <HeartPulse size={13} /> Bàn Cân Dinh Dưỡng Tự Nhiên · Lắng Nghe Cơ Thể Mỗi Ngày
          </span>
          <h2 className={theme.botanicalHeading}>
            Chọn Mục Tiêu Sống Khỏe Của Bạn Để Gợi Ý Khẩu Phần Chuẩn Tự Nhiên
          </h2>
          <p className={theme.botanicalLead}>
            Dù bạn đang theo đuổi lối ăn Eat Clean thanh nhẹ, bổ sung đạm sạch sau buổi tập hay ăn
            thuần thực vật 100%, bếp Lá &amp; Mầm đều cân sẵn chỉ số dinh dưỡng minh bạch.
          </p>
        </BotanicalSoftReveal>

        <div className={theme.goalPillsRow} role="tablist" aria-label="Chọn mục tiêu dinh dưỡng">
          {ORGANIC_WELLNESS_GOALS.map((goal) => (
            <button
              key={goal.id}
              type="button"
              role="tab"
              aria-selected={goal.id === goalId}
              className={`${theme.goalTabBtn} ${goal.id === goalId ? theme.goalTabBtnActive : ''}`}
              onClick={() => setGoalId(goal.id)}
            >
              {goal.label}
            </button>
          ))}
        </div>

        <div className={theme.wellnessPlannerPanel} key={activeGoal.id}>
          <BotanicalFoodPhoto
            src={activeGoal.image}
            alt={activeGoal.headline}
            aspectRatio="16 / 11"
            badgeText={activeGoal.farmTag}
          />

          <div>
            <span
              style={{
                fontSize: 12,
                fontWeight: 800,
                letterSpacing: '0.08em',
                color: 'var(--org-green-sprout)',
                display: 'block',
                marginBottom: 6,
              }}
            >
              NGUỒN THU HOẠCH: {activeGoal.harvestOrigin}
            </span>
            <h3 style={{ fontFamily: 'var(--org-serif)', fontSize: 25, margin: '0 0 10px', lineHeight: 1.28 }}>
              {activeGoal.headline}
            </h3>
            <p style={{ margin: 0, fontSize: 15, color: 'var(--org-muted)', lineHeight: 1.72 }}>
              {activeGoal.philosophy}
            </p>

            <div className={theme.macroMeterGrid}>
              <div className={theme.macroStatBox}>
                <span style={{ fontSize: 11.5, color: 'var(--org-muted)', display: 'block' }}>
                  Năng lượng sạch
                </span>
                <strong style={{ fontFamily: 'var(--org-mono)', fontSize: 19, color: 'var(--org-green-primary)' }}>
                  {activeGoal.targetKcal} kcal
                </strong>
              </div>
              <div className={theme.macroStatBox}>
                <span style={{ fontSize: 11.5, color: 'var(--org-muted)', display: 'block' }}>
                  Đạm tự nhiên
                </span>
                <strong style={{ fontFamily: 'var(--org-mono)', fontSize: 19, color: 'var(--org-green-primary)' }}>
                  {activeGoal.proteinGrams}g Protein
                </strong>
              </div>
              <div className={theme.macroStatBox}>
                <span style={{ fontSize: 11.5, color: 'var(--org-muted)', display: 'block' }}>
                  Chất xơ rau hạt
                </span>
                <strong style={{ fontFamily: 'var(--org-mono)', fontSize: 19, color: 'var(--org-green-primary)' }}>
                  {activeGoal.fiberGrams}g Fiber
                </strong>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <button
                type="button"
                className={`${theme.organicBtn} ${theme.organicBtnPrimary}`}
                onClick={handleAddGoalBowl}
              >
                {addedGoal ? '✓ Đã Thêm Vào Giỏ Xanh' : '+ Thêm Khẩu Phần Này Vào Giỏ Xanh'}
              </button>
              <Link
                to={`/templates/organic/menu/${activeGoal.signatureSlug}`}
                className={theme.organicBtn}
              >
                Xem Bảng Thành Phần <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ============================================================================
   SPLIT-SCREEN STICKY DIETARY & FARM HARVEST MENU
   ============================================================================ */
export const OrganicMenuSection: React.FC<{ standalone?: boolean }> = ({ standalone = false }) => {
  useDocumentTheme(
    standalone
      ? 'Thực Đơn Hữu Cơ & Bộ Lọc Dinh Dưỡng — Lá & Mầm Botanical Table'
      : 'Lá & Mầm — Botanical Table (Organic Healthy)',
    '#fafbf6'
  );
  const menu = useTemplateMenu('organic');
  const cart = useTemplateCart('organic');
  const [dietFilter, setDietFilter] = useState<DietaryFilterMode>('all');
  const [addedId, setAddedId] = useState<string | null>(null);

  const filteredDishes = useMemo(() => {
    return menu.dishes.filter((dish) => {
      if (dietFilter === 'plant-based') return Boolean(dish.isVegetarian);
      if (dietFilter === 'high-protein') return (dish.proteinGrams ?? 0) >= 25;
      if (dietFilter === 'light-kcal') return (dish.kcal ?? 999) <= 450;
      return true;
    });
  }, [menu.dishes, dietFilter]);

  const handleQuickAdd = (dish: (typeof menu.dishes)[number]) => {
    const ok = cart.quickAddDish(dish, 1);
    if (ok) {
      setAddedId(dish.id);
      window.setTimeout(() => setAddedId((prev) => (prev === dish.id ? null : prev)), 1300);
    }
  };

  return (
    <section id="thuc-don-huu-co" className={theme.sectionCream}>
      <div className={theme.container}>
        <BotanicalSoftReveal>
          <span className={theme.botanicalEyebrow}>
            <Sprout size={13} /> Thực Đơn Nông Trại Thuần Khiết · Không Đường Tinh Luyện
          </span>
          <h2 className={theme.botanicalHeading}>
            {standalone
              ? 'Thực Đơn Tô Dinh Dưỡng, Salad Thu Hoạch Sớm & Nước Ép Lạnh'
              : 'Những Món Ăn Lành Mạnh Nuôi Dưỡng Năng Lượng Tươi Mới'}
          </h2>
          <p className={theme.botanicalLead}>
            Lọc trực tiếp theo chế độ ăn thuần thực vật, giàu đạm sạch hoặc nhẹ năng lượng. Mọi món
            đều công bố rõ Kcal, Protein và nguồn nông trại thu hoạch trong ngày.
          </p>
        </BotanicalSoftReveal>

        <div className={theme.splitMenuArchitecture}>
          {/* Left Sticky Dietary & Harvest Index Sidebar */}
          <aside className={theme.stickyDietarySidebar} aria-label="Bộ lọc chế độ ăn và danh mục">
            <div>
              <label className={theme.fieldLabel} htmlFor="organic-menu-search">
                Tìm nguyên liệu / món xanh
              </label>
              <div style={{ position: 'relative' }}>
                <Search
                  size={15}
                  color="#4b6353"
                  style={{ position: 'absolute', left: 12, top: 14 }}
                />
                <input
                  id="organic-menu-search"
                  className={theme.botanicalInput}
                  style={{ paddingLeft: 36 }}
                  placeholder="Quinoa, bơ sáp, cá hồi, kale..."
                  value={menu.search}
                  onChange={(e) => menu.setSearch(e.target.value)}
                />
              </div>
            </div>

            <div>
              <span className={theme.fieldLabel}>Chế độ dinh dưỡng ưu tiên</span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                {(
                  [
                    { id: 'all', label: 'Tất cả chế độ ăn lành mạnh' },
                    { id: 'plant-based', label: '100% Thuần Chay / Plant-Based' },
                    { id: 'high-protein', label: 'Giàu Đạm Sạch (≥ 25g Protein)' },
                    { id: 'light-kcal', label: 'Nhẹ Bụng Thanh Lọc (≤ 450 kcal)' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`${theme.sidebarFilterBtn} ${
                      dietFilter === opt.id ? theme.sidebarFilterBtnActive : ''
                    }`}
                    onClick={() => setDietFilter(opt.id)}
                  >
                    <span>{opt.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className={theme.fieldLabel}>Nhóm thực đơn nông trại</span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                <button
                  type="button"
                  className={`${theme.sidebarFilterBtn} ${
                    menu.category === 'all' ? theme.sidebarFilterBtnActive : ''
                  }`}
                  onClick={() => menu.setCategory('all')}
                >
                  <span>Tất Cả Nhóm Món</span>
                </button>
                {menu.categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    className={`${theme.sidebarFilterBtn} ${
                      menu.category === cat.id ? theme.sidebarFilterBtnActive : ''
                    }`}
                    onClick={() => menu.setCategory(cat.id)}
                  >
                    <span>{cat.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div
              style={{
                background: 'var(--org-sage-mist)',
                borderRadius: 16,
                padding: 14,
                fontSize: 12.5,
                color: 'var(--org-ink-soft)',
              }}
            >
              <strong style={{ color: 'var(--org-green-primary)', display: 'block', marginBottom: 4 }}>
                Nhật Ký Nông Trại Hôm Nay
              </strong>
              Rau cải xoăn Kale, măng tây xanh &amp; bơ sáp vừa cập bếp Thảo Điền lúc 06:15 sáng từ
              Đơn Dương &amp; Buôn Ma Thuột.
            </div>
          </aside>

          {/* Right Healthy Food Photography Grid */}
          <div>
            {filteredDishes.length === 0 ? (
              <div className={theme.botanicalCard} style={{ textAlign: 'center', padding: 42 }}>
                <p style={{ color: 'var(--org-muted)', marginBottom: 14 }}>
                  Chưa tìm thấy món phù hợp với bộ lọc dinh dưỡng hiện tại.
                </p>
                <div>
                  <button
                    type="button"
                    className={`${theme.organicBtn} ${theme.organicBtnPrimary}`}
                    onClick={() => {
                      setDietFilter('all');
                      menu.resetFilters();
                    }}
                  >
                    Xem Lại Toàn Bộ Thực Đơn Xanh
                  </button>
                </div>
              </div>
            ) : (
              <div className={theme.harvestDishesGrid}>
                {filteredDishes.map((dish, idx) => (
                  <BotanicalSoftReveal key={dish.id} delayMs={(idx % 4) * 55}>
                    <article className={theme.botanicalCard} style={{ height: '100%', boxSizing: 'border-box' }}>
                      <Link
                        to={`/templates/organic/menu/${dish.slug}`}
                        style={{ textDecoration: 'none' }}
                      >
                        <BotanicalFoodPhoto
                          src={dish.images[0]}
                          alt={dish.name}
                          aspectRatio="16 / 10.5"
                          badgeText={dish.badge}
                        />
                      </Link>

                      <div className={theme.macroChipRow}>
                        {dish.kcal && <span className={theme.macroChip}>{dish.kcal} kcal</span>}
                        {dish.proteinGrams && (
                          <span className={theme.macroChip}>{dish.proteinGrams}g Protein</span>
                        )}
                        {(dish.dietaryTags ?? []).slice(0, 2).map((tag) => (
                          <span key={tag} className={theme.dietTagChip}>
                            {tag}
                          </span>
                        ))}
                      </div>

                      <h3 style={{ fontFamily: 'var(--org-serif)', fontSize: 20, margin: 0, lineHeight: 1.32 }}>
                        <Link
                          to={`/templates/organic/menu/${dish.slug}`}
                          style={{ color: 'var(--org-ink)', textDecoration: 'none' }}
                        >
                          {dish.name}
                        </Link>
                      </h3>

                      <p style={{ margin: 0, fontSize: 14, color: 'var(--org-muted)', lineHeight: 1.66 }}>
                        {dish.shortDesc}
                      </p>

                      <div
                        style={{
                          marginTop: 'auto',
                          paddingTop: 12,
                          borderTop: '1px solid var(--org-border)',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: 10,
                        }}
                      >
                        <span className={theme.priceBotanical}>{formatEur(dish.price)}</span>
                        <div style={{ display: 'flex', gap: 8 }}>
                          <Link
                            to={`/templates/organic/menu/${dish.slug}`}
                            className={theme.organicBtn}
                            style={{ height: 36, padding: '0 13px', fontSize: 12.5 }}
                          >
                            Chi Tiết
                          </Link>
                          <button
                            type="button"
                            className={`${theme.organicBtn} ${theme.organicBtnPrimary}`}
                            style={{ height: 36, padding: '0 14px', fontSize: 12.5 }}
                            onClick={() => handleQuickAdd(dish)}
                          >
                            {addedId === dish.id ? '✓ Đã Chọn' : '+ Giỏ Xanh'}
                          </button>
                        </div>
                      </div>
                    </article>
                  </BotanicalSoftReveal>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

/* ============================================================================
   SUNLIT CONSERVATORY BOOKING (/templates/organic/booking)
   ============================================================================ */
export const OrganicBookingSection: React.FC = () => {
  useDocumentTheme('Đặt Bàn Nhà Kính & Vườn Thảo Mộc — Lá & Mầm', '#fafbf6');
  const booking = useTemplateBooking('organic');

  return (
    <section id="dat-ban-nha-kinh" className={theme.sectionSage}>
      <div className={theme.container}>
        <BotanicalSoftReveal>
          <span className={theme.botanicalEyebrow}>
            <Sun size={13} /> Không Gian Xanh Thảo Điền · Ánh Nắng Tự Nhiên &amp; Cây Lá Tươi
          </span>
          <h2 className={theme.botanicalHeading}>
            Giữ Chỗ Tại Nhà Kính Nắng Sớm Hoặc Hiên Vườn Thảo Mộc Yên Tĩnh
          </h2>
        </BotanicalSoftReveal>

        <div className={theme.twoColBotanical} style={{ marginTop: 26 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {booking.zones.map((zone) => {
              const isSelected = zone.id === booking.seatingZoneId;
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => booking.selectZone(zone.id)}
                  className={theme.botanicalCard}
                  style={{
                    textAlign: 'left',
                    cursor: 'pointer',
                    borderColor: isSelected ? 'var(--org-green-primary)' : undefined,
                    boxShadow: isSelected ? '0 0 0 2px var(--org-green-primary)' : undefined,
                  }}
                >
                  <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: 14, alignItems: 'center' }}>
                    <img
                      src={zone.image}
                      alt={zone.name}
                      style={{ width: 120, height: 88, objectFit: 'cover', borderRadius: 14 }}
                    />
                    <div>
                      <strong style={{ fontFamily: 'var(--org-serif)', fontSize: 17.5, display: 'block' }}>
                        {zone.name}
                      </strong>
                      <span style={{ fontSize: 12, color: 'var(--org-green-primary)', fontWeight: 800 }}>
                        {zone.capacityLabel}
                      </span>
                      <p style={{ margin: '6px 0 0', fontSize: 13, color: 'var(--org-muted)', lineHeight: 1.55 }}>
                        {zone.description}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className={theme.botanicalCard}>
            {booking.confirmedBooking ? (
              <div>
                <span className={theme.botanicalEyebrow}>
                  <CheckCircle2 size={13} /> Đã Giữ Bàn Xanh · Mã {booking.confirmedBooking.bookingRef}
                </span>
                <h3 style={{ fontFamily: 'var(--org-serif)', fontSize: 24, margin: '0 0 10px' }}>
                  Hẹn Gặp {booking.confirmedBooking.guestName} Giữa Khu Vườn Lá &amp; Mầm!
                </h3>
                <p style={{ color: 'var(--org-muted)', lineHeight: 1.7 }}>
                  Khu vực: <strong>{booking.confirmedBooking.seatingZoneName}</strong> · Ngày{' '}
                  <strong>{booking.confirmedBooking.date}</strong> lúc{' '}
                  <strong>{booking.confirmedBooking.timeSlot}</strong> ({booking.confirmedBooking.guests} khách).
                </p>
                <button
                  type="button"
                  className={`${theme.organicBtn} ${theme.organicBtnPrimary}`}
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
                <h3 style={{ fontFamily: 'var(--org-serif)', fontSize: 22, margin: 0 }}>
                  Phiếu Đặt Bàn Giữa Khu Vườn Hữu Cơ
                </h3>

                <div className={theme.fieldTwoCol}>
                  <div>
                    <label className={theme.fieldLabel}>Họ và tên thực khách *</label>
                    <input
                      className={theme.botanicalInput}
                      placeholder="VD: Nguyễn Thảo Nguyên"
                      value={booking.guestName}
                      onChange={(e) => booking.setGuestName(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={theme.fieldLabel}>Số điện thoại *</label>
                    <input
                      className={theme.botanicalInput}
                      placeholder="0909 123 456"
                      value={booking.phone}
                      onChange={(e) => booking.setPhone(e.target.value)}
                    />
                  </div>
                </div>

                <div className={theme.fieldTwoCol}>
                  <div>
                    <label className={theme.fieldLabel}>Ngày dùng bữa *</label>
                    <input
                      type="date"
                      className={theme.botanicalInput}
                      value={booking.date}
                      onChange={(e) => booking.setDate(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={theme.fieldLabel}>Khung giờ nắng đẹp *</label>
                    <select
                      className={theme.botanicalSelect}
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
                      min={booking.activeZone?.minGuests ?? 1}
                      max={booking.activeZone?.maxGuests ?? 14}
                      className={theme.botanicalInput}
                      value={booking.guests}
                      onChange={(e) => booking.setGuests(Number(e.target.value))}
                    />
                  </div>
                  <div>
                    <label className={theme.fieldLabel}>Mục đích buổi gặp</label>
                    <select
                      className={theme.botanicalSelect}
                      value={booking.occasion}
                      onChange={(e) => booking.setOccasion(e.target.value)}
                    >
                      <option>Bữa sáng / Brunch lành mạnh cuối tuần</option>
                      <option>Bữa trưa Eat Clean nạp năng lượng</option>
                      <option>Họp mặt nhóm Yoga &amp; Sống Xanh</option>
                      <option>Bữa tối chay thanh tịnh bên gia đình</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className={theme.fieldLabel}>
                    Lưu ý chế độ ăn riêng (Thuần chay, Keto, dị ứng hạt, không gluten...)
                  </label>
                  <textarea
                    className={theme.botanicalTextarea}
                    placeholder="VD: Bàn có 2 khách ăn thuần chay không hành tỏi, ưu tiên góc gần giàn cây..."
                    value={booking.specialRequest}
                    onChange={(e) => booking.setSpecialRequest(e.target.value)}
                  />
                </div>

                {booking.bookingError && (
                  <div style={{ color: '#b4432c', fontSize: 13.5, fontWeight: 700 }}>
                    {booking.bookingError}
                  </div>
                )}

                <button
                  type="submit"
                  className={`${theme.organicBtn} ${theme.organicBtnPrimary}`}
                  style={{ height: 46 }}
                >
                  Xác Nhận Giữ Bàn Tại Lá &amp; Mầm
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
   PROMOTIONS SECTION (/templates/organic/promotions)
   ============================================================================ */
export const OrganicPromotionsSection: React.FC = () => {
  useDocumentTheme('Ưu Đãi Sống Xanh & Đặc Quyền Hội Viên — Lá & Mầm', '#fafbf6');
  const cart = useTemplateCart('organic');
  const navigate = useNavigate();
  const [copied, setCopied] = useState<string | null>(null);
  const [msg, setMsg] = useState('');

  return (
    <section className={theme.sectionCream}>
      <div className={theme.container}>
        <BotanicalSoftReveal>
          <span className={theme.botanicalEyebrow}>
            <Sparkles size={13} /> Quà Tặng Từ Khu Vườn Hữu Cơ · Khuyến Khích Lối Sống Xanh
          </span>
          <h2 className={theme.botanicalHeading}>
            Mã Ưu Đãi Bữa Ăn Lành Mạnh &amp; Thẻ Hội Viên Sống Xanh SSO
          </h2>
        </BotanicalSoftReveal>

        {msg && (
          <div
            style={{
              padding: 14,
              borderRadius: 14,
              border: '1px solid var(--org-green-primary)',
              background: 'var(--org-sage-mist)',
              color: 'var(--org-green-primary)',
              marginBottom: 18,
              fontSize: 14,
              fontWeight: 700,
            }}
          >
            {msg}
          </div>
        )}

        <div className={theme.threeColBotanical} style={{ marginTop: 24 }}>
          {cart.vouchers.map((v, idx) => (
            <BotanicalSoftReveal key={v.code} delayMs={idx * 65}>
              <article className={theme.botanicalCard} style={{ height: '100%', boxSizing: 'border-box' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span
                    style={{
                      background: 'var(--org-green-primary)',
                      color: '#fafbf6',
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
                  <small style={{ color: 'var(--org-muted)', fontWeight: 800 }}>
                    Đơn từ {formatEur(v.minOrderAmount)}
                  </small>
                </div>

                <h3 style={{ fontFamily: 'var(--org-serif)', fontSize: 20, margin: 0, lineHeight: 1.35 }}>
                  {v.title}
                </h3>
                <p style={{ margin: 0, fontSize: 14, color: 'var(--org-muted)', lineHeight: 1.62 }}>
                  {v.subtitle}
                </p>

                <div style={{ display: 'flex', gap: 8, marginTop: 'auto', paddingTop: 10 }}>
                  <button
                    type="button"
                    className={theme.organicBtn}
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
                    className={`${theme.organicBtn} ${theme.organicBtnPrimary}`}
                    onClick={() => {
                      const ok = cart.applyVoucher(v.code);
                      if (ok) {
                        navigate('/templates/organic/cart');
                      } else {
                        setMsg(
                          `Hãy chọn món vào Giỏ Xanh đạt từ ${formatEur(
                            v.minOrderAmount
                          )} để kích hoạt mã ${v.code}.`
                        );
                      }
                    }}
                  >
                    Áp Dụng
                  </button>
                </div>
              </article>
            </BotanicalSoftReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ============================================================================
   REVIEWS & GARDEN CONTACT (/templates/organic/reviews & /contact)
   ============================================================================ */
export const OrganicReviewsAndContactSection: React.FC<{
  mode?: 'both' | 'reviews' | 'contact';
}> = ({ mode = 'both' }) => {
  const { user } = useSharedAuth();
  const engagement = useTemplateEngagement('organic');

  const [revName, setRevName] = useState(user?.fullName ?? '');
  const [revRole, setRevRole] = useState('Khách dùng bữa Eat Clean tại Nhà Kính');
  const [revRating, setRevRating] = useState(5);
  const [revText, setRevText] = useState('');

  const [cName, setCName] = useState(user?.fullName ?? '');
  const [cInfo, setCInfo] = useState(user?.email ?? '');
  const [cTopic, setCTopic] = useState('Đặt gói Meal-Prep Dinh Dưỡng Theo Tuần');
  const [cMsg, setCMsg] = useState('');

  return (
    <>
      {(mode === 'both' || mode === 'reviews') && (
        <section className={theme.sectionSage}>
          <div className={theme.container}>
            <BotanicalSoftReveal>
              <span className={theme.botanicalEyebrow}>
                Nhật Ký Sống Khỏe · Đánh Giá Trung Thực {engagement.averageRating} / 5.0 ★
              </span>
              <h2 className={theme.botanicalHeading}>
                Cảm Nhận Của Cộng Đồng Yêu Dinh Dưỡng Tự Nhiên Thảo Điền
              </h2>
            </BotanicalSoftReveal>

            <div className={theme.twoColBotanical} style={{ marginTop: 26 }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {engagement.reviews.map((rv) => (
                  <blockquote key={rv.id} className={theme.botanicalCard} style={{ margin: 0 }}>
                    <div style={{ color: '#2f7a48' }}>
                      {Array.from({ length: rv.rating }).map((_, idx) => (
                        <Star key={idx} size={14} fill="#2f7a48" style={{ marginRight: 3 }} />
                      ))}
                    </div>
                    <p style={{ fontFamily: 'var(--org-serif)', fontSize: 17.5, lineHeight: 1.62, margin: 0 }}>
                      “{rv.comment}”
                    </p>
                    <footer style={{ fontSize: 13, color: 'var(--org-muted)' }}>
                      <strong style={{ color: 'var(--org-ink)' }}>{rv.authorName}</strong> ·{' '}
                      {rv.occasionOrRole} ({rv.createdAt})
                    </footer>
                  </blockquote>
                ))}
              </div>

              <div className={theme.botanicalCard}>
                <h3 style={{ fontFamily: 'var(--org-serif)', fontSize: 22, margin: 0 }}>
                  Chia Sẻ Hành Trình Ăn Xanh Của Bạn
                </h3>
                <input
                  className={theme.botanicalInput}
                  placeholder="Tên của bạn *"
                  value={revName}
                  onChange={(e) => setRevName(e.target.value)}
                />
                <div className={theme.fieldTwoCol}>
                  <input
                    className={theme.botanicalInput}
                    placeholder="Chế độ ăn / Dịp ghé vườn"
                    value={revRole}
                    onChange={(e) => setRevRole(e.target.value)}
                  />
                  <select
                    className={theme.botanicalSelect}
                    value={revRating}
                    onChange={(e) => setRevRating(Number(e.target.value))}
                  >
                    {[5, 4, 3, 2, 1].map((n) => (
                      <option key={n} value={n}>
                        {n} Sao Tươi Xanh
                      </option>
                    ))}
                  </select>
                </div>
                <textarea
                  className={theme.botanicalTextarea}
                  placeholder="Cảm nhận của bạn về độ tươi của rau mầm, sốt hạt ép lạnh hay không gian nhà kính..."
                  value={revText}
                  onChange={(e) => setRevText(e.target.value)}
                />
                {engagement.reviewError && (
                  <div style={{ color: '#b4432c', fontSize: 13.5 }}>{engagement.reviewError}</div>
                )}
                <button
                  type="button"
                  className={`${theme.organicBtn} ${theme.organicBtnPrimary}`}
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
                  Lưu Vào Nhật Ký Sống Khỏe
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {(mode === 'both' || mode === 'contact') && (
        <section className={theme.sectionCream} style={{ borderBottom: 'none' }}>
          <div className={theme.container}>
            <div className={theme.twoColBotanical}>
              <div>
                <span className={theme.botanicalEyebrow}>Lối Vào Khu Vườn · Thảo Điền Xanh Mát</span>
                <h2 className={theme.botanicalHeading}>
                  Ngôi Nhà Kính Giữa Tán Cây Xanh Trên Đường Trần Ngọc Diện
                </h2>
                <p className={theme.botanicalLead} style={{ marginBottom: 20 }}>
                  Ghé thăm khu vườn nhỏ ngập nắng sớm để thưởng thức bữa ăn thanh sạch, hoặc nhắn
                  cho chuyên viên dinh dưỡng của Lá &amp; Mầm để đặt thực đơn theo chỉ số Macro riêng.
                </p>

                <div className={theme.botanicalCard} style={{ background: 'var(--org-sage-mist)' }}>
                  <div>
                    <MapPin size={15} color="#1e5631" style={{ verticalAlign: 'middle', marginRight: 8 }} />
                    14 Trần Ngọc Diện, Thảo Điền, TP. Thủ Đức, TP. Hồ Chí Minh
                  </div>
                  <div>
                    <Phone size={15} color="#1e5631" style={{ verticalAlign: 'middle', marginRight: 8 }} />
                    Hotline tư vấn dinh dưỡng &amp; đặt bàn: 028 3519 2468
                  </div>
                  <div>
                    <Clock size={15} color="#1e5631" style={{ verticalAlign: 'middle', marginRight: 8 }} />
                    Mở cửa hàng ngày · 07:30 – 21:30
                  </div>
                </div>
              </div>

              <div className={theme.botanicalCard}>
                <h3 style={{ fontFamily: 'var(--org-serif)', fontSize: 22, margin: 0 }}>
                  Liên Hệ Tư Vấn Khẩu Phần &amp; Sự Kiện Wellness
                </h3>
                {engagement.lastSubmittedContact ? (
                  <div>
                    <p style={{ color: 'var(--org-ink-soft)', lineHeight: 1.7 }}>
                      Cảm ơn bạn! Yêu cầu mã{' '}
                      <strong style={{ color: 'var(--org-green-primary)' }}>
                        {engagement.lastSubmittedContact.inquiryId}
                      </strong>{' '}
                      đã được gửi tới bếp Lá &amp; Mầm. Chúng tôi sẽ phản hồi qua{' '}
                      <strong>{engagement.lastSubmittedContact.emailOrPhone}</strong> trong ngày.
                    </p>
                    <button
                      type="button"
                      className={theme.organicBtn}
                      onClick={engagement.resetContactSuccess}
                    >
                      Gửi Lời Nhắn Mới
                    </button>
                  </div>
                ) : (
                  <>
                    <input
                      className={theme.botanicalInput}
                      placeholder="Họ và tên của bạn *"
                      value={cName}
                      onChange={(e) => setCName(e.target.value)}
                    />
                    <input
                      className={theme.botanicalInput}
                      placeholder="Email hoặc Số điện thoại *"
                      value={cInfo}
                      onChange={(e) => setCInfo(e.target.value)}
                    />
                    <select
                      className={theme.botanicalSelect}
                      value={cTopic}
                      onChange={(e) => setCTopic(e.target.value)}
                    >
                      <option>Đặt gói Meal-Prep Dinh Dưỡng Theo Tuần</option>
                      <option>Tổ chức Workshop Yoga / Dinh Dưỡng tại Phòng Gỗ Thông</option>
                      <option>Hợp tác nguồn nông sản hữu cơ đạt chuẩn</option>
                    </select>
                    <textarea
                      className={theme.botanicalTextarea}
                      placeholder="Mục tiêu dinh dưỡng, số lượng khách hoặc lời nhắn chi tiết (tối thiểu 10 ký tự) *"
                      value={cMsg}
                      onChange={(e) => setCMsg(e.target.value)}
                    />
                    {engagement.contactError && (
                      <div style={{ color: '#b4432c', fontSize: 13.5 }}>{engagement.contactError}</div>
                    )}
                    <button
                      type="button"
                      className={`${theme.organicBtn} ${theme.organicBtnPrimary}`}
                      onClick={() =>
                        engagement.sendContact({
                          name: cName,
                          emailOrPhone: cInfo,
                          topic: cTopic,
                          message: cMsg,
                        })
                      }
                    >
                      <Send size={14} /> Gửi Tới Khu Vườn Lá &amp; Mầm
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
   1. FLAGSHIP HOMEPAGE (/templates/organic)
   ============================================================================ */
export const OrganicHomeView: React.FC = () => {
  useDocumentTheme('Lá & Mầm — Botanical Table (Ẩm Thực Hữu Cơ & Lành Mạnh)', '#fafbf6');

  return (
    <div>
      {/* 1. SUNLIT GREENHOUSE ASYMMETRIC HERO (Soft Reveal + Organic Pebble Motion + Healthy Food Photography) */}
      <section className={theme.greenhouseHero}>
        <div className={`${theme.container} ${theme.heroAsymmetricGrid}`}>
          <div>
            <BotanicalSoftReveal>
              <span className={theme.botanicalEyebrow}>
                <Leaf size={13} /> Zero-Mile Botanical Kitchen · Tươi Lành Từ Đất Mẹ
              </span>
              <h1 className={theme.heroHeadline}>
                Dinh Dưỡng Thuần Khiết Từ{' '}
                <span className={theme.heroHeadlineAccent}>Nắng Sớm Đà Lạt</span> &amp; Khu Vườn Thảo
                Mộc Sống
              </h1>
              <p className={theme.botanicalLead}>
                Mỗi tô hạt quinoa, đĩa cá hồi thảo mộc và chai nước ép lạnh tại Lá &amp; Mầm đều giữ
                trọn vị ngọt nguyên bản từ rau củ thu hoạch lúc 05:30 sáng — không đường tinh luyện,
                không chiên ngập dầu và minh bạch từng gam Kcal – Protein.
              </p>
            </BotanicalSoftReveal>

            <BotanicalSoftReveal delayMs={90}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 24 }}>
                <Link
                  to="/templates/organic/menu"
                  className={`${theme.organicBtn} ${theme.organicBtnPrimary}`}
                  style={{ height: 46, padding: '0 22px' }}
                >
                  Khám Phá Thực Đơn Xanh <ArrowRight size={15} />
                </Link>
                <button
                  type="button"
                  className={theme.organicBtn}
                  style={{ height: 46, padding: '0 20px' }}
                  onClick={() => scrollToSection('ban-can-dinh-duong')}
                >
                  Cân Đo Khẩu Phần Lành Mạnh
                </button>
              </div>

              <div className={theme.traceabilityStrip}>
                <div className={theme.tracePill}>
                  <strong style={{ color: 'var(--org-green-primary)', display: 'block', fontSize: 15 }}>
                    05:30 Sáng
                  </strong>
                  <span style={{ fontSize: 12.5, color: 'var(--org-muted)' }}>
                    Thu hoạch rau hữu cơ Đơn Dương &amp; Cầu Đất
                  </span>
                </div>
                <div className={theme.tracePill}>
                  <strong style={{ color: 'var(--org-green-primary)', display: 'block', fontSize: 15 }}>
                    100% Ép Lạnh
                  </strong>
                  <span style={{ fontSize: 12.5, color: 'var(--org-muted)' }}>
                    Sốt hạt Tahini &amp; dầu ô-liu giữ sống enzyme
                  </span>
                </div>
                <div className={theme.tracePill}>
                  <strong style={{ color: 'var(--org-green-primary)', display: 'block', fontSize: 15 }}>
                    Macro Minh Bạch
                  </strong>
                  <span style={{ fontSize: 12.5, color: 'var(--org-muted)' }}>
                    Định lượng rõ Kcal, Protein &amp; Chất xơ
                  </span>
                </div>
              </div>
            </BotanicalSoftReveal>
          </div>

          <div className={theme.heroVisualStage}>
            <LeafBreezeFloat className={theme.floatingMacroBadgeTop}>
              <span style={{ fontSize: 11, fontWeight: 800, color: 'var(--org-green-sprout)', display: 'block' }}>
                TÔ DIÊM MẠCH BƠ SÁP
              </span>
              <strong style={{ fontFamily: 'var(--org-mono)', fontSize: 13.5, color: 'var(--org-ink)' }}>
                460 kcal · 24g Protein
              </strong>
            </LeafBreezeFloat>

            <OrganicPebbleFrame
              src={IMG.minimalist.bowl1}
              alt="Tô Hạt Diêm Mạch Đỏ, Bơ Sáp Đắk Lắk & Rau Mầm Hữu Cơ"
              aspectRatio="1 / 0.96"
            />

            <LeafBreezeFloat delaySec={1.8} className={theme.floatingMacroBadgeBottom}>
              <span style={{ fontSize: 11, opacity: 0.9, display: 'block' }}>CHỨNG NHẬN CANH TÁC SẠCH</span>
              <strong style={{ fontSize: 13.5 }}>0% Thuốc Trừ Sâu · Hộp Bã Mía Xanh</strong>
            </LeafBreezeFloat>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE MINDFUL MACRO & WELLNESS GOAL PLANNER */}
      <MindfulWellnessPlannerSection />

      {/* 3. SPLIT-SCREEN STICKY DIETARY & HARVEST MENU */}
      <OrganicMenuSection />

      {/* 4. SUNLIT CONSERVATORY BOOKING */}
      <OrganicBookingSection />

      {/* 5. GREEN LIVING PROMOTIONS */}
      <OrganicPromotionsSection />

      {/* 6. REVIEWS & GARDEN CONTACT */}
      <OrganicReviewsAndContactSection mode="both" />
    </div>
  );
};

/* ============================================================================
   2. DISH DETAIL VIEW (/templates/organic/menu/:dishSlug)
   ============================================================================ */
export const OrganicDishDetailView: React.FC = () => {
  const { dishSlug } = useParams<{ dishSlug: string }>();
  const navigate = useNavigate();
  const cart = useTemplateCart('organic');

  const dish = dishSlug ? getDishBySlug('organic', dishSlug) : undefined;
  useDocumentTheme(
    dish ? `${dish.name} — Lá & Mầm Botanical Table` : 'Món Hữu Cơ — Lá & Mầm',
    '#fafbf6'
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
      <section className={theme.sectionCream}>
        <div className={theme.container}>
          <div className={theme.botanicalCard} style={{ textAlign: 'center', padding: 48 }}>
            <h1 style={{ fontFamily: 'var(--org-serif)', fontSize: 28 }}>
              Không tìm thấy món ăn trong thực đơn thu hoạch hôm nay
            </h1>
            <div>
              <Link
                to="/templates/organic/menu"
                className={`${theme.organicBtn} ${theme.organicBtnPrimary}`}
              >
                Quay Lại Thực Đơn Xanh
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
      labels.push(`Kèm thức uống xanh: ${dish.drinkPairing.name}`);
    }
    const ok = cart.addConfiguredItem({
      dishId: dish.id,
      slug: dish.slug,
      name: dish.name,
      image: dish.images[0] ?? '',
      basePrice: dish.price,
      quantity: qty,
      optionsExtra,
      selectedOptionsLabel: labels.length > 0 ? labels.join(' · ') : 'Khẩu phần hữu cơ chuẩn',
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
          to="/templates/organic/menu"
          className={theme.organicBtn}
          style={{ marginBottom: 22 }}
        >
          <ArrowLeft size={14} /> Quay Lại Thực Đơn Xanh
        </Link>

        <div className={theme.twoColBotanical}>
          <div>
            <DishZoomLens
              src={dish.images[0]}
              alt={dish.name}
              zoom={1.9}
              className={theme.botanicalCard}
            />
          </div>

          <div className={theme.botanicalCard}>
            <div className={theme.macroChipRow}>
              {dish.kcal && <span className={theme.macroChip}>{dish.kcal} kcal</span>}
              {dish.proteinGrams && <span className={theme.macroChip}>{dish.proteinGrams}g Protein</span>}
              <span className={theme.macroChip}>Chế biến {dish.prepMinutes} phút</span>
              {(dish.dietaryTags ?? []).map((t) => (
                <span key={t} className={theme.dietTagChip}>
                  {t}
                </span>
              ))}
            </div>

            <h1 style={{ fontFamily: 'var(--org-serif)', fontSize: 30, margin: 0, lineHeight: 1.25 }}>
              {dish.name}
            </h1>
            {dish.subtitle && (
              <p style={{ margin: 0, fontWeight: 700, color: 'var(--org-green-primary)', fontSize: 14 }}>
                {dish.subtitle}
              </p>
            )}
            <p style={{ margin: 0, color: 'var(--org-muted)', lineHeight: 1.72 }}>
              {dish.storyDesc ?? dish.shortDesc}
            </p>

            <div style={{ background: 'var(--org-bg-linen)', borderRadius: 16, padding: 14 }}>
              <strong style={{ fontSize: 13, display: 'block', marginBottom: 6 }}>
                Thành phần nông sản tươi sạch:
              </strong>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13.5, color: 'var(--org-ink-soft)' }}>
                {dish.ingredients.map((ing) => (
                  <li key={ing}>{ing}</li>
                ))}
              </ul>
              {dish.allergens.length > 0 && (
                <div style={{ marginTop: 8, fontSize: 12, color: '#8c4f2b' }}>
                  Lưu ý dị ứng tự nhiên: {dish.allergens.join(', ')}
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
                            ? '1.5px solid var(--org-green-primary)'
                            : '1px solid var(--org-border)',
                        background:
                          selectedChoices[group.id] === ch.id ? 'var(--org-sage-mist)' : '#ffffff',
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
                  background: 'var(--org-sage-mist)',
                  border: '1px solid var(--org-border-strong)',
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
                  Kết hợp nước ép lạnh / Kombucha: {dish.drinkPairing.name} (+
                  {formatEur(dish.drinkPairing.extraPrice)})
                </strong>
                <div style={{ fontSize: 12.5, color: 'var(--org-muted)', marginTop: 4 }}>
                  {dish.drinkPairing.note}
                </div>
              </label>
            )}

            <div>
              <label className={theme.fieldLabel}>Ghi chú dinh dưỡng riêng cho bếp</label>
              <input
                className={theme.botanicalInput}
                placeholder="VD: Để riêng sốt tahini, giảm dầu ô-liu, không hành..."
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
                borderTop: '1px solid var(--org-border)',
              }}
            >
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                <button
                  type="button"
                  className={theme.organicBtn}
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                >
                  −
                </button>
                <strong style={{ fontSize: 18 }}>{qty}</strong>
                <button
                  type="button"
                  className={theme.organicBtn}
                  onClick={() => setQty((q) => q + 1)}
                >
                  +
                </button>
              </div>
              <strong className={theme.priceBotanical} style={{ fontSize: 27 }}>
                {formatEur(unitPrice * qty)}
              </strong>
            </div>

            <div className={theme.fieldTwoCol}>
              <button
                type="button"
                className={`${theme.organicBtn} ${theme.organicBtnSoft}`}
                onClick={handleAddConfigured}
              >
                {added ? '✓ Đã Vào Giỏ Xanh' : '+ Thêm Vào Giỏ Xanh'}
              </button>
              <button
                type="button"
                className={`${theme.organicBtn} ${theme.organicBtnPrimary}`}
                onClick={() => {
                  handleAddConfigured();
                  navigate('/templates/organic/cart');
                }}
              >
                Đặt Bữa Xanh Ngay →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ============================================================================
   3. MINDFUL HARVEST BASKET & ECO CHECKOUT (/templates/organic/cart & /checkout)
   ============================================================================ */
export const OrganicCartCheckoutView: React.FC = () => {
  useDocumentTheme('Giỏ Thu Hoạch Xanh & Thanh Toán — Lá & Mầm', '#fafbf6');
  const { user } = useSharedAuth();
  const cart = useTemplateCart('organic');

  const [fulfillment, setFulfillment] = useState<FulfillmentType>('dine_in_table');
  const [cName, setCName] = useState(user?.fullName ?? '');
  const [cPhone, setCPhone] = useState(user?.phone ?? '');
  const [cEmail, setCEmail] = useState(user?.email ?? '');
  const [cAddress, setCAddress] = useState(user?.defaultAddress ?? '');
  const [cBookingRef, setCBookingRef] = useState('');
  const [cNote, setCNote] = useState('');

  const pricing = cart.getPricingForFulfillment(fulfillment);
  const mealMacros = useMemo(() => {
    return cart.items.reduce(
      (acc, item) => {
        const d = getDishById('organic', item.dishId);
        acc.kcal += (d?.kcal ?? 380) * item.quantity;
        acc.protein += (d?.proteinGrams ?? 18) * item.quantity;
        return acc;
      },
      { kcal: 0, protein: 0 }
    );
  }, [cart.items]);

  return (
    <section className={theme.sectionCream}>
      <div className={theme.container}>
        <span className={theme.botanicalEyebrow}>
          <Leaf size={13} /> Giỏ Thu Hoạch Xanh · Đóng Gói Hộp Bã Mía Sinh Học 100%
        </span>
        <h1 className={theme.botanicalHeading}>Khẩu Phần Xanh Đã Chọn &amp; Xác Nhận Bữa Ăn</h1>

        {cart.lastCreatedOrder ? (
          <div className={theme.botanicalCard} style={{ maxWidth: 660 }}>
            <span className={theme.botanicalEyebrow}>
              Đã Chuyển Vào Bếp Hữu Cơ · Mã Đơn {cart.lastCreatedOrder.orderId}
            </span>
            <h2 style={{ fontFamily: 'var(--org-serif)', fontSize: 27, margin: 0 }}>
              Cảm Ơn {cart.lastCreatedOrder.customerName} Đã Chọn Bữa Ăn Lành Mạnh!
            </h2>
            <p style={{ color: 'var(--org-muted)', lineHeight: 1.72, margin: 0 }}>
              Phương thức phục vụ: <strong>{cart.lastCreatedOrder.addressOrPickupInfo}</strong> · Tổng
              thanh toán:{' '}
              <strong style={{ color: 'var(--org-green-primary)' }}>
                {formatEur(cart.lastCreatedOrder.totalAmount)}
              </strong>
              .
            </p>
            <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
              <Link
                to="/templates/organic/menu"
                className={`${theme.organicBtn} ${theme.organicBtnPrimary}`}
              >
                Quay Lại Thực Đơn Xanh
              </Link>
              <Link to="/templates/organic/account" className={theme.organicBtn}>
                Xem Hồ Sơ Sống Xanh SSO
              </Link>
            </div>
          </div>
        ) : cart.items.length === 0 ? (
          <div className={theme.botanicalCard} style={{ textAlign: 'center', padding: 48 }}>
            <p style={{ color: 'var(--org-muted)', marginBottom: 16 }}>
              Giỏ Thu Hoạch Xanh của bạn hiện đang trống.
            </p>
            <div>
              <Link
                to="/templates/organic/menu"
                className={`${theme.organicBtn} ${theme.organicBtnPrimary}`}
              >
                Khám Phá Tô Dinh Dưỡng &amp; Salad Hữu Cơ
              </Link>
            </div>
          </div>
        ) : (
          <div className={theme.twoColBotanical}>
            <div className={theme.botanicalCard}>
              <div className={theme.macroSummaryBanner}>
                <div>
                  <span style={{ fontSize: 11.5, opacity: 0.9, display: 'block' }}>
                    TỔNG NĂNG LƯỢNG &amp; ĐẠM SẠCH TOÀN GIỎ
                  </span>
                  <strong style={{ fontFamily: 'var(--org-mono)', fontSize: 18 }}>
                    {mealMacros.kcal} kcal · {mealMacros.protein}g Protein
                  </strong>
                </div>
                <Sprout size={22} color="#d8f3dc" />
              </div>

              {cart.items.map((item) => (
                <div
                  key={item.lineKey}
                  style={{
                    padding: '12px 0',
                    borderBottom: '1px solid var(--org-border)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: 12,
                  }}
                >
                  <div>
                    <strong style={{ fontFamily: 'var(--org-serif)', fontSize: 17, display: 'block' }}>
                      {item.name}
                    </strong>
                    <span style={{ fontSize: 12.5, color: 'var(--org-muted)' }}>
                      {item.selectedOptionsLabel}
                    </span>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <strong className={theme.priceBotanical} style={{ fontSize: 18 }}>
                      {formatEur((item.basePrice + item.optionsExtra) * item.quantity)}
                    </strong>
                    <div style={{ display: 'inline-flex', gap: 6, marginTop: 6 }}>
                      <button
                        type="button"
                        className={theme.organicBtn}
                        style={{ height: 28, padding: '0 9px' }}
                        onClick={() => cart.changeQty(item.lineKey, -1)}
                      >
                        −
                      </button>
                      <span style={{ padding: '3px 4px', fontWeight: 800 }}>{item.quantity}</span>
                      <button
                        type="button"
                        className={theme.organicBtn}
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
                  className={theme.botanicalInput}
                  placeholder="Mã sống xanh (VD: GREENLIFE15, WELCOME2EUR)"
                  value={cart.voucherCodeInput}
                  onChange={(e) => cart.setVoucherCodeInput(e.target.value)}
                />
                <button
                  type="button"
                  className={theme.organicBtn}
                  onClick={() => cart.applyVoucher()}
                >
                  Áp Mã
                </button>
              </div>
              {cart.appliedVoucher && (
                <div style={{ fontSize: 13.5, color: 'var(--org-green-primary)', fontWeight: 800 }}>
                  ✓ Đã kích hoạt mã {cart.appliedVoucher.code} (−{formatEur(cart.discountAmount)})
                </div>
              )}
            </div>

            <div className={theme.botanicalCard}>
              <h2 style={{ fontFamily: 'var(--org-serif)', fontSize: 23, margin: 0 }}>
                Hình Thức Thưởng Thức &amp; Giao Hộp Sinh Học
              </h2>

              <select
                className={theme.botanicalSelect}
                value={fulfillment}
                onChange={(e) => setFulfillment(e.target.value as FulfillmentType)}
              >
                <option value="dine_in_table">
                  Thưởng thức tại Nhà Kính Nắng Sớm Thảo Điền (0,00 € phí bao bì)
                </option>
                <option value="delivery">
                  Giao Hộp Bã Mía Phân Hủy Sinh Học &amp; Túi Giấy Kraft Tận Nơi
                </option>
                <option value="pickup">
                  Ghé Vườn 14 Trần Ngọc Diện Nhận Món (Khuyến khích bình cá nhân)
                </option>
              </select>

              <div className={theme.fieldTwoCol}>
                <input
                  className={theme.botanicalInput}
                  placeholder="Họ và tên *"
                  value={cName}
                  onChange={(e) => setCName(e.target.value)}
                />
                <input
                  className={theme.botanicalInput}
                  placeholder="Số điện thoại *"
                  value={cPhone}
                  onChange={(e) => setCPhone(e.target.value)}
                />
              </div>

              <input
                className={theme.botanicalInput}
                placeholder="Email nhận bảng dinh dưỡng bữa ăn (Tùy chọn)"
                value={cEmail}
                onChange={(e) => setCEmail(e.target.value)}
              />

              {fulfillment === 'delivery' && (
                <input
                  className={theme.botanicalInput}
                  placeholder="Địa chỉ nhận bữa ăn xanh *"
                  value={cAddress}
                  onChange={(e) => setCAddress(e.target.value)}
                />
              )}

              {fulfillment === 'dine_in_table' && (
                <input
                  className={theme.botanicalInput}
                  placeholder="Mã đặt bàn Nhà Kính (nếu có)"
                  value={cBookingRef}
                  onChange={(e) => setCBookingRef(e.target.value)}
                />
              )}

              <input
                className={theme.botanicalInput}
                placeholder="Ghi chú không lấy muỗng gỗ dùng 1 lần, thêm chanh tươi..."
                value={cNote}
                onChange={(e) => setCNote(e.target.value)}
              />

              <div
                style={{
                  borderTop: '1px solid var(--org-border)',
                  paddingTop: 12,
                  fontSize: 14,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Tạm tính món hữu cơ:</span>
                  <span>{formatEur(pricing.subtotal)}</span>
                </div>
                {cart.discountAmount > 0 && (
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      color: 'var(--org-green-primary)',
                      fontWeight: 800,
                    }}
                  >
                    <span>Ưu đãi sống xanh:</span>
                    <span>−{formatEur(cart.discountAmount)}</span>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Hộp bã mía sinh học:</span>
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
                    fontFamily: 'var(--org-serif)',
                    fontSize: 21,
                    marginTop: 6,
                  }}
                >
                  <strong>Tổng thanh toán:</strong>
                  <strong className={theme.priceBotanical}>{formatEur(pricing.totalAmount)}</strong>
                </div>
              </div>

              {cart.cartError && (
                <div style={{ color: '#b4432c', fontSize: 13.5 }}>{cart.cartError}</div>
              )}

              <button
                type="button"
                className={`${theme.organicBtn} ${theme.organicBtnPrimary}`}
                style={{ height: 46 }}
                onClick={() =>
                  cart.placeOrder({
                    customerName: cName,
                    phone: cPhone,
                    email: cEmail,
                    fulfillmentType: fulfillment,
                    address: cAddress,
                    bookingRef: cBookingRef,
                    paymentMethod: 'Thanh toán không tiền mặt / Thẻ khi nhận bữa xanh',
                    note: cNote,
                  })
                }
              >
                Xác Nhận Đặt Bữa Xanh ({formatEur(pricing.totalAmount)})
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

/* ============================================================================
   4. SHARED SSO BOTANICAL MEMBER ACCOUNT (/templates/organic/account)
   ============================================================================ */
export const OrganicAccountView: React.FC = () => {
  useDocumentTheme('Thẻ Hội Viên Sống Xanh SSO — Lá & Mầm', '#fafbf6');
  const auth = useSharedAuth();
  const cart = useTemplateCart('organic');
  const booking = useTemplateBooking('organic');

  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');

  return (
    <section className={theme.sectionSage}>
      <div className={theme.container}>
        <span className={theme.botanicalEyebrow}>
          Hội Viên Sống Xanh · Shared SSO Kết Nối 14 Nhà Hàng
        </span>
        <h1 className={theme.botanicalHeading}>
          {auth.user
            ? `Chào Ngày Xanh Lành, ${auth.user.fullName}`
            : 'Đăng Nhập Hội Viên Lá & Mầm Botanical'}
        </h1>

        {!auth.user ? (
          <div className={theme.botanicalCard} style={{ maxWidth: 520 }}>
            <div style={{ display: 'flex', gap: 10 }}>
              <button
                type="button"
                className={`${theme.organicBtn} ${mode === 'login' ? theme.organicBtnPrimary : ''}`}
                onClick={() => {
                  setMode('login');
                  setErr('');
                }}
              >
                Đăng Nhập SSO
              </button>
              <button
                type="button"
                className={`${theme.organicBtn} ${mode === 'register' ? theme.organicBtnPrimary : ''}`}
                onClick={() => {
                  setMode('register');
                  setErr('');
                }}
              >
                Đăng Ký Mới
              </button>
            </div>

            {mode === 'register' && (
              <>
                <input
                  className={theme.botanicalInput}
                  placeholder="Họ và tên hội viên *"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
                <input
                  className={theme.botanicalInput}
                  placeholder="Số điện thoại *"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </>
            )}

            <input
              type="email"
              className={theme.botanicalInput}
              placeholder="Địa chỉ Email *"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              className={theme.botanicalInput}
              placeholder="Mật khẩu (tối thiểu 6 ký tự) *"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {err && <div style={{ color: '#b4432c', fontSize: 13.5 }}>{err}</div>}
            <button
              type="button"
              className={`${theme.organicBtn} ${theme.organicBtnPrimary}`}
              onClick={() => {
                const res =
                  mode === 'login'
                    ? auth.login(email, password)
                    : auth.register({ fullName, email, phone, password });
                if (!res.ok) setErr(res.error ?? 'Không thể xác thực tài khoản.');
              }}
            >
              {mode === 'login' ? 'Đăng Nhập Hệ Thống SSO' : 'Kích Hoạt Thẻ Hội Viên Xanh'}
            </button>
          </div>
        ) : (
          <div className={theme.twoColBotanical}>
            <div className={theme.botanicalCard}>
              <span className={theme.botanicalEyebrow} style={{ marginBottom: 0 }}>
                {auth.user.memberTier}
              </span>
              <h2 style={{ fontFamily: 'var(--org-serif)', fontSize: 25, margin: 0 }}>
                {auth.user.fullName}
              </h2>
              <p style={{ margin: 0, color: 'var(--org-muted)' }}>
                {auth.user.email} · {auth.user.phone}
              </p>
              <p style={{ margin: 0, fontSize: 13.5, color: 'var(--org-ink-soft)' }}>
                Tài khoản SSO mở khóa ngay mã ưu đãi hội viên{' '}
                <strong style={{ color: 'var(--org-green-primary)' }}>BOTANICALVIP</strong> tặng
                4,00 € khẩu phần nước ép lạnh tại Lá &amp; Mầm.
              </p>
              <div>
                <button type="button" className={theme.organicBtn} onClick={auth.logout}>
                  Đăng Xuất Phiên SSO
                </button>
              </div>
            </div>

            <div className={theme.botanicalCard}>
              <h3 style={{ fontFamily: 'var(--org-serif)', fontSize: 21, margin: 0 }}>
                Lịch Hẹn Nhà Kính ({booking.userBookings.length}) &amp; Bữa Xanh ({cart.userOrders.length})
              </h3>
              {booking.userBookings.map((bk) => (
                <div
                  key={bk.bookingRef}
                  style={{
                    borderTop: '1px solid var(--org-border)',
                    paddingTop: 10,
                    fontSize: 13.5,
                  }}
                >
                  <strong style={{ color: 'var(--org-green-primary)' }}>{bk.bookingRef}</strong> ·{' '}
                  {bk.date} lúc {bk.timeSlot} ({bk.guests} khách — {bk.seatingZoneName})
                </div>
              ))}
              {cart.userOrders.map((ord) => (
                <div
                  key={ord.orderId}
                  style={{
                    borderTop: '1px solid var(--org-border)',
                    paddingTop: 10,
                    fontSize: 13.5,
                  }}
                >
                  <strong style={{ color: 'var(--org-green-primary)' }}>{ord.orderId}</strong> ·{' '}
                  {formatEur(ord.totalAmount)} ({ord.addressOrPickupInfo})
                </div>
              ))}
              {booking.userBookings.length === 0 && cart.userOrders.length === 0 && (
                <p style={{ margin: 0, fontSize: 13.5, color: 'var(--org-muted)' }}>
                  Bạn chưa có lịch đặt bàn hoặc đơn món hữu cơ nào tại Lá &amp; Mầm.
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
