import React, { useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { getTransportMode } from '../api/apiClient';
import { useSharedAuth } from '../auth';
import {
  useDocumentTheme,
  useTemplateBooking,
  useTemplateCart,
  useTemplateEngagement,
  useTemplateMenu,
} from '../hooks';
import { FulfillmentType, TemplateId } from '../models';
import { getTemplateById } from '../services';
import { formatEur } from '../utils/currency';
import styles from './TemplateFoundationScaffold.module.css';

interface TemplateFoundationScaffoldProps {
  templateId: TemplateId;
}

const DishDetailSubView: React.FC<{ templateId: TemplateId }> = ({ templateId }) => {
  const { dishSlug } = useParams<{ dishSlug: string }>();
  const menu = useTemplateMenu(templateId);
  const cart = useTemplateCart(templateId);
  const meta = getTemplateById(templateId);
  const dish = dishSlug ? menu.findDishBySlug(dishSlug) : undefined;

  if (!dish) {
    return (
      <div className={styles.card}>
        <h2>Không tìm thấy món ăn</h2>
        <Link to={`${meta.routeBase}/menu`} className={styles.btn}>
          Quay lại Thực đơn
        </Link>
      </div>
    );
  }

  return (
    <div className={styles.card}>
      <img src={dish.images[0]} alt={dish.name} className={styles.cardThumb} />
      <h2 style={{ margin: 0 }}>{dish.name}</h2>
      <p style={{ margin: 0, opacity: 0.85 }}>{dish.shortDesc}</p>
      <div>
        <strong>Giá chuẩn: {formatEur(dish.price)}</strong> · Chuẩn bị: {dish.prepMinutes} phút
      </div>
      <div style={{ fontSize: 13 }}>
        <strong>Thành phần:</strong> {dish.ingredients.join(', ')}
      </div>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <button type="button" className={styles.btn} onClick={() => cart.quickAddDish(dish, 1)}>
          + Thêm vào giỏ ({meta.id})
        </button>
        <Link to={`${meta.routeBase}/menu`} className={styles.btnGhost}>
          ← Thực đơn
        </Link>
      </div>
    </div>
  );
};

/**
 * Khung định tuyến nền tảng (Giai đoạn cấu trúc & Router):
 * Kết nối trực tiếp mỗi route trong 14 mẫu với Shared Models, Shared Services và Shared Auth,
 * chưa áp giao diện hoàn chỉnh để tuân thủ Quy tắc 6 & yêu cầu chưa triển khai toàn bộ 14 website.
 */
export const TemplateFoundationScaffold: React.FC<TemplateFoundationScaffoldProps> = ({
  templateId,
}) => {
  const location = useLocation();
  const navState = location.state as { fromGallery?: string } | null;
  const backToGalleryUrl =
    navState?.fromGallery && navState.fromGallery.startsWith('/')
      ? navState.fromGallery
      : '/';
  const meta = getTemplateById(templateId);
  useDocumentTheme(
    `${meta.brandName} — ${meta.name} (Route Foundation)`,
    meta.design.palette.background
  );

  const auth = useSharedAuth();
  const menu = useTemplateMenu(templateId);
  const cart = useTemplateCart(templateId);
  const booking = useTemplateBooking(templateId);
  const engagement = useTemplateEngagement(templateId);

  const [fulfillment, setFulfillment] = useState<FulfillmentType>('delivery');
  const [checkoutAddress, setCheckoutAddress] = useState(auth.user?.defaultAddress ?? '');
  const [checkoutName, setCheckoutName] = useState(auth.user?.fullName ?? '');
  const [checkoutPhone, setCheckoutPhone] = useState(auth.user?.phone ?? '');
  const [authEmail, setAuthEmail] = useState('');
  const [authPass, setAuthPass] = useState('');
  const [authName, setAuthName] = useState('');
  const [authPhone, setAuthPhone] = useState('');
  const [authMsg, setAuthMsg] = useState('');

  const [revName, setRevName] = useState(auth.user?.fullName ?? '');
  const [revComment, setRevComment] = useState('');
  const [inqName, setInqName] = useState(auth.user?.fullName ?? '');
  const [inqContact, setInqContact] = useState(auth.user?.email ?? '');
  const [inqMsg, setInqMsg] = useState('');

  const cssVars = {
    '--tpl-bg': meta.design.palette.background,
    '--tpl-surface': meta.design.palette.surface,
    '--tpl-primary': meta.design.palette.primary,
    '--tpl-text': meta.design.palette.text,
    '--tpl-font-heading': `'${meta.design.fonts.heading}', serif`,
    '--tpl-font-body': `'${meta.design.fonts.body}', sans-serif`,
  } as React.CSSProperties;

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `${styles.navPill} ${isActive ? styles.navPillActive : ''}`;

  const pricing = cart.getPricingForFulfillment(fulfillment);

  return (
    <div className={styles.shell} style={cssVars}>
      <header className={styles.topHeader}>
        <div className={styles.headerInner}>
          <div className={styles.brandRow}>
            <div>
              <span className={styles.stageBadge}>
                TEMPLATE #{meta.orderNumber} · {meta.routeBase} · ROUTE FOUNDATION
              </span>
              <h1 className={styles.brandTitle}>{meta.brandName}</h1>
              <div style={{ fontSize: 13.5, opacity: 0.82 }}>
                {meta.name} — {meta.tagline}
              </div>
            </div>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <Link to={backToGalleryUrl} className={styles.btnGhost}>
                ← Quay lại Gallery
              </Link>
              <Link
                to={meta.previewRoute}
                state={{ fromGallery: backToGalleryUrl }}
                className={styles.btnGhost}
              >
                Preview Đa Màn Hình
              </Link>
              {meta.legacyDemoRoute && (
                <Link to={meta.legacyDemoRoute} className={styles.btnGhost}>
                  Xem Bản Demo Cũ Bảo Toàn
                </Link>
              )}
            </div>
          </div>

          <nav className={styles.subNav} aria-label={`Điều hướng mẫu ${meta.name}`}>
            <NavLink to={meta.routeBase} end className={navClass}>
              Tổng quan
            </NavLink>
            <NavLink to={`${meta.routeBase}/menu`} className={navClass}>
              Thực đơn ({menu.dishes.length})
            </NavLink>
            <NavLink to={`${meta.routeBase}/booking`} className={navClass}>
              Đặt bàn
            </NavLink>
            <NavLink to={`${meta.routeBase}/cart`} className={navClass}>
              Giỏ &amp; Đặt hàng ({cart.totalCount})
            </NavLink>
            <NavLink to={`${meta.routeBase}/promotions`} className={navClass}>
              Khuyến mãi ({cart.vouchers.length})
            </NavLink>
            <NavLink to={`${meta.routeBase}/reviews`} className={navClass}>
              Đánh giá ({engagement.averageRating}★)
            </NavLink>
            <NavLink to={`${meta.routeBase}/contact`} className={navClass}>
              Liên hệ
            </NavLink>
            <NavLink to={`${meta.routeBase}/account`} className={navClass}>
              {auth.user ? `Thành viên: ${auth.user.fullName}` : 'Đăng nhập SSO'}
            </NavLink>
          </nav>
        </div>
      </header>

      <main className={styles.mainWrap}>
        <div className={styles.noticeCard}>
          <strong>Khung Cấu Trúc &amp; Định Tuyến Nền Tảng (Chưa triển khai giao diện riêng):</strong>{' '}
          Route độc lập <code>{meta.routeBase}/*</code> đã được kết nối tới{' '}
          <strong>Shared Data Models</strong>, <strong>Shared Services</strong> (chế độ vận chuyển:{' '}
          <code>{getTransportMode()}</code>) và <strong>Shared Authentication</strong>. Layout độc bản{' '}
          (<em>{meta.design.layoutBlueprint}</em>) sẽ được xây dựng ở giai đoạn triển khai riêng của mẫu{' '}
          <strong>{meta.id}</strong>.
        </div>

        <Routes>
          <Route
            index
            element={
              <div className={styles.grid}>
                <section className={styles.card}>
                  <img src={meta.heroImage} alt={meta.brandName} className={styles.cardThumb} />
                  <h2 style={{ margin: 0 }}>Thông Số Kiến Trúc Độc Lập</h2>
                  <p style={{ margin: 0, fontSize: 14, opacity: 0.86 }}>{meta.description}</p>
                  <div style={{ fontSize: 13 }}>
                    <strong>Layout riêng:</strong> {meta.design.layoutBlueprint}
                  </div>
                  <div style={{ fontSize: 13 }}>
                    <strong>Animation riêng:</strong> {meta.design.motionSignature}
                  </div>
                  <div style={{ fontSize: 13 }}>
                    <strong>Responsive riêng:</strong> {meta.design.responsiveStrategy}
                  </div>
                </section>

                <section className={styles.card}>
                  <h2 style={{ margin: 0 }}>Design System Tokens</h2>
                  <div className={styles.swatchBar}>
                    {Object.entries(meta.design.palette).map(([tokenName, hex]) => (
                      <span
                        key={tokenName}
                        className={styles.swatch}
                        style={{ backgroundColor: hex }}
                        title={`${tokenName}: ${hex}`}
                      />
                    ))}
                  </div>
                  <div style={{ fontSize: 13.5 }}>
                    <strong>Typography:</strong> {meta.design.fonts.heading} /{' '}
                    {meta.design.fonts.body} / {meta.design.fonts.accent}
                  </div>
                  <div style={{ fontSize: 13.5 }}>
                    <strong>Địa chỉ:</strong> {meta.address}
                  </div>
                  <div style={{ fontSize: 13.5 }}>
                    <strong>Giờ mở cửa:</strong> {meta.openingHours}
                  </div>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 6 }}>
                    <Link to={`${meta.routeBase}/menu`} className={styles.btn}>
                      Kiểm tra Route Thực đơn →
                    </Link>
                    <Link to={`${meta.routeBase}/booking`} className={styles.btnGhost}>
                      Kiểm tra Route Đặt bàn
                    </Link>
                  </div>
                </section>
              </div>
            }
          />

          <Route
            path="menu"
            element={
              <div>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 16 }}>
                  <button
                    type="button"
                    className={menu.category === 'all' ? styles.btn : styles.btnGhost}
                    onClick={() => menu.setCategory('all')}
                  >
                    Tất cả
                  </button>
                  {menu.categories.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      className={menu.category === cat.id ? styles.btn : styles.btnGhost}
                      onClick={() => menu.setCategory(cat.id)}
                    >
                      {cat.label}
                    </button>
                  ))}
                  <input
                    className={styles.input}
                    style={{ maxWidth: 260 }}
                    placeholder="Tìm kiếm món ăn 3 ngôn ngữ..."
                    value={menu.search}
                    onChange={(e) => menu.setSearch(e.target.value)}
                  />
                </div>
                {cart.cartError && <div className={styles.noticeCard}>{cart.cartError}</div>}
                <div className={styles.grid}>
                  {menu.dishes.map((dish) => (
                    <article key={dish.id} className={styles.card}>
                      <img src={dish.images[0]} alt={dish.name} className={styles.cardThumb} />
                      <h3 style={{ margin: 0 }}>{dish.name}</h3>
                      <p style={{ margin: 0, fontSize: 13.5, opacity: 0.84 }}>{dish.shortDesc}</p>
                      <strong>{formatEur(dish.price)}</strong>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <Link to={`${meta.routeBase}/menu/${dish.slug}`} className={styles.btnGhost}>
                          Chi tiết
                        </Link>
                        <button
                          type="button"
                          className={styles.btn}
                          disabled={dish.availability === 'sold_out'}
                          onClick={() => cart.quickAddDish(dish, 1)}
                        >
                          {dish.availability === 'sold_out' ? 'Tạm hết' : '+ Thêm giỏ'}
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            }
          />

          <Route path="menu/:dishSlug" element={<DishDetailSubView templateId={templateId} />} />

          <Route
            path="booking"
            element={
              <div className={styles.card} style={{ maxWidth: 640 }}>
                <h2 style={{ margin: 0 }}>Đặt Bàn Dùng Chung (`useTemplateBooking`)</h2>
                {booking.confirmedBooking ? (
                  <div>
                    <p>
                      Đã tạo phiếu hẹn <strong>{booking.confirmedBooking.bookingRef}</strong> cho{' '}
                      <strong>{booking.confirmedBooking.guestName}</strong> ({booking.confirmedBooking.guests}{' '}
                      khách) tại <em>{booking.confirmedBooking.seatingZoneName}</em> ngày{' '}
                      {booking.confirmedBooking.date} lúc {booking.confirmedBooking.timeSlot}.
                    </p>
                    <button
                      type="button"
                      className={styles.btn}
                      onClick={booking.resetConfirmedBooking}
                    >
                      Đặt bàn khác
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={booking.submitBooking}
                    style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
                  >
                    <select
                      className={styles.input}
                      value={booking.seatingZoneId}
                      onChange={(e) => booking.selectZone(e.target.value)}
                    >
                      {booking.zones.map((z) => (
                        <option key={z.id} value={z.id}>
                          {z.name} ({z.capacityLabel})
                        </option>
                      ))}
                    </select>
                    <input
                      type="date"
                      min={booking.today}
                      className={styles.input}
                      value={booking.date}
                      onChange={(e) => booking.setDate(e.target.value)}
                    />
                    <select
                      className={styles.input}
                      value={booking.timeSlot}
                      onChange={(e) => booking.setTimeSlot(e.target.value)}
                    >
                      {booking.timeSlots.map((s) => (
                        <option key={s.time} value={s.time} disabled={s.isFull}>
                          {s.label} — Còn {s.remainingTables} bàn
                        </option>
                      ))}
                    </select>
                    <input
                      type="number"
                      min={booking.activeZone?.minGuests ?? 1}
                      max={booking.activeZone?.maxGuests ?? 20}
                      className={styles.input}
                      value={booking.guests}
                      onChange={(e) => booking.setGuests(Number(e.target.value))}
                    />
                    <input
                      className={styles.input}
                      placeholder="Họ tên người đặt *"
                      value={booking.guestName}
                      onChange={(e) => booking.setGuestName(e.target.value)}
                    />
                    <input
                      className={styles.input}
                      placeholder="Số điện thoại *"
                      value={booking.phone}
                      onChange={(e) => booking.setPhone(e.target.value)}
                    />
                    {booking.bookingError && (
                      <div style={{ color: '#f87171', fontSize: 13 }}>{booking.bookingError}</div>
                    )}
                    <button type="submit" className={styles.btn}>
                      Xác nhận đặt bàn
                    </button>
                  </form>
                )}
              </div>
            }
          />

          <Route
            path="cart"
            element={
              <div className={styles.grid}>
                <div className={styles.card}>
                  <h2 style={{ margin: 0 }}>Giỏ Hàng Riêng Của `{meta.id}`</h2>
                  {cart.items.length === 0 ? (
                    <p>Giỏ hàng đang trống.</p>
                  ) : (
                    cart.items.map((item) => (
                      <div
                        key={item.lineKey}
                        style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}
                      >
                        <span>
                          {item.quantity}× {item.name} ({item.selectedOptionsLabel})
                        </span>
                        <div style={{ display: 'flex', gap: 6 }}>
                          <button
                            type="button"
                            className={styles.btnGhost}
                            onClick={() => cart.changeQty(item.lineKey, -1)}
                          >
                            -
                          </button>
                          <button
                            type="button"
                            className={styles.btnGhost}
                            onClick={() => cart.changeQty(item.lineKey, 1)}
                          >
                            +
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                <div className={styles.card}>
                  <h2 style={{ margin: 0 }}>Thanh Toán (`useTemplateCart`)</h2>
                  <select
                    className={styles.input}
                    value={fulfillment}
                    onChange={(e) => setFulfillment(e.target.value as FulfillmentType)}
                  >
                    <option value="delivery">Giao tận nơi</option>
                    <option value="pickup">Tự đến lấy</option>
                    <option value="dine_in_table">Dùng tại bàn (0,00 € phí hộp)</option>
                  </select>
                  <input
                    className={styles.input}
                    placeholder="Họ tên người nhận *"
                    value={checkoutName}
                    onChange={(e) => setCheckoutName(e.target.value)}
                  />
                  <input
                    className={styles.input}
                    placeholder="Số điện thoại *"
                    value={checkoutPhone}
                    onChange={(e) => setCheckoutPhone(e.target.value)}
                  />
                  {fulfillment === 'delivery' && (
                    <input
                      className={styles.input}
                      placeholder="Địa chỉ nhận món *"
                      value={checkoutAddress}
                      onChange={(e) => setCheckoutAddress(e.target.value)}
                    />
                  )}
                  <div style={{ fontSize: 13.5 }}>
                    Tạm tính: {formatEur(pricing.subtotal)} · Đóng gói:{' '}
                    {formatEur(pricing.packagingFee)} · Tổng: <strong>{formatEur(pricing.totalAmount)}</strong>
                  </div>
                  {cart.cartError && (
                    <div style={{ color: '#f87171', fontSize: 13 }}>{cart.cartError}</div>
                  )}
                  {cart.lastCreatedOrder && (
                    <div style={{ fontSize: 13 }}>
                      Đã lưu đơn: <strong>{cart.lastCreatedOrder.orderId}</strong>
                    </div>
                  )}
                  <button
                    type="button"
                    className={styles.btn}
                    onClick={() =>
                      cart.placeOrder({
                        customerName: checkoutName,
                        phone: checkoutPhone,
                        email: auth.user?.email ?? '',
                        fulfillmentType: fulfillment,
                        address: checkoutAddress,
                        paymentMethod: 'COD / Thanh toán khi nhận món',
                      })
                    }
                  >
                    Tạo Đơn Đặt Món
                  </button>
                </div>
              </div>
            }
          />

          <Route
            path="checkout"
            element={
              <div className={styles.card}>
                <h2>Trang Thanh Toán</h2>
                <Link to={`${meta.routeBase}/cart`} className={styles.btn}>
                  Mở Bảng Giỏ Hàng &amp; Thanh Toán Hợp Nhất →
                </Link>
              </div>
            }
          />

          <Route
            path="promotions"
            element={
              <div className={styles.grid}>
                {cart.vouchers.map((v) => (
                  <article key={v.code} className={styles.card}>
                    <strong>{v.code}</strong>
                    <h3 style={{ margin: 0 }}>{v.title}</h3>
                    <p style={{ margin: 0, fontSize: 13.5 }}>{v.subtitle}</p>
                    <small>Đơn tối thiểu: {formatEur(v.minOrderAmount)}</small>
                  </article>
                ))}
              </div>
            }
          />

          <Route
            path="reviews"
            element={
              <div className={styles.grid}>
                <div className={styles.card}>
                  <h2 style={{ margin: 0 }}>
                    Đánh Giá Thực Khách ({engagement.averageRating}★ / {engagement.reviews.length})
                  </h2>
                  {engagement.reviews.map((r) => (
                    <div key={r.id} style={{ borderTop: '1px solid rgba(148,163,184,0.2)', paddingTop: 8 }}>
                      <strong>
                        {r.authorName} ({r.rating}★)
                      </strong>
                      <p style={{ margin: '4px 0 0', fontSize: 13.5 }}>{r.comment}</p>
                    </div>
                  ))}
                </div>
                <div className={styles.card}>
                  <h3 style={{ margin: 0 }}>Gửi Đánh Giá Lưu Trữ Thật</h3>
                  <input
                    className={styles.input}
                    placeholder="Tên của bạn *"
                    value={revName}
                    onChange={(e) => setRevName(e.target.value)}
                  />
                  <input
                    className={styles.input}
                    placeholder="Chia sẻ trải nghiệm (tối thiểu 8 ký tự) *"
                    value={revComment}
                    onChange={(e) => setRevComment(e.target.value)}
                  />
                  {engagement.reviewError && (
                    <div style={{ color: '#f87171', fontSize: 13 }}>{engagement.reviewError}</div>
                  )}
                  <button
                    type="button"
                    className={styles.btn}
                    onClick={() => {
                      const ok = engagement.addReview({
                        authorName: revName,
                        occasionOrRole: meta.name,
                        rating: 5,
                        comment: revComment,
                      });
                      if (ok) setRevComment('');
                    }}
                  >
                    Gửi đánh giá 5★
                  </button>
                </div>
              </div>
            }
          />

          <Route
            path="contact"
            element={
              <div className={styles.card} style={{ maxWidth: 600 }}>
                <h2 style={{ margin: 0 }}>Liên Hệ Nhà Hàng {meta.brandName}</h2>
                <p style={{ margin: 0, fontSize: 13.5 }}>
                  {meta.address} · Hotline: {meta.hotline}
                </p>
                {engagement.lastSubmittedContact ? (
                  <div>
                    Đã lưu phiếu liên hệ mã{' '}
                    <strong>{engagement.lastSubmittedContact.inquiryId}</strong>!
                  </div>
                ) : (
                  <>
                    <input
                      className={styles.input}
                      placeholder="Họ và tên *"
                      value={inqName}
                      onChange={(e) => setInqName(e.target.value)}
                    />
                    <input
                      className={styles.input}
                      placeholder="Email hoặc Số điện thoại hợp lệ *"
                      value={inqContact}
                      onChange={(e) => setInqContact(e.target.value)}
                    />
                    <input
                      className={styles.input}
                      placeholder="Nội dung liên hệ (tối thiểu 10 ký tự) *"
                      value={inqMsg}
                      onChange={(e) => setInqMsg(e.target.value)}
                    />
                    {engagement.contactError && (
                      <div style={{ color: '#f87171', fontSize: 13 }}>{engagement.contactError}</div>
                    )}
                    <button
                      type="button"
                      className={styles.btn}
                      onClick={() =>
                        engagement.sendContact({
                          name: inqName,
                          emailOrPhone: inqContact,
                          topic: `Liên hệ ${meta.brandName}`,
                          message: inqMsg,
                        })
                      }
                    >
                      Gửi liên hệ
                    </button>
                  </>
                )}
              </div>
            }
          />

          <Route
            path="account"
            element={
              <div className={styles.card} style={{ maxWidth: 640 }}>
                <h2 style={{ margin: 0 }}>Tài Khoản Thành Viên Dùng Chung (Shared SSO)</h2>
                {auth.user ? (
                  <div>
                    <p>
                      Đang đăng nhập: <strong>{auth.user.fullName}</strong> ({auth.user.email}) ·{' '}
                      {auth.user.memberTier}
                    </p>
                    <p style={{ fontSize: 13.5 }}>
                      Đơn hàng của bạn tại {meta.brandName}: <strong>{cart.userOrders.length}</strong>{' '}
                      · Lịch đặt bàn của bạn: <strong>{booking.userBookings.length}</strong>
                    </p>
                    <button type="button" className={styles.btnGhost} onClick={auth.logout}>
                      Đăng xuất toàn nền tảng
                    </button>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <input
                      className={styles.input}
                      placeholder="Họ tên (khi đăng ký mới)"
                      value={authName}
                      onChange={(e) => setAuthName(e.target.value)}
                    />
                    <input
                      className={styles.input}
                      placeholder="Số điện thoại (khi đăng ký mới)"
                      value={authPhone}
                      onChange={(e) => setAuthPhone(e.target.value)}
                    />
                    <input
                      className={styles.input}
                      placeholder="Email *"
                      value={authEmail}
                      onChange={(e) => setAuthEmail(e.target.value)}
                    />
                    <input
                      type="password"
                      className={styles.input}
                      placeholder="Mật khẩu (>= 6 ký tự) *"
                      value={authPass}
                      onChange={(e) => setAuthPass(e.target.value)}
                    />
                    {authMsg && <div style={{ color: '#f87171', fontSize: 13 }}>{authMsg}</div>}
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      <button
                        type="button"
                        className={styles.btn}
                        onClick={() => {
                          const res = auth.login(authEmail, authPass);
                          setAuthMsg(res.ok ? '' : (res.error ?? 'Lỗi đăng nhập'));
                        }}
                      >
                        Đăng nhập
                      </button>
                      <button
                        type="button"
                        className={styles.btnGhost}
                        onClick={() => {
                          const res = auth.register({
                            fullName: authName,
                            email: authEmail,
                            phone: authPhone,
                            password: authPass,
                          });
                          setAuthMsg(res.ok ? '' : (res.error ?? 'Lỗi đăng ký'));
                        }}
                      >
                        Đăng ký mới
                      </button>
                    </div>
                  </div>
                )}
              </div>
            }
          />
        </Routes>
      </main>
    </div>
  );
};
