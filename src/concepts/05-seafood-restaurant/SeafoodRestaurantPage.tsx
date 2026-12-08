import React, { useState } from 'react';
import { Anchor, RefreshCw } from 'lucide-react';
import { DemoNavigatorBar } from '../../components/shared/DemoNavigatorBar';
import {
  ConceptReveal,
  KineticTicker,
  ScrollProgressRibbon,
  SignatureAmbientCanvas,
  TiltGlowCard,
} from '../../components/shared/ConceptSignatureFx';
import {
  ChromaFrameCard,
  ConcaveShowcaseRail,
  LetterSwap3D,
  SilkAuroraCanvas,
} from '../../components/shared/ReactBitsProFx';
import { IMG } from '../../data/conceptsCatalog';
import { DishItem } from '../../types/concept';
import { formatVnd, scrollToSection, useDocumentTheme } from '../../hooks/useDocumentTheme';
import { useMenuFilter } from '../../hooks/useMenuFilter';
import { useCartEngine } from '../../hooks/useCartEngine';
import { useReservationEngine } from '../../hooks/useReservationEngine';
import styles from './SeafoodRestaurantPage.module.css';

const SEAFOOD_DISHES: DishItem[] = [
  {
    id: 'sea-1',
    name: 'Tôm Hùm Bông Nha Trang Đang Bơi Tại Bể',
    category: 'tomhum',
    price: 1680000,
    sizeSpec: 'Size 0.9 – 1.2 kg/con',
    description: 'Thịt trắng giòn ngọt lịm, tiết tôm pha rượu vang và đầu nấu cháo hạt sen miễn phí.',
    image: IMG.seafood.lobster,
    secondaryImage: IMG.seafood.shrimp,
    featured: true,
    cookingStyles: [
      { name: 'Hấp nước dừa tươi', extraFee: 0 },
      { name: 'Đút lò phô mai Pháp', extraFee: 85000 },
      { name: 'Cháy tỏi bơ hoàng kim', extraFee: 65000 },
    ],
  },
  {
    id: 'sea-2',
    name: 'Tôm Sú Biển Đánh Bắt Tự Nhiên Côn Đảo',
    category: 'tomhum',
    price: 790000,
    sizeSpec: 'Size 8 – 10 con/kg',
    description: 'Tôm biển tự nhiên vỏ bóng chắc gạch, tuyệt hảo khi nướng muối ớt xanh hoặc hấp sả.',
    image: IMG.seafood.shrimp,
    secondaryImage: IMG.seafood.lobster,
    featured: true,
    cookingStyles: [
      { name: 'Hấp sả ớt hiểm', extraFee: 0 },
      { name: 'Nướng muối ớt xanh', extraFee: 45000 },
      { name: 'Sốt me chua ngọt', extraFee: 50000 },
    ],
  },
  {
    id: 'sea-3',
    name: 'Hàu Sữa Pháp Fine de Claire Ướp Đá Bào',
    category: 'nhuyenthe',
    price: 480000,
    sizeSpec: 'Theo khay 10 con lớn',
    description: 'Vị mặn thanh mát của đại dương kết hợp hành tím ngâm giấm vang đỏ hoặc nướng mỡ hành.',
    image: IMG.seafood.oyster,
    secondaryImage: IMG.seafood.grilledFish,
    cookingStyles: [
      { name: 'Raw Bar chanh vàng tươi', extraFee: 0 },
      { name: 'Nướng mỡ hành đậu phộng', extraFee: 35000 },
      { name: 'Nướng phô mai chảy', extraFee: 55000 },
    ],
  },
  {
    id: 'sea-4',
    name: 'Cá Mú Đỏ Phú Quốc Câu Tay Nguyên Con',
    category: 'cabien',
    price: 960000,
    sizeSpec: 'Size 1.2 – 1.8 kg/con',
    description: 'Da cá dày giàu collagen, thịt trắng thơm ngọt hấp xì dầu Hồng Kông chuẩn vị tiệc lớn.',
    image: IMG.seafood.grilledFish,
    secondaryImage: IMG.seafood.rawFish,
    featured: true,
    cookingStyles: [
      { name: 'Hấp xì dầu Hồng Kông', extraFee: 40000 },
      { name: 'Phi-lê Sashimi + Xương nấu lẩu', extraFee: 95000 },
    ],
  },
];

export const SeafoodRestaurantPage: React.FC = () => {
  useDocumentTheme('HẢI TRÌNH ĐẠI DƯƠNG — Seafood Raw Bar Demo', '#f2f8fb');
  const { activeCategory, setActiveCategory, searchQuery, setSearchQuery, filteredDishes } =
    useMenuFilter(SEAFOOD_DISHES);
  const cart = useCartEngine('seafood');
  const resv = useReservationEngine('seafood', 'Sảnh Gia Đình Cạnh Bể Hải Sản Lớn');

  const [weightState, setWeightState] = useState<Record<string, number>>({});
  const [sauceState, setSauceState] = useState<Record<string, number>>({});
  const [showCookedPhoto, setShowCookedPhoto] = useState<Record<string, boolean>>({});

  return (
    <div className={styles.root}>
      <ScrollProgressRibbon gradient="linear-gradient(90deg, #0ea5e9, #0284c7, #ff6b4a)" />
      <SignatureAmbientCanvas persona="seafood" />
      <DemoNavigatorBar currentSlug="05-seafood-restaurant" positionOverride="bottom-left" />

      {/* 1. HEADER RIÊNG HAI TẦNG */}
      <KineticTicker
        items={[
          '⚓ TÀU CẬP BẾN 06:15 SÁNG NAY: TÔM HÙM BÔNG NHA TRANG (28 CON)',
          'CÁ MÚ ĐỎ PHÚ QUỐC CÂU TAY (16 CON ĐANG BƠI KHỎE TẠI BỂ)',
          'CAM KẾT CÂN RÁO NƯỚC BAO CHẮC THỊT 1 ĐỔI 1 NGAY TẠI BÀN',
          'HỆ THỐNG 12 PHÒNG VIP TIỆC ĐOÀN · HOTLINE 0908 888 999',
        ]}
        bg="#0b2545"
        color="#e0f2fe"
        accentColor="#ffd166"
        separator="🌊"
        speedSec={28}
      />

      <header className={styles.header}>
        <a href="#top" className={styles.logoMaritime}>
          HẢI TRÌNH ĐẠI DƯƠNG
        </a>
        <nav className={styles.navLinks}>
          <a href="#be-hai-san">Bảng Thời Giá Hôm Nay</a>
          <a href="#thuc-don">Chọn Kg &amp; Sốt Chế Biến</a>
          <a href="#gioi-thieu">Nguồn Biển</a>
          <a href="#uu-dai">Combo Tiệc</a>
          <a href="#dat-ban">Đặt Bàn Tiệc</a>
        </nav>
        <button
          type="button"
          className={styles.coralBtn}
          onClick={() => cart.setIsOpen(true)}
        >
          Bảng Tạm Tính ({cart.totalCount}) · {formatVnd(cart.totalAmount)}
        </button>
      </header>

      {/* 2. HERO SECTION RIÊNG */}
      <section id="top" className={styles.hero} style={{ position: 'relative', overflow: 'hidden' }}>
        <SilkAuroraCanvas
          mode="tides"
          colors={['#0ea5e9', '#38bdf8', '#ff6b4a']}
          intensity={1.1}
        />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <span className={styles.liveBadge}>
            <span className={styles.pulseDot} /> 100% BẮT TRỰC TIẾP TẠI BỂ KÍNH NƯỚC BIỂN LẠNH
          </span>
          <h1 className={styles.heroTitle}>
            <LetterSwap3D
              text="Tươi Rói Vừa Rời Khơi Xa. Minh Bạch Từng Lạng & Từng Loại Sốt."
              accentColor="#0284c7"
            />
          </h1>
          <p style={{ color: 'var(--c-muted)', fontSize: 16, marginBottom: 26 }}>
            Tự tay chọn trọng lượng hải sản đang bơi, gạt xem trước đĩa thành phẩm và biết ngay chi
            phí bàn tiệc gia đình trước khi đến nhà hàng.
          </p>
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <button type="button" className={styles.coralBtn} onClick={() => scrollToSection('thuc-don')}>
                Chọn Hải Sản &amp; Tính Giá Ngay
              </button>
            <button type="button" className={`${styles.coralBtn} ${styles.navyBtn}`} onClick={() => scrollToSection('dat-ban')}>
                Đặt Tiệc Đoàn / Phòng VIP
              </button>
          </div>
        </div>

        <div className={styles.heroImgCard}>
          <img src={IMG.seafood.hero} alt="Quầy hải sản tươi trên đá lạnh" />
        </div>
      </section>

      {/* BẢNG ĐIỆN TỬ BỂ HẢI SẢN HÔM NAY */}
      <section id="be-hai-san" className={styles.liveTankSection}>
        <div style={{ maxWidth: 1256, margin: '0 auto' }}>
          <span style={{ color: 'var(--c-aqua)', fontFamily: 'var(--f-mono)', fontSize: 12.5 }}>
            LIVE TANK BOARD // NIÊM YẾT THỜI GIÁ TRONG NGÀY
          </span>
          <h2 style={{ fontFamily: 'var(--f-heading)', fontSize: 30, margin: '6px 0 0' }}>
            Trạng Thái Bể Nước Mặn Lúc Này
          </h2>
        </div>
        <div style={{ maxWidth: 1256, margin: '0 auto 14px' }}>
          <ConcaveShowcaseRail
            heading="Triển Lãm Vòm Kính Hải Sản Đánh Bắt Sáng Nay"
            items={SEAFOOD_DISHES.map((d) => ({
              id: d.id,
              image: d.image,
              title: d.name,
              subtitle: `${formatVnd(d.price)} · ${d.sizeSpec || ''}`,
            }))}
            onSelectItem={() => scrollToSection('thuc-don')}
          />
        </div>
        <div className={styles.tankTable}>
          {[
            { name: 'Tôm Hùm Bông Nha Trang', price: '67,20 €/kg', status: '● Còn 18 con bơi khỏe' },
            { name: 'Cá Mú Đỏ Câu Tay Phú Quốc', price: '38,40 €/kg', status: '● Còn 11 con tại bể' },
            { name: 'Tôm Sú Biển Côn Đảo', price: '31,60 €/kg', status: '● Mới về 15kg sáng nay' },
            { name: 'Hàu Pháp Fine de Claire', price: '19,20 €/khay', status: '● Đá lạnh Raw Bar sẵn sàng' },
          ].map((t, i) => (
            <ChromaFrameCard key={i} variant="prism" primaryColor="#38bdf8" secondaryColor="#ff6b4a" radiusPx={14}>
              <div className={styles.tankCell} style={{ height: '100%' }}>
                <div style={{ fontWeight: 700, marginBottom: 6 }}>{t.name}</div>
                <div style={{ fontFamily: 'var(--f-mono)', fontSize: 18, color: '#FFD166' }}>
                  {t.price}
                </div>
              <div style={{ fontSize: 12.5, color: 'var(--c-aqua)', marginTop: 6 }}>{t.status}</div>
              </div>
            </ChromaFrameCard>
          ))}
        </div>
      </section>

      {/* 5 & 6. MÓN NỔI BẬT + DANH MỤC TÍNH GIÁ THEO KG & SỐT */}
      <section id="thuc-don" className={styles.section}>
        <h2 className={styles.sectionHeading}>Chọn Hải Sản Tươi &amp; Ghép Sốt Chế Biến</h2>

        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 14, marginBottom: 24 }}>
          <div className={styles.speciesGrid} style={{ marginBottom: 0 }}>
            {[
              { id: 'all', label: '🌊 Tất Cả Hải Sản Tươi' },
              { id: 'tomhum', label: '🦞 Tôm Hùm & Tôm Biển' },
              { id: 'cabien', label: '🐟 Cá Biển Đảo Xa' },
              { id: 'nhuyenthe', label: '🦪 Hàu & Nhuyễn Thể Raw Bar' },
            ].map((s) => (
              <button
                key={s.id}
                type="button"
                className={`${styles.speciesTile} ${activeCategory === s.id ? styles.speciesTileActive : ''}`}
                onClick={() => setActiveCategory(s.id)}
              >
                {s.label}
              </button>
            ))}
          </div>

          <input
            type="search"
            className={styles.seaInput}
            style={{ width: 290 }}
            placeholder="Tìm tôm hùm, cá mú, hàu, phô mai..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className={styles.catchGrid}>
          {filteredDishes.map((dish, idx) => {
            const kg = weightState[dish.id] ?? 1;
            const sauceIdx = sauceState[dish.id] ?? 0;
            const chosenSauce = dish.cookingStyles?.[sauceIdx] ?? { name: 'Hấp tự nhiên', extraFee: 0 };
            const isCookedImg = showCookedPhoto[dish.id] ?? false;
            const computedPrice = dish.price * kg + chosenSauce.extraFee;

            return (
              <ConceptReveal key={dish.id} persona="seafood" delayMs={idx * 80}>
                <TiltGlowCard
                  maxTiltDeg={4.5}
                  glareColor="rgba(14, 165, 233, 0.18)"
                  style={{ height: '100%' }}
                >
                  <article className={styles.scaleCard} style={{ height: '100%' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
                  <span style={{ color: '#0f766e', fontWeight: 700 }}>● Đang bơi tại bể</span>
                  <span style={{ fontFamily: 'var(--f-mono)', color: 'var(--c-muted)' }}>
                    {dish.sizeSpec}
                  </span>
                </div>

                <div className={styles.imgToggleWrap}>
                  <img
                    src={isCookedImg && dish.secondaryImage ? dish.secondaryImage : dish.image}
                    alt={dish.name}
                  />
                  <button
                    type="button"
                    className={styles.togglePhotoBtn}
                    onClick={() =>
                      setShowCookedPhoto((p) => ({ ...p, [dish.id]: !isCookedImg }))
                    }
                  >
                    <RefreshCw size={11} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                    {isCookedImg ? 'Xem ảnh Tươi sống' : 'Xem ảnh Thành phẩm'}
                  </button>
                </div>

                <h3 style={{ fontFamily: 'var(--f-heading)', fontSize: 20, margin: 0 }}>
                  {dish.name}
                </h3>
                <p style={{ margin: 0, fontSize: 13.5, color: 'var(--c-muted)' }}>
                  {dish.description}
                </p>

                <div>
                  <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 6 }}>
                    1. Chọn định lượng dự kiến:
                  </div>
                  <div className={styles.weightChips}>
                    {[0.5, 1, 1.5].map((w) => (
                      <button
                        key={w}
                        type="button"
                        className={`${styles.weightChip} ${kg === w ? styles.weightChipActive : ''}`}
                        onClick={() => setWeightState((p) => ({ ...p, [dish.id]: w }))}
                      >
                        {w} kg
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 6 }}>
                    2. Chọn kiểu chế biến tại bếp:
                  </div>
                  <select
                    className={styles.seaInput}
                    style={{ width: '100%', height: 38, fontSize: 13 }}
                    value={sauceIdx}
                    onChange={(e) =>
                      setSauceState((p) => ({ ...p, [dish.id]: Number(e.target.value) }))
                    }
                  >
                    {dish.cookingStyles?.map((st, idx) => (
                      <option key={st.name} value={idx}>
                        {st.name} (+{formatVnd(st.extraFee)})
                      </option>
                    ))}
                  </select>
                </div>

                <div
                  style={{
                    marginTop: 'auto',
                    paddingTop: 12,
                    borderTop: '1px solid #e2edf5',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <div>
                    <div style={{ fontSize: 11, color: 'var(--c-muted)' }}>Tạm tính ({kg}kg):</div>
                    <strong style={{ fontFamily: 'var(--f-mono)', fontSize: 18, color: 'var(--c-coral)' }}>
                      {formatVnd(computedPrice)}
                    </strong>
                  </div>
                  <button
                    type="button"
                    className={styles.coralBtn}
                    style={{ height: 40, padding: '0 16px' }}
                    onClick={() => {
                      cart.addItem({
                        dishId: dish.id,
                        name: dish.name,
                        unitPrice: dish.price,
                        weightKg: kg,
                        extraFee: chosenSauce.extraFee,
                        optionSummary: `${kg}kg · ${chosenSauce.name}`,
                        image: dish.image,
                      });
                      cart.setIsOpen(true);
                    }}
                  >
                    + Giữ Hải Sản
                  </button>
                </div>
                  </article>
                </TiltGlowCard>
              </ConceptReveal>
            );
          })}
        </div>
      </section>

      {/* 4. PHẦN GIỚI THIỆU NHÀ HÀNG */}
      <section id="gioi-thieu" className={styles.section} style={{ paddingTop: 0 }}>
        <div
          style={{
            background: '#ffffff',
            borderRadius: 20,
            padding: 40,
            border: '1px solid #dce8f2',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: 28,
          }}
        >
          <div>
            <strong style={{ color: 'var(--c-coral)' }}>01. THU MUA TẬN GHE SÁNG SỚM</strong>
            <h3 style={{ fontFamily: 'var(--f-heading)', margin: '8px 0' }}>
              Vận Chuyển Oxy Nước Biển Lạnh
            </h3>
            <p style={{ margin: 0, color: 'var(--c-muted)', fontSize: 14 }}>
              Đội xe bồn nước mặn chuyên dụng đưa hải sản từ Nha Trang, Phú Quốc, Côn Đảo về thẳng
              hệ thống 18 bể kính lớn mỗi sáng.
            </p>
          </div>
          <div>
            <strong style={{ color: 'var(--c-coral)' }}>02. CÂN ĐIỆN TỬ RÁO NƯỚC</strong>
            <h3 style={{ fontFamily: 'var(--f-heading)', margin: '8px 0' }}>
              Chính Xác Từng Gam Trước Mặt Khách
            </h3>
            <p style={{ margin: 0, color: 'var(--c-muted)', fontSize: 14 }}>
              Sử dụng rổ thoát nước tiêu chuẩn và in phiếu cân minh bạch kèm cam kết bao chắc thịt 1
              đổi 1 ngay tại bàn.
            </p>
          </div>
          <div>
            <strong style={{ color: 'var(--c-coral)' }}>03. SẢNH TIỆC &amp; BÃI XE 45 CHỖ</strong>
            <h3 style={{ fontFamily: 'var(--f-heading)', margin: '8px 0' }}>
              Phục Vụ Gia Đình Đến Tiệc Đoàn 120 Khách
            </h3>
            <p style={{ margin: 0, color: 'var(--c-muted)', fontSize: 14 }}>
              Có hệ thống 12 phòng VIP cách âm trang bị màn hình LED phục vụ liên hoan công ty và
              sinh nhật đại gia đình.
            </p>
          </div>
        </div>
      </section>

      {/* 7. KHU VỰC ƯU ĐÃI */}
      <section id="uu-dai" className={styles.section} style={{ paddingTop: 0 }}>
        <div className={styles.feastBanner}>
          <div>
            <span style={{ fontWeight: 700, color: 'var(--c-coral)', fontSize: 13 }}>
              ƯU ĐÃI ĐẠI TIỆC CUỐI TUẦN &amp; SINH NHẬT
            </span>
            <h2 className={styles.sectionHeading}>
              Đặt Bàn Gia Đình Từ 6 Người — Tặng Gói Trang Trí Sinh Nhật &amp; Khay Hàu Pháp Nướng!
            </h2>
            <p style={{ margin: '0 0 20px', color: '#334155' }}>
              Áp dụng khi đặt bàn trước tối thiểu 3 tiếng qua hệ thống trực tuyến.
            </p>
            <button type="button" className={styles.coralBtn} onClick={() => scrollToSection('dat-ban')}>
                Nhận Ưu Đãi Tiệc Gia Đình
              </button>
          </div>
          <img
            src={IMG.seafood.oyster}
            alt="Khay hàu sữa Pháp"
            style={{ width: '100%', borderRadius: 16, aspectRatio: '16/10', objectFit: 'cover' }}
          />
        </div>
      </section>

      {/* 8. NHẬT KÝ CẦU CẢNG 3 CỘT & 9. THẺ LÊN TÀU ĐẠI TIỆC HẢI SẢN (HARBOR BOARDING PASS) */}
      <section id="dat-ban" className={styles.section} style={{ paddingTop: 0 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: 20, marginBottom: 28 }}>
          {[
            {
              tag: '⚓ ĐOÀN GIA ĐÌNH 14 NGƯỜI',
              who: 'Gia đình chú Hòa · Quận 7',
              msg: '“Xem trước được giá tôm hùm theo kg và phí làm phô mai ngay trên web, đến nơi cân ráo nước đúng y chang không phát sinh thêm chi phí nào.”',
            },
            {
              tag: '🚢 TIỆC CÔNG TY 30 KHÁCH',
              who: 'Chị Ngọc Trâm · HR Director',
              msg: '“Cá mú đỏ hấp xì dầu tươi ngọt lịm, bãi đậu xe ô tô rộng thênh thang, nhân viên bóc vỏ tôm tại bàn rất chu đáo.”',
            },
            {
              tag: '🦞 CAM KẾT BỂ SỐNG 1 ĐỔI 1',
              who: 'Bếp Trưởng Hải Sản Côn Đảo',
              msg: '“Khách tự tay chọn tôm cua đang bơi tại dàn 18 bể kính nước biển lạnh trước khi chuyển vào bếp hấp.”',
            },
          ].map((r, i) => (
            <article
              key={i}
              style={{
                background: '#ffffff',
                padding: 22,
                borderRadius: 16,
                borderTop: '4px solid #2ec4b6',
                boxShadow: '0 10px 24px rgba(10,34,57,0.06)',
              }}
            >
              <div style={{ fontFamily: 'var(--f-mono)', fontSize: 11, color: '#0ea5e9', fontWeight: 700, marginBottom: 6 }}>
                {r.tag}
              </div>
              <p style={{ margin: '0 0 10px', fontSize: 14 }}>{r.msg}</p>
              <strong style={{ fontSize: 13, color: 'var(--c-navy)' }}>{r.who}</strong>
            </article>
          ))}
        </div>

        <div
          style={{
            background: '#ffffff',
            borderRadius: 22,
            overflow: 'hidden',
            border: '2px solid var(--c-navy)',
            boxShadow: '0 20px 44px rgba(10,34,57,0.12)',
          }}
        >
          <div
            style={{
              background: 'var(--c-navy)',
              color: '#ffffff',
              padding: '16px 28px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 10,
            }}
          >
            <div>
              <span style={{ fontFamily: 'var(--f-mono)', fontSize: 11.5, color: '#2ec4b6' }}>
                HARBOR BOARDING PASS // PHIẾU LÊN KHOANG ĐẠI TIỆC HẢI SẢN
              </span>
              <h2 style={{ fontFamily: 'var(--f-heading)', fontSize: 24, margin: '2px 0 0' }}>
                Chọn Khoang Tiệc &amp; Giữ Trước Hải Sản Đang Bơi Tại Bể
              </h2>
            </div>
            <span style={{ fontFamily: 'var(--f-mono)', fontSize: 12, background: 'rgba(46,196,182,0.2)', padding: '5px 12px', borderRadius: 999 }}>
              PIER GATE #05 · LIVE TANK
            </span>
          </div>

          <div style={{ padding: 28 }}>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 18 }}>
              {[
                'Boong Tàu Gió Biển Ngắm Sông (2–6 khách)',
                'Sảnh Bể Kính San Hô Tầng 1 (4–10 khách)',
                'Khoang VIP Hầm Rượu Hải Sản (10–40 khách)',
              ].map((deck) => {
                const active = resv.form.seatingZone === deck;
                return (
                  <button
                    key={deck}
                    type="button"
                    className={`${styles.weightChip} ${active ? styles.weightChipActive : ''}`}
                    style={{ padding: '8px 16px' }}
                    onClick={() => resv.updateField('seatingZone', deck)}
                  >
                    {active ? '⚓ ' : '○ '}
                    {deck}
                  </button>
                );
              })}
            </div>

            {resv.confirmed ? (
              <div style={{ padding: 20, background: '#ecfdf5', border: '1px solid #159876', borderRadius: 12 }}>
                <strong>⚓ ĐÃ CẤP VÉ KHOANG &amp; GIỮ BỂ HẢI SẢN · {resv.confirmed.bookingCode}</strong>
                <p>
                  Đón đoàn của <strong>{resv.confirmed.guestName}</strong> ({resv.confirmed.guests} khách) tại{' '}
                  <em>{resv.confirmed.seatingZone}</em> ngày {resv.confirmed.date}.
                </p>
                <button type="button" className={styles.coralBtn} onClick={resv.resetConfirmation}>
                  Cấp Phiếu Đặt Mới
                </button>
              </div>
            ) : (
              <form
                onSubmit={resv.submitReservation}
                style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(185px, 1fr))', gap: 12, alignItems: 'center' }}
              >
                <input
                  className={styles.seaInput}
                  placeholder="Họ tên trưởng đoàn..."
                  value={resv.form.guestName}
                  onChange={(e) => resv.updateField('guestName', e.target.value)}
                />
                <input
                  className={styles.seaInput}
                  placeholder="Số điện thoại (09...)"
                  value={resv.form.phone}
                  onChange={(e) => resv.updateField('phone', e.target.value)}
                />
                <input
                  type="date"
                  className={styles.seaInput}
                  value={resv.form.date}
                  onChange={(e) => resv.updateField('date', e.target.value)}
                />
                <select
                  className={styles.seaInput}
                  value={resv.form.guests}
                  onChange={(e) => resv.updateField('guests', Number(e.target.value))}
                >
                  {[4, 6, 10, 20, 40].map((n) => (
                    <option key={n} value={n}>
                      Đoàn {n} hành khách
                    </option>
                  ))}
                </select>
                <button type="submit" className={styles.coralBtn}>
                  ⚓ Xuất Vé Lên Tàu
                </button>
                {resv.error && (
                  <div style={{ gridColumn: '1 / -1', color: '#D63638', fontSize: 13 }}>{resv.error}</div>
                )}
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Feast Calculator Drawer */}
      {cart.isOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 160,
            background: 'rgba(10,34,57,0.6)',
            display: 'flex',
            justifyContent: 'flex-end',
          }}
          onClick={() => cart.setIsOpen(false)}
        >
          <aside
            style={{
              width: 'min(440px, 100vw)',
              background: '#ffffff',
              padding: 28,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              overflowY: 'auto',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong style={{ fontSize: 19 }}>Bảng Dự Toán Hải Sản Tươi</strong>
                <button type="button" className={styles.speciesTile} onClick={() => cart.setIsOpen(false)}>
                  Đóng
                </button>
              </div>
              {cart.items.length === 0 ? (
                <p style={{ color: 'var(--c-muted)', marginTop: 20 }}>
                  Chưa chọn hải sản nào từ bể.
                </p>
              ) : (
                cart.items.map((item) => {
                  const line = (item.unitPrice * (item.weightKg ?? 1) + (item.extraFee ?? 0)) * item.quantity;
                  return (
                    <div
                      key={item.key}
                      style={{ padding: '14px 0', borderBottom: '1px solid #e2edf5' }}
                    >
                      <div style={{ fontWeight: 700 }}>{item.name}</div>
                      <div style={{ fontSize: 12.5, color: 'var(--c-muted)' }}>
                        {item.optionSummary} × {item.quantity} phần
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6 }}>
                        <strong style={{ fontFamily: 'var(--f-mono)', color: 'var(--c-coral)' }}>
                          {formatVnd(line)}
                        </strong>
                        <div>
                          <button type="button" onClick={() => cart.updateQuantity(item.key, -1)}>
                            -
                          </button>{' '}
                          <button type="button" onClick={() => cart.updateQuantity(item.key, 1)}>
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
            {cart.items.length > 0 && (
              <div style={{ borderTop: '2px solid var(--c-navy)', paddingTop: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 18, marginBottom: 14 }}>
                  <span>Tổng dự kiến bàn tiệc:</span>
                  <strong style={{ fontFamily: 'var(--f-mono)', color: 'var(--c-coral)' }}>
                    {formatVnd(cart.totalAmount)}
                  </strong>
                </div>
                <button type="button" className={styles.coralBtn} style={{ width: '100%' }} onClick={() => { cart.setIsOpen(false); scrollToSection('dat-ban'); }}>
                    Giữ Sống Hải Sản Này Cho Bàn Của Tôi
                  </button>
              </div>
            )}
          </aside>
        </div>
      )}

      {/* 10. FOOTER RIÊNG */}
      <footer className={styles.oceanFooter}>
        <div style={{ maxWidth: 1320, margin: '0 auto', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 24 }}>
          <div>
            <strong style={{ color: '#ffffff', fontFamily: 'var(--f-heading)', fontSize: 22 }}>
              HẢI TRÌNH ĐẠI DƯƠNG — LIVE SEAFOOD MARKET
            </strong>
            <p style={{ margin: '8px 0 0', fontSize: 14 }}>
              88 Đại Lộ Ven Sông, Quận 2 (Thủ Đức), TP.HCM · Bãi đỗ xe miễn phí 40 ô tô · Mở cửa
              10:00 – 23:00
            </p>
          </div>
          <div style={{ color: 'var(--c-aqua)', fontWeight: 700 }}>
            ✓ CAM KẾT BAO CHẮC THỊT 1 ĐỔI 1 NGAY TẠI BÀN
          </div>
        </div>
      </footer>
    </div>
  );
};
