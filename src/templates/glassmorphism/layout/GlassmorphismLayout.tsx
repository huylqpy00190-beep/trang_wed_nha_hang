import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Menu, ShoppingBag, Sparkles, Trash2, UserCheck, X } from 'lucide-react';
import { useSharedAuth } from '../../../shared/auth';
import { LanguageSwitcher } from '../../../shared/components';
import { useTemplateCart } from '../../../shared/hooks';
import { formatEur } from '../../../shared/utils/currency';
import '../data/glassmorphismCatalog';
import theme from '../design/GlassmorphismTheme.module.css';

interface GlassmorphismLayoutProps {
  children: React.ReactNode;
}

const PRISM_NAV_ITEMS = [
  { label: 'Sảnh Pha Lê', to: '/templates/glassmorphism', end: true },
  { label: 'Thực Đơn Phân Tử', to: '/templates/glassmorphism/menu' },
  { label: 'Đặt Khoang Kính', to: '/templates/glassmorphism/booking' },
  { label: 'Ưu Đãi Cực Quang', to: '/templates/glassmorphism/promotions' },
  { label: 'Cảm Nhận Thực Khách', to: '/templates/glassmorphism/reviews' },
  { label: 'Tầng 38 Quận 1', to: '/templates/glassmorphism/contact' },
];

export const GlassmorphismLayout: React.FC<GlassmorphismLayoutProps> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useSharedAuth();
  const cart = useTemplateCart('glassmorphism');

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
    <div className={theme.glassRoot}>
      {/* Top Translucent Prism Telemetry Ribbon */}
      <div className={theme.prismTopRibbon}>
        <span>
          <Sparkles size={13} color="#67e8f9" style={{ verticalAlign: 'middle', marginRight: 6 }} />
          TẦNG 38 AQUA PRISM TOWER · ẨM THỰC PHÂN TỬ &amp; COCKTAIL KHÓI LẠNH · MÃ ƯU ĐÃI:{' '}
          <strong style={{ color: '#a5f3fc' }}>PRISM15</strong>
        </span>

        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <Link
            to={backToGalleryUrl}
            style={{ color: '#a5f3fc', textDecoration: 'none', fontWeight: 700 }}
          >
            <ArrowLeft size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />
            Quay lại Gallery
          </Link>
          <LanguageSwitcher variant="dark" compact />
        </div>
      </div>

      {/* Floating Translucent Pill Island Header */}
      <div className={theme.islandHeaderOuter}>
        <header className={theme.glassIslandHeader}>
          <Link
            to="/templates/glassmorphism"
            state={{ fromGallery: backToGalleryUrl }}
            className={theme.aetherBrand}
          >
            <span className={theme.prismDiamondIcon} aria-hidden="true">
              <Sparkles size={17} />
            </span>
            <span>
              <span className={theme.brandName}>AETHER PRISM</span>
              <span className={theme.brandSub}>Molecular Gastronomy · 38F</span>
            </span>
          </Link>

          <nav className={theme.islandNav} aria-label="Điều hướng Aether Prism Lounge">
            {PRISM_NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                state={{ fromGallery: backToGalleryUrl }}
                className={({ isActive }) =>
                  `${theme.islandNavLink} ${isActive ? theme.islandNavLinkActive : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className={theme.islandActions}>
            <Link
              to="/templates/glassmorphism/account"
              className={theme.glassBtn}
              style={{ height: 38, padding: '0 13px', fontSize: 12 }}
              title="Hội viên Aether SSO"
            >
              <UserCheck size={14} color="#67e8f9" />
              <span>{user ? user.fullName.split(' ').slice(-1)[0] : 'Aether ID'}</span>
            </Link>

            <button
              type="button"
              className={`${theme.glassBtn} ${theme.glassBtnAurora}`}
              style={{ height: 38, padding: '0 15px', fontSize: 12.5 }}
              onClick={() => setTrayOpen(true)}
              aria-label="Mở Khay Pha Lê"
            >
              <ShoppingBag size={14} />
              <span>Khay Pha Lê ({cart.totalCount})</span>
            </button>

            <button
              type="button"
              className={`${theme.glassBtn} ${theme.mobilePrismToggle}`}
              style={{ height: 38, padding: '0 10px' }}
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Mở menu di động Aether Prism"
            >
              <Menu size={16} />
            </button>
          </div>
        </header>
      </div>

      {/* Mobile Frosted-Glass Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className={theme.drawerBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label="Menu di động Aether Prism"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div className={theme.prismDrawer} onClick={(e) => e.stopPropagation()}>
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingBottom: 14,
                  borderBottom: '1px solid var(--gls-rim)',
                  marginBottom: 16,
                }}
              >
                <strong style={{ fontFamily: 'var(--gls-accent)', fontSize: 19, letterSpacing: '0.08em' }}>
                  AETHER PRISM 38F
                </strong>
                <button
                  type="button"
                  className={theme.glassBtn}
                  style={{ height: 34, padding: '0 10px' }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <X size={15} />
                </button>
              </div>

              <nav style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {[
                  ...PRISM_NAV_ITEMS,
                  { label: 'Khay Pha Lê & Thanh Toán', to: '/templates/glassmorphism/cart' },
                  { label: 'Thẻ Hội Viên Aether SSO', to: '/templates/glassmorphism/account' },
                ].map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={'end' in item ? item.end : false}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `${theme.islandNavLink} ${isActive ? theme.islandNavLinkActive : ''}`
                    }
                    style={{ fontSize: 15, padding: '10px 14px' }}
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>
            </div>

            <div style={{ borderTop: '1px solid var(--gls-rim)', paddingTop: 14 }}>
              <Link
                to={backToGalleryUrl}
                style={{ color: '#a5f3fc', fontWeight: 700, textDecoration: 'none' }}
              >
                ← Quay lại Restaurant Template Gallery
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Slide-Over Translucent Frosted-Glass Tasting Tray Drawer */}
      {trayOpen && (
        <div
          className={theme.drawerBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label="Khay Pha Lê Đã Chọn"
          onClick={() => setTrayOpen(false)}
        >
          <div className={theme.prismDrawer} onClick={(e) => e.stopPropagation()}>
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingBottom: 14,
                  borderBottom: '1px solid var(--gls-rim)',
                }}
              >
                <div>
                  <span style={{ fontSize: 11, fontWeight: 800, color: '#67e8f9', letterSpacing: '0.08em' }}>
                    CRYSTAL TASTING TRAY
                  </span>
                  <h3 style={{ fontFamily: 'var(--gls-heading)', fontSize: 21, margin: '2px 0 0' }}>
                    Khay Pha Lê ({cart.totalCount})
                  </h3>
                </div>
                <button
                  type="button"
                  className={theme.glassBtn}
                  style={{ height: 34, padding: '0 10px' }}
                  onClick={() => setTrayOpen(false)}
                >
                  <X size={15} />
                </button>
              </div>

              {cart.items.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '44px 12px' }}>
                  <p style={{ color: 'var(--gls-text-body)', marginBottom: 16 }}>
                    Khay pha lê của quý khách hiện đang trống. Hãy chọn một tuyệt tác ẩm thực phân tử
                    hoặc ly cocktail bóng khói!
                  </p>
                  <button
                    type="button"
                    className={`${theme.glassBtn} ${theme.glassBtnAurora}`}
                    onClick={() => {
                      setTrayOpen(false);
                      navigate('/templates/glassmorphism/menu');
                    }}
                  >
                    Khám Phá Thực Đơn Phân Tử
                  </button>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 16 }}>
                  {cart.items.map((item) => (
                    <div
                      key={item.lineKey}
                      className={theme.glassPanel}
                      style={{
                        borderRadius: 16,
                        padding: 12,
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: 10,
                      }}
                    >
                      <div>
                        <strong style={{ fontSize: 14.5, display: 'block', lineHeight: 1.35, color: '#ffffff' }}>
                          {item.name}
                        </strong>
                        <span style={{ fontSize: 12, color: 'var(--gls-text-muted)' }}>
                          {item.selectedOptionsLabel}
                        </span>
                      </div>
                      <div style={{ textAlign: 'right', minWidth: 92 }}>
                        <strong style={{ color: '#a5f3fc', display: 'block' }}>
                          {formatEur((item.basePrice + item.optionsExtra) * item.quantity)}
                        </strong>
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 4, marginTop: 6 }}>
                          <button
                            type="button"
                            className={theme.glassBtn}
                            style={{ height: 26, padding: '0 8px' }}
                            onClick={() => cart.changeQty(item.lineKey, -1)}
                          >
                            −
                          </button>
                          <span style={{ fontSize: 13, fontWeight: 800 }}>{item.quantity}</span>
                          <button
                            type="button"
                            className={theme.glassBtn}
                            style={{ height: 26, padding: '0 8px' }}
                            onClick={() => cart.changeQty(item.lineKey, 1)}
                          >
                            +
                          </button>
                          <button
                            type="button"
                            className={theme.glassBtn}
                            style={{ height: 26, padding: '0 7px', color: '#f9a8d4' }}
                            onClick={() => cart.removeItem(item.lineKey)}
                            aria-label="Xóa món khỏi khay pha lê"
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
              <div style={{ borderTop: '1px solid var(--gls-rim)', paddingTop: 14 }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: 12,
                    fontSize: 17,
                    fontWeight: 800,
                  }}
                >
                  <span>Tạm tính khay pha lê:</span>
                  <span style={{ color: '#a5f3fc' }}>{formatEur(cart.subtotal)}</span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  <button
                    type="button"
                    className={theme.glassBtn}
                    onClick={() => {
                      setTrayOpen(false);
                      navigate('/templates/glassmorphism/cart');
                    }}
                  >
                    Xem Khay
                  </button>
                  <button
                    type="button"
                    className={`${theme.glassBtn} ${theme.glassBtnAurora}`}
                    onClick={() => {
                      setTrayOpen(false);
                      navigate('/templates/glassmorphism/checkout');
                    }}
                  >
                    Đặt Tiệc Ngay
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className={theme.mainPrism}>{children}</main>

      {/* Frosted Glass Footer */}
      <footer className={theme.prismFooter}>
        <div className={theme.container}>
          <div className={theme.footerCols}>
            <div>
              <span style={{ fontSize: 11.5, fontWeight: 800, color: '#67e8f9', letterSpacing: '0.08em' }}>
                MOLECULAR GASTRONOMY · FROSTED-GLASS ARCHITECTURE
              </span>
              <h3 style={{ fontFamily: 'var(--gls-accent)', fontSize: 22, margin: '8px 0 10px', color: '#ffffff' }}>
                AETHER PRISM LOUNGE — 38F
              </h3>
              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.75, color: 'var(--gls-text-body)' }}>
                Không gian ẩm thực phân tử hiện đại trên các phiến kính mờ đa lớp khúc xạ ánh sáng
                cực quang, đảm bảo độ sắc nét và dễ đọc tối đa trong từng điểm chạm thị giác.
              </p>
            </div>

            <div>
              <strong style={{ fontFamily: 'var(--gls-heading)', fontSize: 17, color: '#ffffff', display: 'block', marginBottom: 10 }}>
                Aqua Prism Tower &amp; Giờ Đón Khách
              </strong>
              <div style={{ fontSize: 13.5, lineHeight: 1.85, color: 'var(--gls-text-body)' }}>
                <div>Tầng 38 Aqua Prism Tower, Quận 1, TP. Hồ Chí Minh</div>
                <div>Thứ Ba – Chủ Nhật: 17:00 – 00:30</div>
                <div>Concierge đặt khoang kính: 028 3888 3838</div>
                <div>Mã ưu đãi cực quang: PRISM15 (−15%)</div>
              </div>
            </div>

            <div>
              <strong style={{ fontFamily: 'var(--gls-heading)', fontSize: 17, color: '#ffffff', display: 'block', marginBottom: 10 }}>
                Liên Kết Nhanh
              </strong>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 7, fontSize: 13.5 }}>
                <Link to="/templates/glassmorphism/menu" style={{ color: '#a5f3fc', textDecoration: 'none' }}>
                  → Thực Đơn Phân Tử &amp; Cocktail Bóng Khói
                </Link>
                <Link to="/templates/glassmorphism/booking" style={{ color: '#a5f3fc', textDecoration: 'none' }}>
                  → Đặt Sảnh Kính Cực Quang &amp; Phòng Kính Mờ PDLC
                </Link>
                <Link to="/templates/glassmorphism/promotions" style={{ color: '#a5f3fc', textDecoration: 'none' }}>
                  → Thẻ Ưu Đãi Cực Quang &amp; Hội Viên SSO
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
