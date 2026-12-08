import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Calendar, Layers, Menu, ShoppingBag, User, UtensilsCrossed, X } from 'lucide-react';
import { useTrattoria } from '../context/TrattoriaStore';
import { ScrollProgressRibbon } from '../../components/shared/ConceptSignatureFx';
import { LanguageSwitcher } from '../../components/shared/LanguageSwitcher';
import motionStyles from '../motion/MotionPrimitives.module.css';
import theme from '../styles/TrattoriaTheme.module.css';

export const TrattoriaLayout: React.FC = () => {
  const { totalCount, user, toasts, dismissToast } = useTrattoria();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cartBumping, setCartBumping] = useState(false);
  const prevCount = useRef(totalCount);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  useEffect(() => {
    if (totalCount > prevCount.current) {
      setCartBumping(true);
      const t = setTimeout(() => setCartBumping(false), 400);
      prevCount.current = totalCount;
      return () => clearTimeout(t);
    }
    prevCount.current = totalCount;
  }, [totalCount]);

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `${theme.navItem} ${isActive ? theme.navItemActive : ''}`;

  return (
    <div className={theme.themeShell}>
      <ScrollProgressRibbon gradient="linear-gradient(90deg, #5e1924, #a8442a, #c88224)" />
      {/* Top Ribbon + Preserved Link to Phase 3 Design Gallery */}
      <div className={theme.topRibbon}>
        <span>
          🔥 Lò gạch củi 450°C đang đỏ lửa · Giờ vàng Aperitivo 17:00 – 19:00 · Mã ưu đãi bạn mới:{' '}
          <strong>NONNA2EUR</strong>
        </span>
        <div className={theme.topRibbonRight}>
          <LanguageSwitcher variant="light" compact />
          <Link to="/" className={theme.gallerySwitchLink}>
            <Layers size={13} style={{ verticalAlign: 'middle', marginRight: 5 }} />
            ← Quay lại Design Gallery (13 Concept)
          </Link>
        </div>
      </div>

      {/* Symmetric Split Header */}
      <header className={theme.header}>
        <div className={theme.headerInner}>
          <button
            type="button"
            className={theme.mobileToggle}
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          <nav className={theme.navGroupLeft} aria-label="Điều hướng chính bên trái">
            <NavLink to="/trang-chu" end className={navClass}>
              Trang Chủ
            </NavLink>
            <NavLink to="/menu" className={navClass}>
              Thực Đơn
            </NavLink>
            <NavLink to="/booking" className={navClass}>
              Đặt Bàn
            </NavLink>
            <NavLink to="/about" className={navClass}>
              Câu Chuyện
            </NavLink>
          </nav>

          <Link to="/trang-chu" className={theme.crestBrand}>
            <span className={theme.crestMain}>CASA FIORENTINA</span>
            <span className={theme.crestSub}>Trattoria &amp; Forno a Legna · Dal 1986</span>
          </Link>

          <nav className={theme.navGroupRight} aria-label="Điều hướng chính bên phải">
            <NavLink to="/promotions" className={navClass}>
              Ưu Đãi
            </NavLink>
            <NavLink to="/contact" className={navClass}>
              Liên Hệ
            </NavLink>
            <NavLink to="/account" className={navClass} title="Tài khoản thành viên">
              <User size={15} style={{ verticalAlign: 'middle', marginRight: 4 }} />
              {user ? user.fullName.split(' ').slice(-1)[0] : 'Tài Khoản'}
            </NavLink>
            <Link
              to="/cart"
              className={`${theme.cartPill} ${cartBumping ? theme.cartPillBump : ''}`}
            >
              <ShoppingBag size={15} />
              <span>Giỏ ({totalCount})</span>
            </Link>
          </nav>
        </div>

        {mobileOpen && (
          <>
            <div
              className={theme.mobileBackdrop}
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />
            <nav className={theme.mobileDrawer} aria-label="Menu di động">
              <NavLink to="/trang-chu" end className={navClass}>
                Trang Chủ Nhà Hàng
              </NavLink>
              <NavLink to="/menu" className={navClass}>
                Thực Đơn 5 Chặng &amp; Tìm Món
              </NavLink>
              <NavLink to="/promotions" className={navClass}>
                Ưu Đãi &amp; Mã Giảm Giá
              </NavLink>
              <NavLink to="/about" className={navClass}>
                Câu Chuyện Gia Tộc &amp; Không Gian
              </NavLink>
              <NavLink to="/contact" className={navClass}>
                Địa Chỉ, Bản Đồ &amp; Giờ Mở Cửa
              </NavLink>
              <NavLink to="/account" className={navClass}>
                {user ? `Hồ Sơ Thành Viên (${user.fullName})` : 'Đăng Nhập / Thành Viên Famiglia'}
              </NavLink>

              <div className={theme.mobileLangRow}>
                <LanguageSwitcher variant="cream" showGlobe />
              </div>

              <div className={theme.mobileQuickCtas}>
                <Link to="/booking" className={theme.btnPrimary}>
                  <Calendar size={16} /> Đặt Bàn Ánh Nến
                </Link>
                <Link to="/menu" className={`${theme.btnPrimary} ${theme.btnOlive}`}>
                  <UtensilsCrossed size={16} /> Đặt Món Giao Nhanh
                </Link>
              </div>
            </nav>
          </>
        )}
      </header>

      <main className={theme.mainArea}>
        <div key={location.pathname} className={motionStyles.pageStage}>
          <Outlet />
        </div>
      </main>

      {/* Micro-interaction Toast Stack (Nằm ngoài pageStage để giữ position: fixed chuẩn xác) */}
      {toasts.length > 0 && (
        <div className={motionStyles.toastViewport} aria-live="polite">
          {toasts.map((t) => (
            <div key={t.id} className={motionStyles.toastCard}>
              {t.image && <img src={t.image} alt="" />}
              <div style={{ flex: 1 }}>
                <div className={motionStyles.toastTitle}>{t.title}</div>
                {t.meta && (
                  <Link
                    to="/cart"
                    onClick={() => dismissToast(t.id)}
                    className={motionStyles.toastMeta}
                    style={{ textDecoration: 'none', display: 'block' }}
                  >
                    {t.meta} →
                  </Link>
                )}
              </div>
              <button
                type="button"
                onClick={() => dismissToast(t.id)}
                aria-label="Đóng thông báo"
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#d8c8b4',
                  cursor: 'pointer',
                  padding: 4,
                }}
              >
                <X size={14} />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Sticky Mobile Quick Action Dock — ẩn khi khách đang ở bước Checkout hoặc Chi tiết món có thanh riêng */}
      {!location.pathname.startsWith('/checkout') &&
        !location.pathname.startsWith('/menu/') && (
          <nav className={theme.mobileBottomDock} aria-label="Thao tác nhanh trên điện thoại">
            <Link to="/menu" className={theme.dockAction}>
              <UtensilsCrossed size={15} /> Thực Đơn
            </Link>
            <Link to="/booking" className={theme.dockAction}>
              <Calendar size={15} /> Đặt Bàn
            </Link>
            <Link to="/cart" className={`${theme.dockAction} ${theme.dockActionPrimary}`}>
              <ShoppingBag size={15} />
              <span>{totalCount > 0 ? `Giỏ (${totalCount})` : 'Giỏ (0)'}</span>
            </Link>
          </nav>
        )}

      {/* Espresso Footer */}
      <footer className={theme.footer}>
        <div className={theme.footerGrid}>
          <div>
            <div style={{ fontFamily: 'var(--f-heading)', fontSize: 24, color: '#f7f1e5', marginBottom: 8 }}>
              CASA FIORENTINA
            </div>
            <p style={{ fontSize: 14.5, color: '#d8c8b4', margin: '0 0 14px' }}>
              Hương vị Trattoria gia truyền vùng Tuscany giữa lòng Sài Gòn: bột mì ủ men tự nhiên 72
              giờ, mì trứng tươi cán tay mỗi sáng và hầm rượu vang Ý hơn 180 nhãn chọn lọc.
            </p>
            <span style={{ fontFamily: 'var(--f-heading)', fontStyle: 'italic', color: '#e6b89c' }}>
              “Buon Appetito &amp; Arrivederci!”
            </span>
          </div>

          <div>
            <h3 className={theme.footerTitle}>Khám Phá Nhà Hàng</h3>
            <ul className={theme.footerLinks}>
              <li>
                <Link to="/menu">Thực đơn 5 chặng chuẩn Ý</Link>
              </li>
              <li>
                <Link to="/booking">Đặt bàn hẹn hò &amp; Phòng VIP</Link>
              </li>
              <li>
                <Link to="/promotions">Chương trình Ưu đãi &amp; Voucher</Link>
              </li>
              <li>
                <Link to="/about">Lịch sử gia tộc &amp; Đội ngũ Bếp</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className={theme.footerTitle}>Dịch Vụ Thực Khách</h3>
            <ul className={theme.footerLinks}>
              <li>
                <Link to="/cart">Giỏ bàn ăn &amp; Đặt món mang về</Link>
              </li>
              <li>
                <Link to="/checkout">Thanh toán đơn đặt món</Link>
              </li>
              <li>
                <Link to="/account">Tài khoản &amp; Lịch sử đơn nháp</Link>
              </li>
              <li>
                <Link to="/contact">Bản đồ chỉ đường &amp; Liên hệ</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className={theme.footerTitle}>Giờ Đỏ Lửa &amp; Liên Hệ</h3>
            <p style={{ fontSize: 14.5, color: '#d8c8b4', margin: '0 0 8px' }}>
              📍 26 Thảo Điền, TP. Thủ Đức, TP. Hồ Chí Minh
            </p>
            <p style={{ fontSize: 14.5, color: '#d8c8b4', margin: '0 0 8px' }}>
              📞 Đặt bàn: (028) 3744 6688 · Hotline: 0909 861 986
            </p>
            <p style={{ fontSize: 14, color: '#c4b19d', margin: 0 }}>
              Trưa: 11:00 – 14:30 · Tối: 17:00 – 22:30 (Mở cửa cả tuần)
            </p>
          </div>
        </div>

        <div className={theme.footerBottom}>
          <span>© 2026 Casa Fiorentina Trattoria · Concept 06 Design System</span>
          <Link to="/" className={theme.gallerySwitchLink}>
            ← Quay lại Design Gallery (13 Concept Trang chủ)
          </Link>
        </div>
      </footer>
    </div>
  );
};
