import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarCheck, LogOut, Package, UserCheck } from 'lucide-react';
import { formatVnd, useDocumentTheme } from '../../hooks/useDocumentTheme';
import { SpotlightCard } from '../../components/reactbits';
import { useTrattoria } from '../context/TrattoriaStore';
import theme from '../styles/TrattoriaTheme.module.css';
import styles from './ExtraPages.module.css';

export const AccountPage: React.FC = () => {
  useDocumentTheme('Tài Khoản Thành Viên Famiglia — Casa Fiorentina', '#f7f1e5');
  const {
    user,
    loginLocal,
    registerLocal,
    updateProfile,
    logoutLocal,
    draftOrders,
    bookings,
  } = useTrattoria();

  const [authMode, setAuthMode] = useState<'login' | 'register'>('register');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [loadingAuth, setLoadingAuth] = useState(false);

  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'bookings'>('profile');
  const [profileSaved, setProfileSaved] = useState(false);
  const [profileError, setProfileError] = useState('');

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setLoadingAuth(true);
    setTimeout(() => {
      const res =
        authMode === 'login'
          ? loginLocal(email, password)
          : registerLocal(fullName, email, phone, password);
      setLoadingAuth(false);
      if (!res.ok && res.error) setAuthError(res.error);
    }, 240);
  };

  const handleSaveProfile = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const result = updateProfile({
      fullName: String(fd.get('fullName') || ''),
      phone: String(fd.get('phone') || ''),
      defaultAddress: String(fd.get('defaultAddress') || '').trim(),
      favoriteWine: String(fd.get('favoriteWine') || '').trim(),
    });
    if (!result.ok) {
      setProfileSaved(false);
      setProfileError(result.error || 'Dữ liệu hồ sơ chưa hợp lệ.');
      return;
    }
    setProfileError('');
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2400);
  };

  return (
    <div>
      <div className={theme.pageMasthead}>
        <div className={theme.mastheadInner}>
          <div className={theme.breadcrumb}>
            <Link to="/trang-chu">Trang chủ</Link> <span>/</span> <span>Tài khoản thành viên</span>
          </div>
          <span className={theme.italicEyebrow}>Club Famiglia · Thành Viên Thân Thiết</span>
          <h1 className={theme.pageTitle}>
            {user ? `Xin chào, ${user.fullName}!` : 'Đăng Nhập Hoặc Đăng Ký Thành Viên'}
          </h1>
        </div>
      </div>

      <div className={theme.container} style={{ paddingTop: 40 }}>
        {!user ? (
          <div className={styles.authBox}>
            <div className={styles.authTabs}>
              <button
                type="button"
                className={authMode === 'register' ? styles.authTabActive : ''}
                onClick={() => {
                  setAuthMode('register');
                  setAuthError('');
                }}
              >
                Đăng Ký Thành Viên Mới
              </button>
              <button
                type="button"
                className={authMode === 'login' ? styles.authTabActive : ''}
                onClick={() => {
                  setAuthMode('login');
                  setAuthError('');
                }}
              >
                Đăng Nhập
              </button>
            </div>

            <form onSubmit={handleAuthSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 20 }}>
              {authMode === 'register' && (
                <>
                  <div>
                    <label className={theme.fieldLabel}>Họ và tên thành viên *</label>
                    <input
                      className={theme.inputField}
                      placeholder="VD: Trần Bảo Ngọc"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={theme.fieldLabel}>Số điện thoại *</label>
                    <input
                      className={theme.inputField}
                      placeholder="0909123456"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                </>
              )}

              <div>
                <label className={theme.fieldLabel}>Địa chỉ Email *</label>
                <input
                  type="email"
                  className={theme.inputField}
                  placeholder="thanhvien@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div>
                <label className={theme.fieldLabel}>Mật khẩu (tối thiểu 6 ký tự) *</label>
                <input
                  type="password"
                  className={theme.inputField}
                  placeholder="••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              {authError && <div className={theme.alertError}>{authError}</div>}

              <button type="submit" disabled={loadingAuth} className={theme.btnPrimary} style={{ height: 48 }}>
                {loadingAuth ? (
                  <>
                    <span className={theme.btnSpinner} /> Đang xử lý...
                  </>
                ) : authMode === 'register' ? (
                  'Tạo Hồ Sơ Thành Viên Famiglia'
                ) : (
                  'Đăng Nhập Vào Hồ Sơ'
                )}
              </button>

              <div className={theme.alertNotice} style={{ fontSize: 13 }}>
                Chế độ minh bạch chưa có Backend: Tài khoản và lịch sử đơn nháp / đặt bàn được lưu
                cục bộ an toàn trên trình duyệt của bạn để phục vụ kiểm thử trọn vẹn luồng người
                dùng.
              </div>
            </form>
          </div>
        ) : (
          <div className={styles.accountDashboard}>
            {/* Cột Điều Hướng Hồ Sơ */}
            <aside className={styles.accountNav}>
              <SpotlightCard
                theme="dark"
                spotlightColor="rgba(200, 130, 36, 0.25)"
                style={{ padding: 0, borderRadius: 14, '--spotlight-card-surface': 'transparent', '--spotlight-card-shadow': 'none' } as React.CSSProperties}
              >
                <div className={styles.memberBadgeCard}>
                  <strong>{user.fullName}</strong>
                  <span>{user.memberTier} · Gia nhập {user.joinedAt}</span>
                </div>
              </SpotlightCard>

              <button
                type="button"
                className={`${styles.accTabBtn} ${activeTab === 'profile' ? styles.accTabActive : ''}`}
                onClick={() => setActiveTab('profile')}
              >
                <UserCheck size={16} /> Hồ Sơ Cá Nhân
              </button>
              <button
                type="button"
                className={`${styles.accTabBtn} ${activeTab === 'orders' ? styles.accTabActive : ''}`}
                onClick={() => setActiveTab('orders')}
              >
                <Package size={16} /> Lịch Sử Đơn Nháp ({draftOrders.length})
              </button>
              <button
                type="button"
                className={`${styles.accTabBtn} ${activeTab === 'bookings' ? styles.accTabActive : ''}`}
                onClick={() => setActiveTab('bookings')}
              >
                <CalendarCheck size={16} /> Lịch Đặt Bàn ({bookings.length})
              </button>

              <button type="button" className={styles.logoutBtn} onClick={logoutLocal}>
                <LogOut size={15} /> Đăng Xuất Phiên Này
              </button>
            </aside>

            {/* Vùng Nội Dung Chi Tiết */}
            <div key={activeTab} className={styles.accountContent}>
              {activeTab === 'profile' && (
                <form onSubmit={handleSaveProfile} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <h2 style={{ fontFamily: 'var(--f-heading)', margin: 0 }}>
                    Thông Tin Hồ Sơ &amp; Địa Chỉ Mặc Định
                  </h2>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
                    <div>
                      <label className={theme.fieldLabel}>Họ và tên</label>
                      <input name="fullName" defaultValue={user.fullName} className={theme.inputField} />
                    </div>
                    <div>
                      <label className={theme.fieldLabel}>Số điện thoại</label>
                      <input name="phone" defaultValue={user.phone} className={theme.inputField} />
                    </div>
                  </div>
                  <div>
                    <label className={theme.fieldLabel}>Địa chỉ giao món mặc định (tự điền ở Checkout)</label>
                    <input
                      name="defaultAddress"
                      defaultValue={user.defaultAddress}
                      placeholder="Nhập địa chỉ nhà hoặc văn phòng của bạn..."
                      className={theme.inputField}
                    />
                  </div>
                  <div>
                    <label className={theme.fieldLabel}>Dòng rượu vang yêu thích</label>
                    <input
                      name="favoriteWine"
                      defaultValue={user.favoriteWine}
                      className={theme.inputField}
                    />
                  </div>
                  {profileError && (
                    <div className={theme.alertError} role="alert">
                      {profileError}
                    </div>
                  )}
                  {profileSaved && (
                    <div className={theme.alertSuccess}>✓ Đã cập nhật thông tin hồ sơ thành công!</div>
                  )}
                  <div>
                    <button type="submit" className={theme.btnPrimary}>
                      Lưu Thay Đổi Hồ Sơ
                    </button>
                  </div>
                </form>
              )}

              {activeTab === 'orders' && (
                <div>
                  <h2 style={{ fontFamily: 'var(--f-heading)', margin: '0 0 16px' }}>
                    Lịch Sử Đơn Món Đã Tạo (Lưu Cục Bộ Trình Duyệt)
                  </h2>
                  {draftOrders.length === 0 ? (
                    <div className={theme.stateBox}>
                      <p style={{ margin: '0 0 16px', color: 'var(--c-muted)' }}>
                        Bạn chưa có đơn nháp nào. Hãy chọn món tại Thực đơn và hoàn tất tại trang
                        Thanh toán!
                      </p>
                      <Link to="/menu" className={theme.btnPrimary}>
                        Đặt Món Đầu Tiên
                      </Link>
                    </div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                      {draftOrders.map((ord) => (
                        <div key={ord.draftId} className={styles.historyCard}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                            <strong>Mã phiếu: {ord.draftId}</strong>
                            <span className={theme.badgeLimited}>
                              Đơn nháp cục bộ · {ord.createdAt}
                            </span>
                          </div>
                          <p style={{ margin: '8px 0', fontSize: 14.5 }}>
                            {ord.items.map((i) => `${i.quantity}× ${i.name}`).join(', ')}
                          </p>
                          <div style={{ fontSize: 13.5, color: 'var(--c-muted)' }}>
                            {ord.addressOrPickupInfo} · {ord.paymentMethodLabel}
                          </div>
                          <div style={{ marginTop: 8, fontWeight: 700, color: 'var(--c-primary)' }}>
                            Tổng dự kiến: {formatVnd(ord.totalAmount)}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'bookings' && (
                <div>
                  <h2 style={{ fontFamily: 'var(--f-heading)', margin: '0 0 16px' }}>
                    Lịch Đặt Bàn Đã Lưu
                  </h2>
                  {bookings.length === 0 ? (
                    <div className={theme.stateBox}>
                      <p style={{ margin: '0 0 16px', color: 'var(--c-muted)' }}>
                        Bạn chưa tạo phiếu đặt bàn nào trên thiết bị này.
                      </p>
                      <Link to="/booking" className={theme.btnPrimary}>
                        Đặt Bàn Ánh Nến Ngay
                      </Link>
                    </div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                      {bookings.map((bk) => (
                        <div key={bk.bookingRef} className={styles.historyCard}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                            <strong>{bk.bookingRef}</strong>
                            <span className={theme.badgeAvailable}>
                              {bk.date} lúc {bk.timeSlot}
                            </span>
                          </div>
                          <p style={{ margin: '6px 0 0', fontSize: 14.5 }}>
                            {bk.guests} khách · Khu vực: <strong>{bk.seatingArea}</strong> ({bk.occasion})
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
