import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Menu, ShoppingBag, Sparkles, UserCheck, Wine, X } from 'lucide-react';
import { useSharedAuth } from '../../../shared/auth';
import { LanguageSwitcher } from '../../../shared/components';
import { useTemplateCart } from '../../../shared/hooks';
import { formatEur } from '../../../shared/utils/currency';
import theme from '../design/LuxuryTheme.module.css';

interface LuxuryLayoutProps {
  children: React.ReactNode;
}

const CURTAIN_ITEMS = [
  { roman: 'I', label: 'Khán Phòng Đêm Khai Tiệc', to: '/templates/luxury' },
  { roman: 'II', label: 'Thực Đơn Tinh Tuyển & Hầm Vang', to: '/templates/luxury/menu' },
  { roman: 'III', label: 'Đặt Bàn Quản Gia (Concierge)', to: '/templates/luxury/booking' },
  { roman: 'IV', label: 'Đặc Quyền & Mã Ưu Đãi Hầm Vang', to: '/templates/luxury/promotions' },
  { roman: 'V', label: 'Lưu Bút Thực Khách Thượng Lưu', to: '/templates/luxury/reviews' },
  { roman: 'VI', label: 'Tòa Tháp Di Sản & Liên Hệ Riêng', to: '/templates/luxury/contact' },
  { roman: 'VII', label: 'Phiếu Thực Đơn & Đặt Tiệc Tại Gia', to: '/templates/luxury/cart' },
  { roman: 'VIII', label: 'Hồ Sơ Thành Viên SSO', to: '/templates/luxury/account' },
];

export const LuxuryLayout: React.FC<LuxuryLayoutProps> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useSharedAuth();
  const cart = useTemplateCart('luxury');

  const [curtainOpen, setCurtainOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const navState = location.state as { fromGallery?: string } | null;
  const backToGalleryUrl =
    navState?.fromGallery && navState.fromGallery.startsWith('/')
      ? navState.fromGallery
      : '/';

  useEffect(() => {
    setCurtainOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!curtainOpen && !drawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCurtainOpen(false);
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [curtainOpen, drawerOpen]);

  const inlineNavClass = ({ isActive }: { isActive: boolean }) =>
    `${theme.inlineNavLink} ${isActive ? theme.inlineNavLinkActive : ''}`;

  return (
    <div className={theme.luxuryRoot}>
      {/* Top Concierge Ribbon */}
      <div className={theme.atelierTopRibbon}>
        <span>
          <Sparkles size={12} style={{ verticalAlign: 'middle', marginRight: 6, color: '#d4af37' }} />
          MICHELIN THREE-STAR ATELIER · DRESS CODE: SMART ELEGANT · MÃ ƯU ĐÃI ĐÊM TIỆC:{' '}
          <strong style={{ color: '#f5e2b3' }}>NOCTURNE10</strong>
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <Link
            to={backToGalleryUrl}
            style={{ color: '#f5e2b3', textDecoration: 'none', fontWeight: 600 }}
          >
            <ArrowLeft size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />
            Quay lại Gallery
          </Link>
          <LanguageSwitcher variant="dark" compact />
        </div>
      </div>

      {/* Symmetric Brass & Obsidian Atelier Header */}
      <header className={theme.topHeader}>
        <div className={theme.headerGrid}>
          <div className={theme.leftActions}>
            <button
              type="button"
              className={theme.curtainTrigger}
              aria-expanded={curtainOpen}
              onClick={() => setCurtainOpen(true)}
            >
              <Menu size={15} />
              <span>Rèm Thực Đơn</span>
            </button>

            <nav className={theme.inlineDesktopNav} aria-label="Điều hướng nhanh L'Éclipse">
              <NavLink to="/templates/luxury/menu" className={inlineNavClass}>
                Thực Đơn
              </NavLink>
              <NavLink to="/templates/luxury/promotions" className={inlineNavClass}>
                Đặc Quyền
              </NavLink>
              <NavLink to="/templates/luxury/reviews" className={inlineNavClass}>
                Lưu Bút
              </NavLink>
            </nav>
          </div>

          <Link to="/templates/luxury" className={theme.monogramBrand}>
            <span className={theme.monogramTitle}>L&apos;ÉCLIPSE NOCTURNE</span>
            <span className={theme.monogramSub}>Haute Gastronomie &amp; Grand Cru</span>
          </Link>

          <div className={theme.rightActions}>
            <NavLink to="/templates/luxury/account" className={inlineNavClass} title="Tài khoản SSO">
              <UserCheck size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} />
              <span>{user ? user.fullName.split(' ').slice(-1)[0] : 'Hội Viên'}</span>
            </NavLink>

            <button
              type="button"
              className={theme.goldBtn}
              onClick={() => setDrawerOpen(true)}
              aria-label="Mở khay món đã chọn"
            >
              <ShoppingBag size={14} />
              <span>Bàn Tiệc ({cart.totalCount})</span>
            </button>

            <Link
              to="/templates/luxury/booking"
              className={`${theme.goldBtn} ${theme.goldBtnSolid}`}
              style={{ display: 'inline-flex' }}
            >
              Đặt Bàn
            </Link>
          </div>
        </div>
      </header>

      {/* Full-Screen Velvet Curtain Navigation */}
      {curtainOpen && (
        <div className={theme.velvetCurtain} role="dialog" aria-modal="true" aria-label="Rèm điều hướng toàn màn hình">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className={theme.eyebrow} style={{ margin: 0 }}>
              L&apos;ÉCLIPSE NOCTURNE · CHƯƠNG HỒI ĐIỀU HƯỚNG
            </span>
            <button
              type="button"
              className={theme.curtainTrigger}
              onClick={() => setCurtainOpen(false)}
            >
              <X size={15} /> Đóng Rèm
            </button>
          </div>

          <nav className={theme.curtainMenuGrid}>
            {CURTAIN_ITEMS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                state={{ fromGallery: backToGalleryUrl }}
                className={theme.curtainLink}
                onClick={() => setCurtainOpen(false)}
              >
                <span className={theme.curtainRoman}>{item.roman}.</span>
                <span className={theme.curtainLabel}>{item.label}</span>
              </Link>
            ))}
          </nav>

          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, fontSize: 12.5, color: 'var(--lux-muted)' }}>
            <span>Tầng Thượng Tòa Tháp Di Sản, Quận 1, TP. Hồ Chí Minh</span>
            <span>Private Concierge: (+84) 028 3999 8888 · Thứ Ba – Chủ Nhật (18:00 – 23:30)</span>
          </div>
        </div>
      )}

      {/* Main Route View */}
      <main>{children}</main>

      {/* Slide-Over Noir Tasting Cart Drawer */}
      {drawerOpen && (
        <div className={theme.drawerBackdrop} onClick={() => setDrawerOpen(false)}>
          <aside
            className={theme.cartDrawer}
            role="dialog"
            aria-modal="true"
            aria-label="Khay thực đơn nếm thử đã chọn"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
                <span className={theme.eyebrow} style={{ margin: 0 }}>
                  <Wine size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                  TASTING SELECTION ({cart.totalCount})
                </span>
                <button
                  type="button"
                  className={theme.curtainTrigger}
                  style={{ height: 34, padding: '0 12px' }}
                  onClick={() => setDrawerOpen(false)}
                >
                  <X size={14} /> Đóng
                </button>
              </div>

              {cart.items.length === 0 ? (
                <div style={{ padding: '32px 0', color: 'var(--lux-muted)', lineHeight: 1.7 }}>
                  Quý khách chưa chọn trước món ăn hoặc gói Wine Pairing nào cho bàn tiệc tối.
                  <div style={{ marginTop: 18 }}>
                    <Link
                      to="/templates/luxury/menu"
                      className={theme.goldBtn}
                      onClick={() => setDrawerOpen(false)}
                    >
                      Khám Phá Thực Đơn Degustation
                    </Link>
                  </div>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {cart.items.map((item) => (
                    <div
                      key={item.lineKey}
                      style={{
                        paddingBottom: 14,
                        borderBottom: '1px solid rgba(212, 175, 55, 0.18)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: 12,
                      }}
                    >
                      <div>
                        <strong style={{ fontFamily: 'var(--lux-serif)', fontSize: 19, display: 'block' }}>
                          {item.name}
                        </strong>
                        <span style={{ fontSize: 12, color: 'var(--lux-gold-soft)' }}>
                          {item.selectedOptionsLabel}
                        </span>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ color: 'var(--lux-gold-bright)', fontWeight: 600 }}>
                          {formatEur((item.basePrice + item.optionsExtra) * item.quantity)}
                        </div>
                        <div style={{ display: 'inline-flex', gap: 6, marginTop: 6 }}>
                          <button
                            type="button"
                            className={theme.curtainTrigger}
                            style={{ height: 26, padding: '0 9px' }}
                            onClick={() => cart.changeQty(item.lineKey, -1)}
                          >
                            −
                          </button>
                          <span style={{ lineHeight: '26px', fontSize: 13 }}>{item.quantity}</span>
                          <button
                            type="button"
                            className={theme.curtainTrigger}
                            style={{ height: 26, padding: '0 9px' }}
                            onClick={() => cart.changeQty(item.lineKey, 1)}
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.items.length > 0 && (
              <div style={{ paddingTop: 18, borderTop: '1px solid var(--lux-gold)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
                  <span style={{ color: 'var(--lux-muted)' }}>Tạm tính bàn tiệc:</span>
                  <strong className={theme.priceGold}>{formatEur(cart.subtotal)}</strong>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  <button
                    type="button"
                    className={theme.goldBtn}
                    onClick={() => {
                      setDrawerOpen(false);
                      navigate('/templates/luxury/booking', {
                        state: { fromGallery: backToGalleryUrl },
                      });
                    }}
                  >
                    Đặt Bàn Kèm Món
                  </button>
                  <button
                    type="button"
                    className={`${theme.goldBtn} ${theme.goldBtnSolid}`}
                    onClick={() => {
                      setDrawerOpen(false);
                      navigate('/templates/luxury/cart', {
                        state: { fromGallery: backToGalleryUrl },
                      });
                    }}
                  >
                    Thanh Toán →
                  </button>
                </div>
              </div>
            )}
          </aside>
        </div>
      )}

      {/* Bespoke Engraved Noir & Gold Footer */}
      <footer className={theme.luxuryFooter}>
        <div className={theme.monogramTitle} style={{ marginBottom: 10 }}>
          L&apos;ÉCLIPSE NOCTURNE
        </div>
        <p style={{ color: 'var(--lux-muted)', fontSize: 13.5, maxWidth: 560, margin: '0 auto 18px', lineHeight: 1.7 }}>
          Tầng Thượng Tòa Tháp Di Sản, Quận 1, TP. Hồ Chí Minh · Phục vụ tối Thứ Ba – Chủ Nhật (18:00 – 23:30)
          <br />
          Đường dây Quản gia Riêng: (+84) 028 3999 8888 · concierge@leclipse-nocturne.vn
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 22, flexWrap: 'wrap', fontSize: 12, letterSpacing: '0.14em', textTransform: 'uppercase' }}>
          <Link to="/templates/luxury/menu" style={{ color: 'var(--lux-gold-soft)', textDecoration: 'none' }}>
            Thực Đơn
          </Link>
          <Link to="/templates/luxury/booking" style={{ color: 'var(--lux-gold-soft)', textDecoration: 'none' }}>
            Đặt Bàn
          </Link>
          <Link to="/templates/luxury/promotions" style={{ color: 'var(--lux-gold-soft)', textDecoration: 'none' }}>
            Ưu Đãi Hầm Vang
          </Link>
          <Link to={backToGalleryUrl} style={{ color: 'var(--lux-gold-bright)', textDecoration: 'none' }}>
            ← Quay lại Gallery
          </Link>
        </div>
      </footer>
    </div>
  );
};
