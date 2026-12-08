import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Flame, Menu, ShoppingBag, Sparkles, Trash2, UserCheck, X } from 'lucide-react';
import { useSharedAuth } from '../../../shared/auth';
import { LanguageSwitcher } from '../../../shared/components';
import { useTemplateCart } from '../../../shared/hooks';
import { formatEur } from '../../../shared/utils/currency';
import '../data/koreanBbqCatalog';
import theme from '../design/KoreanBbqTheme.module.css';

interface KoreanBbqLayoutProps {
  children: React.ReactNode;
}

const SEOUL_NAV_ITEMS = [
  { label: 'Sảnh Lửa Hồng', to: '/templates/korean-bbq', end: true },
  { label: 'Thực Đơn Nướng', to: '/templates/korean-bbq/menu' },
  { label: 'Đặt Bàn Hút Khói', to: '/templates/korean-bbq/booking' },
  { label: 'Ưu Đãi Tiệc', to: '/templates/korean-bbq/promotions' },
  { label: 'Cảm Nhận Seoul', to: '/templates/korean-bbq/reviews' },
  { label: 'Địa Chỉ Quận 3', to: '/templates/korean-bbq/contact' },
];

export const KoreanBbqLayout: React.FC<KoreanBbqLayoutProps> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useSharedAuth();
  const cart = useTemplateCart('korean-bbq');

  const [grillOpen, setGrillOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navState = location.state as { fromGallery?: string } | null;
  const backToGalleryUrl =
    navState?.fromGallery && navState.fromGallery.startsWith('/') ? navState.fromGallery : '/';

  useEffect(() => {
    setGrillOpen(false);
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!grillOpen && !mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setGrillOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [grillOpen, mobileMenuOpen]);

  return (
    <div className={theme.koreanRoot}>
      {/* Smokeless Binchotan Charcoal Top Strip */}
      <div className={theme.emberTopStrip}>
        <span>
          <Flame size={13} color="#fed7aa" style={{ verticalAlign: 'middle', marginRight: 6 }} />
          THAN TRẮNG BINCHOTAN HÚT KHÓI ÂM BÀN · MIỄN PHÍ 8 KHAY BANCHAN REFILL · MÃ TIỆC NƯỚNG:{' '}
          <strong style={{ color: '#ffedd5' }}>SEOULBBQ15</strong>
        </span>

        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <Link
            to={backToGalleryUrl}
            style={{ color: '#ffedd5', textDecoration: 'none', fontWeight: 800 }}
          >
            <ArrowLeft size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />
            Quay lại Gallery
          </Link>
          <LanguageSwitcher variant="dark" compact />
        </div>
      </div>

      {/* Modern Seoul Hannam-dong Sticky Header */}
      <header className={theme.seoulHeader}>
        <div className={theme.seoulHeaderInner}>
          <Link
            to="/templates/korean-bbq"
            state={{ fromGallery: backToGalleryUrl }}
            className={theme.hwaroBrand}
          >
            <span className={theme.hangulSeal} aria-hidden="true">
              화로
            </span>
            <span>
              <span className={theme.brandTitle}>HWARO SEOUL</span>
              <span className={theme.brandSub}>화로 서울 · Charcoal BBQ &amp; 8 Banchan</span>
            </span>
          </Link>

          <nav className={theme.seoulNav} aria-label="Điều hướng Hwaro Seoul Korean BBQ">
            {SEOUL_NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                state={{ fromGallery: backToGalleryUrl }}
                className={({ isActive }) =>
                  `${theme.seoulNavLink} ${isActive ? theme.seoulNavLinkActive : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className={theme.headerActions}>
            <Link
              to="/templates/korean-bbq/account"
              className={theme.hwaroBtn}
              style={{ height: 38, padding: '0 12px', fontSize: 12.5 }}
              title="Hội viên Hwaro SSO"
            >
              <UserCheck size={14} color="#fb923c" />
              <span>{user ? user.fullName.split(' ').slice(-1)[0] : 'Hội Viên'}</span>
            </Link>

            <button
              type="button"
              className={`${theme.hwaroBtn} ${theme.hwaroBtnFire}`}
              style={{ height: 38, padding: '0 15px', fontSize: 12.5 }}
              onClick={() => setGrillOpen(true)}
              aria-label="Mở Vỉ Nướng & Bàn Tiệc"
            >
              <ShoppingBag size={14} />
              <span>Vỉ Nướng ({cart.totalCount})</span>
            </button>

            <button
              type="button"
              className={`${theme.hwaroBtn} ${theme.mobileGrillToggle}`}
              style={{ height: 38, padding: '0 10px' }}
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Mở menu di động Hwaro Seoul"
            >
              <Menu size={16} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className={theme.drawerBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label="Menu di động Hwaro Seoul"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div className={theme.grillDrawer} onClick={(e) => e.stopPropagation()}>
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingBottom: 14,
                  borderBottom: '1px solid var(--kr-border)',
                  marginBottom: 16,
                }}
              >
                <strong style={{ fontFamily: 'var(--kr-heading)', fontSize: 20 }}>
                  HWARO SEOUL (화로 서울)
                </strong>
                <button
                  type="button"
                  className={theme.hwaroBtn}
                  style={{ height: 34, padding: '0 10px' }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <X size={15} />
                </button>
              </div>

              <nav style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {[
                  ...SEOUL_NAV_ITEMS,
                  { label: 'Vỉ Nướng Đã Chọn & Thanh Toán', to: '/templates/korean-bbq/cart' },
                  { label: 'Thẻ Hội Viên Hwaro SSO', to: '/templates/korean-bbq/account' },
                ].map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={'end' in item ? item.end : false}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `${theme.seoulNavLink} ${isActive ? theme.seoulNavLinkActive : ''}`
                    }
                    style={{ fontSize: 15, padding: '10px 14px' }}
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>
            </div>

            <div style={{ borderTop: '1px solid var(--kr-border)', paddingTop: 14 }}>
              <Link
                to={backToGalleryUrl}
                style={{ color: '#fb923c', fontWeight: 800, textDecoration: 'none' }}
              >
                ← Quay lại Restaurant Template Gallery
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Slide-Over Charcoal Grill Cart Drawer */}
      {grillOpen && (
        <div
          className={theme.drawerBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label="Vỉ Nướng Của Bàn"
          onClick={() => setGrillOpen(false)}
        >
          <div className={theme.grillDrawer} onClick={(e) => e.stopPropagation()}>
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingBottom: 14,
                  borderBottom: '1px solid var(--kr-border)',
                }}
              >
                <div>
                  <span style={{ fontSize: 11, fontWeight: 800, color: '#fb923c', letterSpacing: '0.06em' }}>
                    화로 테이블 · TABLE GRILL ORDER
                  </span>
                  <h3 style={{ fontFamily: 'var(--kr-heading)', fontSize: 21, margin: '2px 0 0' }}>
                    Vỉ Nướng Của Bạn ({cart.totalCount})
                  </h3>
                </div>
                <button
                  type="button"
                  className={theme.hwaroBtn}
                  style={{ height: 34, padding: '0 10px' }}
                  onClick={() => setGrillOpen(false)}
                >
                  <X size={15} />
                </button>
              </div>

              <div className={theme.freeBanchanBanner} style={{ marginTop: 14 }}>
                <Sparkles size={13} color="#fb923c" style={{ verticalAlign: 'middle', marginRight: 6 }} />
                <strong>Tặng kèm miễn phí:</strong> Trọn bộ 8 Khay Banchan lên men thủ công, rổ lá
                mè Perilla tươi &amp; tương Ssamjang hạt óc chó.
              </div>

              {cart.items.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '44px 12px' }}>
                  <p style={{ color: 'var(--kr-muted)', marginBottom: 16 }}>
                    Vỉ nướng hiện đang chờ lên lửa. Hãy chọn phần thịt bò vân tuyết hoặc Set nướng
                    nhóm tiết kiệm!
                  </p>
                  <button
                    type="button"
                    className={`${theme.hwaroBtn} ${theme.hwaroBtnFire}`}
                    onClick={() => {
                      setGrillOpen(false);
                      navigate('/templates/korean-bbq/menu');
                    }}
                  >
                    Chọn Thịt Lên Vỉ Ngay
                  </button>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 16 }}>
                  {cart.items.map((item) => (
                    <div
                      key={item.lineKey}
                      style={{
                        background: 'var(--kr-surface)',
                        border: '1px solid var(--kr-border)',
                        borderRadius: 14,
                        padding: 12,
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: 10,
                      }}
                    >
                      <div>
                        <strong style={{ fontSize: 14.5, display: 'block', lineHeight: 1.35 }}>
                          {item.name}
                        </strong>
                        <span style={{ fontSize: 12, color: 'var(--kr-muted)' }}>
                          {item.selectedOptionsLabel}
                        </span>
                      </div>
                      <div style={{ textAlign: 'right', minWidth: 92 }}>
                        <strong style={{ color: '#fb923c', display: 'block' }}>
                          {formatEur((item.basePrice + item.optionsExtra) * item.quantity)}
                        </strong>
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 4, marginTop: 6 }}>
                          <button
                            type="button"
                            className={theme.hwaroBtn}
                            style={{ height: 26, padding: '0 8px' }}
                            onClick={() => cart.changeQty(item.lineKey, -1)}
                          >
                            −
                          </button>
                          <span style={{ fontSize: 13, fontWeight: 800 }}>{item.quantity}</span>
                          <button
                            type="button"
                            className={theme.hwaroBtn}
                            style={{ height: 26, padding: '0 8px' }}
                            onClick={() => cart.changeQty(item.lineKey, 1)}
                          >
                            +
                          </button>
                          <button
                            type="button"
                            className={theme.hwaroBtn}
                            style={{ height: 26, padding: '0 7px', color: '#f87171' }}
                            onClick={() => cart.removeItem(item.lineKey)}
                            aria-label="Xóa món khỏi vỉ nướng"
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.items.length > 0 && (
              <div style={{ borderTop: '1px solid var(--kr-border)', paddingTop: 14 }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: 12,
                    fontSize: 17,
                    fontWeight: 800,
                  }}
                >
                  <span>Tạm tính bàn nướng:</span>
                  <span style={{ color: '#fb923c' }}>{formatEur(cart.subtotal)}</span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  <button
                    type="button"
                    className={theme.hwaroBtn}
                    onClick={() => {
                      setGrillOpen(false);
                      navigate('/templates/korean-bbq/cart');
                    }}
                  >
                    Xem Vỉ Nướng
                  </button>
                  <button
                    type="button"
                    className={`${theme.hwaroBtn} ${theme.hwaroBtnFire}`}
                    onClick={() => {
                      setGrillOpen(false);
                      navigate('/templates/korean-bbq/checkout');
                    }}
                  >
                    Đặt Tiệc Nướng
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className={theme.mainPocha}>{children}</main>

      {/* Hannam-dong Charcoal Footer */}
      <footer className={theme.seoulFooter}>
        <div className={theme.container}>
          <div className={theme.footerCols}>
            <div>
              <span style={{ fontSize: 12, fontWeight: 800, color: '#fb923c', letterSpacing: '0.06em' }}>
                화로 서울 · HANNAM-DONG CHARCOAL BBQ &amp; POCHA
              </span>
              <h3 style={{ fontFamily: 'var(--kr-heading)', fontSize: 23, margin: '8px 0 10px', color: '#faf7f2' }}>
                HWARO SEOUL — NƯỚNG THAN TRẮNG HÀN QUỐC
              </h3>
              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.75 }}>
                Nghệ thuật nướng thịt bò vân tuyết và heo Iberico ủ lạnh trên than trắng Binchotan
                không khói, dùng kèm 8 món Banchan lên men chum đất chuẩn hương vị Seoul hiện đại.
              </p>
            </div>

            <div>
              <strong style={{ fontFamily: 'var(--kr-heading)', fontSize: 17.5, color: '#faf7f2', display: 'block', marginBottom: 10 }}>
                Không Gian Phạm Ngọc Thạch &amp; Giờ Lên Lửa
              </strong>
              <div style={{ fontSize: 13.5, lineHeight: 1.85 }}>
                <div>34 Phạm Ngọc Thạch, Quận 3, TP. Hồ Chí Minh</div>
                <div>Mở cửa liên tục: 11:00 – 23:30 (Cả tuần)</div>
                <div>Hotline đặt bàn &amp; Phòng Hoesik: 028 3827 3434</div>
                <div>Mã ưu đãi tiệc nướng: SEOULBBQ15 (−15%)</div>
              </div>
            </div>

            <div>
              <strong style={{ fontFamily: 'var(--kr-heading)', fontSize: 17.5, color: '#faf7f2', display: 'block', marginBottom: 10 }}>
                Trải Nghiệm Nhanh
              </strong>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 7, fontSize: 13.5 }}>
                <Link to="/templates/korean-bbq/menu" style={{ color: '#fdba74', textDecoration: 'none' }}>
                  → Thực Đơn Thịt Nướng &amp; Set Nhóm Tiết Kiệm
                </Link>
                <Link to="/templates/korean-bbq/booking" style={{ color: '#fdba74', textDecoration: 'none' }}>
                  → Đặt Bàn Nướng Hút Khói Âm &amp; Phòng VIP
                </Link>
                <Link to="/templates/korean-bbq/promotions" style={{ color: '#fdba74', textDecoration: 'none' }}>
                  → Ưu Đãi Lửa Hồng &amp; Hội Viên SSO
                </Link>
                <Link to={backToGalleryUrl} style={{ color: '#ffffff', textDecoration: 'none', fontWeight: 800 }}>
                  ← Quay lại Restaurant Template Gallery
                </Link>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
