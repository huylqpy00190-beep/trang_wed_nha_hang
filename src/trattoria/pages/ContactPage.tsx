import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from 'lucide-react';
import { useDocumentTheme } from '../../hooks/useDocumentTheme';
import { SpotlightCard } from '../../components/reactbits';
import { ScrollReveal } from '../motion/MotionPrimitives';
import theme from '../styles/TrattoriaTheme.module.css';
import styles from './ExtraPages.module.css';

export const ContactPage: React.FC = () => {
  useDocumentTheme('Liên Hệ & Bản Đồ Chỉ Đường — Casa Fiorentina', '#f7f1e5');
  const [name, setName] = useState('');
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [topic, setTopic] = useState('Tư vấn đặt tiệc riêng / Sự kiện công ty');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const [sentDone, setSentDone] = useState(false);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Vui lòng nhập họ tên người liên hệ.');
      return;
    }
    if (emailOrPhone.trim().length < 6) {
      setError('Vui lòng nhập Email hoặc Số điện thoại để nhà hàng phản hồi.');
      return;
    }
    if (message.trim().length < 10) {
      setError('Nội dung lời nhắn cần tối thiểu 10 ký tự.');
      return;
    }
    setError('');
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSentDone(true);
      setMessage('');
    }, 300);
  };

  return (
    <div>
      <div className={theme.pageMasthead}>
        <div className={theme.mastheadInner}>
          <div className={theme.breadcrumb}>
            <Link to="/trang-chu">Trang chủ</Link> <span>/</span> <span>Liên hệ &amp; Vị trí</span>
          </div>
          <span className={theme.italicEyebrow}>Contatti &amp; Orari · Luôn Sẵn Lòng Đón Tiếp</span>
          <h1 className={theme.pageTitle}>Địa Chỉ, Giờ Hoạt Động &amp; Kết Nối Trực Tiếp</h1>
        </div>
      </div>

      <div className={theme.container} style={{ paddingTop: 40 }}>
        {/* 3 Thẻ Thông Tin Nhanh */}
        <div className={styles.contactCardsRow}>
          <SpotlightCard
            theme="light"
            spotlightColor="rgba(168, 68, 42, 0.15)"
            style={{ padding: 0, borderRadius: 14, '--spotlight-card-surface': 'transparent', '--spotlight-card-shadow': 'none' } as React.CSSProperties}
          >
            <div className={styles.infoCard} style={{ height: '100%' }}>
              <MapPin size={22} color="#a8442a" />
              <h3>Địa Chỉ Nhà Hàng</h3>
              <p>26 Thảo Điền, Phường Thảo Điền, TP. Thủ Đức, TP. Hồ Chí Minh</p>
              <small>Có bãi đỗ xe ô tô miễn phí &amp; nhân viên mở cửa đón khách</small>
            </div>
          </SpotlightCard>
          <SpotlightCard
            theme="light"
            spotlightColor="rgba(74, 93, 63, 0.15)"
            style={{ padding: 0, borderRadius: 14, '--spotlight-card-surface': 'transparent', '--spotlight-card-shadow': 'none' } as React.CSSProperties}
          >
            <div className={styles.infoCard} style={{ height: '100%' }}>
              <Phone size={22} color="#4a5d3f" />
              <h3>Điện Thoại Liên Hệ</h3>
              <p>Lễ tân đặt bàn: (028) 3744 6688</p>
              <p>Hotline giao món &amp; Sự kiện: 0909 861 986</p>
            </div>
          </SpotlightCard>
          <SpotlightCard
            theme="light"
            spotlightColor="rgba(94, 25, 36, 0.15)"
            style={{ padding: 0, borderRadius: 14, '--spotlight-card-surface': 'transparent', '--spotlight-card-shadow': 'none' } as React.CSSProperties}
          >
            <div className={styles.infoCard} style={{ height: '100%' }}>
              <Mail size={22} color="#5e1924" />
              <h3>Hộp Thư Điện Tử</h3>
              <p>Đặt bàn &amp; CSKH: ciao@casafiorentina.vn</p>
              <p>Tiệc riêng &amp; Hầm vang: eventi@casafiorentina.vn</p>
            </div>
          </SpotlightCard>
        </div>

        <div className={styles.contactMainGrid}>
          {/* Bản Đồ Minh Họa Trực Quan + Bảng Giờ Hoạt Động */}
          <ScrollReveal variant="glide-left">
            <div className={styles.mapFrame}>
              <div className={styles.illustratedMapCanvas} role="img" aria-label="Sơ đồ chỉ đường khu vực 26 Thảo Điền TP.HCM">
                <svg viewBox="0 0 600 320" preserveAspectRatio="xMidYMid slice" className={styles.illustratedMapSvg}>
                  {/* Sông Sài Gòn uốn lượn */}
                  <path
                    d="M -20 55 C 120 15, 250 95, 390 45 C 490 10, 560 40, 620 25 L 620 0 L -20 0 Z"
                    fill="#bcd6e6"
                  />
                  <text x="42" y="34" fill="#3a6682" fontSize="12" fontStyle="italic" fontFamily="Lora, serif">
                    Sông Sài Gòn · Saigon River
                  </text>

                  {/* Mạng lưới đường nội khu Thảo Điền */}
                  <g stroke="#fbf8f1" strokeWidth="10" fill="none" strokeLinecap="round">
                    <path d="M 30 290 L 560 95" />
                    <path d="M 140 60 L 265 305" />
                    <path d="M 330 48 L 435 295" />
                    <path d="M 70 165 L 540 215" />
                  </g>
                  {/* Xa Lộ Hà Nội & Tuyến Metro Số 1 */}
                  <path d="M -10 285 L 610 250" stroke="#d5b893" strokeWidth="16" fill="none" />
                  <path d="M -10 285 L 610 250" stroke="#7c5b3e" strokeWidth="2" strokeDasharray="8 6" fill="none" />
                  <text x="365" y="286" fill="#5d4632" fontSize="11.5" fontWeight="600">
                    Tuyến Metro Số 1 · Ga Thảo Điền (500m)
                  </text>
                  <text x="112" y="156" fill="#6e5a52" fontSize="11.5" transform="rotate(6 112 156)">
                    Đường Xuân Thủy
                  </text>
                  <text x="228" y="135" fill="#6e5a52" fontSize="11.5" transform="rotate(63 228 135)">
                    Đường Thảo Điền
                  </text>

                  {/* Điểm ghim Casa Fiorentina 26 Thảo Điền */}
                  <circle cx="298" cy="176" r="28" fill="rgba(168, 68, 42, 0.18)" />
                  <circle cx="298" cy="176" r="14" fill="#a8442a" stroke="#fbf8f1" strokeWidth="3" />
                  <circle cx="298" cy="176" r="4.5" fill="#fbf8f1" />
                  <rect x="188" y="114" width="220" height="38" rx="19" fill="#2b1e1a" />
                  <text x="298" y="138" textAnchor="middle" fill="#f7f1e5" fontSize="12.5" fontWeight="600" fontFamily="Lora, serif">
                    📍 26 Thảo Điền · Casa Fiorentina
                  </text>
                </svg>
              </div>
              <div className={styles.mapCaption}>
                <span>📍 Casa Fiorentina · 26 Thảo Điền (Cách ga Metro Thảo Điền 500m)</span>
                <a
                  href="https://www.openstreetmap.org/?mlat=10.8055&mlon=106.7350#map=16/10.8055/106.7350"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Mở bản đồ lớn ↗
                </a>
              </div>
            </div>

            <div className={styles.hoursBox}>
              <h2 style={{ fontFamily: 'var(--f-heading)', fontSize: 21, margin: '0 0 12px' }}>
                <Clock size={18} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                Giờ Hoạt Động Trong Tuần
              </h2>
              <table className={styles.hoursTable}>
                <tbody>
                  <tr>
                    <td>Thứ Hai – Thứ Năm</td>
                    <td>Trưa 11:00 – 14:30 · Tối 17:00 – 22:30</td>
                  </tr>
                  <tr>
                    <td>Thứ Sáu</td>
                    <td>Trưa 11:00 – 14:30 · Tối 17:00 – 23:30 (Nhạc Violin Live)</td>
                  </tr>
                  <tr>
                    <td>Thứ Bảy &amp; Chủ Nhật</td>
                    <td>Mở thông suốt 10:30 – 23:00 (Phục vụ Brunch Gia Đình)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </ScrollReveal>

          {/* Biểu Mẫu Gửi Lời Nhắn / Yêu Cầu Báo Giá Tiệc */}
          <ScrollReveal variant="glide-right" delayMs={100}>
            <div className={styles.contactFormCard}>
            <h2 style={{ fontFamily: 'var(--f-heading)', fontSize: 24, margin: '0 0 8px' }}>
              Gửi Lời Nhắn Cho Quản Lý Nhà Hàng
            </h2>
            <p style={{ color: 'var(--c-muted)', fontSize: 15, margin: '0 0 18px' }}>
              Dành cho góp ý dịch vụ, đặt phòng VIP đoàn đông hoặc hợp tác sự kiện rượu vang.
            </p>

            {sentDone ? (
              <div className={theme.alertSuccess}>
                <CheckCircle2 size={20} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                <strong>Cảm ơn {name}! Lời nhắn đã được ghi nhận.</strong>
                <p style={{ margin: '8px 0 14px', color: '#2b1e1a' }}>
                  Bộ phận Chăm sóc Thực khách sẽ phản hồi qua <strong>{emailOrPhone}</strong> trong
                  giờ làm việc gần nhất.
                </p>
                <button
                  type="button"
                  className={theme.btnOutline}
                  onClick={() => setSentDone(false)}
                >
                  Gửi thêm lời nhắn khác
                </button>
              </div>
            ) : (
              <form onSubmit={handleSend} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div>
                  <label className={theme.fieldLabel}>Họ và tên của bạn *</label>
                  <input
                    className={theme.inputField}
                    placeholder="Nguyễn Thanh Tùng"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div>
                  <label className={theme.fieldLabel}>Số điện thoại hoặc Email nhận phản hồi *</label>
                  <input
                    className={theme.inputField}
                    placeholder="0909... hoặc email@..."
                    value={emailOrPhone}
                    onChange={(e) => setEmailOrPhone(e.target.value)}
                  />
                </div>
                <div>
                  <label className={theme.fieldLabel}>Chủ đề quan tâm</label>
                  <select
                    className={theme.inputField}
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                  >
                    <option>Tư vấn đặt tiệc riêng / Sự kiện công ty</option>
                    <option>Hỏi về thực đơn chay / Dị ứng thực phẩm</option>
                    <option>Tư vấn chọn rượu vang làm quà tặng</option>
                    <option>Góp ý chất lượng món ăn &amp; phục vụ</option>
                  </select>
                </div>
                <div>
                  <label className={theme.fieldLabel}>Nội dung chi tiết *</label>
                  <textarea
                    className={theme.textareaField}
                    placeholder="Chia sẻ yêu cầu của quý khách..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>
                {error && <div className={theme.alertError}>{error}</div>}
                <button type="submit" disabled={sending} className={theme.btnPrimary}>
                  {sending ? (
                    <>
                      <span className={theme.btnSpinner} /> Đang gửi...
                    </>
                  ) : (
                    <>
                      <Send size={15} /> Gửi Thông Tin Liên Hệ
                    </>
                  )}
                </button>
              </form>
            )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
};
