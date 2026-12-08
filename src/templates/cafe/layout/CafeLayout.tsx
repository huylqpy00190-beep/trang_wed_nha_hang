import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Coffee, Gift, Menu, ShoppingBag, Trash2, UserCheck, X } from 'lucide-react';
import { useSharedAuth } from '../../../shared/auth';
import { LanguageSwitcher } from '../../../shared/components';
import { useTemplateCart } from '../../../shared/hooks';
import { formatEur } from '../../../shared/utils/currency';
import '../data/cafeCatalog';
import theme from '../design/CafeTheme.module.css';

interface CafeLayoutProps {
  children: React.ReactNode;
}

const EDITORIAL_NAV_ITEMS = [
  { label: 'Trang Bìa', to: '/templates/cafe', end: true },
  { label: 'Tủ Bánh & Cà Phê', to: '/templates/cafe/menu' },
  { label: 'Đặt Bàn Salon', to: '/templates/cafe/booking' },
  { label: 'Thẻ Ưu Đãi', to: '/templates/cafe/promotions' },
  { label: 'Lưu Bút Thưởng Vị', to: '/templates/cafe/reviews' },
  { label: 'Phố Mạc Thị Bưởi', to: '/templates/cafe/contact' },
];

export const CafeLayout: React.FC<CafeLayoutProps> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useSharedAuth();
  const cart = useTemplateCart('cafe');

  const [coffretOpen, setCoffretOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navState = location.state as { fromGallery?: string } | null;
  const backToGalleryUrl =
    navState?.fromGallery && navState.fromGallery.startsWith('/') ? navState.fromGallery : '/';

  const coffretSlotsFilled = Math.min(6, cart.totalCount);

  useEffect(() => {
    setCoffretOpen(false);
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!coffretOpen && !mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCoffretOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [coffretOpen, mobileMenuOpen]);

  return (
    <div className={theme.cafeRoot}>
      {/* Editorial Top Gazette Ribbon */}
      <div className={theme.editorialTopGazette}>
        <span>
          <Coffee size={13} color="#f4dce2" style={{ verticalAlign: 'middle', marginRight: 6 }} />
          XƯỞNG RANG ARABICA ĐẶC SẢN &amp; TIỆM BÁNH BƠ PHÁP · RA LÒ MỖI 45 PHÚT · MÃ THƯỞNG BÁNH:{' '}
          <strong style={{ color: '#f4dce2' }}>CAFEPASTEL15</strong>
        </span>

        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <Link
            to={backToGalleryUrl}
            style={{ color: '#f4dce2', textDecoration: 'none', fontWeight: 700 }}
          >
            <ArrowLeft size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />
            Quay lại Gallery
          </Link>
          <LanguageSwitcher variant="dark" compact />
        </div>
      </div>

      {/* Centered Double-Rule Parisian Editorial Magazine Masthead */}
      <header className={theme.editorialMasthead}>
        <div className={theme.mastheadUpperRow}>
          <div className={theme.mastheadIssueMeta}>
            Édition No. 10 · 62 Mạc Thị Bưởi, Quận 1 · 07:00 – 22:00
          </div>

          <Link
            to="/templates/cafe"
            state={{ fromGallery: backToGalleryUrl }}
            className={theme.mastheadBrandCenter}
          >
            <span className={theme.mastheadTitle}>ATELIER</span>
            <span className={theme.mastheadSub}>Roastery &amp; Haute Pâtisserie</span>
          </Link>

          <div className={theme.mastheadActionsRight}>
            <Link
              to="/templates/cafe/account"
              className={`${theme.cafeBtn} ${theme.cafeBtnPastel}`}
              style={{ height: 36, padding: '0 12px', fontSize: 12 }}
              title="Thẻ khách quen Salon SSO"
            >
              <UserCheck size={13} />
              <span>{user ? user.fullName.split(' ').slice(-1)[0] : 'Khách Salon'}</span>
            </Link>

            <button
              type="button"
              className={`${theme.cafeBtn} ${theme.cafeBtnEspresso}`}
              style={{ height: 36, padding: '0 14px', fontSize: 12.5 }}
              onClick={() => setCoffretOpen(true)}
              aria-label="Mở Hộp Bánh & Khay Cà Phê"
            >
              <ShoppingBag size={13} />
              <span>Hộp Bánh ({cart.totalCount})</span>
            </button>

            <button
              type="button"
              className={`${theme.cafeBtn} ${theme.mobileCafeToggle}`}
              style={{ height: 36, padding: '0 10px' }}
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Mở mục lục di động Atelier"
            >
              <Menu size={16} />
            </button>
          </div>
        </div>

        <nav className={theme.mastheadIndexRow} aria-label="Mục lục Atelier Roastery & Pâtisserie">
          {EDITORIAL_NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              state={{ fromGallery: backToGalleryUrl }}
              className={({ isActive }) =>
                `${theme.editorialNavLink} ${isActive ? theme.editorialNavLinkActive : ''}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </header>

      {/* Mobile Editorial Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className={theme.drawerBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label="Mục lục di động Atelier"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div className={theme.coffretDrawer} onClick={(e) => e.stopPropagation()}>
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingBottom: 14,
                  borderBottom: '1px solid var(--cf-rule)',
                  marginBottom: 16,
                }}
              >
                <strong style={{ fontFamily: 'var(--cf-display)', fontSize: 21, letterSpacing: '0.08em' }}>
                  ATELIER ROASTERY
                </strong>
                <button
                  type="button"
                  className={theme.cafeBtn}
                  style={{ height: 34, padding: '0 10px' }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <X size={15} />
                </button>
              </div>

              <nav style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {[
                  ...EDITORIAL_NAV_ITEMS,
                  { label: 'Hộp Bánh Pastel & Thanh Toán', to: '/templates/cafe/cart' },
                  { label: 'Thẻ Khách Quen Salon SSO', to: '/templates/cafe/account' },
                ].map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={'end' in item ? item.end : false}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `${theme.editorialNavLink} ${isActive ? theme.editorialNavLinkActive : ''}`
                    }
                    style={{ fontSize: 15, padding: '10px 14px' }}
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>
            </div>

            <div style={{ borderTop: '1px solid var(--cf-rule)', paddingTop: 14 }}>
              <Link
                to={backToGalleryUrl}
                style={{ color: 'var(--cf-espresso)', fontWeight: 700, textDecoration: 'none' }}
              >
                ← Quay lại Restaurant Template Gallery
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Slide-Over Pastel Pastry Coffret & Coffee Tray Drawer */}
      {coffretOpen && (
        <div
          className={theme.drawerBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label="Hộp Bánh & Khay Cà Phê"
          onClick={() => setCoffretOpen(false)}
        >
          <div className={theme.coffretDrawer} onClick={(e) => e.stopPropagation()}>
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingBottom: 14,
                  borderBottom: '1px solid var(--cf-rule)',
                }}
              >
                <div>
                  <span
                    style={{
                      fontFamily: 'var(--cf-editorial)',
                      fontStyle: 'italic',
                      fontSize: 12.5,
                      color: 'var(--cf-pastel-berry)',
                    }}
                  >
                    Le Coffret Pastel &amp; Plateau Café
                  </span>
                  <h3 style={{ fontFamily: 'var(--cf-display)', fontSize: 22, margin: '2px 0 0' }}>
                    Hộp Bánh &amp; Khay Cà Phê ({cart.totalCount})
                  </h3>
                </div>
                <button
                  type="button"
                  className={theme.cafeBtn}
                  style={{ height: 34, padding: '0 10px' }}
                  onClick={() => setCoffretOpen(false)}
                >
                  <X size={15} />
                </button>
              </div>

              {/* 6-Slot Pastel Gift Box Progress */}
              <div className={theme.coffretProgressCard} style={{ marginTop: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12.5 }}>
                  <strong style={{ color: 'var(--cf-espresso)' }}>
                    <Gift size={13} style={{ verticalAlign: 'middle', marginRight: 5 }} />
                    Hộp Quà Coffret 6 Ngăn: {coffretSlotsFilled}/6
                  </strong>
                  <span style={{ color: 'var(--cf-pastel-berry)', fontWeight: 700 }}>
                    {cart.totalCount >= 6 ? 'Tặng ruy-băng lụa!' : `Còn ${6 - coffretSlotsFilled} ngăn`}
                  </span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 5, marginTop: 8 }}>
                  {Array.from({ length: 6 }).map((_, idx) => (
                    <span
                      key={idx}
                      style={{
                        height: 6,
                        borderRadius: 999,
                        background:
                          idx < coffretSlotsFilled
                            ? 'var(--cf-espresso)'
                            : 'rgba(60, 36, 21, 0.15)',
                      }}
                    />
                  ))}
                </div>
              </div>

              {cart.items.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '42px 12px' }}>
                  <p style={{ color: 'var(--cf-muted)', marginBottom: 16 }}>
                    Khay thưởng thức của bạn đang trống. Mời bạn chọn một tách cà phê thơm và chiếc
                    bánh mới ra lò!
                  </p>
                  <button
                    type="button"
                    className={`${theme.cafeBtn} ${theme.cafeBtnEspresso}`}
                    onClick={() => {
                      setCoffretOpen(false);
                      navigate('/templates/cafe/menu');
                    }}
                  >
                    Mở Tủ Bánh &amp; Quầy Bar
                  </button>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 16 }}>
                  {cart.items.map((item) => (
                    <div
                      key={item.lineKey}
                      style={{
                        background: 'var(--cf-surface)',
                        border: '1px solid var(--cf-rule)',
                        borderRadius: 14,
                        padding: 12,
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: 10,
                      }}
                    >
                      <div>
                        <strong style={{ fontFamily: 'var(--cf-display)', fontSize: 15, display: 'block', lineHeight: 1.35 }}>
                          {item.name}
                        </strong>
                        <span style={{ fontSize: 12, color: 'var(--cf-muted)' }}>
                          {item.selectedOptionsLabel}
                        </span>
                      </div>
                      <div style={{ textAlign: 'right', minWidth: 88 }}>
                        <strong style={{ color: 'var(--cf-espresso)', display: 'block' }}>
                          {formatEur((item.basePrice + item.optionsExtra) * item.quantity)}
                        </strong>
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 4, marginTop: 6 }}>
                          <button
                            type="button"
                            className={theme.cafeBtn}
                            style={{ height: 26, padding: '0 8px' }}
                            onClick={() => cart.changeQty(item.lineKey, -1)}
                          >
                            −
                          </button>
                          <span style={{ fontSize: 13, fontWeight: 700 }}>{item.quantity}</span>
                          <button
                            type="button"
                            className={theme.cafeBtn}
                            style={{ height: 26, padding: '0 8px' }}
                            onClick={() => cart.changeQty(item.lineKey, 1)}
                          >
                            +
                          </button>
                          <button
                            type="button"
                            className={theme.cafeBtn}
                            style={{ height: 26, padding: '0 7px', color: '#9e475b' }}
                            onClick={() => cart.removeItem(item.lineKey)}
                            aria-label="Xóa món khỏi hộp bánh"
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
              <div style={{ borderTop: '1px solid var(--cf-rule)', paddingTop: 14 }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: 12,
                    fontSize: 17,
                    fontWeight: 700,
                  }}
                >
                  <span>Tạm tính khay bánh:</span>
                  <span style={{ fontFamily: 'var(--cf-display)', color: 'var(--cf-espresso)' }}>
                    {formatEur(cart.subtotal)}
                  </span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  <button
                    type="button"
                    className={theme.cafeBtn}
                    onClick={() => {
                      setCoffretOpen(false);
                      navigate('/templates/cafe/cart');
                    }}
                  >
                    Xem Hộp Bánh
                  </button>
                  <button
                    type="button"
                    className={`${theme.cafeBtn} ${theme.cafeBtnEspresso}`}
                    onClick={() => {
                      setCoffretOpen(false);
                      navigate('/templates/cafe/checkout');
                    }}
                  >
                    Đặt Ngay
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Main Editorial Salon Content */}
      <main className={theme.mainSalon}>{children}</main>

      {/* Espresso & Chantilly Cream Footer */}
      <footer className={theme.roasteryFooter}>
        <div className={theme.container}>
          <div className={theme.footerCols}>
            <div>
              <span style={{ fontFamily: 'var(--cf-editorial)', fontStyle: 'italic', color: '#f4dce2', fontSize: 14 }}>
                Édition Paris – Saigon · Xưởng Rang &amp; Bánh Nướng Thủ Công
              </span>
              <h3 style={{ fontFamily: 'var(--cf-display)', fontSize: 24, margin: '8px 0 10px', color: '#faf5ee' }}>
                ATELIER ROASTERY &amp; PÂTISSERIE
              </h3>
              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.75, color: '#dbcab8' }}>
                Nơi từng hạt Arabica Single-Origin được rang nhỏ giọt mỗi tuần và những mẻ bánh
                Croissant bơ Pháp Isigny, Macaron hồng phấn ra lò thơm ngát suốt từ bình minh tới tối
                muộn.
              </p>
            </div>

            <div>
              <strong style={{ fontFamily: 'var(--cf-display)', fontSize: 18, color: '#faf5ee', display: 'block', marginBottom: 10 }}>
                Salon Mạc Thị Bưởi &amp; Giờ Ra Lò
              </strong>
              <div style={{ fontSize: 13.5, lineHeight: 1.85, color: '#dbcab8' }}>
                <div>62 Mạc Thị Bưởi, Quận 1, TP. Hồ Chí Minh</div>
                <div>Mở cửa hàng ngày: 07:00 – 22:00</div>
                <div>Điện thoại Salon &amp; Đặt hộp quà: 028 3823 6262</div>
                <div>Mã ưu đãi thưởng bánh: CAFEPASTEL15 (−15%)</div>
              </div>
            </div>

            <div>
              <strong style={{ fontFamily: 'var(--cf-display)', fontSize: 18, color: '#faf5ee', display: 'block', marginBottom: 10 }}>
                Mục Lục Thưởng Thức
              </strong>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 7, fontSize: 13.5 }}>
                <Link to="/templates/cafe/menu" style={{ color: '#f4dce2', textDecoration: 'none' }}>
                  → Tủ Kính Pâtisserie Pastel &amp; Quầy Pour-Over
                </Link>
                <Link to="/templates/cafe/booking" style={{ color: '#f4dce2', textDecoration: 'none' }}>
                  → Đặt Bàn Trà Chiều &amp; Bàn Cửa Sổ Kính Vòm
                </Link>
                <Link to="/templates/cafe/promotions" style={{ color: '#f4dce2', textDecoration: 'none' }}>
                  → Thẻ Ưu Đãi Thưởng Cà Phê &amp; Khách Quen SSO
                </Link>
                <Link to={backToGalleryUrl} style={{ color: '#f8e5d7', textDecoration: 'none', fontWeight: 700 }}>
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
