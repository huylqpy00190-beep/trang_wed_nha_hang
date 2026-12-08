import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Check, Copy, Sparkles, Ticket } from 'lucide-react';
import { formatVnd, useDocumentTheme } from '../../hooks/useDocumentTheme';
import { ClickSpark, ShinyText, SpotlightCard } from '../../components/reactbits';
import { useTrattoria } from '../context/TrattoriaStore';
import { TRATTORIA_MEDIA, TRATTORIA_VOUCHERS } from '../data/trattoriaData';
import { ScrollReveal, TuscanMarquee } from '../motion/MotionPrimitives';
import theme from '../styles/TrattoriaTheme.module.css';
import styles from './ExtraPages.module.css';

export const PromotionPage: React.FC = () => {
  useDocumentTheme('Ưu Đãi & Mã Giảm Giá — Casa Fiorentina', '#f7f1e5');
  const { subtotal, applyVoucherCode, appliedVoucher } = useTrattoria();
  const navigate = useNavigate();

  const [tab, setTab] = useState<'all' | 'order' | 'booking' | 'member'>('all');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const vouchers = TRATTORIA_VOUCHERS.filter((v) => tab === 'all' || v.category === tab);

  const handleCopy = (code: string) => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopiedCode(code);
    setTimeout(() => setCopiedCode((p) => (p === code ? null : p)), 1600);
  };

  const handleApplyToCart = (code: string, minAmt: number) => {
    if (subtotal === 0) {
      setFeedback({
        type: 'err',
        text: `Giỏ hàng hiện đang trống (0,00 €). Hãy chọn món đạt từ ${formatVnd(minAmt)} rồi áp mã ${code} nhé!`,
      });
      return;
    }
    const ok = applyVoucherCode(code);
    if (ok) {
      setFeedback({
        type: 'ok',
        text: `Đã áp dụng mã ${code} thành công vào Giỏ bàn ăn của bạn!`,
      });
      setTimeout(() => navigate('/cart'), 900);
    } else {
      setFeedback({
        type: 'err',
        text: `Giỏ hàng hiện tại (${formatVnd(subtotal)}) chưa đủ mức tối thiểu ${formatVnd(minAmt)} của mã ${code}.`,
      });
    }
  };

  return (
    <div>
      <div className={theme.pageMasthead}>
        <div className={theme.mastheadInner}>
          <div className={theme.breadcrumb}>
            <Link to="/trang-chu">Trang chủ</Link> <span>/</span> <span>Ưu đãi &amp; Khuyến mãi</span>
          </div>
          <span className={theme.italicEyebrow}>
            <ShinyText color="#8c3b2b" shineColor="#d49a38" speed={4} trigger="view">
              Offerte Speciali · Quà Tặng Dành Cho Thực Khách
            </ShinyText>
          </span>
          <h1 className={theme.pageTitle}>Chương Trình Khuyến Mãi &amp; Mã Giảm Giá Trực Tuyến</h1>
        </div>
      </div>

      <TuscanMarquee
        tone="wine"
        items={[
          'MÃ NONNA2EUR: GIẢM NGAY 2,00 € ĐƠN TỪ 14,00 €',
          'MÃ APERITIVO15: GIẢM 15% BÀN TIỆC PASTA & PIZZA',
          'GIỜ VÀNG 17:00 – 19:00: TẶNG KHAY BRUSCHETTA LÒ CỦI',
          'MIỄN PHÍ VIẾT CHỮ KỶ NIỆM LÊN BÁNH TIRAMISU',
        ]}
      />

      <div className={theme.container} style={{ paddingTop: 40 }}>
        {/* Chiến dịch nổi bật */}
        <section className={styles.featuredPromoHero}>
          <div>
            <span style={{ color: '#f3d5b5', fontFamily: 'var(--f-heading)', fontStyle: 'italic' }}>
              <Sparkles size={15} style={{ verticalAlign: 'middle', marginRight: 6 }} />
              Khung Giờ Hoàng Hôn Ý · 17:00 – 19:00 Mỗi Ngày
            </span>
            <h2 className={theme.sectionTitle} style={{ color: '#f7f1e5' }}>
              L’Ora dell’Aperitivo: Tặng Khay Bruschetta 3 Vị &amp; Trang Trí Hoa Kỷ Niệm Miễn Phí!
            </h2>
            <p style={{ color: '#efe5d4', margin: '0 0 22px' }}>
              Áp dụng cho mọi bàn đặt trước khung giờ 17:00 – 19:00 khi gọi từ 2 ly vang Ý hoặc 1
              chai vang bất kỳ tại nhà hàng.
            </p>
            <Link
              to="/booking"
              className={theme.btnPrimary}
              style={{ background: '#f7f1e5', color: '#5e1924' }}
            >
              Đặt Bàn Giờ Vàng Aperitivo Ngay
            </Link>
          </div>
          <img src={TRATTORIA_MEDIA.wineCellar} alt="Aperitivo Wine Hour" />
        </section>

        {/* Bộ lọc nhóm mã giảm giá */}
        <div style={{ marginTop: 48, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 14 }}>
          <h2 className={theme.sectionTitle} style={{ margin: 0 }}>
            Kho Mã Giảm Giá Đơn Đặt Món
          </h2>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {[
              { id: 'all', label: 'Tất cả ưu đãi' },
              { id: 'order', label: 'Đặt món Online' },
              { id: 'member', label: 'Thành viên Gia đình' },
              { id: 'booking', label: 'Sự kiện Sắp mở' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                className={tab === t.id ? theme.btnPrimary : theme.btnOutline}
                style={{ height: 38, padding: '0 16px', fontSize: 13.5 }}
                onClick={() => setTab(t.id as typeof tab)}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {feedback && (
          <div
            className={feedback.type === 'ok' ? theme.alertSuccess : theme.alertNotice}
            style={{ marginTop: 18, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}
          >
            <span>{feedback.text}</span>
            {feedback.type === 'err' && (
              <Link to="/menu" className={theme.btnPrimary} style={{ height: 36, padding: '0 16px', fontSize: 13 }}>
                Chọn Món Ngay
              </Link>
            )}
          </div>
        )}

        <div className={styles.voucherGrid}>
          {vouchers.map((v, idx) => {
            const isUpcoming = v.status !== 'active';
            const isCurrentlyApplied = appliedVoucher?.code === v.code;
            return (
              <ScrollReveal key={v.code} variant="coupon-fold" delayMs={idx * 80}>
                <SpotlightCard
                  theme="light"
                  spotlightColor="rgba(200, 130, 36, 0.2)"
                  borderGlow={0.45}
                  style={{
                    padding: 0,
                    borderRadius: 14,
                    '--spotlight-card-surface': 'transparent',
                    '--spotlight-card-shadow': 'none',
                  } as React.CSSProperties}
                >
                  <article className={styles.couponCard}>
                <div className={styles.couponStub}>
                  <Ticket size={24} />
                  <strong>{v.code}</strong>
                  <span>{isUpcoming ? 'SẮP MỞ' : 'ĐANG HIỆU LỰC'}</span>
                </div>

                <div className={styles.couponMain}>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                      <span style={{ fontSize: 12.5, color: 'var(--c-muted)' }}>
                        Đơn tối thiểu: {formatVnd(v.minOrderAmount)}
                      </span>
                      <span style={{ fontSize: 12.5, color: 'var(--c-primary)', fontWeight: 600 }}>
                        HSD: {v.validUntil}
                      </span>
                    </div>
                    <h3>{v.title}</h3>
                    <p>{v.subtitle}</p>
                    <small style={{ color: 'var(--c-muted)' }}>{v.conditions}</small>
                  </div>

                  <div className={styles.couponActions}>
                    <button
                      type="button"
                      className={theme.btnOutline}
                      style={{ height: 38, padding: '0 14px', fontSize: 13 }}
                      onClick={() => handleCopy(v.code)}
                    >
                      {copiedCode === v.code ? (
                        <>
                          <Check size={14} /> Đã chép mã
                        </>
                      ) : (
                        <>
                          <Copy size={14} /> Sao chép mã
                        </>
                      )}
                    </button>

                    <ClickSpark sparkColor="#a8442a" sparkCount={7} sparkRadius={18} duration={360} disabled={isUpcoming}>
                      <button
                        type="button"
                        disabled={isUpcoming}
                        className={theme.btnPrimary}
                        style={{ height: 38, padding: '0 16px', fontSize: 13 }}
                        onClick={() => handleApplyToCart(v.code, v.minOrderAmount)}
                      >
                        {isUpcoming
                          ? 'Chưa mở áp dụng'
                          : isCurrentlyApplied
                            ? '✓ Đang áp dụng trong Giỏ'
                            : 'Áp dụng vào Giỏ'}
                      </button>
                    </ClickSpark>
                  </div>
                </div>
                  </article>
                </SpotlightCard>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </div>
  );
};
