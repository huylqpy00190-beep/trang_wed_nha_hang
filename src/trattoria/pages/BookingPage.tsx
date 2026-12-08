import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, CheckCircle2, Clock, Users } from 'lucide-react';
import { useDocumentTheme } from '../../hooks/useDocumentTheme';
import { BorderGlow, ClickSpark, ShinyText } from '../../components/reactbits';
import { useTrattoria } from '../context/TrattoriaStore';
import { TRATTORIA_MEDIA } from '../data/trattoriaData';
import { ScrollReveal } from '../motion/MotionPrimitives';
import { TrattoriaBookingRecord } from '../types';
import theme from '../styles/TrattoriaTheme.module.css';
import styles from './BookingPage.module.css';

const SEATING_AREAS = [
  {
    id: 'Bàn Góc Nến Cạnh Hầm Rượu Vang',
    capacity: '2 – 4 khách',
    desc: 'Ánh nến ấm áp, yên tĩnh và lãng mạn bậc nhất cho đêm hẹn hò kỷ niệm.',
    photo: TRATTORIA_MEDIA.wineCellar,
  },
  {
    id: 'Ban Công Sân Vườn Cây Ô-liu',
    capacity: '2 – 6 khách',
    desc: 'Không gian thoáng gió dưới giàn đèn dây vàng ấm cúng lúc hoàng hôn.',
    photo: TRATTORIA_MEDIA.patioGarden,
  },
  {
    id: 'Bàn Gia Đình Gần Lò Gạch Củi 450°C',
    capacity: '4 – 10 khách',
    desc: 'Trực tiếp ngắm nhìn nghệ nhân tung đế bánh Pizza và hương gỗ sồi thơm lừng.',
    photo: TRATTORIA_MEDIA.diningRoom,
  },
  {
    id: 'Phòng Riêng Firenze Salon (VIP)',
    capacity: '8 – 18 khách',
    desc: 'Phòng riêng tư cho tiệc sinh nhật gia đình hoặc tiếp đón đối tác.',
    photo: TRATTORIA_MEDIA.candleSalon,
  },
];

const TIME_SLOTS = [
  { time: '11:30', label: '11:30 (Trưa)', full: false },
  { time: '12:30', label: '12:30 (Trưa)', full: false },
  { time: '17:30', label: '17:30 (Aperitivo)', full: false },
  { time: '19:00', label: '19:00 (Sắp kín)', full: false },
  { time: '20:00', label: '20:00 (Đã kín bàn)', full: true },
  { time: '20:45', label: '20:45 (Tối muộn)', full: false },
];

function getLocalTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export const BookingPage: React.FC = () => {
  useDocumentTheme('Đặt Bàn Ánh Nến — Casa Fiorentina Trattoria', '#f7f1e5');
  const { user, bookings, createBooking } = useTrattoria();
  const today = getLocalTodayIso();

  const [guestName, setGuestName] = useState(user?.fullName || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [email, setEmail] = useState(user?.email || '');
  const [date, setDate] = useState(today);
  const [timeSlot, setTimeSlot] = useState('19:00');
  const [guests, setGuests] = useState(2);
  const [seatingArea, setSeatingArea] = useState(SEATING_AREAS[0].id);
  const [occasion, setOccasion] = useState('Dùng bữa tối thân mật');
  const [specialRequest, setSpecialRequest] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [confirmedSlip, setConfirmedSlip] = useState<TrattoriaBookingRecord | null>(null);

  const validate = () => {
    const next: Record<string, string> = {};
    if (guestName.trim().length < 2) next.guestName = 'Vui lòng nhập họ tên quý khách.';
    if (!/^(0|\+84|\+49|\+[1-9][0-9]{0,2})[0-9]{7,12}$/.test(phone.replace(/[\s\-()/]/g, ''))) {
      next.phone = 'Số điện thoại chưa hợp lệ (VD: +49 170 1234567 hoặc 0901234567).';
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Địa chỉ email chưa hợp lệ.';
    }
    if (!date) {
      next.date = 'Vui lòng chọn ngày dùng bữa.';
    } else if (date < today) {
      next.date = 'Không thể đặt bàn cho ngày trong quá khứ. Vui lòng chọn từ hôm nay trở đi.';
    }
    const pickedSlot = TIME_SLOTS.find((s) => s.time === timeSlot);
    if (!pickedSlot || pickedSlot.full) {
      next.timeSlot = 'Khung giờ này đã kín bàn. Vui lòng chọn khung giờ khác.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    setTimeout(() => {
      const rec = createBooking({
        guestName: guestName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        date,
        timeSlot,
        guests,
        seatingArea,
        occasion,
        specialRequest: specialRequest.trim(),
      });
      setSubmitting(false);
      setConfirmedSlip(rec);
    }, 320);
  };

  return (
    <div>
      <div className={theme.pageMasthead}>
        <div className={theme.mastheadInner}>
          <div className={theme.breadcrumb}>
            <Link to="/trang-chu">Trang chủ</Link> <span>/</span> <span>Đặt bàn trực tuyến</span>
          </div>
          <span className={theme.italicEyebrow}>
            <ShinyText color="#8c3b2b" shineColor="#d49a38" speed={4} trigger="view">
              Prenotazione Tavolo · Giữ Chỗ Trước Miễn Phí 15 Phút
            </ShinyText>
          </span>
          <h1 className={theme.pageTitle}>Đặt Bàn Đêm Ánh Nến &amp; Chọn Khu Vực Ngồi</h1>
          <p style={{ margin: 0, color: 'var(--c-muted)', maxWidth: 680 }}>
            Chọn không gian yêu thích và khung giờ dùng bữa. Quản lý sảnh của Casa Fiorentina sẽ giữ
            bàn miễn phí 15 phút tính từ giờ hẹn của quý khách.
          </p>
        </div>
      </div>

      <div className={`${theme.container} ${styles.bookingSplit}`}>
        {/* Cột Trái: Khám Phá 4 Không Gian Ngồi */}
        <ScrollReveal variant="glide-left">
          <h2 style={{ fontFamily: 'var(--f-heading)', fontSize: 22, margin: '0 0 16px' }}>
            1. Chọn Không Gian Thưởng Thức Ưa Thích
          </h2>
          <div className={styles.areaList}>
            {SEATING_AREAS.map((area) => {
              const selected = seatingArea === area.id;
              return (
                <button
                  key={area.id}
                  type="button"
                  className={`${styles.areaCard} ${selected ? styles.areaCardSelected : ''}`}
                  onClick={() => setSeatingArea(area.id)}
                >
                  <img src={area.photo} alt={area.id} />
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                      <strong>{area.id}</strong>
                      <span className={styles.capPill}>{area.capacity}</span>
                    </div>
                    <p>{area.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className={theme.alertNotice} style={{ marginTop: 22 }}>
            <strong>Lưu ý minh bạch hệ thống:</strong> Yêu cầu giữ bàn được ghi nhận trực tiếp trên
            phiên trình duyệt để xem trước và quản lý trong mục{' '}
            <Link to="/account" style={{ color: 'inherit', fontWeight: 700 }}>
              Tài khoản
            </Link>{' '}
            (chưa thu tiền cọc trực tuyến do hệ thống đang chạy ở chế độ Frontend chưa nối Backend).
          </div>
        </ScrollReveal>

        {/* Cột Phải: Biểu Mẫu Đặt Bàn */}
        <ScrollReveal variant="glide-right" delayMs={100}>
          <BorderGlow
            backgroundColor="#fbf7ee"
            borderRadius={18}
            glowColor="26 65 55"
            colors={['#a8442a', '#c88224', '#4a5d3f']}
            fillOpacity={0.14}
          >
            <div className={styles.formPanel} style={{ border: 'none', boxShadow: 'none' }}>
          <h2 style={{ fontFamily: 'var(--f-heading)', fontSize: 24, margin: '0 0 18px' }}>
            2. Thông Tin Giữ Bàn Của Quý Khách
          </h2>

          {confirmedSlip ? (
            <div className={theme.alertSuccess}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <CheckCircle2 size={20} />
                <strong>ĐÃ GHI NHẬN YÊU CẦU GIỮ BÀN · {confirmedSlip.bookingRef}</strong>
              </div>
              <p style={{ margin: '0 0 10px', color: '#2b1e1a' }}>
                Kính chào <strong>{confirmedSlip.guestName}</strong> ({confirmedSlip.phone}) — Bàn{' '}
                <strong>{confirmedSlip.guests} khách</strong> tại{' '}
                <em>{confirmedSlip.seatingArea}</em> lúc <strong>{confirmedSlip.timeSlot}</strong>{' '}
                ngày <strong>{confirmedSlip.date}</strong> đã được lưu vào phiếu hẹn.
              </p>
              <p style={{ fontSize: 13.5, color: '#5c5346', margin: '0 0 16px' }}>
                Trạng thái: Phiếu đặt bàn cục bộ chờ lễ tân nhà hàng gọi xác nhận (Không phát sinh
                trừ tiền).
              </p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className={theme.btnPrimary}
                  onClick={() => setConfirmedSlip(null)}
                >
                  Đặt Thêm Bàn Khác
                </button>
                <Link to="/menu" className={theme.btnOutline}>
                  Xem Trước Thực Đơn Tối Nay
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className={styles.twoCols}>
                <div>
                  <label className={theme.fieldLabel}>
                    <Calendar size={14} style={{ verticalAlign: 'middle' }} /> Ngày dùng bữa *
                  </label>
                  <input
                    type="date"
                    min={today}
                    className={`${theme.inputField} ${errors.date ? theme.inputError : ''}`}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                  />
                  {errors.date && <span className={styles.errMsg}>{errors.date}</span>}
                </div>

                <div>
                  <label className={theme.fieldLabel}>
                    <Users size={14} style={{ verticalAlign: 'middle' }} /> Số lượng thực khách *
                  </label>
                  <select
                    className={theme.inputField}
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                  >
                    {[1, 2, 3, 4, 5, 6, 8, 10, 12, 16].map((n) => (
                      <option key={n} value={n}>
                        {n} khách {n === 2 ? '(Bàn đôi lãng mạn)' : ''}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div style={{ marginTop: 16 }}>
                <label className={theme.fieldLabel}>
                  <Clock size={14} style={{ verticalAlign: 'middle' }} /> Chọn khung giờ phục vụ *
                </label>
                <div className={styles.slotGrid}>
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot.time}
                      type="button"
                      disabled={slot.full}
                      className={`${styles.slotBtn} ${timeSlot === slot.time ? styles.slotBtnActive : ''}`}
                      onClick={() => setTimeSlot(slot.time)}
                    >
                      {slot.label}
                    </button>
                  ))}
                </div>
                {errors.timeSlot && (
                  <span className={styles.errMsg} role="alert">
                    {errors.timeSlot}
                  </span>
                )}
              </div>

              <div className={styles.twoCols} style={{ marginTop: 16 }}>
                <div>
                  <label className={theme.fieldLabel}>Họ và tên người đặt *</label>
                  <input
                    type="text"
                    autoComplete="name"
                    aria-invalid={Boolean(errors.guestName)}
                    className={`${theme.inputField} ${errors.guestName ? theme.inputError : ''}`}
                    placeholder="VD: Nguyễn Minh Khuê"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                  />
                  {errors.guestName ? (
                    <span className={styles.errMsg} role="alert">
                      {errors.guestName}
                    </span>
                  ) : (
                    <span className={theme.fieldHelper}>Tên lễ tân sẽ xướng đón khi bạn tới sảnh.</span>
                  )}
                </div>

                <div>
                  <label className={theme.fieldLabel}>Số điện thoại liên hệ *</label>
                  <input
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    aria-invalid={Boolean(errors.phone)}
                    className={`${theme.inputField} ${errors.phone ? theme.inputError : ''}`}
                    placeholder="VD: 0909123456"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                  {errors.phone ? (
                    <span className={styles.errMsg} role="alert">
                      {errors.phone}
                    </span>
                  ) : (
                    <span className={theme.fieldHelper}>Nhập 10 chữ số (bắt đầu bằng 0 hoặc +84).</span>
                  )}
                </div>
              </div>

              <div className={styles.twoCols} style={{ marginTop: 16 }}>
                <div>
                  <label className={theme.fieldLabel}>Email nhận phiếu hẹn (Tùy chọn)</label>
                  <input
                    type="email"
                    className={`${theme.inputField} ${errors.email ? theme.inputError : ''}`}
                    placeholder="ban@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  {errors.email && <span className={styles.errMsg}>{errors.email}</span>}
                </div>

                <div>
                  <label className={theme.fieldLabel}>Dịp đặc biệt</label>
                  <select
                    className={theme.inputField}
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                  >
                    <option>Dùng bữa tối thân mật</option>
                    <option>Hẹn hò / Cầu hôn lãng mạn</option>
                    <option>Kỷ niệm ngày cưới / Sinh nhật</option>
                    <option>Họp mặt gia đình cuối tuần</option>
                    <option>Tiếp đón đối tác</option>
                  </select>
                </div>
              </div>

              <div style={{ marginTop: 16 }}>
                <label className={theme.fieldLabel}>
                  Ghi chú chuẩn bị bàn (Ghế trẻ em, hoa tươi, dị ứng thực phẩm...)
                </label>
                <textarea
                  className={theme.textareaField}
                  placeholder="VD: Nhờ nhà hàng chuẩn bị 1 ghế em bé và viết chữ chúc mừng sinh nhật lên bánh Tiramisu..."
                  value={specialRequest}
                  onChange={(e) => setSpecialRequest(e.target.value)}
                />
              </div>

              <ClickSpark sparkColor="#a8442a" sparkCount={8} sparkRadius={20} duration={380}>
                <button
                  type="submit"
                  disabled={submitting}
                  className={theme.btnPrimary}
                  style={{ width: '100%', marginTop: 20, height: 50 }}
                >
                  {submitting ? (
                    <>
                      <span className={theme.btnSpinner} /> Đang ghi nhận lịch đặt bàn...
                    </>
                  ) : (
                    'Xác Nhận Đặt Bàn Miễn Phí'
                  )}
                </button>
              </ClickSpark>
            </form>
          )}

          {/* Lịch sử đặt bàn trong phiên (có trạng thái Empty nếu chưa đặt) */}
          <div style={{ marginTop: 28, paddingTop: 20, borderTop: '1px solid var(--c-border)' }}>
            <strong style={{ fontFamily: 'var(--f-heading)', fontSize: 16 }}>
              Phiếu đặt bàn đã tạo trên thiết bị này ({bookings.length})
            </strong>
            {bookings.length === 0 ? (
              <p style={{ fontSize: 14, color: 'var(--c-muted)', margin: '6px 0 0' }}>
                Chưa có phiếu đặt bàn nào trong phiên làm việc hiện tại.
              </p>
            ) : (
              <div style={{ marginTop: 10, display: 'flex', flexDirection: 'column', gap: 8 }}>
                {bookings.slice(0, 2).map((b) => (
                  <div key={b.bookingRef} className={styles.miniHistoryRow}>
                    <span>
                      <strong>{b.bookingRef}</strong> · {b.date} lúc {b.timeSlot} ({b.guests} khách)
                    </span>
                    <span className={theme.badgeAvailable}>{b.seatingArea}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
            </div>
          </BorderGlow>
        </ScrollReveal>
      </div>
    </div>
  );
};
