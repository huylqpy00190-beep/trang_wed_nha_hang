import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Leaf, Menu, ShoppingBasket, Trash2, UserCheck, X } from 'lucide-react';
import { useSharedAuth } from '../../../shared/auth';
import { LanguageSwitcher } from '../../../shared/components';
import { useTemplateCart } from '../../../shared/hooks';
import { formatEur } from '../../../shared/utils/currency';
import theme from '../design/VietnameseTheme.module.css';

interface VietnameseLayoutProps {
  children: React.ReactNode;
}

const VERANDA_NAV_ITEMS = [
  { label: 'Hiên Tre', to: '/templates/vietnamese', end: true },
  { label: 'Mâm Cơm Việt', to: '/templates/vietnamese/menu' },
  { label: 'Đặt Bàn Nhà Gỗ', to: '/templates/vietnamese/booking' },
  { label: 'Lộc Quê Hương', to: '/templates/vietnamese/promotions' },
  { label: 'Tình Thân', to: '/templates/vietnamese/reviews' },
  { label: 'Địa Chỉ Quán', to: '/templates/vietnamese/contact' },
];

export const VietnameseLayout: React.FC<VietnameseLayoutProps> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useSharedAuth();
  const cart = useTemplateCart('vietnamese');

  const [metOpen, setMetOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navState = location.state as { fromGallery?: string } | null;
  const backToGalleryUrl =
    navState?.fromGallery && navState.fromGallery.startsWith('/')
      ? navState.fromGallery
      : '/';

  useEffect(() => {
    setMetOpen(false);
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!metOpen && !mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMetOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [metOpen, mobileMenuOpen]);

  return (
    <div className={theme.vietnameseRoot}>
      {/* Rosewood Eave Top Ribbon */}
      <div className={theme.woodEaveRibbon}>
        <span>
          <Leaf size={13} color="#a3c97f" style={{ verticalAlign: 'middle', marginRight: 6 }} />
          NẾP NHÀ TRE GỖ BA MIỀN · BẾP CỦI &amp; TỘ ĐẤT NÓNG HỔI · MÃ LỘC CƠM NHÀ:{' '}
          <strong style={{ color: '#f9d99a' }}>COMNHA15</strong>
        </span>

        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <Link
            to={backToGalleryUrl}
            style={{ color: '#f9d99a', textDecoration: 'none', fontWeight: 700 }}
          >
            <ArrowLeft size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />
            Quay lại Gallery
          </Link>
          <LanguageSwitcher variant="dark" compact />
        </div>
      </div>

      {/* Bamboo-Joint Veranda Sticky Header */}
      <header className={theme.bambooVerandaHeader}>
        <div className={theme.verandaHeaderInner}>
          <Link
            to="/templates/vietnamese"
            state={{ fromGallery: backToGalleryUrl }}
            className={theme.woodPlaqueBrand}
          >
            <span className={theme.bambooSealIcon} aria-hidden="true">
              MỘC
            </span>
            <span>
              <span className={theme.brandMainName}>MỘC TRE QUÁN</span>
              <span className={theme.brandSubTag}>Cơm Nhà Niêu Đất &amp; Mỹ Vị Ba Miền</span>
            </span>
          </Link>

          <nav className={theme.bambooJointNav} aria-label="Điều hướng Mộc Tre Quán">
            {VERANDA_NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                state={{ fromGallery: backToGalleryUrl }}
                className={({ isActive }) =>
                  `${theme.verandaNavLink} ${isActive ? theme.verandaNavLinkActive : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className={theme.verandaActions}>
            <Link
              to="/templates/vietnamese/account"
              className={theme.timberBtn}
              style={{ height: 38, padding: '0 12px', fontSize: 12.5 }}
              title="Tài khoản SSO"
            >
              <UserCheck size={14} color="#9a4424" />
              <span>{user ? user.fullName.split(' ').slice(-1)[0] : 'Khách Quý'}</span>
            </Link>

            <button
              type="button"
              className={`${theme.timberBtn} ${theme.timberBtnClay}`}
              style={{ height: 38, padding: '0 14px', fontSize: 13 }}
              onClick={() => setMetOpen(true)}
              aria-label="Mở Mẹt Tre Đã Chọn"
            >
              <ShoppingBasket size={14} />
              <span>Mẹt Tre ({cart.totalCount})</span>
            </button>

            <button
              type="button"
              className={`${theme.timberBtn} ${theme.mobileBambooBtn}`}
              style={{ height: 38, padding: '0 10px' }}
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Mở menu di động Mộc Tre Quán"
            >
              <Menu size={16} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Rattan Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className={theme.drawerBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label="Menu di động Mộc Tre Quán"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div className={theme.metTreDrawer} onClick={(e) => e.stopPropagation()}>
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingBottom: 14,
                  borderBottom: '1px solid var(--vn-border-wood)',
                  marginBottom: 16,
                }}
              >
                <strong style={{ fontFamily: 'var(--vn-serif)', fontSize: 20 }}>
                  MỘC TRE QUÁN
                </strong>
                <button
                  type="button"
                  className={theme.timberBtn}
                  style={{ height: 34, padding: '0 10px' }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <X size={15} />
                </button>
              </div>

              <nav style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {[
                  ...VERANDA_NAV_ITEMS,
                  { label: 'Mẹt Tre Đặt Món & Thanh Toán', to: '/templates/vietnamese/cart' },
                  { label: 'Thẻ Khách Quý SSO', to: '/templates/vietnamese/account' },
                ].map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={'end' in item ? item.end : false}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `${theme.verandaNavLink} ${isActive ? theme.verandaNavLinkActive : ''}`
                    }
                    style={{ fontSize: 15.5, padding: '9px 14px' }}
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>
            </div>

            <div style={{ borderTop: '1px solid var(--vn-border-wood)', paddingTop: 14 }}>
              <Link
                to={backToGalleryUrl}
                style={{ color: 'var(--vn-claypot)', fontWeight: 700, textDecoration: 'none' }}
              >
                ← Quay lại Restaurant Template Gallery
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className={theme.mainVeranda}>{children}</main>

      {/* Warm Rosewood & Bamboo Footer */}
      <footer className={theme.rosewoodFooter}>
        <div className={theme.container}>
          <div className={theme.footerCols}>
            <div>
              <span style={{ fontFamily: 'var(--vn-accent)', fontStyle: 'italic', color: '#e9c785' }}>
                Hồn Quê Trong Từng Nếp Tre &amp; Tộ Đất
              </span>
              <h3 style={{ fontFamily: 'var(--vn-serif)', fontSize: 24, margin: '6px 0 10px', color: '#fff8ec' }}>
                MỘC TRE QUÁN — ẨM THỰC VIỆT TRUYỀN THỐNG
              </h3>
              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.72, color: '#dccab0' }}>
                Nơi lưu giữ hơi ấm mâm cơm gia đình Việt dưới hiên nhà gỗ xoan và khóm trúc xanh:
                cá bống sông kho tộ đất, bún chả kẹp tre tươi và ấm trà sen Tây Hồ thơm ngát.
              </p>
            </div>

            <div>
              <strong style={{ fontFamily: 'var(--vn-serif)', fontSize: 17, color: '#fff8ec', display: 'block', marginBottom: 10 }}>
                Giờ Đỏ Bếp Củi &amp; Địa Chỉ
              </strong>
              <div style={{ fontSize: 13.5, lineHeight: 1.8, color: '#dccab0' }}>
                <div>112 Pasteur, Quận 1, TP. Hồ Chí Minh</div>
                <div>Bữa trưa &amp; Cơm tối: 10:30 – 22:30 (Mở cả tuần)</div>
                <div>Điện thoại đặt mâm: 028 3822 1930</div>
                <div>Lộc ưu đãi cơm nhà: COMNHA15 (−15%)</div>
              </div>
            </div>

            <div>
              <strong style={{ fontFamily: 'var(--vn-serif)', fontSize: 17, color: '#fff8ec', display: 'block', marginBottom: 10 }}>
                Lối Dạo Hiên Tre
              </strong>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13.5 }}>
                <Link to="/templates/vietnamese/menu" style={{ color: '#f9d99a', textDecoration: 'none', fontWeight: 700 }}>
                  → Thực Đơn Mâm Cơm Ba Miền &amp; Niêu Đất
                </Link>
                <Link to="/templates/vietnamese/booking" style={{ color: '#f1e5cf', textDecoration: 'none' }}>
                  → Đặt Bàn Hiên Tre &amp; Phòng Thủy Tạ Hồ Sen
                </Link>
                <Link to="/templates/vietnamese/promotions" style={{ color: '#f1e5cf', textDecoration: 'none' }}>
                  → Thẻ Lộc Quê Hương COMNHA15 &amp; TRASENVIP
                </Link>
                <Link to={backToGalleryUrl} style={{ color: '#e9c785', textDecoration: 'none', fontWeight: 700 }}>
                  ← Quay lại Restaurant Template Gallery
                </Link>
              </div>
            </div>
          </div>

          <div
            style={{
              marginTop: 34,
              paddingTop: 16,
              borderTop: '1px solid rgba(241, 229, 207, 0.18)',
              display: 'flex',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 10,
              fontSize: 12.5,
              color: '#c7b193',
            }}
          >
            <span>© 2026 MỘC TRE QUÁN · Template 07: Vietnamese Traditional</span>
            <span>Shared Data &amp; SSO Architecture · Ấm Áp Sum Vầy</span>
          </div>
        </div>
      </footer>

      {/* Slide-Over Woven Rattan Tray Drawer (Mẹt Tre Đan) */}
      {metOpen && (
        <div
          className={theme.drawerBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label="Mẹt Tre món đã chọn"
          onClick={() => setMetOpen(false)}
        >
          <div className={theme.metTreDrawer} onClick={(e) => e.stopPropagation()}>
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingBottom: 14,
                  borderBottom: '1px dashed var(--vn-border-wood)',
                }}
              >
                <div>
                  <span style={{ fontFamily: 'var(--vn-accent)', fontStyle: 'italic', fontSize: 13, color: 'var(--vn-claypot)' }}>
                    Mâm Cơm Quê Nhà
                  </span>
                  <h3 style={{ fontFamily: 'var(--vn-serif)', fontSize: 22, margin: 0 }}>
                    Mẹt Tre Đã Chọn ({cart.totalCount})
                  </h3>
                </div>
                <button
                  type="button"
                  className={theme.timberBtn}
                  style={{ height: 34, padding: '0 10px' }}
                  onClick={() => setMetOpen(false)}
                >
                  <X size={15} />
                </button>
              </div>

              {cart.items.length === 0 ? (
                <div style={{ padding: '38px 0', textAlign: 'center', color: 'var(--vn-wood-muted)' }}>
                  <p style={{ marginBottom: 16 }}>
                    Mẹt tre lót lá chuối hiện đang trống. Mời quý khách chọn món ngon ba miền!
                  </p>
                  <button
                    type="button"
                    className={`${theme.timberBtn} ${theme.timberBtnClay}`}
                    onClick={() => {
                      setMetOpen(false);
                      navigate('/templates/vietnamese/menu');
                    }}
                  >
                    Xem Thực Đơn Cơm Nhà
                  </button>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', marginTop: 12 }}>
                  {cart.items.map((item) => (
                    <div
                      key={item.lineKey}
                      style={{
                        padding: '12px 0',
                        borderBottom: '1px dashed var(--vn-border)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: 10,
                      }}
                    >
                      <div>
                        <strong style={{ fontFamily: 'var(--vn-serif)', fontSize: 16, display: 'block' }}>
                          {item.name}
                        </strong>
                        <span style={{ fontSize: 12.5, color: 'var(--vn-wood-muted)' }}>
                          {item.selectedOptionsLabel}
                        </span>
                      </div>
                      <div style={{ textAlign: 'right', flexShrink: 0 }}>
                        <strong style={{ color: 'var(--vn-claypot)', fontSize: 16, display: 'block' }}>
                          {formatEur((item.basePrice + item.optionsExtra) * item.quantity)}
                        </strong>
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 6 }}>
                          <button
                            type="button"
                            className={theme.timberBtn}
                            style={{ height: 26, padding: '0 8px' }}
                            onClick={() => cart.changeQty(item.lineKey, -1)}
                          >
                            −
                          </button>
                          <span style={{ fontSize: 13.5, fontWeight: 700 }}>{item.quantity}</span>
                          <button
                            type="button"
                            className={theme.timberBtn}
                            style={{ height: 26, padding: '0 8px' }}
                            onClick={() => cart.changeQty(item.lineKey, 1)}
                          >
                            +
                          </button>
                          <button
                            type="button"
                            className={theme.timberBtn}
                            style={{ height: 26, padding: '0 7px', color: '#9a4424' }}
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
              <div style={{ borderTop: '1px dashed var(--vn-border-wood)', paddingTop: 14 }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: 14,
                    fontFamily: 'var(--vn-serif)',
                    fontSize: 19,
                  }}
                >
                  <span>Tạm tính Mẹt Tre:</span>
                  <strong style={{ color: 'var(--vn-claypot)' }}>{formatEur(cart.subtotal)}</strong>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  <button
                    type="button"
                    className={theme.timberBtn}
                    onClick={() => {
                      setMetOpen(false);
                      navigate('/templates/vietnamese/cart');
                    }}
                  >
                    Chi Tiết Mẹt
                  </button>
                  <button
                    type="button"
                    className={`${theme.timberBtn} ${theme.timberBtnClay}`}
                    onClick={() => {
                      setMetOpen(false);
                      navigate('/templates/vietnamese/checkout');
                    }}
                  >
                    Đặt Mâm Cơm →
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
