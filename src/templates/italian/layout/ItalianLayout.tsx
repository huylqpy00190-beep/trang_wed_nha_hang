import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Flame, Menu, ShoppingBasket, Trash2, UserCheck, Wine, X } from 'lucide-react';
import { useSharedAuth } from '../../../shared/auth';
import { LanguageSwitcher } from '../../../shared/components';
import { useTemplateCart } from '../../../shared/hooks';
import { formatEur } from '../../../shared/utils/currency';
import theme from '../design/ItalianTheme.module.css';

interface ItalianLayoutProps {
  children: React.ReactNode;
}

const TUSCAN_NAV_LINKS = [
  { label: 'Điền Trang', to: '/templates/italian', end: true },
  { label: 'Thực Đơn Lò Củi', to: '/templates/italian/menu' },
  { label: 'Đặt Bàn Sân Vườn', to: '/templates/italian/booking' },
  { label: 'Quà Hầm Vang', to: '/templates/italian/promotions' },
  { label: 'Lưu Bút Gia Đình', to: '/templates/italian/reviews' },
  { label: 'Bản Đồ Điền Trang', to: '/templates/italian/contact' },
  { label: 'Giỏ Mây Toscana', to: '/templates/italian/cart' },
  { label: 'Hội Viên SSO', to: '/templates/italian/account' },
];

export const ItalianLayout: React.FC<ItalianLayoutProps> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useSharedAuth();
  const cart = useTemplateCart('italian');

  const [basketOpen, setBasketOpen] = useState(false);
  const [shutterOpen, setShutterOpen] = useState(false);

  const navState = location.state as { fromGallery?: string } | null;
  const backToGalleryUrl =
    navState?.fromGallery && navState.fromGallery.startsWith('/')
      ? navState.fromGallery
      : '/';

  useEffect(() => {
    setBasketOpen(false);
    setShutterOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!basketOpen && !shutterOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setBasketOpen(false);
        setShutterOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [basketOpen, shutterOpen]);

  const wingNavClass = ({ isActive }: { isActive: boolean }) =>
    `${theme.wingLink} ${isActive ? theme.wingLinkActive : ''}`;

  return (
    <div className={theme.italianRoot}>
      {/* Top Wood-Fired Oven & Aperitivo Ribbon */}
      <div className={theme.fornoRibbon}>
        <span>
          <Flame
            size={13}
            color="#f59e0b"
            style={{ verticalAlign: 'middle', marginRight: 6 }}
          />
          FORNO A LEGNA ĐANG ĐỎ LỬA 450°C · MÃ TIỆC APERITIVO GIA ĐÌNH:{' '}
          <strong style={{ color: '#fcd34d' }}>TOSCANA15</strong>
        </span>

        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <Link
            to={backToGalleryUrl}
            style={{ color: '#fde68a', textDecoration: 'none', fontWeight: 600 }}
          >
            <ArrowLeft size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />
            Quay lại Gallery
          </Link>
          <LanguageSwitcher variant="dark" compact />
        </div>
      </div>

      {/* Symmetric Tuscan Family Crest Split-Arch Header */}
      <header className={theme.crestSplitHeader}>
        <div className={theme.crestHeaderInner}>
          {/* Mobile Left Wooden Shutter Trigger */}
          <button
            type="button"
            className={`${theme.terracottaBtn} ${theme.mobileShutterTrigger}`}
            onClick={() => setShutterOpen(true)}
            aria-label="Mở cửa chớp điều hướng Villa Toscana"
          >
            <Menu size={16} />
          </button>

          {/* Desktop Left Wing */}
          <nav className={theme.wingNavLeft} aria-label="Điều hướng cánh trái Villa Toscana">
            <NavLink to="/templates/italian" end className={wingNavClass}>
              Điền Trang
            </NavLink>
            <NavLink to="/templates/italian/menu" className={wingNavClass}>
              Thực Đơn Lò Củi
            </NavLink>
            <NavLink to="/templates/italian/promotions" className={wingNavClass}>
              Quà Hầm Vang
            </NavLink>
            <NavLink to="/templates/italian/reviews" className={wingNavClass}>
              Lưu Bút
            </NavLink>
          </nav>

          {/* Center Tuscan Family Crest Medallion */}
          <Link
            to="/templates/italian"
            state={{ fromGallery: backToGalleryUrl }}
            className={theme.familyCrestMedallion}
          >
            <span className={theme.crestYearTag}>Famiglia Bellini · Dal 1986</span>
            <span className={theme.crestBrandTitle}>VILLA TOSCANA</span>
            <span className={theme.crestSubtitle}>Osteria &amp; Forno a Legna</span>
          </Link>

          {/* Right Wing */}
          <div className={theme.wingNavRight}>
            <NavLink to="/templates/italian/contact" className={wingNavClass}>
              Liên Hệ
            </NavLink>

            <NavLink to="/templates/italian/account" className={wingNavClass} title="Tài khoản SSO">
              <UserCheck size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} />
              <span>{user ? user.fullName.split(' ').slice(-1)[0] : 'Hội Viên'}</span>
            </NavLink>

            <button
              type="button"
              className={theme.terracottaBtn}
              onClick={() => setBasketOpen(true)}
              aria-label="Mở Giỏ Mây Toscana"
            >
              <ShoppingBasket size={15} color="#b6462a" />
              <span>Giỏ Mây ({cart.totalCount})</span>
            </button>

            <Link
              to="/templates/italian/booking"
              className={`${theme.terracottaBtn} ${theme.terracottaBtnSolid}`}
            >
              Đặt Bàn Vườn Nho
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Left Wooden Shutter Navigation Drawer (Persiana Toscana) */}
      {shutterOpen && (
        <div
          className={theme.backdropLeft}
          role="dialog"
          aria-modal="true"
          aria-label="Cửa chớp điều hướng di động Villa Toscana"
          onClick={() => setShutterOpen(false)}
        >
          <div className={theme.shutterNavDrawer} onClick={(e) => e.stopPropagation()}>
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingBottom: 14,
                  borderBottom: '1px solid var(--it-border)',
                  marginBottom: 16,
                }}
              >
                <strong style={{ fontFamily: 'var(--it-serif)', fontSize: 19 }}>
                  VILLA TOSCANA
                </strong>
                <button
                  type="button"
                  className={theme.terracottaBtn}
                  style={{ height: 34, padding: '0 10px' }}
                  onClick={() => setShutterOpen(false)}
                >
                  <X size={15} />
                </button>
              </div>

              <nav style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {TUSCAN_NAV_LINKS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    onClick={() => setShutterOpen(false)}
                    className={({ isActive }) =>
                      `${theme.wingLink} ${isActive ? theme.wingLinkActive : ''}`
                    }
                    style={{ fontSize: 16, padding: '8px 4px' }}
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>
            </div>

            <div style={{ paddingTop: 16, borderTop: '1px solid var(--it-border)', fontSize: 13 }}>
              <Link
                to={backToGalleryUrl}
                style={{ color: 'var(--it-terracotta)', fontWeight: 600, textDecoration: 'none' }}
              >
                ← Quay lại Restaurant Template Gallery
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Main Tuscan Page Canvas */}
      <main className={theme.mainCanvas}>{children}</main>

      {/* Warm Roasted Espresso Brown Tuscan Footer */}
      <footer className={theme.espressoFooter}>
        <div className={theme.container}>
          <div className={theme.footerGrid}>
            <div>
              <span style={{ fontFamily: 'var(--it-story)', fontStyle: 'italic', color: '#f3a683' }}>
                Benvenuti a Casa Nostra · Từ 1986
              </span>
              <h3 style={{ fontFamily: 'var(--it-serif)', fontSize: 24, margin: '4px 0 10px', color: '#fff8ee' }}>
                VILLA TOSCANA — OSTERIA &amp; FORNO
              </h3>
              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.7, color: '#d6c5b3' }}>
                Điền trang ẩm thực Ý mộc mạc giữa vườn cây ô-liu và giàn nho xanh — nơi bột mì ủ chậm
                72 giờ gặp ngọn lửa gỗ sồi đỏ 450°C và những ly vang Chianti kể chuyện ba thế hệ.
              </p>
            </div>

            <div>
              <strong style={{ fontFamily: 'var(--it-serif)', fontSize: 16, color: '#fff8ee', display: 'block', marginBottom: 10 }}>
                Giờ Đỏ Lửa Lò Củi &amp; Điền Trang
              </strong>
              <div style={{ fontSize: 13.5, lineHeight: 1.8, color: '#d6c5b3' }}>
                <div>26 Thảo Điền, Khu Vườn Địa Trung Hải, TP. Hồ Chí Minh</div>
                <div>Bữa trưa &amp; Tối gia đình: 11:00 – 23:00 (Mở cả tuần)</div>
                <div>Khung giờ vàng Aperitivo: 17:00 – 19:00</div>
                <div>Điện thoại điền trang: 0909 861 986</div>
              </div>
            </div>

            <div>
              <strong style={{ fontFamily: 'var(--it-serif)', fontSize: 16, color: '#fff8ee', display: 'block', marginBottom: 10 }}>
                Khám Phá Villa Toscana
              </strong>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 7, fontSize: 13.5 }}>
                <Link to="/templates/italian/menu" style={{ color: '#efe5d4', textDecoration: 'none' }}>
                  → Thực Đơn Pasta Cán Tay &amp; Pizza Lò Củi 450°C
                </Link>
                <Link to="/templates/italian/booking" style={{ color: '#efe5d4', textDecoration: 'none' }}>
                  → Đặt Bàn Sân Vườn Giàn Nho &amp; Hầm Đá Chianti
                </Link>
                <Link to="/templates/italian/promotions" style={{ color: '#efe5d4', textDecoration: 'none' }}>
                  → Mã Ưu Đãi TOSCANA15 &amp; Hầm Vang Gia Tộc
                </Link>
                <Link to={backToGalleryUrl} style={{ color: '#f3a683', textDecoration: 'none', fontWeight: 600 }}>
                  ← Quay lại Restaurant Template Gallery
                </Link>
              </div>
            </div>
          </div>

          <div
            style={{
              marginTop: 36,
              paddingTop: 18,
              borderTop: '1px solid rgba(239, 229, 212, 0.16)',
              display: 'flex',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 10,
              fontSize: 12.5,
              color: '#bfa995',
            }}
          >
            <span>© 2026 VILLA TOSCANA · Template 03: Italian Rustic</span>
            <span>
              <Wine size={13} style={{ verticalAlign: 'middle', marginRight: 5 }} />
              Shared Data Services &amp; SSO Architecture · Buon Appetito!
            </span>
          </div>
        </div>
      </footer>

      {/* Woven Picnic Basket Drawer (Il Cestino Toscano) */}
      {basketOpen && (
        <div
          className={theme.backdropWarm}
          role="dialog"
          aria-modal="true"
          aria-label="Giỏ Mây Toscana đã chọn"
          onClick={() => setBasketOpen(false)}
        >
          <div className={theme.cestinoDrawer} onClick={(e) => e.stopPropagation()}>
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingBottom: 14,
                  borderBottom: '1px dashed var(--it-border-strong)',
                }}
              >
                <div>
                  <span className={theme.eyebrow} style={{ marginBottom: 2 }}>
                    Il Cestino della Famiglia
                  </span>
                  <h3 style={{ fontFamily: 'var(--it-serif)', fontSize: 22, margin: 0 }}>
                    Giỏ Mây Món Nóng ({cart.totalCount})
                  </h3>
                </div>
                <button
                  type="button"
                  className={theme.terracottaBtn}
                  style={{ height: 34, padding: '0 12px' }}
                  onClick={() => setBasketOpen(false)}
                >
                  <X size={15} />
                </button>
              </div>

              {cart.items.length === 0 ? (
                <div style={{ padding: '38px 0', textAlign: 'center', color: 'var(--it-muted)' }}>
                  <p style={{ marginBottom: 16 }}>
                    Lò củi gỗ sồi và bàn cán mì tươi đã sẵn sàng. Mời bạn chọn món vào Giỏ Mây!
                  </p>
                  <button
                    type="button"
                    className={`${theme.terracottaBtn} ${theme.terracottaBtnSolid}`}
                    onClick={() => {
                      setBasketOpen(false);
                      navigate('/templates/italian/menu');
                    }}
                  >
                    Mở Thực Đơn Điền Trang
                  </button>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', marginTop: 10 }}>
                  {cart.items.map((item) => (
                    <div
                      key={item.lineKey}
                      style={{
                        padding: '12px 0',
                        borderBottom: '1px dashed var(--it-border)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: 10,
                      }}
                    >
                      <div>
                        <strong style={{ fontFamily: 'var(--it-serif)', fontSize: 16, display: 'block' }}>
                          {item.name}
                        </strong>
                        <span style={{ fontSize: 12.5, color: 'var(--it-muted)' }}>
                          {item.selectedOptionsLabel}
                        </span>
                      </div>
                      <div style={{ textAlign: 'right', flexShrink: 0 }}>
                        <strong style={{ color: 'var(--it-terracotta)', fontSize: 16, display: 'block' }}>
                          {formatEur((item.basePrice + item.optionsExtra) * item.quantity)}
                        </strong>
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 6 }}>
                          <button
                            type="button"
                            className={theme.terracottaBtn}
                            style={{ height: 26, padding: '0 9px' }}
                            onClick={() => cart.changeQty(item.lineKey, -1)}
                          >
                            −
                          </button>
                          <span style={{ fontSize: 13.5, fontWeight: 600 }}>{item.quantity}</span>
                          <button
                            type="button"
                            className={theme.terracottaBtn}
                            style={{ height: 26, padding: '0 9px' }}
                            onClick={() => cart.changeQty(item.lineKey, 1)}
                          >
                            +
                          </button>
                          <button
                            type="button"
                            className={theme.terracottaBtn}
                            style={{ height: 26, padding: '0 8px', color: '#b6462a' }}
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
              <div style={{ borderTop: '1px dashed var(--it-border-strong)', paddingTop: 16 }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: 14,
                    fontFamily: 'var(--it-serif)',
                    fontSize: 19,
                  }}
                >
                  <span>Tạm tính Giỏ Mây:</span>
                  <strong style={{ color: 'var(--it-terracotta)' }}>
                    {formatEur(cart.subtotal)}
                  </strong>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  <button
                    type="button"
                    className={theme.terracottaBtn}
                    onClick={() => {
                      setBasketOpen(false);
                      navigate('/templates/italian/cart');
                    }}
                  >
                    Xem Giỏ Mây
                  </button>
                  <button
                    type="button"
                    className={`${theme.terracottaBtn} ${theme.terracottaBtnSolid}`}
                    onClick={() => {
                      setBasketOpen(false);
                      navigate('/templates/italian/checkout');
                    }}
                  >
                    Đặt Món Nóng →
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
