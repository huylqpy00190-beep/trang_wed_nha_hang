import React, { useEffect, useMemo, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Leaf, Menu, ShoppingBag, Sparkles, Trash2, UserCheck, X } from 'lucide-react';
import { useSharedAuth } from '../../../shared/auth';
import { LanguageSwitcher } from '../../../shared/components';
import { useTemplateCart } from '../../../shared/hooks';
import { getDishById } from '../../../shared/services';
import { formatEur } from '../../../shared/utils/currency';
import '../data/organicCatalog';
import theme from '../design/OrganicTheme.module.css';

interface OrganicLayoutProps {
  children: React.ReactNode;
}

const GREENHOUSE_NAV_ITEMS = [
  { label: 'Vườn Sáng', to: '/templates/organic', end: true },
  { label: 'Thực Đơn Xanh', to: '/templates/organic/menu' },
  { label: 'Đặt Bàn Nhà Kính', to: '/templates/organic/booking' },
  { label: 'Ưu Đãi Xanh', to: '/templates/organic/promotions' },
  { label: 'Nhật Ký Sống Khỏe', to: '/templates/organic/reviews' },
  { label: 'Lối Vào Vườn', to: '/templates/organic/contact' },
];

export const OrganicLayout: React.FC<OrganicLayoutProps> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useSharedAuth();
  const cart = useTemplateCart('organic');

  const [basketOpen, setBasketOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const navState = location.state as { fromGallery?: string } | null;
  const backToGalleryUrl =
    navState?.fromGallery && navState.fromGallery.startsWith('/') ? navState.fromGallery : '/';

  const liveMacros = useMemo(() => {
    return cart.items.reduce(
      (acc, item) => {
        const dish = getDishById('organic', item.dishId);
        acc.kcal += (dish?.kcal ?? 380) * item.quantity;
        acc.protein += (dish?.proteinGrams ?? 18) * item.quantity;
        return acc;
      },
      { kcal: 0, protein: 0 }
    );
  }, [cart.items]);

  useEffect(() => {
    setBasketOpen(false);
    setMobileNavOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!basketOpen && !mobileNavOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setBasketOpen(false);
        setMobileNavOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [basketOpen, mobileNavOpen]);

  return (
    <div className={theme.organicRoot}>
      {/* Morning Dew Harvest Traceability Ribbon */}
      <div className={theme.harvestDewRibbon}>
        <span>
          <Sparkles size={13} color="#b7e4c7" style={{ verticalAlign: 'middle', marginRight: 6 }} />
          THU HOẠCH 05:30 TỪ ĐƠN DƯƠNG &amp; CẦU ĐẤT · 0% ĐƯỜNG TINH LUYỆN · MÃ SỐNG XANH:{' '}
          <strong style={{ color: '#d8f3dc' }}>GREENLIFE15</strong>
        </span>

        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <Link
            to={backToGalleryUrl}
            style={{ color: '#d8f3dc', textDecoration: 'none', fontWeight: 800 }}
          >
            <ArrowLeft size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />
            Quay lại Gallery
          </Link>
          <LanguageSwitcher variant="dark" compact />
        </div>
      </div>

      {/* Floating Sunlit Greenhouse Capsule Header */}
      <div className={theme.greenhouseHeaderWrap}>
        <header className={theme.greenhouseCapsuleHeader}>
          <Link
            to="/templates/organic"
            state={{ fromGallery: backToGalleryUrl }}
            className={theme.botanicalBrand}
          >
            <span className={theme.leafEmblem} aria-hidden="true">
              <Leaf size={18} />
            </span>
            <span>
              <span className={theme.brandTitle}>LÁ &amp; MẦM</span>
              <span className={theme.brandSubtitle}>Botanical Table · Thảo Điền</span>
            </span>
          </Link>

          <nav className={theme.capsuleNav} aria-label="Điều hướng Lá & Mầm Botanical Table">
            {GREENHOUSE_NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                state={{ fromGallery: backToGalleryUrl }}
                className={({ isActive }) =>
                  `${theme.capsuleNavLink} ${isActive ? theme.capsuleNavLinkActive : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className={theme.headerActions}>
            <Link
              to="/templates/organic/account"
              className={`${theme.organicBtn} ${theme.organicBtnSoft}`}
              style={{ height: 38, padding: '0 13px', fontSize: 12.5 }}
              title="Hội viên sống xanh SSO"
            >
              <UserCheck size={14} />
              <span>{user ? user.fullName.split(' ').slice(-1)[0] : 'Hội Viên'}</span>
            </Link>

            <button
              type="button"
              className={`${theme.organicBtn} ${theme.organicBtnPrimary}`}
              style={{ height: 38, padding: '0 15px', fontSize: 12.5 }}
              onClick={() => setBasketOpen(true)}
              aria-label="Mở Giỏ Thu Hoạch Xanh"
            >
              <ShoppingBag size={14} />
              <span>
                Giỏ Xanh ({cart.totalCount})
                {cart.totalCount > 0 ? ` · ${liveMacros.kcal} kcal` : ''}
              </span>
            </button>

            <button
              type="button"
              className={`${theme.organicBtn} ${theme.mobileMenuToggle}`}
              style={{ height: 38, padding: '0 10px' }}
              onClick={() => setMobileNavOpen(true)}
              aria-label="Mở menu di động Lá & Mầm"
            >
              <Menu size={16} />
            </button>
          </div>
        </header>
      </div>

      {/* Mobile Botanical Navigation Drawer */}
      {mobileNavOpen && (
        <div
          className={theme.drawerBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label="Menu di động Lá & Mầm"
          onClick={() => setMobileNavOpen(false)}
        >
          <div className={theme.harvestDrawer} onClick={(e) => e.stopPropagation()}>
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingBottom: 14,
                  borderBottom: '1px solid var(--org-border)',
                  marginBottom: 16,
                }}
              >
                <strong style={{ fontFamily: 'var(--org-serif)', fontSize: 21, color: 'var(--org-green-primary)' }}>
                  LÁ &amp; MẦM — BOTANICAL
                </strong>
                <button
                  type="button"
                  className={theme.organicBtn}
                  style={{ height: 34, padding: '0 10px' }}
                  onClick={() => setMobileNavOpen(false)}
                >
                  <X size={15} />
                </button>
              </div>

              <nav style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {[
                  ...GREENHOUSE_NAV_ITEMS,
                  { label: 'Giỏ Thu Hoạch Xanh & Thanh Toán', to: '/templates/organic/cart' },
                  { label: 'Thẻ Hội Viên Sống Xanh SSO', to: '/templates/organic/account' },
                ].map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={'end' in item ? item.end : false}
                    onClick={() => setMobileNavOpen(false)}
                    className={({ isActive }) =>
                      `${theme.capsuleNavLink} ${isActive ? theme.capsuleNavLinkActive : ''}`
                    }
                    style={{ fontSize: 15, padding: '10px 14px' }}
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>
            </div>

            <div style={{ borderTop: '1px solid var(--org-border)', paddingTop: 14 }}>
              <Link
                to={backToGalleryUrl}
                style={{ color: 'var(--org-green-primary)', fontWeight: 800, textDecoration: 'none' }}
              >
                ← Quay lại Restaurant Template Gallery
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Slide-Over Mindful Harvest Basket Drawer with Live Kcal & Protein Counter */}
      {basketOpen && (
        <div
          className={theme.drawerBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label="Giỏ Thu Hoạch Xanh"
          onClick={() => setBasketOpen(false)}
        >
          <div className={theme.harvestDrawer} onClick={(e) => e.stopPropagation()}>
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingBottom: 14,
                  borderBottom: '1px solid var(--org-border)',
                }}
              >
                <div>
                  <span style={{ fontSize: 11, fontWeight: 800, color: 'var(--org-green-sprout)', letterSpacing: '0.08em' }}>
                    MINDFUL HARVEST BASKET
                  </span>
                  <h3 style={{ fontFamily: 'var(--org-serif)', fontSize: 22, margin: '2px 0 0' }}>
                    Giỏ Thu Hoạch Xanh ({cart.totalCount})
                  </h3>
                </div>
                <button
                  type="button"
                  className={theme.organicBtn}
                  style={{ height: 34, padding: '0 10px' }}
                  onClick={() => setBasketOpen(false)}
                >
                  <X size={15} />
                </button>
              </div>

              <div className={theme.macroSummaryBanner} style={{ marginTop: 14 }}>
                <div>
                  <div style={{ fontSize: 11, opacity: 0.85 }}>TỔNG DINH DƯỠNG BỮA ĂN</div>
                  <strong style={{ fontFamily: 'var(--org-mono)', fontSize: 16 }}>
                    {liveMacros.kcal} kcal · {liveMacros.protein}g Protein
                  </strong>
                </div>
                <Leaf size={20} color="#d8f3dc" />
              </div>

              {cart.items.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '42px 12px' }}>
                  <p style={{ color: 'var(--org-muted)', marginBottom: 16 }}>
                    Giỏ thu hoạch của bạn chưa có món xanh nào. Hãy chọn một tô dinh dưỡng tươi mới!
                  </p>
                  <button
                    type="button"
                    className={`${theme.organicBtn} ${theme.organicBtnPrimary}`}
                    onClick={() => {
                      setBasketOpen(false);
                      navigate('/templates/organic/menu');
                    }}
                  >
                    Khám Phá Thực Đơn Xanh
                  </button>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 16 }}>
                  {cart.items.map((item) => {
                    const dish = getDishById('organic', item.dishId);
                    return (
                      <div
                        key={item.lineKey}
                        style={{
                          background: '#ffffff',
                          border: '1px solid var(--org-border)',
                          borderRadius: 16,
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
                          <span style={{ fontSize: 12, color: 'var(--org-muted)', display: 'block' }}>
                            {item.selectedOptionsLabel}
                          </span>
                          {dish?.kcal && (
                            <span
                              style={{
                                fontFamily: 'var(--org-mono)',
                                fontSize: 11,
                                color: 'var(--org-green-primary)',
                              }}
                            >
                              {dish.kcal * item.quantity} kcal · {(dish.proteinGrams ?? 18) * item.quantity}g đạm
                            </span>
                          )}
                        </div>
                        <div style={{ textAlign: 'right', minWidth: 88 }}>
                          <strong style={{ color: 'var(--org-green-primary)', display: 'block' }}>
                            {formatEur((item.basePrice + item.optionsExtra) * item.quantity)}
                          </strong>
                          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 4, marginTop: 6 }}>
                            <button
                              type="button"
                              className={theme.organicBtn}
                              style={{ height: 26, padding: '0 8px' }}
                              onClick={() => cart.changeQty(item.lineKey, -1)}
                            >
                              −
                            </button>
                            <span style={{ fontSize: 13, fontWeight: 800 }}>{item.quantity}</span>
                            <button
                              type="button"
                              className={theme.organicBtn}
                              style={{ height: 26, padding: '0 8px' }}
                              onClick={() => cart.changeQty(item.lineKey, 1)}
                            >
                              +
                            </button>
                            <button
                              type="button"
                              className={theme.organicBtn}
                              style={{ height: 26, padding: '0 7px', color: '#b4432c' }}
                              onClick={() => cart.removeItem(item.lineKey)}
                              aria-label="Xóa món khỏi giỏ xanh"
                            >
                              <Trash2 size={12} />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {cart.items.length > 0 && (
              <div style={{ borderTop: '1px solid var(--org-border)', paddingTop: 14 }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: 12,
                    fontSize: 17,
                    fontWeight: 800,
                  }}
                >
                  <span>Tạm tính giỏ xanh:</span>
                  <span style={{ color: 'var(--org-green-primary)' }}>{formatEur(cart.subtotal)}</span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  <button
                    type="button"
                    className={theme.organicBtn}
                    onClick={() => {
                      setBasketOpen(false);
                      navigate('/templates/organic/cart');
                    }}
                  >
                    Xem Giỏ Xanh
                  </button>
                  <button
                    type="button"
                    className={`${theme.organicBtn} ${theme.organicBtnPrimary}`}
                    onClick={() => {
                      setBasketOpen(false);
                      navigate('/templates/organic/checkout');
                    }}
                  >
                    Đặt Bữa Xanh
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className={theme.mainGreenhouse}>{children}</main>

      {/* Sunlit Botanical Conservatory Footer */}
      <footer className={theme.botanicalFooter}>
        <div className={theme.container}>
          <div className={theme.footerCols}>
            <div>
              <span style={{ fontSize: 12, letterSpacing: '0.1em', color: '#b7e4c7', fontWeight: 800 }}>
                ZERO-MILE HARVEST · MINDFUL MACRO KITCHEN
              </span>
              <h3 style={{ fontFamily: 'var(--org-serif)', fontSize: 25, margin: '8px 0 10px', color: '#fafbf6' }}>
                LÁ &amp; MẦM — BOTANICAL TABLE
              </h3>
              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.75, color: '#cfe3ca' }}>
                Nhà hàng nông trại hữu cơ giữa khu vườn xanh Thảo Điền: rau củ thu hoạch sương sớm từ
                Đơn Dương – Cầu Đất, sốt hạt ép lạnh thủ công và minh bạch hoàn toàn chỉ số Kcal –
                Protein cho lối sống lành mạnh.
              </p>
            </div>

            <div>
              <strong style={{ fontFamily: 'var(--org-serif)', fontSize: 18, color: '#fafbf6', display: 'block', marginBottom: 10 }}>
                Khu Vườn Thảo Điền &amp; Giờ Mở Cửa
              </strong>
              <div style={{ fontSize: 13.5, lineHeight: 1.85, color: '#cfe3ca' }}>
                <div>14 Trần Ngọc Diện, Thảo Điền, TP. Thủ Đức, TP. HCM</div>
                <div>Đón nắng sớm &amp; Bữa tối lành mạnh: 07:30 – 21:30</div>
                <div>Hotline nhà kính: 028 3519 2468</div>
                <div>Mã ưu đãi sống xanh: GREENLIFE15 (−15%)</div>
              </div>
            </div>

            <div>
              <strong style={{ fontFamily: 'var(--org-serif)', fontSize: 18, color: '#fafbf6', display: 'block', marginBottom: 10 }}>
                Lối Tắt Khu Vườn
              </strong>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 7, fontSize: 13.5 }}>
                <Link to="/templates/organic/menu" style={{ color: '#d8f3dc', textDecoration: 'none' }}>
                  → Thực Đơn Dinh Dưỡng &amp; Bộ Lọc Chế Độ Ăn
                </Link>
                <Link to="/templates/organic/booking" style={{ color: '#d8f3dc', textDecoration: 'none' }}>
                  → Đặt Bàn Nhà Kính Nắng Sớm
                </Link>
                <Link to="/templates/organic/promotions" style={{ color: '#d8f3dc', textDecoration: 'none' }}>
                  → Thẻ Ưu Đãi Sống Xanh &amp; Hội Viên SSO
                </Link>
                <Link to={backToGalleryUrl} style={{ color: '#b7e4c7', textDecoration: 'none', fontWeight: 800 }}>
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
