import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, Flame, HeartHandshake, X } from 'lucide-react';
import { IMG } from '../../data/conceptsCatalog';
import { useDocumentTheme } from '../../hooks/useDocumentTheme';
import { TRATTORIA_MEDIA } from '../data/trattoriaData';
import { GlareHover, LocalizedBlurText, ShinyText } from '../../components/reactbits';
import { ParallaxLayer, ScrollReveal } from '../motion/MotionPrimitives';
import theme from '../styles/TrattoriaTheme.module.css';
import styles from './ExtraPages.module.css';

const SPACES = [
  { id: 's1', zone: 'dining', title: 'Sảnh Chính Ánh Nến Ấm Cúng', img: TRATTORIA_MEDIA.diningRoom },
  { id: 's2', zone: 'kitchen', title: 'Bàn Gỗ Sồi Cán Bột Pasta Tươi Mỗi Sáng', img: TRATTORIA_MEDIA.chefPasta },
  { id: 's3', zone: 'cellar', title: 'Hầm Rượu Vang Ý 180 Nhãn Cổ Điển', img: TRATTORIA_MEDIA.wineCellar },
  { id: 's4', zone: 'garden', title: 'Sân Vườn Cây Ô-liu & Đèn Vàng Hoàng Hôn', img: TRATTORIA_MEDIA.patioGarden },
  { id: 's5', zone: 'kitchen', title: 'Lò Gạch Củi Sồi 450°C Nhập Nguyên Khối Từ Napoli', img: IMG.italian.hero },
  { id: 's6', zone: 'dining', title: 'Phòng Kín Firenze Salon Cho Tiệc Kỷ Niệm', img: TRATTORIA_MEDIA.candleSalon },
];

export const AboutPage: React.FC = () => {
  useDocumentTheme('Câu Chuyện Gia Tộc & Đội Ngũ — Casa Fiorentina', '#f7f1e5');
  const [spaceFilter, setSpaceFilter] = useState<'all' | 'dining' | 'kitchen' | 'cellar' | 'garden'>('all');
  const [lightboxImg, setLightboxImg] = useState<{ title: string; img: string } | null>(null);

  useEffect(() => {
    if (!lightboxImg) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxImg(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxImg]);

  const visibleSpaces = SPACES.filter((s) => spaceFilter === 'all' || s.zone === spaceFilter);

  return (
    <div>
      <div className={theme.pageMasthead}>
        <div className={theme.mastheadInner}>
          <div className={theme.breadcrumb}>
            <Link to="/trang-chu">Trang chủ</Link> <span>/</span> <span>Về Casa Fiorentina</span>
          </div>
          <span className={theme.italicEyebrow}>
            <ShinyText color="#8c3b2b" shineColor="#d49a38" speed={4} trigger="view">
              Dal 1986 · Từ Đồi Nho Firenze Đến Sài Gòn
            </ShinyText>
          </span>
          <h1 className={theme.pageTitle}>
            <LocalizedBlurText
              text="Câu Chuyện Gia Đình, Không Gian & Những Người Giữ Lửa"
              blur={5}
              distance={10}
              delay={40}
              stepDuration={0.28}
            />
          </h1>
        </div>
      </div>

      <div className={theme.container} style={{ paddingTop: 44 }}>
        {/* Editorial Intro + Timeline */}
        <section className={styles.aboutIntroGrid}>
          <ScrollReveal variant="glide-left">
            <span className={theme.italicEyebrow}>Triết Lý Của Bà Nonna Sofia</span>
            <h2 className={theme.sectionTitle}>
              “Một đĩa Pasta chân thành chỉ cần bột mì tốt, trứng mới và đôi bàn tay kiên nhẫn.”
            </h2>
            <p style={{ color: 'var(--c-muted)' }}>
              Tại Casa Fiorentina, chúng tôi không chạy theo ẩm thực công nghiệp. Mỗi khối bột Pizza
              được nuôi bằng men cái tự nhiên *Lievito Madre* truyền từ năm 1986, nghỉ lạnh đủ 72
              tiếng trước khi gặp ngọn lửa gỗ sồi đỏ rực.
            </p>

            <div className={styles.timelineList}>
              <div>
                <strong>1986 · Ngoại ô Firenze, Ý</strong>
                <p>Bà Nonna Sofia mở quán Trattoria 8 bàn đầu tiên phục vụ mì trứng làm tay cho dân làng.</p>
              </div>
              <div>
                <strong>2008 · Hầm Vang Gia Tộc</strong>
                <p>Thế hệ thứ hai hợp tác trực tiếp với 14 điền trang nho hữu cơ tại vùng Chianti &amp; Piemonte.</p>
              </div>
              <div>
                <strong>2019 · Ngôi Nhà Thảo Điền, Sài Gòn</strong>
                <p>Xây dựng chiếc lò gạch củi Napoli nặng 2,8 tấn và khu vườn ô-liu ấm cúng giữa lòng thành phố.</p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="arch-unveil" delayMs={110}>
            <ParallaxLayer speed={0.06} maxShift={18} className={styles.tallArchPhoto}>
              <img src={TRATTORIA_MEDIA.chefMain} alt="Bếp trưởng Casa Fiorentina" />
            </ParallaxLayer>
          </ScrollReveal>
        </section>

        {/* Giá trị cốt lõi */}
        <section className={styles.pillarsRow}>
          <div>
            <Flame size={24} color="#a8442a" />
            <h3>Thủ Công 100% Mỗi Sáng</h3>
            <p>Tuyệt đối không dùng đế bánh đông lạnh hay mì khô đóng gói đại trà cho dòng Pasta tươi.</p>
          </div>
          <div>
            <Award size={24} color="#4a5d3f" />
            <h3>Nguyên Liệu DOP Chính Ngạch</h3>
            <p>Cà chua San Marzano, phô mai Parmigiano 36 tháng và má heo Guanciale chuẩn chứng nhận Ý.</p>
          </div>
          <div>
            <HeartHandshake size={24} color="#5e1924" />
            <h3>Hiếu Khách Như Người Nhà</h3>
            <p>Mỗi bàn tiệc kỷ niệm đều được ghi nhớ sở thích riêng như đón người thân trở về nhà.</p>
          </div>
        </section>

        {/* Thư viện Hình ảnh Không gian tương tác */}
        <section style={{ marginTop: 64 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16 }}>
            <div>
              <span className={theme.italicEyebrow}>Galleria degli Spazi · Góc Nhìn Thực Tế</span>
              <h2 className={theme.sectionTitle} style={{ marginBottom: 0 }}>
                Khám Phá Không Gian Nhà Hàng
              </h2>
            </div>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {[
                { id: 'all', label: 'Tất cả góc' },
                { id: 'dining', label: 'Phòng ăn & VIP' },
                { id: 'kitchen', label: 'Lò củi & Bếp bột' },
                { id: 'cellar', label: 'Hầm rượu vang' },
                { id: 'garden', label: 'Sân vườn Ô-liu' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  className={spaceFilter === tab.id ? theme.btnPrimary : theme.btnOutline}
                  style={{ height: 38, padding: '0 16px', fontSize: 13.5 }}
                  onClick={() => setSpaceFilter(tab.id as typeof spaceFilter)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.spaceGalleryGrid}>
            {visibleSpaces.map((sp, idx) => (
              <ScrollReveal key={sp.id} variant="card-cascade" delayMs={idx * 65}>
                <GlareHover
                  width="100%"
                  borderRadius="14px"
                  borderColor="transparent"
                  glareColor="#fff8e8"
                  glareOpacity={0.24}
                  variant="sheen"
                  mode="hover"
                >
                  <button
                    type="button"
                    className={styles.spaceTile}
                    style={{ width: '100%' }}
                    onClick={() => setLightboxImg({ title: sp.title, img: sp.img })}
                  >
                    <img src={sp.img} alt={sp.title} loading="lazy" />
                    <span>{sp.title}</span>
                  </button>
                </GlareHover>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* Đội ngũ Đầu bếp & Sommelier */}
        <section style={{ marginTop: 68 }}>
          <span className={theme.italicEyebrow}>La Nostra Squadra · Linh Hồn Của Căn Bếp</span>
          <h2 className={theme.sectionTitle}>Đội Ngũ Nghệ Nhân Ẩm Thực &amp; Rượu Vang</h2>

          <div className={styles.teamGrid}>
            {[
              {
                name: 'Chef Lorenzo Bianchi',
                role: 'Executive Chef · 22 năm kinh nghiệm tại Firenze & Milano',
                bio: 'Người trực tiếp canh lửa lò gỗ sồi và sáng tạo thực đơn nấm Truffle theo mùa.',
                img: TRATTORIA_MEDIA.chefMain,
              },
              {
                name: 'Nghệ nhân Giulia Romano',
                role: 'Mastro Pastaio · Trưởng quầy Pasta tươi thủ công',
                bio: 'Đôi bàn tay cán hơn 40kg bột Semolina trứng tươi mỗi tuần với độ dày chuẩn xác đến từng milimet.',
                img: TRATTORIA_MEDIA.chefPasta,
              },
              {
                name: 'Sommelier Trần Minh Khang',
                role: 'Head Sommelier · Chứng chỉ WSET Level 3 Italian Wines',
                bio: 'Người tuyển chọn 180 nhãn vang DOCG và thiết kế gợi ý ghép đôi rượu vang cho từng đĩa ăn.',
                img: TRATTORIA_MEDIA.wineCellar,
              },
            ].map((member, idx) => (
              <ScrollReveal key={member.name} variant="card-cascade" delayMs={idx * 85}>
                <article className={styles.teamCard}>
                  <img src={member.img} alt={member.name} />
                  <div>
                    <h3>{member.name}</h3>
                    <strong>{member.role}</strong>
                    <p>{member.bio}</p>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </section>
      </div>

      {/* Lightbox xem ảnh lớn (Hỗ trợ phím ESC, khóa cuộn nền & vùng đóng 44px) */}
      {lightboxImg && (
        <div
          className={styles.lightboxBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImg.title}
          onClick={() => setLightboxImg(null)}
        >
          <div className={styles.lightboxModal} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, gap: 12 }}>
              <strong style={{ fontFamily: 'var(--f-heading)', fontSize: 18 }}>
                {lightboxImg.title}
              </strong>
              <button
                type="button"
                className={theme.btnOutline}
                style={{ height: 42, padding: '0 14px' }}
                onClick={() => setLightboxImg(null)}
              >
                <X size={16} /> Đóng
              </button>
            </div>
            <img src={lightboxImg.img} alt={lightboxImg.title} />
          </div>
        </div>
      )}
    </div>
  );
};
