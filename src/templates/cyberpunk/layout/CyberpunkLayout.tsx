import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Cpu, Menu, ShoppingBag, Trash2, UserCheck, X } from 'lucide-react';
import { useSharedAuth } from '../../../shared/auth';
import { LanguageSwitcher } from '../../../shared/components';
import { useTemplateCart } from '../../../shared/hooks';
import { formatEur } from '../../../shared/utils/currency';
import theme from '../design/CyberpunkTheme.module.css';

interface CyberpunkLayoutProps {
  children: React.ReactNode;
}

const HUD_NAV_ITEMS = [
  { label: '[01] TRẠM CHÍNH', to: '/templates/cyberpunk', end: true },
  { label: '[02] SYNTH MENU', to: '/templates/cyberpunk/menu' },
  { label: '[03] KHOANG POD', to: '/templates/cyberpunk/booking' },
  { label: '[04] MÃ TÍN DỤNG', to: '/templates/cyberpunk/promotions' },
  { label: '[05] NHẬT KÝ MẠNG', to: '/templates/cyberpunk/reviews' },
  { label: '[06] TỌA ĐỘ', to: '/templates/cyberpunk/contact' },
];

export const CyberpunkLayout: React.FC<CyberpunkLayoutProps> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useSharedAuth();
  const cart = useTemplateCart('cyberpunk');

  const [cartridgeOpen, setCartridgeOpen] = useState(false);
  const [mobileDeckOpen, setMobileDeckOpen] = useState(false);

  const navState = location.state as { fromGallery?: string } | null;
  const backToGalleryUrl =
    navState?.fromGallery && navState.fromGallery.startsWith('/')
      ? navState.fromGallery
      : '/';

  useEffect(() => {
    setCartridgeOpen(false);
    setMobileDeckOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!cartridgeOpen && !mobileDeckOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCartridgeOpen(false);
        setMobileDeckOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [cartridgeOpen, mobileDeckOpen]);

  return (
    <div className={theme.cyberRoot}>
      {/* Sector-08 Telemetry Status Bar */}
      <div className={theme.telemetryTopStrip}>
        <span>
          <Cpu size={13} color="#00f0ff" style={{ verticalAlign: 'middle', marginRight: 6 }} />
          SYS.ONLINE // SECTOR-08 RAMEN SYNTHESIZER · MỞ XUYÊN ĐÊM 17:00–04:00 · CODE:{' '}
          <strong style={{ color: '#d8b4fe' }}>NEON2099</strong>
        </span>

        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <Link
            to={backToGalleryUrl}
            style={{ color: '#00f0ff', textDecoration: 'none', fontWeight: 700 }}
          >
            <ArrowLeft size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />
            Quay lại Gallery
          </Link>
          <LanguageSwitcher variant="dark" compact />
        </div>
      </div>

      {/* Chamfered HUD Command Header */}
      <header className={theme.hudCommandHeader}>
        <div className={theme.hudHeaderInner}>
          <Link
            to="/templates/cyberpunk"
            state={{ fromGallery: backToGalleryUrl }}
            className={theme.cyberBrand}
          >
            <span className={theme.cyberCoreHex} aria-hidden="true">
              N99
            </span>
            <span>
              <span className={theme.cyberBrandName}>NEO-TOKYO 2099</span>
              <span className={theme.cyberBrandSub}>CYBER RAMEN &amp; NEON IZAKAYA</span>
            </span>
          </Link>

          <nav className={theme.hudTabsNav} aria-label="Bảng điều khiển Neo-Tokyo 2099">
            {HUD_NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                state={{ fromGallery: backToGalleryUrl }}
                className={({ isActive }) =>
                  `${theme.hudTabLink} ${isActive ? theme.hudTabLinkActive : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className={theme.hudRightCluster}>
            <Link
              to="/templates/cyberpunk/account"
              className={theme.neonBtn}
              style={{ height: 38, padding: '0 12px', fontSize: 12 }}
              title="Tài khoản SSO"
            >
              <UserCheck size={14} color="#c084fc" />
              <span>{user ? user.fullName.split(' ').slice(-1)[0] : 'SSO ID'}</span>
            </Link>

            <button
              type="button"
              className={`${theme.neonBtn} ${theme.neonBtnPurple}`}
              style={{ height: 38, padding: '0 14px', fontSize: 12 }}
              onClick={() => setCartridgeOpen(true)}
              aria-label="Mở Data Cartridge"
            >
              <ShoppingBag size={14} />
              <span>CARTRIDGE [{cart.totalCount}]</span>
            </button>

            <button
              type="button"
              className={`${theme.neonBtn} ${theme.mobileHudBtn}`}
              style={{ height: 38, padding: '0 10px' }}
              onClick={() => setMobileDeckOpen(true)}
              aria-label="Mở menu di động Neo-Tokyo 2099"
            >
              <Menu size={16} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Cyber-Deck Navigation Drawer */}
      {mobileDeckOpen && (
        <div
          className={theme.drawerBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label="Menu điều khiển di động Neo-Tokyo 2099"
          onClick={() => setMobileDeckOpen(false)}
        >
          <div className={theme.cartridgeDrawer} onClick={(e) => e.stopPropagation()}>
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingBottom: 14,
                  borderBottom: '1px solid var(--cp-border)',
                  marginBottom: 16,
                }}
              >
                <strong style={{ fontFamily: 'var(--cp-display)', fontSize: 20 }}>
                  NEO-TOKYO 2099
                </strong>
                <button
                  type="button"
                  className={theme.neonBtn}
                  style={{ height: 34, padding: '0 10px' }}
                  onClick={() => setMobileDeckOpen(false)}
                >
                  <X size={15} />
                </button>
              </div>

              <nav style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {[
                  ...HUD_NAV_ITEMS,
                  { label: '[07] DATA CARTRIDGE (GIỎ MÓN)', to: '/templates/cyberpunk/cart' },
                  { label: '[08] HỒ SƠ NETRUNNER SSO', to: '/templates/cyberpunk/account' },
                ].map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={'end' in item ? item.end : false}
                    onClick={() => setMobileDeckOpen(false)}
                    className={({ isActive }) =>
                      `${theme.hudTabLink} ${isActive ? theme.hudTabLinkActive : ''}`
                    }
                    style={{ fontSize: 13.5, padding: '10px 14px' }}
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>
            </div>

            <div style={{ borderTop: '1px solid var(--cp-border)', paddingTop: 14 }}>
              <Link
                to={backToGalleryUrl}
                style={{ color: 'var(--cp-cyan)', fontWeight: 700, textDecoration: 'none' }}
              >
                ← Quay lại Restaurant Template Gallery
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Main Terminal Canvas */}
      <main className={theme.mainTerminal}>{children}</main>

      {/* Cyberpunk HUD Footer */}
      <footer className={theme.cyberFooter}>
        <div className={theme.container}>
          <div className={theme.footerCols}>
            <div>
              <span className={theme.hudChipEyebrow} style={{ marginBottom: 10 }}>
                SECTOR-08 // AUTONOMOUS BROTH LAB
              </span>
              <h3 style={{ fontFamily: 'var(--cp-display)', fontSize: 24, margin: '0 0 10px' }}>
                NEO-TOKYO RAMEN &amp; IZAKAYA 2099
              </h3>
              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.7, color: 'var(--cp-copy)' }}>
                Trạm ẩm thực đêm tương lai kết hợp nghệ thuật hầm xương Ramen 24 giờ cùng ánh sáng
                Neon Tím – Xanh Điện độ tương phản chuẩn thái học, dễ chịu cho mắt suốt đêm dài.
              </p>
            </div>

            <div>
              <strong style={{ fontFamily: 'var(--cp-display)', fontSize: 16.5, display: 'block', marginBottom: 10 }}>
                TỌA ĐỘ SECTOR &amp; GIỜ VẬN HÀNH
              </strong>
              <div style={{ fontSize: 13.5, lineHeight: 1.8, color: 'var(--cp-copy)' }}>
                <div>Sector 07 — 209 Tôn Đức Thắng, Quận 1, TP. Hồ Chí Minh</div>
                <div>Vận hành xuyên đêm: 17:00 chiều – 04:00 sáng</div>
                <div>Đường truyền nóng: 028 2099 7700</div>
                <div>Mã tín dụng đêm nay: NEON2099 (−15%)</div>
              </div>
            </div>

            <div>
              <strong style={{ fontFamily: 'var(--cp-display)', fontSize: 16.5, display: 'block', marginBottom: 10 }}>
                CỔNG TRUY CẬP NHANH
              </strong>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13.5 }}>
                <Link to="/templates/cyberpunk/menu" style={{ color: 'var(--cp-cyan)', textDecoration: 'none', fontWeight: 700 }}>
                  → Thực Đơn Synth-Ramen &amp; Neon Elixirs
                </Link>
                <Link to="/templates/cyberpunk/booking" style={{ color: 'var(--cp-copy)', textDecoration: 'none' }}>
                  → Đặt Khoang Pod Kính Mờ Neon Tím
                </Link>
                <Link to="/templates/cyberpunk/promotions" style={{ color: 'var(--cp-copy)', textDecoration: 'none' }}>
                  → Giải Mã Tín Dụng NEON2099 &amp; CYBERVIP
                </Link>
                <Link to={backToGalleryUrl} style={{ color: 'var(--cp-purple-soft)', textDecoration: 'none', fontWeight: 700 }}>
                  ← Quay lại Restaurant Template Gallery
                </Link>
              </div>
            </div>
          </div>

          <div
            style={{
              marginTop: 34,
              paddingTop: 16,
              borderTop: '1px solid rgba(148, 163, 184, 0.16)',
              display: 'flex',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 10,
              fontFamily: 'var(--cp-mono)',
              fontSize: 12,
              color: 'var(--cp-muted)',
            }}
          >
            <span>© 2026 NEO-TOKYO 2099 · TEMPLATE 08: CYBERPUNK RESTAURANT</span>
            <span>SHARED DATA &amp; SSO CORE // HIGH-CONTRAST HUD</span>
          </div>
        </div>
      </footer>

      {/* Slide-Over Data Cartridge Order Drawer */}
      {cartridgeOpen && (
        <div
          className={theme.drawerBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label="Data Cartridge món đã chọn"
          onClick={() => setCartridgeOpen(false)}
        >
          <div className={theme.cartridgeDrawer} onClick={(e) => e.stopPropagation()}>
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingBottom: 14,
                  borderBottom: '1px solid var(--cp-border)',
                }}
              >
                <div>
                  <span style={{ fontFamily: 'var(--cp-mono)', fontSize: 11, color: 'var(--cp-cyan)' }}>
                    ORDER BUFFER // SECTOR-08
                  </span>
                  <h3 style={{ fontFamily: 'var(--cp-display)', fontSize: 21, margin: 0 }}>
                    DATA CARTRIDGE ({cart.totalCount})
                  </h3>
                </div>
                <button
                  type="button"
                  className={theme.neonBtn}
                  style={{ height: 34, padding: '0 10px' }}
                  onClick={() => setCartridgeOpen(false)}
                >
                  <X size={15} />
                </button>
              </div>

              {cart.items.length === 0 ? (
                <div style={{ padding: '38px 0', textAlign: 'center', color: 'var(--cp-copy)' }}>
                  <p style={{ marginBottom: 16 }}>
                    Khoang Data Cartridge đang trống. Hãy nạp món từ Synth Menu hoặc Buồng Pha Chế!
                  </p>
                  <button
                    type="button"
                    className={`${theme.neonBtn} ${theme.neonBtnPurple}`}
                    onClick={() => {
                      setCartridgeOpen(false);
                      navigate('/templates/cyberpunk/menu');
                    }}
                  >
                    Truy Cập Synth Menu
                  </button>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', marginTop: 12 }}>
                  {cart.items.map((item) => (
                    <div
                      key={item.lineKey}
                      style={{
                        padding: '12px 0',
                        borderBottom: '1px solid rgba(148, 163, 184, 0.18)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: 10,
                      }}
                    >
                      <div>
                        <strong style={{ fontSize: 15, display: 'block', color: '#ffffff' }}>
                          {item.name}
                        </strong>
                        <span style={{ fontSize: 12, color: 'var(--cp-copy)' }}>
                          {item.selectedOptionsLabel}
                        </span>
                      </div>
                      <div style={{ textAlign: 'right', flexShrink: 0 }}>
                        <strong
                          style={{
                            fontFamily: 'var(--cp-mono)',
                            color: 'var(--cp-cyan)',
                            fontSize: 16,
                            display: 'block',
                          }}
                        >
                          {formatEur((item.basePrice + item.optionsExtra) * item.quantity)}
                        </strong>
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 6 }}>
                          <button
                            type="button"
                            className={theme.neonBtn}
                            style={{ height: 26, padding: '0 8px' }}
                            onClick={() => cart.changeQty(item.lineKey, -1)}
                          >
                            −
                          </button>
                          <span style={{ fontFamily: 'var(--cp-mono)', fontSize: 13 }}>
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            className={theme.neonBtn}
                            style={{ height: 26, padding: '0 8px' }}
                            onClick={() => cart.changeQty(item.lineKey, 1)}
                          >
                            +
                          </button>
                          <button
                            type="button"
                            className={theme.neonBtn}
                            style={{ height: 26, padding: '0 7px', color: '#f472b6' }}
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
              <div style={{ borderTop: '1px solid var(--cp-border)', paddingTop: 14 }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: 14,
                    fontFamily: 'var(--cp-mono)',
                    fontSize: 17,
                  }}
                >
                  <span>TẠM TÍNH:</span>
                  <strong style={{ color: 'var(--cp-cyan)' }}>{formatEur(cart.subtotal)}</strong>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  <button
                    type="button"
                    className={theme.neonBtn}
                    onClick={() => {
                      setCartridgeOpen(false);
                      navigate('/templates/cyberpunk/cart');
                    }}
                  >
                    Chi Tiết
                  </button>
                  <button
                    type="button"
                    className={`${theme.neonBtn} ${theme.neonBtnPurple}`}
                    onClick={() => {
                      setCartridgeOpen(false);
                      navigate('/templates/cyberpunk/checkout');
                    }}
                  >
                    Truyền Lệnh →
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
