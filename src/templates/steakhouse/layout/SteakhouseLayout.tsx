import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Flame, Menu, ShoppingBag, Trash2, UserCheck, Wine, X } from 'lucide-react';
import { useSharedAuth } from '../../../shared/auth';
import { LanguageSwitcher } from '../../../shared/components';
import { useTemplateCart } from '../../../shared/hooks';
import { formatEur } from '../../../shared/utils/currency';
import '../data/steakhouseCatalog';
import theme from '../design/SteakhouseTheme.module.css';

interface SteakhouseLayoutProps {
  children: React.ReactNode;
}

const VAULT_NAV_ITEMS = [
  { label: 'Sảnh Lửa Sồi', to: '/templates/steakhouse', end: true },
  { label: 'Thực Đơn Steak', to: '/templates/steakhouse/menu' },
  { label: 'Đặt Bàn Hầm Rượu', to: '/templates/steakhouse/booking' },
  { label: 'Đặc Quyền Vang', to: '/templates/steakhouse/promotions' },
  { label: 'Đánh Giá Thực Khách', to: '/templates/steakhouse/reviews' },
  { label: 'Địa Chỉ Quận 3', to: '/templates/steakhouse/contact' },
];

export const SteakhouseLayout: React.FC<SteakhouseLayoutProps> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useSharedAuth();
  const cart = useTemplateCart('steakhouse');

  const [trayOpen, setTrayOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navState = location.state as { fromGallery?: string } | null;
  const backToGalleryUrl =
    navState?.fromGallery && navState.fromGallery.startsWith('/') ? navState.fromGallery : '/';

  useEffect(() => {
    setTrayOpen(false);
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!trayOpen && !mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setTrayOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [trayOpen, mobileMenuOpen]);

  return (
    <div className={theme.steakhouseRoot}>
      {/* Sommelier Vintage Top Bar */}
      <div className={theme.sommelierTopBar}>
        <span>
          <Wine size={13} color="#f3bcc6" style={{ verticalAlign: 'middle', marginRight: 6 }} />
          TỦ Ủ KHÔ DRY-AGED 45 NGÀY · LÒ NƯỚNG CỦI SỒI TRẮNG · MÃ HẦM RƯỢU:{' '}
          <strong style={{ color: '#ffd8df' }}>BORDEAUX15</strong>
        </span>

        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <Link
            to={backToGalleryUrl}
            style={{ color: '#ffd8df', textDecoration: 'none', fontWeight: 700 }}
          >
            <ArrowLeft size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />
            Quay lại Gallery
          </Link>
          <LanguageSwitcher variant="dark" compact />
        </div>
      </div>

      {/* Architectural Wine-Vault Sticky Header */}
      <header className={theme.vaultHeader}>
        <div className={theme.vaultHeaderInner}>
          <Link
            to="/templates/steakhouse"
            state={{ fromGallery: backToGalleryUrl }}
            className={theme.crestBrand}
          >
            <span className={theme.wineCrestBadge} aria-hidden="true">
              I&amp;E
            </span>
            <span>
              <span className={theme.brandName}>IRON &amp; EMBER</span>
              <span className={theme.brandTagline}>45-DAY DRY-AGED &amp; BORDEAUX VAULT</span>
            </span>
          </Link>

          <nav className={theme.vaultNav} aria-label="Điều hướng Iron & Ember Steakhouse">
            {VAULT_NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                state={{ fromGallery: backToGalleryUrl }}
                className={({ isActive }) =>
                  `${theme.vaultNavLink} ${isActive ? theme.vaultNavLinkActive : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className={theme.vaultActions}>
            <Link
              to="/templates/steakhouse/account"
              className={theme.steakBtn}
              style={{ height: 38, padding: '0 12px', fontSize: 12 }}
              title="Thẻ thành viên Hầm Rượu SSO"
            >
              <UserCheck size={14} color="#df4b62" />
              <span>{user ? user.fullName.split(' ').slice(-1)[0] : 'Cellar Club'}</span>
            </Link>

            <button
              type="button"
              className={`${theme.steakBtn} ${theme.steakBtnWine}`}
              style={{ height: 38, padding: '0 14px', fontSize: 12.5 }}
              onClick={() => setTrayOpen(true)}
              aria-label="Mở Khay Steak & Rượu Vang"
            >
              <ShoppingBag size={14} />
              <span>Khay Steak ({cart.totalCount})</span>
            </button>

            <button
              type="button"
              className={`${theme.steakBtn} ${theme.mobileVaultToggle}`}
              style={{ height: 38, padding: '0 10px' }}
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Mở menu di động Iron & Ember"
            >
              <Menu size={16} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Wine-Vault Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className={theme.drawerBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label="Menu di động Iron & Ember"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div className={theme.cellarDrawer} onClick={(e) => e.stopPropagation()}>
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingBottom: 14,
                  borderBottom: '1px solid var(--stk-border)',
                  marginBottom: 16,
                }}
              >
                <strong style={{ fontFamily: 'var(--stk-display)', fontSize: 21, letterSpacing: '0.08em' }}>
                  IRON &amp; EMBER
                </strong>
                <button
                  type="button"
                  className={theme.steakBtn}
                  style={{ height: 34, padding: '0 10px' }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <X size={15} />
                </button>
              </div>

              <nav style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {[
                  ...VAULT_NAV_ITEMS,
                  { label: 'Khay Steak & Thanh Toán', to: '/templates/steakhouse/cart' },
                  { label: 'Thẻ Hầm Rượu SSO', to: '/templates/steakhouse/account' },
                ].map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={'end' in item ? item.end : false}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `${theme.vaultNavLink} ${isActive ? theme.vaultNavLinkActive : ''}`
                    }
                    style={{ fontSize: 15, padding: '10px 14px' }}
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>
            </div>

            <div style={{ borderTop: '1px solid var(--stk-border)', paddingTop: 14 }}>
              <Link
                to={backToGalleryUrl}
                style={{ color: '#f3bcc6', fontWeight: 700, textDecoration: 'none' }}
              >
                ← Quay lại Restaurant Template Gallery
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Slide-Over Butcher & Wine Cellar Tray Drawer */}
      {trayOpen && (
        <div
          className={theme.drawerBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label="Khay Steak & Rượu Vang"
          onClick={() => setTrayOpen(false)}
        >
          <div className={theme.cellarDrawer} onClick={(e) => e.stopPropagation()}>
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingBottom: 14,
                  borderBottom: '1px solid var(--stk-border)',
                }}
              >
                <div>
                  <span style={{ fontFamily: 'var(--stk-mono)', fontSize: 11, color: '#f3bcc6' }}>
                    BUTCHER &amp; SOMMELIER TRAY
                  </span>
                  <h3 style={{ fontFamily: 'var(--stk-display)', fontSize: 22, margin: '2px 0 0' }}>
                    KHAY STEAK &amp; RƯỢU VANG ({cart.totalCount})
                  </h3>
                </div>
                <button
                  type="button"
                  className={theme.steakBtn}
                  style={{ height: 34, padding: '0 10px' }}
                  onClick={() => setTrayOpen(false)}
                >
                  <X size={15} />
                </button>
              </div>

              {cart.items.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '44px 12px' }}>
                  <Flame size={28} color="#df4b62" style={{ marginBottom: 10 }} />
                  <p style={{ color: 'var(--stk-muted)', marginBottom: 16 }}>
                    Khay thưởng thức của quý khách đang trống. Hãy chọn một phần cắt Dry-Aged và độ
                    chín yêu thích!
                  </p>
                  <button
                    type="button"
                    className={`${theme.steakBtn} ${theme.steakBtnWine}`}
                    onClick={() => {
                      setTrayOpen(false);
                      navigate('/templates/steakhouse/menu');
                    }}
                  >
                    Khám Phá Tủ Ủ Thịt
                  </button>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 16 }}>
                  {cart.items.map((item) => (
                    <div
                      key={item.lineKey}
                      style={{
                        background: 'var(--stk-surface)',
                        border: '1px solid var(--stk-border)',
                        borderRadius: 4,
                        padding: 12,
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: 10,
                      }}
                    >
                      <div>
                        <strong style={{ fontFamily: 'var(--stk-display)', fontSize: 15.5, display: 'block', lineHeight: 1.3 }}>
                          {item.name}
                        </strong>
                        <span style={{ fontSize: 12, color: 'var(--stk-muted)' }}>
                          {item.selectedOptionsLabel}
                        </span>
                      </div>
                      <div style={{ textAlign: 'right', minWidth: 92 }}>
                        <strong style={{ color: '#f3bcc6', display: 'block' }}>
                          {formatEur((item.basePrice + item.optionsExtra) * item.quantity)}
                        </strong>
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 4, marginTop: 6 }}>
                          <button
                            type="button"
                            className={theme.steakBtn}
                            style={{ height: 26, padding: '0 8px' }}
                            onClick={() => cart.changeQty(item.lineKey, -1)}
                          >
                            −
                          </button>
                          <span style={{ fontSize: 13, fontWeight: 700 }}>{item.quantity}</span>
                          <button
                            type="button"
                            className={theme.steakBtn}
                            style={{ height: 26, padding: '0 8px' }}
                            onClick={() => cart.changeQty(item.lineKey, 1)}
                          >
                            +
                          </button>
                          <button
                            type="button"
                            className={theme.steakBtn}
                            style={{ height: 26, padding: '0 7px', color: '#f3bcc6' }}
                            onClick={() => cart.removeItem(item.lineKey)}
                            aria-label="Xóa phần cắt khỏi khay"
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
              <div style={{ borderTop: '1px solid var(--stk-border)', paddingTop: 14 }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: 12,
                    fontSize: 17,
                    fontWeight: 700,
                  }}
                >
                  <span>Tạm tính bàn tiệc:</span>
                  <span style={{ fontFamily: 'var(--stk-display)', color: '#ffffff' }}>
                    {formatEur(cart.subtotal)}
                  </span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  <button
                    type="button"
                    className={theme.steakBtn}
                    onClick={() => {
                      setTrayOpen(false);
                      navigate('/templates/steakhouse/cart');
                    }}
                  >
                    Xem Khay Steak
                  </button>
                  <button
                    type="button"
                    className={`${theme.steakBtn} ${theme.steakBtnWine}`}
                    onClick={() => {
                      setTrayOpen(false);
                      navigate('/templates/steakhouse/checkout');
                    }}
                  >
                    Xác Nhận Đặt
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className={theme.mainCellar}>{children}</main>

      {/* Wine Cellar Footer */}
      <footer className={theme.cellarFooter}>
        <div className={theme.container}>
          <div className={theme.footerCols}>
            <div>
              <span style={{ fontFamily: 'var(--stk-mono)', fontSize: 11.5, color: '#df4b62' }}>
                OAKWOOD FIRE · 45-DAY HIMALAYAN SALT AGING · BORDEAUX CELLAR
              </span>
              <h3 style={{ fontFamily: 'var(--stk-display)', fontSize: 24, margin: '8px 0 10px', color: '#f6f1ec' }}>
                IRON &amp; EMBER — PREMIUM STEAKHOUSE
              </h3>
              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.75 }}>
                Thánh đường dành cho người sành thịt bò ủ khô và rượu vang đỏ cổ điển: từng tảng
                Tomahawk Wagyu và USDA Prime Ribeye được nướng trên lửa củi sồi trắng và phục vụ dưới
                mái vòm hầm rượu Quận 3.
              </p>
            </div>

            <div>
              <strong style={{ fontFamily: 'var(--stk-display)', fontSize: 18, color: '#f6f1ec', display: 'block', marginBottom: 10 }}>
                HẦM RƯỢU LÊ QUÝ ĐÔN &amp; GIỜ ĐỎ LỬA
              </strong>
              <div style={{ fontSize: 13.5, lineHeight: 1.85 }}>
                <div>09 Lê Quý Đôn, Quận 3, TP. Hồ Chí Minh</div>
                <div>Trưa: 11:30 – 14:30 · Tối: 17:30 – 23:30</div>
                <div>Sommelier &amp; Đặt bàn VIP: 028 3930 9090</div>
                <div>Mã ưu đãi hầm rượu: BORDEAUX15 (−15%)</div>
              </div>
            </div>

            <div>
              <strong style={{ fontFamily: 'var(--stk-display)', fontSize: 18, color: '#f6f1ec', display: 'block', marginBottom: 10 }}>
                ĐIỀU HƯỚNG NHANH
              </strong>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 7, fontSize: 13.5 }}>
                <Link to="/templates/steakhouse/menu" style={{ color: '#f3bcc6', textDecoration: 'none' }}>
                  → Thực Đơn Dry-Aged 45 Ngày &amp; Hầm Rượu Vang
                </Link>
                <Link to="/templates/steakhouse/booking" style={{ color: '#f3bcc6', textDecoration: 'none' }}>
                  → Đặt Bàn Vòm Gạch Hầm Rượu &amp; Phòng Cigar VIP
                </Link>
                <Link to="/templates/steakhouse/promotions" style={{ color: '#f3bcc6', textDecoration: 'none' }}>
                  → Thẻ Đặc Quyền Vang Đỏ &amp; Hội Viên SSO
                </Link>
                <Link to={backToGalleryUrl} style={{ color: '#ffffff', textDecoration: 'none', fontWeight: 700 }}>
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
