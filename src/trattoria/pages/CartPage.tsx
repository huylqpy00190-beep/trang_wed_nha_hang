import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingBag, Tag, Trash2 } from 'lucide-react';
import { formatVnd, useDocumentTheme } from '../../hooks/useDocumentTheme';
import { Magnet, SpotlightCard } from '../../components/reactbits';
import { useTrattoria } from '../context/TrattoriaStore';
import { ScrollReveal } from '../motion/MotionPrimitives';
import theme from '../styles/TrattoriaTheme.module.css';
import styles from './CartPage.module.css';

export const CartPage: React.FC = () => {
  useDocumentTheme('Giỏ Bàn Ăn — Casa Fiorentina Trattoria', '#f7f1e5');
  const {
    cartItems,
    updateQty,
    removeLine,
    clearCart,
    subtotal,
    appliedVoucher,
    voucherError,
    voucherMinWarning,
    applyVoucherCode,
    removeVoucher,
    discountAmount,
  } = useTrattoria();

  const [couponInput, setCouponInput] = useState(appliedVoucher?.code || '');
  const packagingFee = subtotal > 0 ? 15000 : 0;
  const grandTotal = Math.max(0, subtotal - discountAmount + packagingFee);

  return (
    <div>
      <div className={theme.pageMasthead}>
        <div className={theme.mastheadInner}>
          <div className={theme.breadcrumb}>
            <Link to="/trang-chu">Trang chủ</Link> <span>/</span> <span>Giỏ hàng của bạn</span>
          </div>
          <span className={theme.italicEyebrow}>Il Tuo Carrello · Kiểm Tra Món &amp; Áp Dụng Ưu Đãi</span>
          <h1 className={theme.pageTitle}>Giỏ Bàn Ăn Casa Fiorentina</h1>
        </div>
      </div>

      <div className={theme.container} style={{ paddingTop: 36 }}>
        {cartItems.length === 0 ? (
          /* Empty State */
          <div className={theme.stateBox}>
            <ShoppingBag size={42} color="#a8442a" style={{ marginBottom: 12 }} />
            <h2 style={{ fontFamily: 'var(--f-heading)', fontSize: 25, margin: '0 0 10px' }}>
              Giỏ bàn ăn của quý khách hiện đang trống
            </h2>
            <p style={{ color: 'var(--c-muted)', marginBottom: 24 }}>
              Lò gạch củi sồi và quầy cán mì tươi của chúng tôi đã sẵn sàng. Mời quý khách chọn
              những món ăn yêu thích từ thực đơn!
            </p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/menu" className={theme.btnPrimary}>
                Khám Phá Thực Đơn 16 Món <ArrowRight size={16} />
              </Link>
              <Link to="/promotions" className={theme.btnOutline}>
                Xem Các Mã Giảm Giá Đang Mở
              </Link>
            </div>
          </div>
        ) : (
          <div className={styles.cartGrid}>
            {/* Danh Sách Món Đã Chọn */}
            <ScrollReveal variant="glide-left">
              <div className={styles.itemsPanel}>
              <div className={styles.panelTop}>
                <strong>Danh sách món đã chọn ({cartItems.length} dòng món)</strong>
                <button type="button" className={styles.clearBtn} onClick={clearCart}>
                  Xóa toàn bộ giỏ
                </button>
              </div>

              {cartItems.map((item) => {
                const unitPrice = item.basePrice + item.optionsExtra;
                return (
                  <div key={item.lineKey} className={styles.lineItem}>
                    <Link to={`/menu/${item.slug}`}>
                      <img src={item.image} alt={item.name} className={styles.lineThumb} />
                    </Link>

                    <div className={styles.lineInfo}>
                      <Link to={`/menu/${item.slug}`} className={styles.lineName}>
                        {item.name}
                      </Link>
                      <div className={styles.lineOpts}>{item.selectedOptionsLabel}</div>
                      {item.kitchenNote && (
                        <div className={styles.lineNote}>Ghi chú bếp: “{item.kitchenNote}”</div>
                      )}
                      <div className={styles.unitMuted}>Đơn giá: {formatVnd(unitPrice)}</div>
                    </div>

                    <div className={styles.lineControls}>
                      <div className={styles.qtyStepper}>
                        <button
                          type="button"
                          onClick={() => updateQty(item.lineKey, -1)}
                          aria-label="Giảm số lượng"
                        >
                          −
                        </button>
                        <span key={item.quantity} className={styles.qtyTick}>
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.lineKey, 1)}
                          aria-label="Tăng số lượng"
                        >
                          +
                        </button>
                      </div>

                      <strong className={styles.lineSum}>
                        {formatVnd(unitPrice * item.quantity)}
                      </strong>

                      <button
                        type="button"
                        className={styles.deleteBtn}
                        onClick={() => removeLine(item.lineKey)}
                        title="Xóa món này khỏi giỏ"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                );
              })}

              <div style={{ marginTop: 20 }}>
                <Link to="/menu" className={theme.btnOutline}>
                  ← Chọn Thêm Món Khác Hoặc Rượu Vang
                </Link>
              </div>
              </div>
            </ScrollReveal>

            {/* Cột Tóm Tắt Tạm Tính & Tổng Tiền */}
            <ScrollReveal variant="coupon-fold" delayMs={100}>
              <SpotlightCard
                theme="light"
                spotlightColor="rgba(168, 68, 42, 0.14)"
                borderGlow={0.4}
                style={{
                  padding: 0,
                  borderRadius: 16,
                  '--spotlight-card-surface': 'transparent',
                  '--spotlight-card-shadow': 'none',
                } as React.CSSProperties}
              >
                <aside className={styles.summaryCard}>
              <h2 style={{ fontFamily: 'var(--f-heading)', fontSize: 22, margin: '0 0 16px' }}>
                Tóm Tắt Đơn Món
              </h2>

              <div className={styles.voucherBox}>
                <label className={theme.fieldLabel}>
                  <Tag size={14} style={{ verticalAlign: 'middle' }} /> Mã giảm giá (Thử:{' '}
                  <strong>NONNA2EUR</strong> hoặc <strong>APERITIVO15</strong>)
                </label>
                <div style={{ display: 'flex', gap: 8 }}>
                  <input
                    type="text"
                    className={theme.inputField}
                    placeholder="Nhập mã ưu đãi..."
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                  />
                  <button
                    type="button"
                    className={`${theme.btnPrimary} ${theme.btnOlive}`}
                    style={{ padding: '0 18px', whiteSpace: 'nowrap' }}
                    onClick={() => applyVoucherCode(couponInput)}
                  >
                    Áp dụng
                  </button>
                </div>
                {voucherError && (
                  <div className={theme.alertError} style={{ marginTop: 8, padding: '8px 12px', fontSize: 13 }} role="alert">
                    {voucherError}
                  </div>
                )}
                {!voucherError && voucherMinWarning && (
                  <div className={theme.alertNotice} style={{ marginTop: 8, padding: '8px 12px', fontSize: 13 }} role="status">
                    {voucherMinWarning}
                  </div>
                )}
                {appliedVoucher && (
                  <div
                    className={theme.alertSuccess}
                    style={{ marginTop: 8, padding: '8px 12px', fontSize: 13.5, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                  >
                    <span>
                      Đã áp dụng <strong>{appliedVoucher.code}</strong> (−{formatVnd(discountAmount)})
                    </span>
                    <button
                      type="button"
                      onClick={removeVoucher}
                      style={{ background: 'none', border: 'none', textDecoration: 'underline', cursor: 'pointer', color: 'inherit' }}
                    >
                      Gỡ
                    </button>
                  </div>
                )}
              </div>

              <div className={styles.costLines}>
                <div>
                  <span>Tạm tính ({cartItems.reduce((s, i) => s + i.quantity, 0)} phần):</span>
                  <span>{formatVnd(subtotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div style={{ color: 'var(--c-success)' }}>
                    <span>Giảm giá ({appliedVoucher?.code}):</span>
                    <span>−{formatVnd(discountAmount)}</span>
                  </div>
                )}
                <div>
                  <span>Hộp giữ nhiệt giấy Kraft sinh học:</span>
                  <span>{formatVnd(packagingFee)}</span>
                </div>
                <div className={styles.grandRow}>
                  <strong>Tổng tiền dự kiến:</strong>
                  <strong>{formatVnd(grandTotal)}</strong>
                </div>
              </div>

                <Magnet magnetStrength={3} maxOffset={5} padding={28} style={{ width: '100%' }}>
                  <Link
                    to="/checkout"
                    className={theme.btnPrimary}
                    style={{ width: '100%', height: 50, marginTop: 18 }}
                  >
                    Tiến Hành Thanh Toán <ArrowRight size={16} />
                  </Link>
                </Magnet>
                </aside>
              </SpotlightCard>
            </ScrollReveal>
          </div>
        )}
      </div>
    </div>
  );
};
