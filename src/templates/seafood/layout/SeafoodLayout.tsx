import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Anchor, ArrowLeft, Compass, Menu, ShoppingBag, Trash2, UserCheck, X } from 'lucide-react';
import { useSharedAuth } from '../../../shared/auth';
import { LanguageSwitcher } from '../../../shared/components';
import { useTemplateCart } from '../../../shared/hooks';
import { formatEur } from '../../../shared/utils/currency';
import theme from '../design/SeafoodTheme.module.css';
import { OceanWaveBackdrop } from '../motion/SeafoodMotion';

interface SeafoodLayoutProps {
  children: React.ReactNode;
}

const HARBOR_NAV_ITEMS = [
  { label: 'Bến Cảng', to: '/templates/seafood', end: true },
  { label: 'Bể Hải Sản Sống', to: '/templates/seafood/menu' },
  { label: 'Đặt Bàn Boong Biển', to: '/templates/seafood/booking' },
  { label: 'Lộc Đại Dương', to: '/templates/seafood/promotions' },
  { label: 'Nhật Ký Hải Trình', to: '/templates/seafood/reviews' },
  { label: 'Hải Đồ & Liên Hệ', to: '/templates/seafood/contact' },
];

export const SeafoodLayout: React.FC<SeafoodLayoutProps> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useSharedAuth();
  const cart = useTemplateCart('seafood');

  const [iceChestOpen, setIceChestOpen] = useState(false);
  const [mobileDeckOpen, setMobileDeckOpen] = useState(false);

  const navState = location.state as { fromGallery?: string } | null;
  const backToGalleryUrl =
    navState?.fromGallery && navState.fromGallery.startsWith('/')
      ? navState.fromGallery
      : '/';

  useEffect(() => {
    setIceChestOpen(false);
    setMobileDeckOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!iceChestOpen && !mobileDeckOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIceChestOpen(false);
        setMobileDeckOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [iceChestOpen, mobileDeckOpen]);

  return (
    <div className={theme.seafoodRoot}>
      {/* Tier 1: Deep Admiral Navy Live Boat Catch Telemetry Strip */}
      <div className={theme.harborTelemetryBar}>
        <span>
          <Anchor
            size={13}
            color="#38bdf8"
            style={{ verticalAlign: 'middle', marginRight: 6 }}
          />
          TÀU CẬP CẢNG 05:15 SÁNG: TÔM HÙM BÔNG CAM RANH · HÀU PHÁP FINE DE CLAIRE 2°C · MÃ ƯU ĐÃI:{' '}
          <strong style={{ color: '#7dd3fc' }}>OCEAN15</strong>
        </span>

        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <Link
            to={backToGalleryUrl}
            style={{ color: '#bae6fd', textDecoration: 'none', fontWeight: 700 }}
          >
            <ArrowLeft size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />
            Quay lại Gallery
          </Link>
          <LanguageSwitcher variant="dark" compact />
        </div>
      </div>

      {/* Tier 2: Crisp White & Ocean Blue Yacht-Club Deck Header */}
      <header className={theme.yachtDeckHeader}>
        <div className={theme.yachtHeaderInner}>
          <Link
            to="/templates/seafood"
            state={{ fromGallery: backToGalleryUrl }}
            className={theme.harborBrand}
          >
            <span className={theme.compassCrest} aria-hidden="true">
              <Compass size={20} />
            </span>
            <span>
              <span className={theme.brandName}>HẢI TRÌNH ĐẠI DƯƠNG</span>
              <span className={theme.brandTag}>LIVE TANK &amp; RAW OYSTER HARBOR</span>
            </span>
          </Link>

          <nav className={theme.deckNavRow} aria-label="Điều hướng Hải Trình Đại Dương">
            {HARBOR_NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                state={{ fromGallery: backToGalleryUrl }}
                className={({ isActive }) =>
                  `${theme.deckNavLink} ${isActive ? theme.deckNavLinkActive : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className={theme.deckRightActions}>
            <Link
              to="/templates/seafood/account"
              className={theme.oceanBtn}
              style={{ height: 38, padding: '0 13px', fontSize: 12.5 }}
              title="Tài khoản SSO"
            >
              <UserCheck size={14} color="#0284c7" />
              <span>{user ? user.fullName.split(' ').slice(-1)[0] : 'Hội Viên'}</span>
            </Link>

            <button
              type="button"
              className={`${theme.oceanBtn} ${theme.oceanBtnPrimary}`}
              style={{ height: 38, padding: '0 15px', fontSize: 13 }}
              onClick={() => setIceChestOpen(true)}
              aria-label="Mở Thùng Đá Hải Sản"
            >
              <ShoppingBag size={14} />
              <span>Thùng Đá ({cart.totalCount})</span>
            </button>

            <button
              type="button"
              className={`${theme.oceanBtn} ${theme.mobileDeckTrigger}`}
              style={{ height: 38, padding: '0 11px' }}
              onClick={() => setMobileDeckOpen(true)}
              aria-label="Mở menu di động Hải Trình Đại Dương"
            >
              <Menu size={16} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Harbor Navigation Drawer */}
      {mobileDeckOpen && (
        <div
          className={theme.drawerBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label="Menu di động Hải Trình Đại Dương"
          onClick={() => setMobileDeckOpen(false)}
        >
          <div className={theme.iceChestDrawer} onClick={(e) => e.stopPropagation()}>
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingBottom: 14,
                  borderBottom: '1px solid var(--sf-border)',
                  marginBottom: 16,
                }}
              >
                <strong style={{ fontFamily: 'var(--sf-serif)', fontSize: 20 }}>
                  HẢI TRÌNH ĐẠI DƯƠNG
                </strong>
                <button
                  type="button"
                  className={theme.oceanBtn}
                  style={{ height: 34, padding: '0 11px' }}
                  onClick={() => setMobileDeckOpen(false)}
                >
                  <X size={15} />
                </button>
              </div>

              <nav style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {[
                  ...HARBOR_NAV_ITEMS,
                  { label: 'Thùng Đá Hải Sản & Thanh Toán', to: '/templates/seafood/cart' },
                  { label: 'Thẻ Hải Trình Hội Viên SSO', to: '/templates/seafood/account' },
                ].map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={'end' in item ? item.end : false}
                    onClick={() => setMobileDeckOpen(false)}
                    className={({ isActive }) =>
                      `${theme.deckNavLink} ${isActive ? theme.deckNavLinkActive : ''}`
                    }
                    style={{ fontSize: 15.5, padding: '8px 4px' }}
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>
            </div>

            <div style={{ borderTop: '1px solid var(--sf-border)', paddingTop: 14 }}>
              <Link
                to={backToGalleryUrl}
                style={{ color: 'var(--sf-ocean)', fontWeight: 700, textDecoration: 'none' }}
              >
                ← Quay lại Restaurant Template Gallery
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Main Coastal Canvas */}
      <main className={theme.mainOceanCanvas}>{children}</main>

      {/* Wave Crest Transition into Admiral Navy Harbor Footer */}
      <div style={{ background: '#ffffff' }}>
        <OceanWaveBackdrop
          backFill="rgba(2, 132, 199, 0.24)"
          frontFill="#071d33"
        />
      </div>

      <footer className={theme.navyHarborFooter}>
        <div className={theme.container}>
          <div className={theme.footerCols}>
            <div>
              <span
                style={{
                  fontFamily: 'var(--sf-mono)',
                  fontSize: 11,
                  letterSpacing: '0.14em',
                  color: '#38bdf8',
                }}
              >
                12°14&apos;N · 109°11&apos;E // COASTAL SEAFOOD MARKET
              </span>
              <h3 style={{ fontFamily: 'var(--sf-serif)', fontSize: 24, margin: '6px 0 10px', color: '#ffffff' }}>
                HẢI TRÌNH ĐẠI DƯƠNG — BẾN CẢNG TƯƠI SỐNG
              </h3>
              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.7, color: '#bae6fd' }}>
                Hệ thống bể kính nước biển lạnh tuần hoàn đón tàu hải sản cập bến mỗi sáng từ Cam
                Ranh, Phú Quốc và Năm Căn — cân minh bạch tại bàn và chế biến nóng tức thì.
              </p>
            </div>

            <div>
              <strong style={{ fontFamily: 'var(--sf-serif)', fontSize: 17, color: '#ffffff', display: 'block', marginBottom: 10 }}>
                Bến Du Thuyền &amp; Giờ Đón Tàu
              </strong>
              <div style={{ fontSize: 13.5, lineHeight: 1.8, color: '#bae6fd' }}>
                <div>88 Đại Lộ Ven Sông, Cầu Cảng Thủ Đức, TP. Hồ Chí Minh</div>
                <div>Mở cửa suốt tuần: 10:00 – 23:00</div>
                <div>Điện thoại Bến Cảng: 028 3740 8899</div>
                <div>Tàu hải sản cập bể mới: 05:15 &amp; 15:30 hàng ngày</div>
              </div>
            </div>

            <div>
              <strong style={{ fontFamily: 'var(--sf-serif)', fontSize: 17, color: '#ffffff', display: 'block', marginBottom: 10 }}>
                Hải Đồ Điều Hướng
              </strong>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13.5 }}>
                <Link to="/templates/seafood/menu" style={{ color: '#7dd3fc', textDecoration: 'none', fontWeight: 700 }}>
                  → Bể Hải Sản Đang Bơi &amp; Quầy Hàu Raw Bar 2°C
                </Link>
                <Link to="/templates/seafood/booking" style={{ color: '#e0f2fe', textDecoration: 'none' }}>
                  → Đặt Bàn Boong Gỗ Ven Sông &amp; Khoang VIP Thuyền Trưởng
                </Link>
                <Link to="/templates/seafood/promotions" style={{ color: '#e0f2fe', textDecoration: 'none' }}>
                  → Lộc Biển Sáng Sớm OCEAN15 &amp; CAPTAINVIP
                </Link>
                <Link to={backToGalleryUrl} style={{ color: '#38bdf8', textDecoration: 'none', fontWeight: 700 }}>
                  ← Quay lại Restaurant Template Gallery
                </Link>
              </div>
            </div>
          </div>

          <div
            style={{
              marginTop: 34,
              paddingTop: 16,
              borderTop: '1px solid rgba(186, 230, 253, 0.16)',
              display: 'flex',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 10,
              fontFamily: 'var(--sf-mono)',
              fontSize: 12,
              color: '#93c5fd',
            }}
          >
            <span>© 2026 HẢI TRÌNH ĐẠI DƯƠNG · TEMPLATE 06: SEAFOOD OCEAN</span>
            <span>SHARED DATA &amp; SSO ARCHITECTURE // FRESH FROM THE TIDE</span>
          </div>
        </div>
      </footer>

      {/* Slide-Over Chilled Ice-Chest Drawer */}
      {iceChestOpen && (
        <div
          className={theme.drawerBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label="Thùng Đá Hải Sản đã chọn"
          onClick={() => setIceChestOpen(false)}
        >
          <div className={theme.iceChestDrawer} onClick={(e) => e.stopPropagation()}>
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingBottom: 14,
                  borderBottom: '1px solid var(--sf-border)',
                }}
              >
                <div>
                  <span style={{ fontFamily: 'var(--sf-mono)', fontSize: 11, color: '#0284c7' }}>
                    CHILLED ICE CHEST // 2°C
                  </span>
                  <h3 style={{ fontFamily: 'var(--sf-serif)', fontSize: 22, margin: 0 }}>
                    Thùng Đá Hải Sản ({cart.totalCount})
                  </h3>
                </div>
                <button
                  type="button"
                  className={theme.oceanBtn}
                  style={{ height: 34, padding: '0 11px' }}
                  onClick={() => setIceChestOpen(false)}
                >
                  <X size={15} />
                </button>
              </div>

              {cart.items.length === 0 ? (
                <div style={{ padding: '38px 0', textAlign: 'center', color: 'var(--sf-muted)' }}>
                  <p style={{ marginBottom: 16 }}>
                    Thùng đá bảo ôn đang trống. Mời quý khách chọn hải sản tươi sống từ bể kính!
                  </p>
                  <button
                    type="button"
                    className={`${theme.oceanBtn} ${theme.oceanBtnPrimary}`}
                    onClick={() => {
                      setIceChestOpen(false);
                      navigate('/templates/seafood/menu');
                    }}
                  >
                    Chọn Hải Sản Tại Bể
                  </button>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', marginTop: 12 }}>
                  {cart.items.map((item) => {
                    const lineUnit = item.basePrice * (item.weightKg ?? 1) + item.optionsExtra;
                    return (
                      <div
                        key={item.lineKey}
                        style={{
                          padding: '12px 0',
                          borderBottom: '1px solid var(--sf-border)',
                          display: 'flex',
                          justifyContent: 'space-between',
                          gap: 10,
                        }}
                      >
                        <div>
                          <strong style={{ fontFamily: 'var(--sf-serif)', fontSize: 15.5, display: 'block' }}>
                            {item.name}
                          </strong>
                          <span style={{ fontSize: 12, color: 'var(--sf-muted)' }}>
                            {item.weightKg ? `${item.weightKg} kg · ` : ''}
                            {item.selectedOptionsLabel}
                          </span>
                        </div>
                        <div style={{ textAlign: 'right', flexShrink: 0 }}>
                          <strong style={{ color: 'var(--sf-ocean-deep)', fontSize: 16, display: 'block' }}>
                            {formatEur(lineUnit * item.quantity)}
                          </strong>
                          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 6 }}>
                            <button
                              type="button"
                              className={theme.oceanBtn}
                              style={{ height: 26, padding: '0 9px' }}
                              onClick={() => cart.changeQty(item.lineKey, -1)}
                            >
                              −
                            </button>
                            <span style={{ fontSize: 13, fontWeight: 700 }}>{item.quantity}</span>
                            <button
                              type="button"
                              className={theme.oceanBtn}
                              style={{ height: 26, padding: '0 9px' }}
                              onClick={() => cart.changeQty(item.lineKey, 1)}
                            >
                              +
                            </button>
                            <button
                              type="button"
                              className={theme.oceanBtn}
                              style={{ height: 26, padding: '0 8px', color: '#e85d3f' }}
                              onClick={() => cart.removeItem(item.lineKey)}
                              aria-label={`Xóa ${item.name}`}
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
              <div style={{ borderTop: '1px solid var(--sf-border)', paddingTop: 14 }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: 14,
                    fontFamily: 'var(--sf-serif)',
                    fontSize: 19,
                  }}
                >
                  <span>Tạm tính hải sản:</span>
                  <strong style={{ color: 'var(--sf-ocean-deep)' }}>
                    {formatEur(cart.subtotal)}
                  </strong>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  <button
                    type="button"
                    className={theme.oceanBtn}
                    onClick={() => {
                      setIceChestOpen(false);
                      navigate('/templates/seafood/cart');
                    }}
                  >
                    Chi Tiết Thùng
                  </button>
                  <button
                    type="button"
                    className={`${theme.oceanBtn} ${theme.oceanBtnPrimary}`}
                    onClick={() => {
                      setIceChestOpen(false);
                      navigate('/templates/seafood/checkout');
                    }}
                  >
                    Xác Nhận Đặt →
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
