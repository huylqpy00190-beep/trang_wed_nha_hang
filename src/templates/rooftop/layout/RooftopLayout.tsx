import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Compass, Menu, Moon, ShoppingBag, Sun, Trash2, UserCheck, X } from 'lucide-react';
import { useSharedAuth } from '../../../shared/auth';
import { LanguageSwitcher } from '../../../shared/components';
import { useTemplateCart } from '../../../shared/hooks';
import { formatEur } from '../../../shared/utils/currency';
import '../data/rooftopCatalog';
import theme from '../design/RooftopTheme.module.css';

interface RooftopLayoutProps {
  children: React.ReactNode;
}

const SKYLINE_NAV_ITEMS = [
  { label: 'Chân Trời 58F', to: '/templates/rooftop', end: true },
  { label: 'Tapas & Cocktail', to: '/templates/rooftop/menu' },
  { label: 'Đặt Sofa Sky-Pod', to: '/templates/rooftop/booking' },
  { label: 'Ưu Đãi Hoàng Hôn', to: '/templates/rooftop/promotions' },
  { label: 'Cảm Nhận Đêm Mây', to: '/templates/rooftop/reviews' },
  { label: 'Đỉnh Tháp Quận 1', to: '/templates/rooftop/contact' },
];

export const RooftopLayout: React.FC<RooftopLayoutProps> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useSharedAuth();
  const cart = useTemplateCart('rooftop');

  const [skyMood, setSkyMood] = useState<'sunset' | 'midnight'>('sunset');
  const [tabOpen, setTabOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navState = location.state as { fromGallery?: string } | null;
  const backToGalleryUrl =
    navState?.fromGallery && navState.fromGallery.startsWith('/') ? navState.fromGallery : '/';

  useEffect(() => {
    setTabOpen(false);
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!tabOpen && !mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setTabOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [tabOpen, mobileMenuOpen]);

  return (
    <div
      className={`${theme.rooftopRoot} ${
        skyMood === 'midnight' ? theme.rooftopRootMidnight : ''
      }`}
    >
      {/* 58th-Floor Sunset Horizon Telemetry Strip */}
      <div className={theme.horizonTopStrip}>
        <span>
          <Compass size={13} color="#fdba74" style={{ verticalAlign: 'middle', marginRight: 6 }} />
          ALTITUDE 238M · TẦNG 58 SKYLINE TOWER · HOÀNG HÔN HƯỚNG TÂY 17:30 · MÃ ƯU ĐÃI:{' '}
          <strong style={{ color: '#fdba74' }}>SUNSET58</strong>
        </span>

        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <Link
            to={backToGalleryUrl}
            style={{ color: '#fdba74', textDecoration: 'none', fontWeight: 700 }}
          >
            <ArrowLeft size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />
            Quay lại Gallery
          </Link>
          <LanguageSwitcher variant="dark" compact />
        </div>
      </div>

      {/* Panoramic Horizon Compass Sticky Header */}
      <header className={theme.skylineHeader}>
        <div className={theme.skylineHeaderInner}>
          <Link
            to="/templates/rooftop"
            state={{ fromGallery: backToGalleryUrl }}
            className={theme.cieloBrand}
          >
            <span className={theme.sunsetCompassBadge} aria-hidden="true">
              58F
            </span>
            <span>
              <span className={theme.brandTitle}>CIELO 58</span>
              <span className={theme.brandSub}>238M SUNSET &amp; SKYLOUNGE</span>
            </span>
          </Link>

          <nav className={theme.skyNav} aria-label="Điều hướng Cielo 58 Skylounge">
            {SKYLINE_NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                state={{ fromGallery: backToGalleryUrl }}
                className={({ isActive }) =>
                  `${theme.skyNavLink} ${isActive ? theme.skyNavLinkActive : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className={theme.skyActions}>
            <button
              type="button"
              className={theme.rooftopBtn}
              style={{ height: 38, padding: '0 11px', fontSize: 12 }}
              onClick={() => setSkyMood((m) => (m === 'sunset' ? 'midnight' : 'sunset'))}
              title="Chuyển sắc thái bầu trời Hoàng Hôn ↔ Đêm Xanh Đậm"
            >
              {skyMood === 'sunset' ? (
                <>
                  <Sun size={14} color="#fb923c" />
                  <span>17:30 Cam Ấm</span>
                </>
              ) : (
                <>
                  <Moon size={14} color="#93c5fd" />
                  <span>21:00 Đêm Xanh</span>
                </>
              )}
            </button>

            <Link
              to="/templates/rooftop/account"
              className={theme.rooftopBtn}
              style={{ height: 38, padding: '0 12px', fontSize: 12.5 }}
              title="Hội viên Sky Club SSO"
            >
              <UserCheck size={14} color="#fb923c" />
              <span>{user ? user.fullName.split(' ').slice(-1)[0] : 'Sky Club'}</span>
            </Link>

            <button
              type="button"
              className={`${theme.rooftopBtn} ${theme.rooftopBtnSunset}`}
              style={{ height: 38, padding: '0 14px', fontSize: 12.5 }}
              onClick={() => setTabOpen(true)}
              aria-label="Mở Bàn Tiệc Tầng 58"
            >
              <ShoppingBag size={14} />
              <span>Bàn 58F ({cart.totalCount})</span>
            </button>

            <button
              type="button"
              className={`${theme.rooftopBtn} ${theme.mobileSkyToggle}`}
              style={{ height: 38, padding: '0 10px' }}
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Mở menu di động Cielo 58"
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
          aria-label="Menu di động Cielo 58"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div className={theme.skyDrawer} onClick={(e) => e.stopPropagation()}>
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingBottom: 14,
                  borderBottom: '1px solid var(--rft-border)',
                  marginBottom: 16,
                }}
              >
                <strong style={{ fontFamily: 'var(--rft-display)', fontSize: 20 }}>
                  CIELO 58 SKYLOUNGE
                </strong>
                <button
                  type="button"
                  className={theme.rooftopBtn}
                  style={{ height: 34, padding: '0 10px' }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <X size={15} />
                </button>
              </div>

              <nav style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {[
                  ...SKYLINE_NAV_ITEMS,
                  { label: 'Bàn Tiệc Tầng 58 & Thanh Toán', to: '/templates/rooftop/cart' },
                  { label: 'Thẻ Hội Viên Sky Club SSO', to: '/templates/rooftop/account' },
                ].map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={'end' in item ? item.end : false}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `${theme.skyNavLink} ${isActive ? theme.skyNavLinkActive : ''}`
                    }
                    style={{ fontSize: 15.5, padding: '10px 14px' }}
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>
            </div>

            <div style={{ borderTop: '1px solid var(--rft-border)', paddingTop: 14 }}>
              <Link
                to={backToGalleryUrl}
                style={{ color: '#fdba74', fontWeight: 700, textDecoration: 'none' }}
              >
                ← Quay lại Restaurant Template Gallery
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Slide-Over 58F Sky-Pod Tab Drawer */}
      {tabOpen && (
        <div
          className={theme.drawerBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label="Bàn Tiệc Tầng 58"
          onClick={() => setTabOpen(false)}
        >
          <div className={theme.skyDrawer} onClick={(e) => e.stopPropagation()}>
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingBottom: 14,
                  borderBottom: '1px solid var(--rft-border)',
                }}
              >
                <div>
                  <span style={{ fontFamily: 'var(--rft-mono)', fontSize: 11, color: '#fdba74' }}>
                    58F SKY-POD &amp; TAPAS TAB
                  </span>
                  <h3 style={{ fontFamily: 'var(--rft-display)', fontSize: 21, margin: '2px 0 0' }}>
                    Bàn Tiệc Tầng 58 ({cart.totalCount})
                  </h3>
                </div>
                <button
                  type="button"
                  className={theme.rooftopBtn}
                  style={{ height: 34, padding: '0 10px' }}
                  onClick={() => setTabOpen(false)}
                >
                  <X size={15} />
                </button>
              </div>

              {cart.items.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '44px 12px' }}>
                  <p style={{ color: 'var(--rft-sky-body)', marginBottom: 16 }}>
                    Bàn tiệc tầng mây của quý khách chưa có món nào. Hãy chọn một ly Cocktail hoàng
                    hôn và khay Tapas sẻ chia!
                  </p>
                  <button
                    type="button"
                    className={`${theme.rooftopBtn} ${theme.rooftopBtnSunset}`}
                    onClick={() => {
                      setTabOpen(false);
                      navigate('/templates/rooftop/menu');
                    }}
                  >
                    Mở Thực Đơn Tầng 58
                  </button>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 16 }}>
                  {cart.items.map((item) => (
                    <div
                      key={item.lineKey}
                      style={{
                        background: 'var(--rft-navy-surface)',
                        border: '1px solid var(--rft-border)',
                        borderRadius: 14,
                        padding: 12,
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: 10,
                      }}
                    >
                      <div>
                        <strong style={{ fontSize: 15, display: 'block', lineHeight: 1.35 }}>
                          {item.name}
                        </strong>
                        <span style={{ fontSize: 12, color: 'var(--rft-sky-muted)' }}>
                          {item.selectedOptionsLabel}
                        </span>
                      </div>
                      <div style={{ textAlign: 'right', minWidth: 92 }}>
                        <strong style={{ color: '#fdba74', display: 'block' }}>
                          {formatEur((item.basePrice + item.optionsExtra) * item.quantity)}
                        </strong>
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 4, marginTop: 6 }}>
                          <button
                            type="button"
                            className={theme.rooftopBtn}
                            style={{ height: 26, padding: '0 8px' }}
                            onClick={() => cart.changeQty(item.lineKey, -1)}
                          >
                            −
                          </button>
                          <span style={{ fontSize: 13, fontWeight: 700 }}>{item.quantity}</span>
                          <button
                            type="button"
                            className={theme.rooftopBtn}
                            style={{ height: 26, padding: '0 8px' }}
                            onClick={() => cart.changeQty(item.lineKey, 1)}
                          >
                            +
                          </button>
                          <button
                            type="button"
                            className={theme.rooftopBtn}
                            style={{ height: 26, padding: '0 7px', color: '#fdba74' }}
                            onClick={() => cart.removeItem(item.lineKey)}
                            aria-label="Xóa món khỏi bàn tầng 58"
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
              <div style={{ borderTop: '1px solid var(--rft-border)', paddingTop: 14 }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: 12,
                    fontSize: 17,
                    fontWeight: 700,
                  }}
                >
                  <span>Tạm tính bàn 58F:</span>
                  <span style={{ color: '#fdba74' }}>{formatEur(cart.subtotal)}</span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  <button
                    type="button"
                    className={theme.rooftopBtn}
                    onClick={() => {
                      setTabOpen(false);
                      navigate('/templates/rooftop/cart');
                    }}
                  >
                    Xem Chi Tiết
                  </button>
                  <button
                    type="button"
                    className={`${theme.rooftopBtn} ${theme.rooftopBtnSunset}`}
                    onClick={() => {
                      setTabOpen(false);
                      navigate('/templates/rooftop/checkout');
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
      <main className={theme.mainDeck}>{children}</main>

      {/* Deep Twilight Navy Footer */}
      <footer className={theme.skyFooter}>
        <div className={theme.container}>
          <div className={theme.footerCols}>
            <div>
              <span style={{ fontFamily: 'var(--rft-mono)', fontSize: 11.5, color: '#fdba74' }}>
                238M PANORAMIC SKYDECK · GOLDEN SUNSET TO DEEP NAVY NIGHT
              </span>
              <h3 style={{ fontFamily: 'var(--rft-display)', fontSize: 23, margin: '8px 0 10px', color: '#fff8f1' }}>
                CIELO 58 SKYLOUNGE
              </h3>
              <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.75 }}>
                Đài quan sát ẩm thực và quầy bar tầng thượng 58: chiêm ngưỡng toàn cảnh hoàng hôn
                cam ấm buông xuống dòng sông Sài Gòn và chuyển giao vào bầu trời đêm xanh thẫm đầy
                mê hoặc.
              </p>
            </div>

            <div>
              <strong style={{ fontFamily: 'var(--rft-display)', fontSize: 17.5, color: '#fff8f1', display: 'block', marginBottom: 10 }}>
                Skyline Financial Tower &amp; Giờ Mở Cửa
              </strong>
              <div style={{ fontSize: 14, lineHeight: 1.85 }}>
                <div>Tầng 58 Skyline Financial Tower, Quận 1, TP. HCM</div>
                <div>Đón hoàng hôn &amp; Đêm sao: 16:30 – 01:30 sáng</div>
                <div>Hotline đặt Sofa Sky-Pod: 028 3915 5858</div>
                <div>Mã ưu đãi hoàng hôn: SUNSET58 (−15%)</div>
              </div>
            </div>

            <div>
              <strong style={{ fontFamily: 'var(--rft-display)', fontSize: 17.5, color: '#fff8f1', display: 'block', marginBottom: 10 }}>
                Khám Phá Tầng 58
              </strong>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 7, fontSize: 14 }}>
                <Link to="/templates/rooftop/menu" style={{ color: '#fdba74', textDecoration: 'none' }}>
                  → Thực Đơn Tapas Địa Trung Hải &amp; Cocktail Hoàng Hôn
                </Link>
                <Link to="/templates/rooftop/booking" style={{ color: '#fdba74', textDecoration: 'none' }}>
                  → Đặt Lan Can Kính Hướng Tây &amp; Sofa Sky-Pod
                </Link>
                <Link to="/templates/rooftop/promotions" style={{ color: '#fdba74', textDecoration: 'none' }}>
                  → Ưu Đãi Khung Giờ Hoàng Hôn &amp; Hội Viên SSO
                </Link>
                <Link to={backToGalleryUrl} style={{ color: '#fff8f1', textDecoration: 'none', fontWeight: 700 }}>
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
