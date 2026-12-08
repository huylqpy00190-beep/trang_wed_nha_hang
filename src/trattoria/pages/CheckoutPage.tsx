import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, MapPin, ShieldAlert, Store, UtensilsCrossed } from 'lucide-react';
import { formatVnd, useDocumentTheme } from '../../hooks/useDocumentTheme';
import { BorderGlow, ClickSpark } from '../../components/reactbits';
import { useTrattoria } from '../context/TrattoriaStore';
import { ScrollReveal } from '../motion/MotionPrimitives';
import { DraftOrderRecord } from '../types';
import theme from '../styles/TrattoriaTheme.module.css';
import styles from './CheckoutPage.module.css';

export const CheckoutPage: React.FC = () => {
  useDocumentTheme('Thanh Toán Đơn Món — Casa Fiorentina Trattoria', '#f7f1e5');
  const {
    cartItems,
    subtotal,
    appliedVoucher,
    discountAmount,
    user,
    createDraftOrder,
  } = useTrattoria();

  const [customerName, setCustomerName] = useState(user?.fullName || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [email, setEmail] = useState(user?.email || '');
  const [fulfillmentType, setFulfillmentType] = useState<'delivery' | 'pickup' | 'dine_in_table'>(
    'delivery'
  );
  const [address, setAddress] = useState(user?.defaultAddress || '');
  const [pickupTime, setPickupTime] = useState('Trong 30 phút tới');
  const [tableRef, setTableRef] = useState('');
  const [paymentMethod, setPaymentMethod] = useState(
    'Tiền mặt khi nhận món (COD / Thanh toán trực tiếp)'
  );
  const [orderNote, setOrderNote] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [txError, setTxError] = useState<string>('');
  const [processing, setProcessing] = useState(false);
  const [completedDraft, setCompletedDraft] = useState<DraftOrderRecord | null>(null);

  const packagingFee = cartItems.length > 0 ? 15000 : 0;
  const deliveryFee =
    fulfillmentType === 'delivery' ? (subtotal >= 600000 ? 0 : 25000) : 0;
  const finalTotal = Math.max(0, subtotal - discountAmount + packagingFee + deliveryFee);

  // Nếu vừa tạo thành công bản nháp đơn hàng (hiển thị biên nhận minh bạch)
  if (completedDraft) {
    return (
      <div className={theme.container} style={{ paddingBlock: 56 }}>
        <div className={styles.receiptBox}>
          <CheckCircle2 size={44} color="#3d6f45" />
          <span className={theme.italicEyebrow} style={{ marginTop: 10 }}>
            Phiếu Ghi Nhận Đơn Nháp Cục Bộ · {completedDraft.draftId}
          </span>
          <h1 style={{ fontFamily: 'var(--f-heading)', fontSize: 28, margin: '6px 0 12px' }}>
            Đã Lưu Thông Tin Đặt Món Của {completedDraft.customerName}
          </h1>
          <p style={{ color: 'var(--c-muted)', maxWidth: 560, margin: '0 auto 18px' }}>
            Hình thức nhận: <strong>{completedDraft.addressOrPickupInfo}</strong>
            <br />
            Phương thức dự kiến: <strong>{completedDraft.paymentMethodLabel}</strong> · Tổng giá trị:{' '}
            <strong style={{ color: 'var(--c-primary)' }}>
              {formatVnd(completedDraft.totalAmount)}
            </strong>
          </p>

          <div className={theme.alertNotice} style={{ textAlign: 'left', marginBottom: 24 }}>
            <strong>Lưu ý chuẩn kỹ thuật (Chưa kết nối Backend):</strong> Hệ thống không tự ý tạo
            giao dịch trừ tiền thật. Đơn món này được lưu dưới dạng <strong>Bản nháp cục bộ</strong>{' '}
            trên trình duyệt của bạn và có thể xem lại ngay trong trang{' '}
            <Link to="/account" style={{ color: 'inherit', fontWeight: 700 }}>
              Tài khoản Thành viên
            </Link>
            .
          </div>

          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/account" className={theme.btnPrimary}>
              Xem Trong Lịch Sử Đơn Nháp
            </Link>
            <Link to="/menu" className={theme.btnOutline}>
              Quay Lại Thực Đơn
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Empty Guard nếu giỏ hàng trống
  if (cartItems.length === 0) {
    return (
      <div className={theme.container} style={{ paddingBlock: 60 }}>
        <div className={theme.stateBox}>
          <h1 style={{ fontFamily: 'var(--f-heading)', fontSize: 25, margin: '0 0 10px' }}>
            Chưa có món ăn nào để thanh toán
          </h1>
          <p style={{ color: 'var(--c-muted)', marginBottom: 22 }}>
            Vui lòng chọn ít nhất 1 món ăn từ thực đơn vào Giỏ bàn ăn trước khi tiến hành bước xác
            nhận thông tin nhận món.
          </p>
          <Link to="/menu" className={theme.btnPrimary}>
            Quay Lại Chọn Món Trên Thực Đơn
          </Link>
        </div>
      </div>
    );
  }

  const validateForm = () => {
    const e: Record<string, string> = {};
    if (customerName.trim().length < 2) e.customerName = 'Vui lòng nhập họ tên người nhận.';
    if (!/^(0|\+84|\+49|\+[1-9][0-9]{0,2})[0-9]{7,12}$/.test(phone.replace(/[\s\-()/]/g, ''))) {
      e.phone = 'Số điện thoại nhận món chưa hợp lệ (VD: +49 170 1234567 hoặc 0901234567).';
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      e.email = 'Định dạng Email nhận biên nhận chưa hợp lệ.';
    }
    if (fulfillmentType === 'delivery' && address.trim().length < 8) {
      e.address = 'Vui lòng nhập địa chỉ giao món chi tiết (số nhà, tên đường, phường/quận).';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handlePlaceDraftOrder = (ev: React.FormEvent) => {
    ev.preventDefault();
    setTxError('');
    if (!validateForm()) return;

    // Xử lý lỗi giao dịch thực tế khi khách chọn cổng thanh toán trực tuyến chưa nối Backend
    if (paymentMethod.startsWith('ONLINE_GATEWAY')) {
      setTxError(
        'Lỗi khởi tạo giao dịch (ERR_NO_PAYMENT_BACKEND): Cổng thanh toán thẻ / Ví điện tử trực tuyến chưa được kết nối máy chủ Backend. Hệ thống đã giữ nguyên giỏ hàng và KHÔNG trừ tiền — Quý khách vui lòng chọn COD hoặc Quẹt POS khi nhận món.'
      );
      return;
    }

    setProcessing(true);

    const fulfillmentDetail =
      fulfillmentType === 'delivery'
        ? `Giao tận nơi tới: ${address.trim()}`
        : fulfillmentType === 'pickup'
          ? `Nhận tại quầy 26 Thảo Điền (${pickupTime})`
          : `Chuẩn bị sẵn cho bàn tại quán (${tableRef.trim() || 'Sẽ báo mã bàn tại quầy'})`;

    setTimeout(() => {
      const created = createDraftOrder({
        customerName: customerName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        fulfillmentType,
        addressOrPickupInfo: fulfillmentDetail,
        paymentMethodLabel: paymentMethod,
        items: cartItems,
        subtotal,
        discountAmount,
        packagingOrDeliveryFee: packagingFee + deliveryFee,
        totalAmount: finalTotal,
        voucherCode: appliedVoucher?.code,
        note: orderNote.trim(),
      });
      setProcessing(false);
      setCompletedDraft(created);
    }, 350);
  };

  return (
    <div>
      <div className={theme.pageMasthead}>
        <div className={theme.mastheadInner}>
          <div className={theme.breadcrumb}>
            <Link to="/trang-chu">Trang chủ</Link> <span>/</span> <Link to="/cart">Giỏ hàng</Link>{' '}
            <span>/</span> <span>Thanh toán</span>
          </div>
          <span className={theme.italicEyebrow}>Conferma Ordine · Hoàn Tất Thông Tin Nhận Món</span>
          <h1 className={theme.pageTitle}>Xác Nhận Hình Thức Nhận Món &amp; Thanh Toán</h1>
        </div>
      </div>

      <form
        onSubmit={handlePlaceDraftOrder}
        noValidate
        className={`${theme.container} ${styles.checkoutSplit}`}
      >
        {/* Cột Trái: Khách Hàng + Hình Thức Nhận + Phương Thức Thanh Toán */}
        <div className={styles.leftColumn}>
          <section className={styles.stepCard}>
            <h2>1. Thông Tin Khách Hàng</h2>
            <div className={styles.twoInputs}>
              <div>
                <label className={theme.fieldLabel}>Họ và tên người nhận *</label>
                <input
                  autoComplete="name"
                  aria-invalid={Boolean(errors.customerName)}
                  className={`${theme.inputField} ${errors.customerName ? theme.inputError : ''}`}
                  placeholder="Nguyễn Hoàng Minh"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                />
                {errors.customerName ? (
                  <span className={styles.err} role="alert">
                    {errors.customerName}
                  </span>
                ) : (
                  <span className={theme.fieldHelper}>Tối thiểu 2 ký tự.</span>
                )}
              </div>
              <div>
                <label className={theme.fieldLabel}>Số điện thoại liên hệ *</label>
                <input
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  aria-invalid={Boolean(errors.phone)}
                  className={`${theme.inputField} ${errors.phone ? theme.inputError : ''}`}
                  placeholder="0909123456"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
                {errors.phone ? (
                  <span className={styles.err} role="alert">
                    {errors.phone}
                  </span>
                ) : (
                  <span className={theme.fieldHelper}>Shipper / Lễ tân sẽ gọi xác nhận qua số này.</span>
                )}
              </div>
            </div>
            <div style={{ marginTop: 14 }}>
              <label className={theme.fieldLabel}>Email nhận biên nhận nháp (Tùy chọn)</label>
              <input
                type="email"
                aria-invalid={Boolean(errors.email)}
                className={`${theme.inputField} ${errors.email ? theme.inputError : ''}`}
                placeholder="email@domain.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              {errors.email && (
                <span className={styles.err} role="alert">
                  {errors.email}
                </span>
              )}
            </div>
          </section>

          <section className={styles.stepCard}>
            <h2>2. Hình Thức Nhận Món</h2>
            <div className={styles.modeTabs}>
              <button
                type="button"
                className={`${styles.modeTab} ${fulfillmentType === 'delivery' ? styles.modeTabActive : ''}`}
                onClick={() => setFulfillmentType('delivery')}
              >
                <MapPin size={17} />
                <div>
                  <strong>Giao Tận Nơi</strong>
                  <span>Miễn phí ship đơn từ 24,00 €</span>
                </div>
              </button>
              <button
                type="button"
                className={`${styles.modeTab} ${fulfillmentType === 'pickup' ? styles.modeTabActive : ''}`}
                onClick={() => setFulfillmentType('pickup')}
              >
                <Store size={17} />
                <div>
                  <strong>Tự Đến Lấy (Pickup)</strong>
                  <span>Tại 26 Thảo Điền · 0,00 € phí giao</span>
                </div>
              </button>
              <button
                type="button"
                className={`${styles.modeTab} ${fulfillmentType === 'dine_in_table' ? styles.modeTabActive : ''}`}
                onClick={() => setFulfillmentType('dine_in_table')}
              >
                <UtensilsCrossed size={17} />
                <div>
                  <strong>Dùng Tại Bàn Đã Đặt</strong>
                  <span>Bếp chuẩn bị đúng giờ hẹn</span>
                </div>
              </button>
            </div>

            {fulfillmentType === 'delivery' && (
              <div style={{ marginTop: 16 }}>
                <label className={theme.fieldLabel}>Địa chỉ nhận món tại TP.HCM *</label>
                <input
                  autoComplete="street-address"
                  aria-invalid={Boolean(errors.address)}
                  className={`${theme.inputField} ${errors.address ? theme.inputError : ''}`}
                  placeholder="Số nhà, tòa nhà, tên đường, phường, quận..."
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
                {errors.address ? (
                  <span className={styles.err} role="alert">
                    {errors.address}
                  </span>
                ) : (
                  <span className={theme.fieldHelper}>
                    Ghi rõ sảnh tòa nhà hoặc hẻm để hộp bánh Pizza luôn đến nơi nóng giòn.
                  </span>
                )}
              </div>
            )}

            {fulfillmentType === 'pickup' && (
              <div style={{ marginTop: 16 }}>
                <label className={theme.fieldLabel}>Thời gian dự kiến ghé lấy tại nhà hàng</label>
                <select
                  className={theme.inputField}
                  value={pickupTime}
                  onChange={(e) => setPickupTime(e.target.value)}
                >
                  <option>Trong 25 – 30 phút tới</option>
                  <option>Khung giờ trưa (12:00 – 12:30)</option>
                  <option>Khung giờ chiều tối (18:00 – 18:30)</option>
                  <option>Khung giờ tối (19:30 – 20:00)</option>
                </select>
              </div>
            )}

            {fulfillmentType === 'dine_in_table' && (
              <div style={{ marginTop: 16 }}>
                <label className={theme.fieldLabel}>Mã phiếu đặt bàn (nếu đã tạo tại trang Đặt bàn)</label>
                <input
                  className={theme.inputField}
                  placeholder="VD: CF-TABLE-12345 (hoặc để trống)"
                  value={tableRef}
                  onChange={(e) => setTableRef(e.target.value)}
                />
              </div>
            )}
          </section>

          <section className={styles.stepCard}>
            <h2>3. Phương Thức Thanh Toán Dự Kiến</h2>
            <div className={styles.payOptions}>
              {[
                {
                  val: 'Tiền mặt khi nhận món (COD / Thanh toán trực tiếp)',
                  label: 'Tiền mặt khi nhận món (COD / Thanh toán trực tiếp)',
                },
                {
                  val: 'Quẹt thẻ Visa / Master / Napas qua máy POS khi nhận món',
                  label: 'Quẹt thẻ Visa / Master / Napas qua máy POS khi nhận món',
                },
                {
                  val: 'Chuyển khoản ngân hàng sau khi nhân viên nhà hàng gọi xác nhận',
                  label: 'Chuyển khoản ngân hàng sau khi nhân viên nhà hàng gọi xác nhận',
                },
                {
                  val: 'ONLINE_GATEWAY_UNAVAILABLE',
                  label: 'Thanh toán thẻ trực tuyến VNPay / Stripe (Kiểm thử xử lý lỗi chưa có Backend)',
                },
              ].map((pm) => (
                <label
                  key={pm.val}
                  className={`${styles.payRow} ${paymentMethod === pm.val ? styles.payRowActive : ''}`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === pm.val}
                    onChange={() => {
                      setPaymentMethod(pm.val);
                      setTxError('');
                    }}
                  />
                  <span>{pm.label}</span>
                </label>
              ))}
            </div>

            <div className={theme.alertNotice} style={{ marginTop: 14, display: 'flex', gap: 10 }}>
              <ShieldAlert size={18} style={{ flexShrink: 0, marginTop: 2 }} />
              <span>
                Dự án hiện chưa kết nối máy chủ Backend thanh toán trực tuyến; vì vậy website{' '}
                <strong>không yêu cầu nhập thẻ tín dụng và không tạo giao dịch tài chính giả</strong>
                . Đơn hàng được lưu nháp minh bạch trên trình duyệt.
              </span>
            </div>

            <div style={{ marginTop: 14 }}>
              <label className={theme.fieldLabel}>Lời nhắn giao hàng / dụng cụ ăn kèm</label>
              <input
                className={theme.inputField}
                placeholder="VD: Lấy 3 bộ muỗng nĩa gỗ, gọi điện khi tới sảnh lễ tân..."
                value={orderNote}
                onChange={(e) => setOrderNote(e.target.value)}
              />
            </div>
          </section>
        </div>

        {/* Cột Phải: Kiểm Tra Đơn & Xác Nhận */}
        <ScrollReveal variant="coupon-fold" delayMs={90}>
          <BorderGlow
            backgroundColor="#fbf7ee"
            borderRadius={16}
            glowColor="34 60 52"
            colors={['#4a5d3f', '#c88224', '#a8442a']}
            fillOpacity={0.12}
          >
            <aside className={styles.rightSummary} style={{ border: 'none', boxShadow: 'none' }}>
          <h2 style={{ fontFamily: 'var(--f-heading)', fontSize: 22, margin: '0 0 14px' }}>
            Đơn Món Của Bạn ({cartItems.reduce((s, i) => s + i.quantity, 0)})
          </h2>

          <div className={styles.miniItems}>
            {cartItems.map((item) => (
              <div key={item.lineKey} className={styles.miniRow}>
                <div>
                  <strong>
                    {item.quantity}× {item.name}
                  </strong>
                  <span>{item.selectedOptionsLabel}</span>
                </div>
                <strong>
                  {formatVnd((item.basePrice + item.optionsExtra) * item.quantity)}
                </strong>
              </div>
            ))}
          </div>

          <div className={styles.totalsBlock}>
            <div>
              <span>Tạm tính món ăn:</span>
              <span>{formatVnd(subtotal)}</span>
            </div>
            {discountAmount > 0 && (
              <div style={{ color: 'var(--c-success)' }}>
                <span>Ưu đãi ({appliedVoucher?.code}):</span>
                <span>−{formatVnd(discountAmount)}</span>
              </div>
            )}
            <div>
              <span>Đóng gói giữ nhiệt:</span>
              <span>{formatVnd(packagingFee)}</span>
            </div>
            <div>
              <span>Phí giao dự kiến:</span>
              <span>{deliveryFee === 0 ? 'Miễn phí (0,00 €)' : formatVnd(deliveryFee)}</span>
            </div>
            <div className={styles.finalLine}>
              <strong>Tổng thanh toán khi nhận:</strong>
              <strong>{formatVnd(finalTotal)}</strong>
            </div>
          </div>

          {txError && (
            <div className={theme.alertError} style={{ marginTop: 14 }} role="alert">
              {txError}
            </div>
          )}

          <ClickSpark sparkColor="#a8442a" sparkCount={8} sparkRadius={20} duration={380}>
            <button
              type="submit"
              disabled={processing}
              className={theme.btnPrimary}
              style={{ width: '100%', height: 50, marginTop: 18 }}
            >
              {processing ? (
                <>
                  <span className={theme.btnSpinner} /> Đang lưu phiếu đặt món...
                </>
              ) : (
                `Xác Nhận Đặt Món (${formatVnd(finalTotal)})`
              )}
            </button>
          </ClickSpark>

          <Link
            to="/cart"
            style={{ display: 'block', textAlign: 'center', marginTop: 12, fontSize: 14, color: 'var(--c-muted)' }}
          >
              ← Quay lại chỉnh sửa Giỏ hàng
            </Link>
            </aside>
          </BorderGlow>
        </ScrollReveal>
      </form>
    </div>
  );
};
