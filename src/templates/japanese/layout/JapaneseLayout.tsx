import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, ShoppingBag, Trash2, UserCheck, X } from 'lucide-react';
import { useSharedAuth } from '../../../shared/auth';
import { LanguageSwitcher } from '../../../shared/components';
import { useTemplateCart } from '../../../shared/hooks';
import { formatEur } from '../../../shared/utils/currency';
import theme from '../design/JapaneseTheme.module.css';

interface JapaneseLayoutProps {
  children: React.ReactNode;
}

const MOKKAN_NAV_ITEMS = [
  { kanjiIdx: '一', label: 'Không Gian Tĩnh', to: '/templates/japanese', end: true },
  { kanjiIdx: '二', label: 'Thực Đơn Shun (旬)', to: '/templates/japanese/menu' },
  { kanjiIdx: '三', label: 'Đặt Ghế Hinoki & Tatami', to: '/templates/japanese/booking' },
  { kanjiIdx: '四', label: 'Lộc Đầu Mùa (Ưu Đãi)', to: '/templates/japanese/promotions' },
  { kanjiIdx: '五', label: 'Cảm Nhận Thực Khách', to: '/templates/japanese/reviews' },
  { kanjiIdx: '六', label: 'Lối Nhỏ & Liên Hệ', to: '/templates/japanese/contact' },
  { kanjiIdx: '七', label: 'Khay Đặt Món & Bento', to: '/templates/japanese/cart' },
  { kanjiIdx: '八', label: 'Thẻ Hội Viên SSO', to: '/templates/japanese/account' },
];

export const JapaneseLayout: React.FC<JapaneseLayoutProps> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useSharedAuth();
  const cart = useTemplateCart('japanese');
  const [trayOpen, setTrayOpen] = useState(false);

  const navState = location.state as { fromGallery?: string } | null;
  const backToGalleryUrl =
    navState?.fromGallery && navState.fromGallery.startsWith('/')
      ? navState.fromGallery
      : '/';

  useEffect(() => {
    setTrayOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!trayOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setTrayOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [trayOpen]);

  return (
    <div className={theme.japaneseRoot}>
      {/* ======================================================================
          DESKTOP BESPOKE ARCHITECTURE: LEFT VERTICAL MOKKAN WOODEN RAIL
          (Zero Top Navbar — Complete structural divergence from Template 01)
          ====================================================================== */}
      <aside className={theme.mokkanSidebar} aria-label="Thanh điều hướng gỗ Mokkan Shun-An">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <Link to={backToGalleryUrl} className={theme.backGalleryLink}>
            <ArrowLeft size={13} />
            <span>Quay lại Gallery</span>
          </Link>

          <Link
            to="/templates/japanese"
            state={{ fromGallery: backToGalleryUrl }}
            className={theme.brandBlock}
          >
            <span className={theme.hankoSeal} aria-hidden="true">
              <span>旬</span>
              <span>庵</span>
            </span>
            <span className={theme.brandTextCol}>
              <span className={theme.brandName}>SHUN-AN</span>
              <span className={theme.brandSub}>Edomae Omakase · Kaiseki</span>
            </span>
          </Link>

          <nav className={theme.mokkanNavList} aria-label="Điều hướng chính Shun-An">
            {MOKKAN_NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                state={{ fromGallery: backToGalleryUrl }}
                className={({ isActive }) =>
                  `${theme.mokkanNavLink} ${isActive ? theme.mokkanNavLinkActive : ''}`
                }
              >
                <span>{item.label}</span>
                <span className={theme.mokkanKanjiIdx}>{item.kanjiIdx}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        <div className={theme.railFooterActions}>
          <div className={theme.seasonalCallout}>
            <strong style={{ color: 'var(--jp-red)', display: 'block', marginBottom: 2 }}>
              旬 · MÙA ĐÔNG KYOTO
            </strong>
            <span>Mã ưu đãi đầu mùa: </span>
            <strong style={{ color: 'var(--jp-ink)' }}>SHUN15</strong>
          </div>

          <button
            type="button"
            className={`${theme.wabiBtn} ${theme.wabiBtnVermilion}`}
            style={{ width: '100%', justifyContent: 'space-between' }}
            onClick={() => setTrayOpen(true)}
            aria-label="Mở Khay Omakase"
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
              <ShoppingBag size={14} />
              <span>Khay Omakase ({cart.totalCount})</span>
            </span>
            <span>{formatEur(cart.subtotal)}</span>
          </button>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
            <Link
              to="/templates/japanese/account"
              style={{
                fontSize: 12,
                color: 'var(--jp-ink-soft)',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
              }}
            >
              <UserCheck size={13} color="#c03221" />
              <span>{user ? user.fullName.split(' ').slice(-1)[0] : 'Hội viên SSO'}</span>
            </Link>
            <LanguageSwitcher variant="light" compact />
          </div>
        </div>
      </aside>

      {/* ======================================================================
          RIGHT COLUMN: MOBILE NOREN BAR + MAIN SHOJI CONTENT + ZEN FOOTER
          ====================================================================== */}
      <div className={theme.shojiMainColumn}>
        {/* Mobile & Tablet Noren Header (<= 1024px) */}
        <header className={theme.mobileNorenHeader}>
          <div className={theme.mobileTopRow}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Link
                to={backToGalleryUrl}
                style={{
                  fontSize: 12,
                  color: 'var(--jp-stone)',
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 3,
                }}
              >
                <ArrowLeft size={13} /> Gallery
              </Link>
              <Link
                to="/templates/japanese"
                style={{
                  textDecoration: 'none',
                  color: 'var(--jp-ink)',
                  fontFamily: 'var(--jp-serif)',
                  fontWeight: 600,
                  letterSpacing: '0.1em',
                  fontSize: 16,
                }}
              >
                旬庵 SHUN-AN
              </Link>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <LanguageSwitcher variant="light" compact />
              <button
                type="button"
                className={`${theme.wabiBtn} ${theme.wabiBtnVermilion}`}
                style={{ height: 34, padding: '0 12px', fontSize: 12 }}
                onClick={() => setTrayOpen(true)}
              >
                <ShoppingBag size={13} /> ({cart.totalCount})
              </button>
            </div>
          </div>

          <nav className={theme.mobileScrollStrip} aria-label="Điều hướng di động Shun-An">
            {MOKKAN_NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `${theme.mobileNavPill} ${isActive ? theme.mobileNavPillActive : ''}`
                }
              >
                {item.kanjiIdx} · {item.label}
              </NavLink>
            ))}
          </nav>
        </header>

        <main className={theme.mainContent}>{children}</main>

        {/* Minimalist Washi & Sumi Footer */}
        <footer className={theme.zenFooter}>
          <div className={theme.container}>
            <div className={theme.footerColumns}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                  <span className={theme.hankoSeal} aria-hidden="true">
                    <span>旬</span>
                    <span>庵</span>
                  </span>
                  <div>
                    <strong style={{ fontFamily: 'var(--jp-serif)', fontSize: 19, letterSpacing: '0.12em' }}>
                      SHUN-AN (旬庵)
                    </strong>
                    <div style={{ fontSize: 12, color: 'var(--jp-stone)' }}>
                      Triết lý Tối giản Wabi-Sabi &amp; Nghệ thuật Omakase Theo Mùa
                    </div>
                  </div>
                </div>
                <p style={{ fontSize: 13.5, color: 'var(--jp-stone)', lineHeight: 1.7, margin: 0 }}>
                  Ẩn mình sau rèm vải Noren trắng ngà cuối con hẻm tĩnh lặng, Shun-An chỉ phục vụ 8
                  ghế gỗ bách Hinoki mỗi ca để giữ trọn sự tĩnh tại cho từng thức quà mùa đông.
                </p>
              </div>

              <div>
                <strong style={{ fontFamily: 'var(--jp-serif)', fontSize: 15, display: 'block', marginBottom: 10 }}>
                  Giờ Đón Khách &amp; Lối Vào
                </strong>
                <div style={{ fontSize: 13, color: 'var(--jp-stone)', lineHeight: 1.8 }}>
                  <div>Con Hẻm Tĩnh Lặng Ngô Văn Năm, Quận 1, TP. Hồ Chí Minh</div>
                  <div>Trưa Kaiseki: 11:30 – 14:00</div>
                  <div>Tối Omakase: 17:30 – 22:00 (Nghỉ Thứ Hai)</div>
                  <div>Điện thoại lễ tân: (+84) 028 3822 7979</div>
                </div>
              </div>

              <div>
                <strong style={{ fontFamily: 'var(--jp-serif)', fontSize: 15, display: 'block', marginBottom: 10 }}>
                  Lối Tắt Không Gian Shun-An
                </strong>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 7, fontSize: 13 }}>
                  <Link to="/templates/japanese/menu" style={{ color: 'var(--jp-ink-soft)', textDecoration: 'none' }}>
                    → Thực Đơn Omakase &amp; Nigiri Theo Mùa
                  </Link>
                  <Link to="/templates/japanese/booking" style={{ color: 'var(--jp-ink-soft)', textDecoration: 'none' }}>
                    → Đặt Ghế Quầy Hinoki 8 Chỗ &amp; Phòng Tatami
                  </Link>
                  <Link to="/templates/japanese/promotions" style={{ color: 'var(--jp-ink-soft)', textDecoration: 'none' }}>
                    → Lộc Đầu Mùa Shun (SHUN15 · SAKEGIFT)
                  </Link>
                  <Link to={backToGalleryUrl} style={{ color: 'var(--jp-red)', textDecoration: 'none', fontWeight: 500 }}>
                    ← Quay lại Restaurant Template Gallery
                  </Link>
                </div>
              </div>
            </div>

            <div
              style={{
                marginTop: 34,
                paddingTop: 18,
                borderTop: '1px solid var(--jp-hairline)',
                display: 'flex',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 10,
                fontSize: 12,
                color: 'var(--jp-stone)',
              }}
            >
              <span>© 2026 SHUN-AN 旬庵 · Template 02: Japanese Minimalist</span>
              <span>Shared Data &amp; SSO Architecture · 一期一会 (Nhất Kỳ Nhất Hội)</span>
            </div>
          </div>
        </footer>
      </div>

      {/* ======================================================================
          SLIDE-OVER WASHI OMAKASE TRAY DRAWER
          ====================================================================== */}
      {trayOpen && (
        <div
          className={theme.drawerBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label="Khay Omakase đã chọn"
          onClick={() => setTrayOpen(false)}
        >
          <div className={theme.washiDrawer} onClick={(e) => e.stopPropagation()}>
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingBottom: 14,
                  borderBottom: '1px solid var(--jp-hairline)',
                }}
              >
                <div>
                  <span className={theme.eyebrow} style={{ marginBottom: 2 }}>
                    おまかせ盆 · OMAKASE TRAY
                  </span>
                  <h3 style={{ fontFamily: 'var(--jp-serif)', fontSize: 22, margin: 0 }}>
                    Khay Thực Đơn Đã Chọn ({cart.totalCount})
                  </h3>
                </div>
                <button
                  type="button"
                  className={theme.wabiBtn}
                  style={{ height: 34, padding: '0 10px' }}
                  onClick={() => setTrayOpen(false)}
                >
                  <X size={15} />
                </button>
              </div>

              {cart.items.length === 0 ? (
                <div style={{ padding: '36px 0', textAlign: 'center', color: 'var(--jp-stone)' }}>
                  <p style={{ marginBottom: 16 }}>
                    Khay gỗ Hinoki hiện đang trống. Mời quý khách chọn món theo mùa từ thực đơn.
                  </p>
                  <button
                    type="button"
                    className={`${theme.wabiBtn} ${theme.wabiBtnVermilion}`}
                    onClick={() => {
                      setTrayOpen(false);
                      navigate('/templates/japanese/menu');
                    }}
                  >
                    Xem Thực Đơn Shun
                  </button>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', marginTop: 12 }}>
                  {cart.items.map((item) => (
                    <div
                      key={item.lineKey}
                      style={{
                        padding: '12px 0',
                        borderBottom: '1px solid var(--jp-hairline)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: 10,
                      }}
                    >
                      <div>
                        <strong style={{ fontFamily: 'var(--jp-serif)', fontSize: 15.5, display: 'block' }}>
                          {item.name}
                        </strong>
                        <span style={{ fontSize: 12, color: 'var(--jp-stone)' }}>
                          {item.selectedOptionsLabel}
                        </span>
                      </div>
                      <div style={{ textAlign: 'right', flexShrink: 0 }}>
                        <strong style={{ fontSize: 15, display: 'block' }}>
                          {formatEur((item.basePrice + item.optionsExtra) * item.quantity)}
                        </strong>
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 6 }}>
                          <button
                            type="button"
                            className={theme.wabiBtn}
                            style={{ height: 26, padding: '0 8px' }}
                            onClick={() => cart.changeQty(item.lineKey, -1)}
                          >
                            −
                          </button>
                          <span style={{ fontSize: 13 }}>{item.quantity}</span>
                          <button
                            type="button"
                            className={theme.wabiBtn}
                            style={{ height: 26, padding: '0 8px' }}
                            onClick={() => cart.changeQty(item.lineKey, 1)}
                          >
                            +
                          </button>
                          <button
                            type="button"
                            className={theme.wabiBtn}
                            style={{ height: 26, padding: '0 7px', color: '#c03221' }}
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
              <div style={{ borderTop: '1px solid var(--jp-hairline)', paddingTop: 16 }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: 14,
                    fontFamily: 'var(--jp-serif)',
                    fontSize: 18,
                  }}
                >
                  <span>Tạm tính khay món:</span>
                  <strong>{formatEur(cart.subtotal)}</strong>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  <button
                    type="button"
                    className={theme.wabiBtn}
                    onClick={() => {
                      setTrayOpen(false);
                      navigate('/templates/japanese/cart');
                    }}
                  >
                    Chi Tiết Khay
                  </button>
                  <button
                    type="button"
                    className={`${theme.wabiBtn} ${theme.wabiBtnVermilion}`}
                    onClick={() => {
                      setTrayOpen(false);
                      navigate('/templates/japanese/checkout');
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
