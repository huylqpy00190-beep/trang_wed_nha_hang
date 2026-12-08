import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Flame, Menu, ShoppingBag, Trash2, UserCheck, X } from 'lucide-react';
import { useSharedAuth } from '../../../shared/auth';
import { LanguageSwitcher } from '../../../shared/components';
import { useTemplateCart } from '../../../shared/hooks';
import { formatEur } from '../../../shared/utils/currency';
import theme from '../design/BurgerTheme.module.css';

interface BurgerLayoutProps {
  children: React.ReactNode;
}

const DINER_NAV_ITEMS = [
  { label: 'Burger Hero', to: '/templates/burger', end: true },
  { label: 'Menu Nổi Bật', to: '/templates/burger/menu' },
  { label: 'Đặt Booth', to: '/templates/burger/booking' },
  { label: 'Combo & Deal', to: '/templates/burger/promotions' },
  { label: 'Đánh Giá', to: '/templates/burger/reviews' },
  { label: 'Trạm Diner', to: '/templates/burger/contact' },
];

export const BurgerLayout: React.FC<BurgerLayoutProps> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useSharedAuth();
  const cart = useTemplateCart('burger');

  const [trayOpen, setTrayOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const navState = location.state as { fromGallery?: string } | null;
  const backToGalleryUrl =
    navState?.fromGallery && navState.fromGallery.startsWith('/')
      ? navState.fromGallery
      : '/';

  useEffect(() => {
    setTrayOpen(false);
    setMobileNavOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!trayOpen && !mobileNavOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setTrayOpen(false);
        setMobileNavOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [trayOpen, mobileNavOpen]);

  return (
    <div className={theme.burgerRoot}>
      {/* Top Flame-Orange Griddle Telemetry Strip */}
      <div className={theme.grillStatusStrip}>
        <span>
          <Flame size={13} style={{ verticalAlign: 'middle', marginRight: 6 }} />
          VỈ GANG ĐÚC 260°C ĐANG ĐỎ LỬA · MÃ COMBO GIỜ VÀNG: <strong>SMASH15 (−15%)</strong>
        </span>

        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <Link
            to={backToGalleryUrl}
            style={{ color: '#0d0d0f', textDecoration: 'none', fontWeight: 800 }}
          >
            <ArrowLeft size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />
            Quay lại Gallery
          </Link>
          <LanguageSwitcher variant="dark" compact />
        </div>
      </div>

      {/* Illuminated Digital Diner Order Board Header */}
      <header className={theme.dinerBoardHeader}>
        <div className={theme.dinerHeaderInner}>
          <Link
            to="/templates/burger"
            state={{ fromGallery: backToGalleryUrl }}
            className={theme.brandPlate}
          >
            <span className={theme.brandFlameIcon} aria-hidden="true">
              S&amp;S
            </span>
            <span>
              <span className={theme.brandTitle}>SMASH &amp; STACK</span>
              <span className={theme.brandSub}>CRAFT WAGYU BURGER LAB #05</span>
            </span>
          </Link>

          <nav className={theme.boardNavPills} aria-label="Bảng điều hướng Smash & Stack">
            {DINER_NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                state={{ fromGallery: backToGalleryUrl }}
                className={({ isActive }) =>
                  `${theme.boardNavLink} ${isActive ? theme.boardNavLinkActive : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className={theme.headerRightTools}>
            <Link
              to="/templates/burger/account"
              className={theme.flameBtn}
              style={{ height: 38, padding: '0 12px', fontSize: 12.5 }}
              title="Tài khoản SSO"
            >
              <UserCheck size={14} color="#ff5e00" />
              <span>{user ? user.fullName.split(' ').slice(-1)[0] : 'SSO'}</span>
            </Link>

            <button
              type="button"
              className={`${theme.flameBtn} ${theme.flameBtnOrange}`}
              style={{ height: 38, padding: '0 14px', fontSize: 13 }}
              onClick={() => setTrayOpen(true)}
              aria-label="Mở Khay Smash"
            >
              <ShoppingBag size={14} />
              <span>Khay Smash ({cart.totalCount})</span>
            </button>

            <button
              type="button"
              className={`${theme.flameBtn} ${theme.mobileMenuBtn}`}
              style={{ height: 38, padding: '0 10px' }}
              onClick={() => setMobileNavOpen(true)}
              aria-label="Mở menu di động Smash & Stack"
            >
              <Menu size={16} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drive-Thru Menu Drawer */}
      {mobileNavOpen && (
        <div
          className={theme.drawerBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label="Menu điều hướng di động Smash & Stack"
          onClick={() => setMobileNavOpen(false)}
        >
          <div className={theme.smashTrayDrawer} onClick={(e) => e.stopPropagation()}>
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingBottom: 14,
                  borderBottom: '1px solid var(--bg-border)',
                  marginBottom: 16,
                }}
              >
                <strong style={{ fontFamily: 'var(--bg-display)', fontSize: 21 }}>
                  SMASH &amp; STACK DINER
                </strong>
                <button
                  type="button"
                  className={theme.flameBtn}
                  style={{ height: 34, padding: '0 10px' }}
                  onClick={() => setMobileNavOpen(false)}
                >
                  <X size={15} />
                </button>
              </div>

              <nav style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {[
                  ...DINER_NAV_ITEMS,
                  { label: 'Khay Đặt Món & Checkout', to: '/templates/burger/cart' },
                  { label: 'Thẻ Hội Viên SSO', to: '/templates/burger/account' },
                ].map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={'end' in item ? item.end : false}
                    onClick={() => setMobileNavOpen(false)}
                    className={({ isActive }) =>
                      `${theme.boardNavLink} ${isActive ? theme.boardNavLinkActive : ''}`
                    }
                    style={{ fontSize: 15, padding: '10px 14px' }}
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>
            </div>

            <div style={{ borderTop: '1px solid var(--bg-border)', paddingTop: 14 }}>
              <Link
                to={backToGalleryUrl}
                style={{ color: 'var(--bg-orange)', fontWeight: 700, textDecoration: 'none' }}
              >
                ← Quay lại Restaurant Template Gallery
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Stage */}
      <main className={theme.mainStage}>{children}</main>

      {/* Obsidian & Flame-Orange Modern Diner Footer */}
      <footer className={theme.dinerFooter}>
        <div className={theme.container}>
          <div className={theme.footerCols}>
            <div>
              <span className={theme.orangeBadge} style={{ marginBottom: 10 }}>
                CRISPY LACE-EDGE WAGYU LAB
              </span>
              <h3 style={{ fontFamily: 'var(--bg-display)', fontSize: 26, margin: '0 0 10px' }}>
                SMASH &amp; STACK CRAFT DINER
              </h3>
              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.68, color: 'var(--bg-muted)' }}>
                Phòng thí nghiệm Smash Burger đương đại với tông Cam – Đen đặc trưng: bò Wagyu Úc
                xay tươi mỗi sáng, ép mỏng cháy cạnh trên vỉ gang 260°C và phô mai Cheddar đỏ chảy tràn.
              </p>
            </div>

            <div>
              <strong
                style={{
                  fontFamily: 'var(--bg-display)',
                  fontSize: 17,
                  display: 'block',
                  marginBottom: 10,
                  letterSpacing: '0.04em',
                }}
              >
                TRẠM DINER &amp; GIỜ ĐỎ VỈ GANG
              </strong>
              <div style={{ fontSize: 13.5, lineHeight: 1.8, color: 'var(--bg-muted)' }}>
                <div>45 Nguyễn Huệ, Phố Đi Bộ Quận 1, TP. Hồ Chí Minh</div>
                <div>Mở cửa suốt tuần: 10:30 – 23:30</div>
                <div>Hotline đặt hộp nóng: 028 3829 4545</div>
                <div>Mã ưu đãi giờ vàng: SMASH15 (−15%)</div>
              </div>
            </div>

            <div>
              <strong
                style={{
                  fontFamily: 'var(--bg-display)',
                  fontSize: 17,
                  display: 'block',
                  marginBottom: 10,
                  letterSpacing: '0.04em',
                }}
              >
                LỐI TẮT DINER
              </strong>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13.5 }}>
                <Link
                  to="/templates/burger/menu"
                  style={{ color: 'var(--bg-orange-bright)', textDecoration: 'none', fontWeight: 700 }}
                >
                  → Menu Sản Phẩm Burger &amp; Milkshake Nổi Bật
                </Link>
                <Link
                  to="/templates/burger/booking"
                  style={{ color: '#e4e4e7', textDecoration: 'none' }}
                >
                  → Đặt Sofa Booth Cam – Đen &amp; Bàn Dài Arcade
                </Link>
                <Link
                  to="/templates/burger/promotions"
                  style={{ color: '#e4e4e7', textDecoration: 'none' }}
                >
                  → Săn Mã SMASH15 &amp; Hộp Đôi Duo Smash Box
                </Link>
                <Link
                  to={backToGalleryUrl}
                  style={{ color: 'var(--bg-orange)', textDecoration: 'none', fontWeight: 700 }}
                >
                  ← Quay lại Restaurant Template Gallery
                </Link>
              </div>
            </div>
          </div>

          <div
            style={{
              marginTop: 34,
              paddingTop: 16,
              borderTop: '1px solid var(--bg-border)',
              display: 'flex',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 10,
              fontFamily: 'var(--bg-mono)',
              fontSize: 12,
              color: 'var(--bg-muted)',
            }}
          >
            <span>© 2026 SMASH &amp; STACK · TEMPLATE 05: MODERN BURGER</span>
            <span>SHARED DATA &amp; SSO ARCHITECTURE // 260°C MAILLARD CRUST</span>
          </div>
        </div>
      </footer>

      {/* Slide-Over Cast-Iron Smash Tray Drawer */}
      {trayOpen && (
        <div
          className={theme.drawerBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label="Khay Smash đã chọn"
          onClick={() => setTrayOpen(false)}
        >
          <div className={theme.smashTrayDrawer} onClick={(e) => e.stopPropagation()}>
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingBottom: 14,
                  borderBottom: '1px solid var(--bg-border)',
                }}
              >
                <div>
                  <span style={{ fontFamily: 'var(--bg-mono)', fontSize: 11, color: '#ff5e00' }}>
                    CAST-IRON TRAY // #05
                  </span>
                  <h3 style={{ fontFamily: 'var(--bg-display)', fontSize: 23, margin: 0 }}>
                    KHAY SMASH CỦA BẠN ({cart.totalCount})
                  </h3>
                </div>
                <button
                  type="button"
                  className={theme.flameBtn}
                  style={{ height: 34, padding: '0 10px' }}
                  onClick={() => setTrayOpen(false)}
                >
                  <X size={15} />
                </button>
              </div>

              {cart.items.length === 0 ? (
                <div style={{ padding: '38px 0', textAlign: 'center', color: 'var(--bg-muted)' }}>
                  <p style={{ marginBottom: 16 }}>
                    Khay gang đang trống. Hãy chọn Burger nổi bật hoặc tự lắp ráp tầng bánh riêng!
                  </p>
                  <button
                    type="button"
                    className={`${theme.flameBtn} ${theme.flameBtnOrange}`}
                    onClick={() => {
                      setTrayOpen(false);
                      navigate('/templates/burger/menu');
                    }}
                  >
                    Xem Menu Sản Phẩm Nổi Bật
                  </button>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', marginTop: 12 }}>
                  {cart.items.map((item) => (
                    <div
                      key={item.lineKey}
                      style={{
                        padding: '12px 0',
                        borderBottom: '1px solid var(--bg-border)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: 10,
                      }}
                    >
                      <div>
                        <strong style={{ fontSize: 15, display: 'block' }}>{item.name}</strong>
                        <span style={{ fontSize: 12, color: 'var(--bg-muted)' }}>
                          {item.selectedOptionsLabel}
                        </span>
                      </div>
                      <div style={{ textAlign: 'right', flexShrink: 0 }}>
                        <strong
                          style={{
                            fontFamily: 'var(--bg-display)',
                            fontSize: 18,
                            color: 'var(--bg-orange)',
                            display: 'block',
                          }}
                        >
                          {formatEur((item.basePrice + item.optionsExtra) * item.quantity)}
                        </strong>
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 6 }}>
                          <button
                            type="button"
                            className={theme.flameBtn}
                            style={{ height: 26, padding: '0 8px' }}
                            onClick={() => cart.changeQty(item.lineKey, -1)}
                          >
                            −
                          </button>
                          <span style={{ fontFamily: 'var(--bg-mono)', fontSize: 13 }}>
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            className={theme.flameBtn}
                            style={{ height: 26, padding: '0 8px' }}
                            onClick={() => cart.changeQty(item.lineKey, 1)}
                          >
                            +
                          </button>
                          <button
                            type="button"
                            className={theme.flameBtn}
                            style={{ height: 26, padding: '0 7px', color: '#ff5e00' }}
                            onClick={() => cart.removeItem(item.lineKey)}
                            aria-label={`Xóa ${item.name}`}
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
              <div style={{ borderTop: '1px solid var(--bg-border)', paddingTop: 14 }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: 14,
                    fontFamily: 'var(--bg-display)',
                    fontSize: 21,
                  }}
                >
                  <span>TẠM TÍNH KHAY:</span>
                  <span style={{ color: 'var(--bg-orange)' }}>{formatEur(cart.subtotal)}</span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  <button
                    type="button"
                    className={theme.flameBtn}
                    onClick={() => {
                      setTrayOpen(false);
                      navigate('/templates/burger/cart');
                    }}
                  >
                    Chi Tiết Khay
                  </button>
                  <button
                    type="button"
                    className={`${theme.flameBtn} ${theme.flameBtnOrange}`}
                    onClick={() => {
                      setTrayOpen(false);
                      navigate('/templates/burger/checkout');
                    }}
                  >
                    Đặt Hộp Nóng →
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
