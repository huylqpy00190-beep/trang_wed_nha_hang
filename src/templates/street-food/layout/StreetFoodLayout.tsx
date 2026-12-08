import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Flame, Gift, ShoppingBag, Trash2, UserCheck, X, Zap } from 'lucide-react';
import { useSharedAuth } from '../../../shared/auth';
import { LanguageSwitcher } from '../../../shared/components';
import { useTemplateCart } from '../../../shared/hooks';
import { formatEur } from '../../../shared/utils/currency';
import { FREE_TEA_THRESHOLD_VND } from '../data/streetFoodCatalog';
import theme from '../design/StreetFoodTheme.module.css';
import { UrbanKineticMarquee, UrbanMagneticHover } from '../motion/StreetFoodMotion';

interface StreetFoodLayoutProps {
  children: React.ReactNode;
}

const DOCK_ITEMS = [
  { label: 'Trạm Lửa', to: '/templates/street-food', end: true },
  { label: 'Thực Đơn', to: '/templates/street-food/menu' },
  { label: 'Giữ Bàn', to: '/templates/street-food/booking' },
  { label: 'Săn Deal', to: '/templates/street-food/promotions' },
  { label: 'Đánh Giá', to: '/templates/street-food/reviews' },
  { label: 'Tọa Độ', to: '/templates/street-food/contact' },
  { label: 'Hội Viên', to: '/templates/street-food/account' },
];

const TOP_TICKER_MESSAGES = [
  'LÒ THAN ĐƯỚC 350°C ĐỎ LỬA TỪ 16:00 ĐẾN 02:30 SÁNG',
  'MÃ HẺM KHUYA: HEMLUA20 GIẢM NGAY 20%',
  'ĐƠN TỪ 18,00 € MỞ KHÓA QUÀ TẶNG TRÀ TẮC GIÃ TAY 1 LÍT',
  'GIAO NÓNG XUYÊN ĐÊM TRONG 25 PHÚT',
];

export const StreetFoodLayout: React.FC<StreetFoodLayoutProps> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useSharedAuth();
  const cart = useTemplateCart('street-food');
  const [ticketOpen, setTicketOpen] = useState(false);

  const navState = location.state as { fromGallery?: string } | null;
  const backToGalleryUrl =
    navState?.fromGallery && navState.fromGallery.startsWith('/')
      ? navState.fromGallery
      : '/';

  useEffect(() => {
    setTicketOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!ticketOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setTicketOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [ticketOpen]);

  const progressPct = Math.min(100, Math.round((cart.subtotal / FREE_TEA_THRESHOLD_VND) * 100));
  const remainingForFreeTea = Math.max(0, FREE_TEA_THRESHOLD_VND - cart.subtotal);

  return (
    <div className={theme.streetRoot}>
      {/* 1. Top Kinetic Street Caution Marquee */}
      <UrbanKineticMarquee items={TOP_TICKER_MESSAGES} variant="blackYellow" durationSec={22} />

      {/* 2. Compact Zine Sticker Utility Header (Links live in Floating Bottom Pill Dock!) */}
      <header className={theme.topZineUtility}>
        <div className={theme.topZineInner}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
            <Link
              to={backToGalleryUrl}
              className={theme.brutalBtn}
              style={{ height: 36, padding: '0 12px', fontSize: 12 }}
            >
              <ArrowLeft size={14} /> Quay lại Gallery
            </Link>

            <Link
              to="/templates/street-food"
              state={{ fromGallery: backToGalleryUrl }}
              className={theme.zineLogoBadge}
            >
              <span className={theme.zineNumberStamp}>ZINE #04</span>
              <span className={theme.zineBrandText}>HẺM LỬA ĐÊM</span>
            </Link>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <Link
              to="/templates/street-food/account"
              className={`${theme.brutalBtn} ${theme.brutalBtnYellow}`}
              style={{ height: 36, padding: '0 12px', fontSize: 12 }}
            >
              <UserCheck size={14} />
              <span>{user ? user.fullName.split(' ').slice(-1)[0] : 'SSO Login'}</span>
            </Link>

            <LanguageSwitcher variant="light" compact />

            <UrbanMagneticHover strength={2.2} maxOffset={10}>
              <button
                type="button"
                className={`${theme.brutalBtn} ${theme.brutalBtnRed}`}
                style={{ height: 38, padding: '0 14px', fontSize: 12.5 }}
                onClick={() => setTicketOpen(true)}
              >
                <Flame size={14} />
                <span>Giỏ Xiên ({cart.totalCount})</span>
              </button>
            </UrbanMagneticHover>
          </div>
        </div>
      </header>

      {/* 3. Main Neo-Brutalist Zine Stage */}
      <main className={theme.mainZineStage}>{children}</main>

      {/* 4. Pitch-Black & Acid-Lime Street Footer */}
      <footer className={theme.streetFooter}>
        <div className={theme.container}>
          <div className={theme.footerCols}>
            <div>
              <span
                style={{
                  display: 'inline-block',
                  background: '#b8ff01',
                  color: '#111111',
                  fontFamily: 'var(--st-mono)',
                  fontSize: 11.5,
                  fontWeight: 800,
                  padding: '3px 10px',
                  marginBottom: 10,
                }}
              >
                NIGHT MARKET ZINE STATION · EST. 2020
              </span>
              <h3
                style={{
                  fontFamily: 'var(--st-display)',
                  fontSize: 28,
                  margin: '0 0 10px',
                  color: '#ffd600',
                }}
              >
                HẺM LỬA ĐÊM — XIÊN THAN &amp; SMASH
              </h3>
              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.65, color: '#d4d4d8' }}>
                Trạm dừng chân xuyên màn đêm của dân sành ăn Sài Gòn: xiên nướng than đước 350°C tê
                cay bốc khói, Burger bò Smash cháy cạnh và ca Trà Tắc giã tay 1 lít mát lạnh.
              </p>
            </div>

            <div>
              <strong
                style={{
                  fontFamily: 'var(--st-display)',
                  fontSize: 17,
                  color: '#ffffff',
                  display: 'block',
                  marginBottom: 10,
                }}
              >
                TỌA ĐỘ HẺM &amp; GIỜ ĐỎ LỬA
              </strong>
              <div style={{ fontSize: 13.5, lineHeight: 1.8, color: '#d4d4d8' }}>
                <div>Hẻm 284 Lê Văn Sỹ, Quận 3, TP. Hồ Chí Minh</div>
                <div>Giờ quạt than: 16:00 chiều – 02:30 rạng sáng</div>
                <div>Đường dây nóng gọi xiên: 1900 6868</div>
                <div>Mã săn deal đêm nay: HEMLUA20 (−20%)</div>
              </div>
            </div>

            <div>
              <strong
                style={{
                  fontFamily: 'var(--st-display)',
                  fontSize: 17,
                  color: '#ffffff',
                  display: 'block',
                  marginBottom: 10,
                }}
              >
                ĐIỀU HƯỚNG NHANH
              </strong>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13.5 }}>
                <Link
                  to="/templates/street-food/menu"
                  style={{ color: '#ffd600', textDecoration: 'none', fontWeight: 700 }}
                >
                  ⚡ Thực Đơn Xiên Nướng &amp; Burger Bò Smash
                </Link>
                <Link
                  to="/templates/street-food/booking"
                  style={{ color: '#f4f4f5', textDecoration: 'none' }}
                >
                  → Giữ Bàn Ghế Đẩu Sát Lò &amp; Sân Thượng Hội Đông
                </Link>
                <Link
                  to="/templates/street-food/promotions"
                  style={{ color: '#f4f4f5', textDecoration: 'none' }}
                >
                  → Tờ Rơi Xé Tay Săn Voucher HEMLUA20
                </Link>
                <Link
                  to={backToGalleryUrl}
                  style={{ color: '#b8ff01', textDecoration: 'none', fontWeight: 800 }}
                >
                  ← Quay lại Restaurant Template Gallery
                </Link>
              </div>
            </div>
          </div>

          <div
            style={{
              marginTop: 34,
              paddingTop: 16,
              borderTop: '1px dashed #3f3f46',
              display: 'flex',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 10,
              fontFamily: 'var(--st-mono)',
              fontSize: 12,
              color: '#a1a1aa',
            }}
          >
            <span>© 2026 HẺM LỬA ĐÊM · TEMPLATE 04: STREET FOOD URBAN</span>
            <span>SHARED DATA &amp; SSO ENGINE // NÓNG HỔI VỪA THỔI VỪA ĂN</span>
          </div>
        </div>
      </footer>

      {/* 5. BESPOKE NAVIGATION: FLOATING THUMB-ZONE BOTTOM PILL DOCK */}
      <div className={theme.bottomDockWrapper}>
        <nav className={theme.bottomPillDock} aria-label="Thanh Pill Dock nổi Hẻm Lửa Đêm">
          {DOCK_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              state={{ fromGallery: backToGalleryUrl }}
              className={({ isActive }) =>
                `${theme.dockLink} ${isActive ? theme.dockLinkActive : ''}`
              }
            >
              {item.label}
            </NavLink>
          ))}

          <UrbanMagneticHover strength={2.5} maxOffset={10}>
            <button
              type="button"
              className={theme.dockCartTrigger}
              onClick={() => setTicketOpen(true)}
              aria-label="Mở hóa đơn nhiệt giỏ xiên"
            >
              <ShoppingBag size={14} />
              <span>{cart.totalCount} MÓN</span>
            </button>
          </UrbanMagneticHover>
        </nav>
      </div>

      {/* 6. SLIDE-OVER THERMAL STREET-TICKET ORDER DRAWER */}
      {ticketOpen && (
        <div
          className={theme.drawerOverlay}
          role="dialog"
          aria-modal="true"
          aria-label="Phiếu gọi món Hẻm Lửa Đêm"
          onClick={() => setTicketOpen(false)}
        >
          <div className={theme.thermalReceiptDrawer} onClick={(e) => e.stopPropagation()}>
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingBottom: 14,
                  borderBottom: '3px solid #111111',
                }}
              >
                <div>
                  <span
                    style={{
                      fontFamily: 'var(--st-mono)',
                      fontSize: 11.5,
                      fontWeight: 800,
                      color: '#ff3b1d',
                    }}
                  >
                    PHIẾU ORDER BẾP THAN // #04
                  </span>
                  <h3
                    style={{
                      fontFamily: 'var(--st-display)',
                      fontSize: 23,
                      margin: 0,
                      textTransform: 'uppercase',
                    }}
                  >
                    GIỎ XIÊN ĐÊM ({cart.totalCount})
                  </h3>
                </div>
                <button
                  type="button"
                  className={theme.brutalBtn}
                  style={{ height: 36, padding: '0 10px' }}
                  onClick={() => setTicketOpen(false)}
                >
                  <X size={16} />
                </button>
              </div>

              {/* Gamified 1-Liter Calamansi Tea Milestone Bar */}
              <div
                style={{
                  marginTop: 14,
                  padding: 12,
                  background: progressPct >= 100 ? '#b8ff01' : '#ffffff',
                  border: '2.5px solid #111111',
                  borderRadius: 12,
                  boxShadow: '3px 3px 0px #111111',
                }}
              >
                <div style={{ fontSize: 12.5, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Gift size={14} />
                  {remainingForFreeTea === 0 ? (
                    <span>ĐÃ MỞ KHÓA ĐẶC QUYỀN TẶNG CA TRÀ TẮC 1 LÍT KHI CHỐT ĐƠN!</span>
                  ) : (
                    <span>
                      Thêm <strong>{formatEur(remainingForFreeTea)}</strong> để mở quà Trà Tắc Giã Tay 1 Lít!
                    </span>
                  )}
                </div>
                <div className={theme.progressTrack} style={{ height: 12, marginTop: 8 }}>
                  <div className={theme.progressFill} style={{ width: `${progressPct}%` }} />
                </div>
              </div>

              {cart.items.length === 0 ? (
                <div style={{ padding: '36px 0', textAlign: 'center' }}>
                  <p style={{ fontWeight: 600, marginBottom: 16 }}>
                    Vỉ nướng 350°C đang đỏ rực mà giỏ xiên chưa có món nào!
                  </p>
                  <button
                    type="button"
                    className={`${theme.brutalBtn} ${theme.brutalBtnRed}`}
                    onClick={() => {
                      setTicketOpen(false);
                      navigate('/templates/street-food/menu');
                    }}
                  >
                    <Zap size={15} /> Gắp Xiên Nóng Ngay
                  </button>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', marginTop: 10 }}>
                  {cart.items.map((item) => (
                    <div
                      key={item.lineKey}
                      style={{
                        padding: '12px 0',
                        borderBottom: '2px dashed #111111',
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: 10,
                      }}
                    >
                      <div>
                        <strong style={{ fontSize: 15, display: 'block' }}>{item.name}</strong>
                        <span style={{ fontSize: 12, color: '#52525b' }}>
                          {item.selectedOptionsLabel}
                        </span>
                      </div>
                      <div style={{ textAlign: 'right', flexShrink: 0 }}>
                        <strong
                          style={{
                            fontFamily: 'var(--st-display)',
                            color: '#ff3b1d',
                            fontSize: 17,
                            display: 'block',
                          }}
                        >
                          {formatEur((item.basePrice + item.optionsExtra) * item.quantity)}
                        </strong>
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 6 }}>
                          <button
                            type="button"
                            className={theme.brutalBtn}
                            style={{ height: 28, padding: '0 9px' }}
                            onClick={() => cart.changeQty(item.lineKey, -1)}
                          >
                            −
                          </button>
                          <strong style={{ fontFamily: 'var(--st-mono)', fontSize: 13 }}>
                            {item.quantity}
                          </strong>
                          <button
                            type="button"
                            className={theme.brutalBtn}
                            style={{ height: 28, padding: '0 9px' }}
                            onClick={() => cart.changeQty(item.lineKey, 1)}
                          >
                            +
                          </button>
                          <button
                            type="button"
                            className={theme.brutalBtn}
                            style={{ height: 28, padding: '0 8px', background: '#fee2e2' }}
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
              <div style={{ borderTop: '3px solid #111111', paddingTop: 14 }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: 14,
                    fontFamily: 'var(--st-display)',
                    fontSize: 20,
                  }}
                >
                  <span>TẠM TÍNH:</span>
                  <span style={{ color: '#ff3b1d' }}>{formatEur(cart.subtotal)}</span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  <button
                    type="button"
                    className={theme.brutalBtn}
                    onClick={() => {
                      setTicketOpen(false);
                      navigate('/templates/street-food/cart');
                    }}
                  >
                    Xem Phiếu
                  </button>
                  <button
                    type="button"
                    className={`${theme.brutalBtn} ${theme.brutalBtnLime}`}
                    onClick={() => {
                      setTicketOpen(false);
                      navigate('/templates/street-food/checkout');
                    }}
                  >
                    Chốt Lửa →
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
