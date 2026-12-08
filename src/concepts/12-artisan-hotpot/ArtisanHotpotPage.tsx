import React, { useState } from 'react';
import { Flame, Pause, Play, Sparkles } from 'lucide-react';
import { DemoNavigatorBar } from '../../components/shared/DemoNavigatorBar';
import {
  ConceptReveal,
  ScrollProgressRibbon,
} from '../../components/shared/ConceptSignatureFx';
import {
  DottedWavesCanvas,
  LuminousWaveText,
  TactileKeycaps,
} from '../../components/shared/ReactBitsProFx';
import { IMG } from '../../data/conceptsCatalog';
import { DishItem } from '../../types/concept';
import { formatVnd, scrollToSection, useDocumentTheme } from '../../hooks/useDocumentTheme';
import { useMenuFilter } from '../../hooks/useMenuFilter';
import { useCartEngine } from '../../hooks/useCartEngine';
import { useReservationEngine } from '../../hooks/useReservationEngine';
import styles from './ArtisanHotpotPage.module.css';

const HOTPOT_DISHES: DishItem[] = [
  {
    id: 'hp-1',
    name: 'Đĩa Đại Yến Bò Wagyu A4 Thái Lát Mỏng 1.2mm (300g)',
    category: 'thitbo',
    brothPair: 'Nhúng 5 giây trong lẩu Mala Tứ Xuyên',
    price: 465000,
    description: 'Vân mỡ cẩm thạch mềm tan ngay khi nhúng lướt qua nước lẩu sôi sục.',
    image: IMG.hotpot.wagyuPlate,
    featured: true,
  },
  {
    id: 'hp-2',
    name: 'Thuyền Hải Sản Tươi Nhúng Lẩu: Bào Ngư, Tôm Sú & Mực Lá',
    category: 'haisan',
    brothPair: 'Hợp vị lẩu Collagen Trường Thọ',
    price: 520000,
    description: 'Đặt trên khói đá khô lạnh giữ trọn độ giòn ngọt khi thả vào nồi nước xương hầm.',
    image: IMG.hotpot.seafoodPlatter,
    featured: true,
  },
  {
    id: 'hp-3',
    name: 'Giỏ Nấm Rừng Quý Vân Nam 7 Loại & Đậu Phụ Ngàn Lớp',
    category: 'namrau',
    brothPair: 'Hợp vị lẩu Nấm Tùng Nhung',
    price: 210000,
    description: 'Nấm bụng dê, nấm đông trùng hạ thảo tươi, nấm kim châm vàng và cải mầm hữu cơ.',
    image: IMG.hotpot.mushroomSet,
    featured: true,
  },
  {
    id: 'hp-4',
    name: 'Mì Kéo Sợi Thủ Công Múa Tại Bàn & Tôm Viên Phô Mai Trứng Muối',
    category: 'vienmi',
    brothPair: 'Màn trình diễn kéo mì trực tiếp',
    price: 145000,
    description: 'Nghệ nhân biểu diễn kéo sợi mì tươi dẻo dai ngay cạnh bàn tiệc của bạn.',
    image: IMG.hotpot.hero,
  },
];

interface BeltPlatter {
  id: string;
  name: string;
  tierLabel: string;
  ringColor: string;
  dipSec: string;
  price: number;
  image: string;
}

const CONVEYOR_PLATTERS: BeltPlatter[] = [
  {
    id: 'belt-1',
    name: 'Ba Chỉ Bò Mỹ Cuộn Nấm Kim Châm',
    tierLabel: 'Đĩa Đỏ · Nhúng 6s',
    ringColor: '#ef4444',
    dipSec: '6 giây',
    price: 69000,
    image: IMG.hotpot.wagyuPlate,
  },
  {
    id: 'belt-2',
    name: 'Tôm Sú Tươi Bóc Vỏ & Thanh Cua Tuyết',
    tierLabel: 'Đĩa Vàng · Nhúng 45s',
    ringColor: '#f59e0b',
    dipSec: '45 giây',
    price: 119000,
    image: IMG.hotpot.seafoodPlatter,
  },
  {
    id: 'belt-3',
    name: 'Nấm Đông Trùng Tươi & Đậu Hũ Phô Mai',
    tierLabel: 'Đĩa Ngọc · Nhúng 90s',
    ringColor: '#10b981',
    dipSec: '90 giây',
    price: 89000,
    image: IMG.hotpot.mushroomSet,
  },
  {
    id: 'belt-4',
    name: 'Thăn Lưng Wagyu A4 Cắt Mỏng 1.2mm',
    tierLabel: 'Đĩa Hoàng Kim · Nhúng 5s',
    ringColor: '#fde047',
    dipSec: '5 giây',
    price: 199000,
    image: IMG.hotpot.wagyuPlate,
  },
  {
    id: 'belt-5',
    name: 'Há Cảo Tôm Tươi & Mì Tươi Kéo Sợi',
    tierLabel: 'Đĩa Đỏ · Nhúng 2 phút',
    ringColor: '#fb7185',
    dipSec: '120 giây',
    price: 65000,
    image: IMG.hotpot.hero,
  },
];

const BROTH_LEFT = [
  {
    name: 'Mala Tứ Xuyên 18 Thảo Mộc 🌶️',
    tag: 'Cay tê đại hồng bào',
    bg: 'radial-gradient(circle at 38% 38%, #dc2626, #7f1d1d)',
    color: '#fff1f2',
  },
  {
    name: 'Cà Chua Chín Cây Bò Bằm 🍅',
    tag: 'Chua dịu giàu Lycopene',
    bg: 'radial-gradient(circle at 38% 38%, #ea580c, #9a3412)',
    color: '#fff7ed',
  },
  {
    name: 'Thái Tomyum Tôm Hùm Sả Lá Chanh 🍋',
    tag: 'Chua cay cốt dừa non',
    bg: 'radial-gradient(circle at 38% 38%, #d97706, #7c2d12)',
    color: '#fef3c7',
  },
];

const BROTH_RIGHT = [
  {
    name: 'Collagen Xương Tuyết 18 Giờ 🦴',
    tag: 'Ngọt thanh trắng sữa',
    bg: 'radial-gradient(circle at 60% 38%, #fef3c7, #d6bc8b)',
    color: '#3b1506',
  },
  {
    name: 'Nấm Tùng Nhung & Táo Đỏ 🍄',
    tag: 'Thảo mộc dưỡng sinh',
    bg: 'radial-gradient(circle at 60% 38%, #92400e, #451a03)',
    color: '#fef3c7',
  },
  {
    name: 'Đông Trùng Hạ Thảo Hầm Gà Ác 🌿',
    tag: 'Bồi bổ nguyên khí',
    bg: 'radial-gradient(circle at 60% 38%, #065f46, #064e3b)',
    color: '#ecfdf5',
  },
];

const HEAT_MODES = [
  { label: '1000W · Liêu Riêu', speed: '2.4s', glow: 'rgba(245, 158, 11, 0.35)' },
  { label: '1600W · Sôi Sùng Sục', speed: '1.35s', glow: 'rgba(225, 29, 72, 0.55)' },
  { label: '2200W · Bốc Lửa Đại Yến', speed: '0.72s', glow: 'rgba(239, 68, 68, 0.85)' },
];

const BUBBLE_SEEDS = [
  { left: '22%', top: '66%', size: 12, delay: '0s' },
  { left: '54%', top: '72%', size: 17, delay: '0.28s' },
  { left: '36%', top: '42%', size: 14, delay: '0.55s' },
  { left: '66%', top: '34%', size: 11, delay: '0.82s' },
  { left: '28%', top: '24%', size: 15, delay: '1.05s' },
  { left: '58%', top: '54%', size: 19, delay: '0.4s' },
];

const SAUCE_INGREDIENTS = [
  '🥜 Sốt Mè Rang Đậu Phộng',
  '🌶️ Sa Tế Sò Điệp Khô',
  '🧄 Tỏi Phi Vàng Giòn',
  '🌿 Ngò Rí & Hành Hoa',
  '🍄 Dầu Hào Nấm Đông Cô',
  '🍋 Tắc Tươi & Ớt Hiểm',
];

export const ArtisanHotpotPage: React.FC = () => {
  useDocumentTheme('ĐỈNH HƯƠNG ĐÀI — Lẩu Băng Chuyền & Uyên Ương Sôi Sục', '#160a0d');
  const { activeCategory, setActiveCategory, searchQuery, setSearchQuery, filteredDishes } =
    useMenuFilter(HOTPOT_DISHES);
  const cart = useCartEngine('hotpot');
  const resv = useReservationEngine('hotpot', 'Bàn Băng Chuyền Bếp Từ Âm Khử Khói (4–6 khách)');

  const [leftIdx, setLeftIdx] = useState(0);
  const [rightIdx, setRightIdx] = useState(0);
  const [heatIdx, setHeatIdx] = useState(1);
  const [beltPaused, setBeltPaused] = useState(false);
  const [lastSplashedId, setLastSplashedId] = useState<string | null>(null);
  const [pickedSauces, setPickedSauces] = useState<string[]>([
    SAUCE_INGREDIENTS[0],
    SAUCE_INGREDIENTS[1],
    SAUCE_INGREDIENTS[3],
  ]);
  const [orderPhone, setOrderPhone] = useState('');

  const activeHeat = HEAT_MODES[heatIdx];

  const toggleSauce = (item: string) => {
    setPickedSauces((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const handleGrabBeltPlate = (plate: BeltPlatter) => {
    cart.addItem({
      dishId: plate.id,
      name: `[Băng Chuyền] ${plate.name}`,
      unitPrice: plate.price,
      optionSummary: `${plate.tierLabel} · Nhúng ${plate.dipSec}`,
      image: plate.image,
    });
    setLastSplashedId(plate.id);
    window.setTimeout(() => {
      setLastSplashedId((curr) => (curr === plate.id ? null : curr));
    }, 1800);
  };

  return (
    <div
      className={styles.root}
      style={
        {
          '--boil-speed': activeHeat.speed,
          '--coil-glow': activeHeat.glow,
        } as React.CSSProperties
      }
    >
      <ScrollProgressRibbon gradient="linear-gradient(90deg, #e11d48, #f59e0b, #10b981)" />
      <DemoNavigatorBar currentSlug="12-artisan-hotpot" positionOverride="bottom-left" />

      <div className={styles.tabletSplitShell}>
        <div className={styles.tabletMainArena}>
          {/* 1. THANH TRẠNG THÁI MÁY TÍNH BẢNG GỌI MÓN TẠI BÀN B-08 */}
          <header className={styles.header}>
            <div className={styles.brandGroup}>
              <a href="#top" className={styles.potBrand}>
                🍲 ĐỈNH HƯƠNG ĐÀI
              </a>
              <span className={styles.ledWattBadge}>
                <span className={styles.ledPulseDot} />
                BÀN B-08 · {activeHeat.label}
              </span>
            </div>

            <nav className={styles.navLinks}>
              <a href="#noi-uyen-uong">01. Nồi Lẩu Sôi</a>
              <a href="#bang-chuyen">02. Băng Chuyền 4°C</a>
              <a href="#quay-sot">03. Quầy Pha Sốt</a>
              <a href="#thuc-don">04. Mâm Đại Yến</a>
              <a href="#dat-ban">05. Đặt Bàn Tròn</a>
            </nav>
          </header>

      {/* 2. HERO SÂN KHẤU ĐỈNH LẨU UYÊN ƯƠNG SÔI SÙNG SỤC BỌT KHÍ & ĐIỀU KHIỂN NHIỆT */}
      <section id="top" className={styles.hotpotSanctuaryHero} style={{ position: 'relative', overflow: 'hidden' }}>
        <DottedWavesCanvas
          pattern="rings"
          shape="ring"
          colors={['#e11d48', '#f59e0b']}
          opacity={0.24 + heatIdx * 0.08}
          speed={0.8 + heatIdx * 0.45}
          spacing={32}
        />
        <span className={styles.heroEyebrow} style={{ position: 'relative', zIndex: 1 }}>
          🔥 NỒI ĐỒNG UYÊN ƯƠNG SÔI TRỰC TIẾP · BĂNG CHUYỀN 60 ĐĨA NHÚNG TƯƠI MỖI PHÚT
        </span>
        <h1 className={styles.heroTitle} style={{ position: 'relative', zIndex: 1 }}>
          <LuminousWaveText
            text="Chỉnh Lửa Đỉnh Lẩu Uyên Ương Sôi Sục & Gắp Đĩa Nhúng Ngay Trên Băng Chuyền"
            shineColor="#fde047"
          />
        </h1>
        <p className={styles.heroSub} style={{ position: 'relative', zIndex: 1 }}>
          Chọn 2 vị cốt thang ninh xương 18 giờ, tăng công suất bếp từ lên 2200W để thấy nước lẩu sủi
          bọt sôi dồn dập và gắp thẳng đĩa bò Wagyu đang trôi trên đường băng chuyền bên dưới!
        </p>
        <div style={{ position: 'relative', zIndex: 1, display: 'flex', justifyContent: 'center', marginBottom: 14 }}>
          <TactileKeycaps
            dark
            activeId={String(heatIdx)}
            accentColor="#e11d48"
            accentDarkColor="#9f1239"
            keys={HEAT_MODES.map((hm, i) => ({
              id: String(i),
              keyLegend: String(i + 1),
              label: hm.label,
            }))}
            onTrigger={(id) => setHeatIdx(Number(id))}
          />
        </div>

        <div id="noi-uyen-uong" className={styles.banquetOrbit}>
          {/* Cột Trái: Vị Cay Nồng */}
          <div className={styles.brothColumn}>
            <span style={{ color: '#fda4af', fontSize: 11.5, fontWeight: 700, letterSpacing: '0.06em' }}>
              NGĂN TRÁI // ĐẠI HỒNG BÀO CAY NỒNG
            </span>
            <h3 style={{ fontFamily: 'var(--f-heading)', fontSize: 22, margin: '4px 0 14px' }}>
              Chọn Cốt Lẩu Đậm Vị
            </h3>
            <div style={{ display: 'grid', gap: 9 }}>
              {BROTH_LEFT.map((b, i) => (
                <button
                  key={b.name}
                  type="button"
                  className={`${styles.brothOptionBtn} ${leftIdx === i ? styles.brothOptionActiveLeft : ''}`}
                  onClick={() => setLeftIdx(i)}
                >
                  <span>{b.name}</span>
                  <small style={{ opacity: 0.82, fontSize: 11 }}>{b.tag}</small>
                </button>
              ))}
            </div>
          </div>

          {/* Tâm Điểm: Nồi Đồng Uyên Ương Sủi Bọt Sôi Thật */}
          <div className={styles.potStageCenter}>
            <div className={styles.potOuterHandles}>
              <span className={styles.potBrassEarLeft} aria-hidden="true" />
              <span className={styles.potBrassEarRight} aria-hidden="true" />

              <div className={styles.twinPotVisual}>
                <span className={styles.yinYangDivider} aria-hidden="true" />
                <span className={styles.steamRing} aria-hidden="true" />

                {/* Ngăn Trái Sủi Bọt */}
                <div
                  className={styles.potHalf}
                  style={{ background: BROTH_LEFT[leftIdx].bg, color: BROTH_LEFT[leftIdx].color }}
                >
                  <div className={styles.bubbleField} aria-hidden="true">
                    {BUBBLE_SEEDS.map((b, idx) => (
                      <span
                        key={idx}
                        className={styles.brothBubble}
                        style={{
                          left: b.left,
                          top: b.top,
                          width: b.size,
                          height: b.size,
                          animationDelay: b.delay,
                        }}
                      />
                    ))}
                  </div>
                  <span className={styles.potHalfLabel}>{BROTH_LEFT[leftIdx].name}</span>
                </div>

                {/* Ngăn Phải Sủi Bọt */}
                <div
                  className={styles.potHalf}
                  style={{ background: BROTH_RIGHT[rightIdx].bg, color: BROTH_RIGHT[rightIdx].color }}
                >
                  <div className={styles.bubbleField} aria-hidden="true">
                    {BUBBLE_SEEDS.map((b, idx) => (
                      <span
                        key={idx}
                        className={styles.brothBubble}
                        style={{
                          left: b.left,
                          top: b.top,
                          width: b.size - 1,
                          height: b.size - 1,
                          animationDelay: `${idx * 0.23}s`,
                        }}
                      />
                    ))}
                  </div>
                  <span className={styles.potHalfLabel}>{BROTH_RIGHT[rightIdx].name}</span>
                </div>
              </div>
            </div>

            {/* Thanh Chỉnh 3 Cấp Độ Lửa Bếp Từ */}
            <div className={styles.heatDialStrip} role="group" aria-label="Chỉnh mức lửa sôi">
              {HEAT_MODES.map((m, idx) => (
                <button
                  key={m.label}
                  type="button"
                  className={`${styles.heatStepBtn} ${heatIdx === idx ? styles.heatStepBtnActive : ''}`}
                  onClick={() => setHeatIdx(idx)}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          {/* Cột Phải: Vị Thanh Bổ */}
          <div className={styles.brothColumn}>
            <span style={{ color: '#6ee7b7', fontSize: 11.5, fontWeight: 700, letterSpacing: '0.06em' }}>
              NGĂN PHẢI // DƯỠNG SINH THANH NGỌT
            </span>
            <h3 style={{ fontFamily: 'var(--f-heading)', fontSize: 22, margin: '4px 0 14px' }}>
              Chọn Cốt Thang Bồi Bổ
            </h3>
            <div style={{ display: 'grid', gap: 9 }}>
              {BROTH_RIGHT.map((b, i) => (
                <button
                  key={b.name}
                  type="button"
                  className={`${styles.brothOptionBtn} ${rightIdx === i ? styles.brothOptionActiveRight : ''}`}
                  onClick={() => setRightIdx(i)}
                >
                  <span>{b.name}</span>
                  <small style={{ opacity: 0.82, fontSize: 11 }}>{b.tag}</small>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div style={{ marginTop: 22, display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={styles.brothBtn}
            onClick={() => {
              cart.addItem({
                dishId: `pot-${leftIdx}-${rightIdx}`,
                name: 'Nồi Nước Lẩu Uyên Ương 2 Ngăn Đã Phối',
                unitPrice: 189000,
                optionSummary: `${BROTH_LEFT[leftIdx].name} + ${BROTH_RIGHT[rightIdx].name}`,
                image: IMG.hotpot.spicyBroth,
              });
              cart.setIsOpen(true);
            }}
          >
            <Flame size={15} />
            Đặt Nồi Uyên Ương Đang Sôi ({formatVnd(189000)})
          </button>
          <button
            type="button"
            className={`${styles.brothBtn} ${styles.emeraldBtn}`}
            onClick={() => scrollToSection('bang-chuyen')}
          >
            Ra Gắp Đĩa Trên Băng Chuyền ↓
          </button>
        </div>
      </section>

      {/* 3. ĐƯỜNG BĂNG CHUYỀN ĐĨA NHÚNG TRÔI TỰ ĐỘNG (LIVE AUTO-GLIDING CONVEYOR BELT) */}
      <section id="bang-chuyen" className={styles.conveyorSection}>
        <div className={styles.conveyorHeader}>
          <div>
            <span style={{ color: '#fbbf24', fontSize: 12, fontWeight: 700 }}>
              🛤️ ĐƯỜNG BĂNG CHUYỀN LẠNH 4°C · RÊ CHUỘT HOẶC BẤM TẠM DỪNG ĐỂ GẮP ĐĨA
            </span>
            <h2 className={styles.sectionHeading} style={{ margin: '4px 0 0' }}>
              Băng Chuyền Đĩa Nhúng Đang Trôi Qua Bàn Bạn
            </h2>
          </div>

          <div className={styles.tierLegend}>
            <span className={styles.tierPill}>
              <span className={styles.tierDot} style={{ background: '#ef4444' }} /> Đĩa Đỏ 2,60 €–2,76 €
            </span>
            <span className={styles.tierPill}>
              <span className={styles.tierDot} style={{ background: '#10b981' }} /> Đĩa Ngọc 3,56 €
            </span>
            <span className={styles.tierPill}>
              <span className={styles.tierDot} style={{ background: '#f59e0b' }} /> Đĩa Vàng 4,76 €
            </span>
            <span className={styles.tierPill}>
              <span className={styles.tierDot} style={{ background: '#fde047' }} /> Hoàng Kim 7,96 €
            </span>
            <button
              type="button"
              className={`${styles.brothBtn} ${styles.darkOutlineBtn}`}
              style={{ height: 36, padding: '0 14px' }}
              onClick={() => setBeltPaused((p) => !p)}
            >
              {beltPaused ? <Play size={14} /> : <Pause size={14} />}
              {beltPaused ? 'Cho Băng Chuyền Chạy' : 'Tạm Dừng Băng Chuyền'}
            </button>
          </div>
        </div>

        <div className={styles.conveyorRailViewport}>
          <div className={`${styles.conveyorTrack} ${beltPaused ? styles.conveyorTrackPaused : ''}`}>
            {[0, 1].map((dup) =>
              CONVEYOR_PLATTERS.map((plate) => (
                <article key={`${dup}-${plate.id}`} className={styles.beltPlateCard}>
                  <div
                    className={styles.beltRoundDishWrap}
                    style={{
                      border: `4px solid ${plate.ringColor}`,
                      boxShadow: `0 0 18px ${plate.ringColor}44`,
                    }}
                  >
                    <img src={plate.image} alt={plate.name} />
                    <span className={styles.beltPriceTag}>{formatVnd(plate.price)}</span>
                  </div>

                  <span style={{ fontSize: 11.5, color: '#fde68a', fontWeight: 700 }}>
                    {plate.tierLabel}
                  </span>
                  <strong style={{ fontSize: 15, lineHeight: 1.35, minHeight: 40 }}>
                    {plate.name}
                  </strong>

                  {lastSplashedId === plate.id ? (
                    <span className={styles.splashToast}>💦 Đã thả vào mâm lẩu!</span>
                  ) : (
                    <button
                      type="button"
                      className={styles.brothBtn}
                      style={{ width: '100%', height: 36 }}
                      onClick={() => handleGrabBeltPlate(plate)}
                    >
                      + Gắp Thả Nồi!
                    </button>
                  )}
                </article>
              ))
            )}
          </div>
        </div>
      </section>

      {/* 4. QUẦY PHA SỐT CHẤM TỰ PHỐI 6 GIA VỊ */}
      <section id="quay-sot" className={styles.section}>
        <ConceptReveal persona="hotpot">
          <div className={styles.sauceStudio}>
            <div>
              <span style={{ color: '#6ee7b7', fontSize: 12, fontWeight: 700 }}>
                🥣 QUẦY GIA VỊ BÍ TRUYỀN // TỰ TAY PHỐI CHÉN SỐT CHẤM ĐỈNH HƯƠNG
              </span>
              <h2 className={styles.sectionHeading}>Tự Phối Chén Sốt Chấm Mè Rang &amp; Sa Tế Sò Điệp</h2>
              <p style={{ color: '#fecdd3', margin: 0 }}>
                Bấm chọn các thành phần yêu thích để đầu bếp pha sẵn chén sốt sánh quyện ngay khi bạn
                vừa ngồi vào bàn:
              </p>

              <div className={styles.sauceChipGrid}>
                {SAUCE_INGREDIENTS.map((ing) => {
                  const active = pickedSauces.includes(ing);
                  return (
                    <button
                      key={ing}
                      type="button"
                      className={`${styles.sauceChip} ${active ? styles.sauceChipActive : ''}`}
                      onClick={() => toggleSauce(ing)}
                    >
                      {active ? '✓ ' : '+ '}
                      {ing}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className={styles.sauceBowlPreview}>
              <div style={{ fontSize: 34, marginBottom: 4 }}>🥣</div>
              <strong style={{ fontFamily: 'var(--f-heading)', fontSize: 21, color: '#fde68a' }}>
                Chén Sốt Của Riêng Bạn ({pickedSauces.length} vị)
              </strong>
              <p style={{ fontSize: 12.5, color: '#fed7aa', margin: '8px 0 16px', minHeight: 38 }}>
                {pickedSauces.length > 0
                  ? pickedSauces.join(' · ')
                  : 'Hãy chọn ít nhất 1 loại gia vị bên trái'}
              </p>
              <button
                type="button"
                className={`${styles.brothBtn} ${styles.emeraldBtn}`}
                disabled={pickedSauces.length === 0}
                onClick={() => {
                  cart.addItem({
                    dishId: `sauce-${pickedSauces.length}`,
                    name: 'Chén Sốt Chấm Tự Phối & Quầy Trái Cây Buffet',
                    unitPrice: 29000,
                    optionSummary: pickedSauces.join(', '),
                    image: IMG.hotpot.spicyBroth,
                  });
                  cart.setIsOpen(true);
                }}
              >
                Thêm Vé Quầy Sốt ({formatVnd(29000)})
              </button>
            </div>
          </div>
        </ConceptReveal>
      </section>

      {/* 5 & 6. THỰC ĐƠN MÂM ĐẠI YẾN GỌI THÊM */}
      <section id="thuc-don" className={styles.section}>
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 14 }}>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {[
              { id: 'all', label: 'Tất Cả Mâm Đại Yến' },
              { id: 'thitbo', label: 'Bò Wagyu Thái Lát' },
              { id: 'haisan', label: 'Thuyền Hải Sản Đá Khô' },
              { id: 'namrau', label: 'Nấm Quý Vân Nam' },
              { id: 'vienmi', label: 'Mì Múa Kéo Tay' },
            ].map((c) => (
              <button
                key={c.id}
                type="button"
                className={`${styles.brothBtn} ${activeCategory !== c.id ? styles.darkOutlineBtn : ''}`}
                onClick={() => setActiveCategory(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>

          <input
            type="search"
            className={styles.potInput}
            style={{ width: 270 }}
            placeholder="Tìm bò Wagyu, nấm rừng, mì kéo..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className={styles.platterGrid}>
          {filteredDishes.map((dish, idx) => (
            <ConceptReveal key={dish.id} persona="hotpot" delayMs={idx * 80}>
              <article className={styles.platterCard}>
                <img src={dish.image} alt={dish.name} />
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <span style={{ fontSize: 12, color: '#fde68a', fontWeight: 600 }}>
                    🔥 {dish.brothPair}
                  </span>
                  <h3 style={{ fontFamily: 'var(--f-heading)', fontSize: 21, margin: 0 }}>
                    {dish.name}
                  </h3>
                  <p style={{ margin: 0, fontSize: 13.5, color: '#fecdd3' }}>{dish.description}</p>
                  <div
                    style={{
                      paddingTop: 8,
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 10,
                      flexWrap: 'wrap',
                    }}
                  >
                    <strong style={{ fontSize: 18, color: '#fde68a' }}>
                      {formatVnd(dish.price)}
                    </strong>
                    <button
                      type="button"
                      className={styles.brothBtn}
                      onClick={() => {
                        cart.addItem({
                          dishId: dish.id,
                          name: dish.name,
                          unitPrice: dish.price,
                          optionSummary: dish.brothPair,
                          image: dish.image,
                        });
                        cart.setIsOpen(true);
                      }}
                    >
                      + Đặt Lên Mâm
                    </button>
                  </div>
                </div>
              </article>
            </ConceptReveal>
          ))}
        </div>
      </section>

      {/* 7. SƠ ĐỒ CHỌN BÀN TRÒN BẾP ÂM & ĐẶT LỊCH SUM VẦY (KHÔNG DÙNG KHUNG 2 CỘT CŨ!) */}
      <section id="dat-ban" className={styles.section}>
        <div className={styles.guaranteeBadgesRow}>
          {[
            {
              icon: '💨',
              title: 'Hút Khói Âm Bàn 360°',
              quote: '“Bước ra khỏi quán tóc và áo sơ mi thơm tho 0% ám mùi lẩu — Thu Trang, Quận 3.”',
            },
            {
              icon: '🎭',
              title: 'Múa Mì Kéo Sợi Tươi 20:00',
              quote: '“Nghệ nhân biểu diễn múa mì ngay sát bàn làm cả gia đình thích mê — Anh Gia Huy.”',
            },
            {
              icon: '🎁',
              title: 'Sau 21:00 Tặng Nồi Lẩu 7,56 €',
              quote: 'Đi nhóm từ 4 khách buổi tối muộn được miễn phí 100% nồi cốt thang Uyên Ương 2 ngăn!',
            },
          ].map((g) => (
            <div
              key={g.title}
              style={{
                background: 'var(--c-surface)',
                padding: 20,
                borderRadius: 18,
                border: '1px solid rgba(245, 158, 11, 0.28)',
              }}
            >
              <div style={{ fontSize: 22, marginBottom: 4 }}>{g.icon}</div>
              <strong style={{ color: '#fde68a', display: 'block', marginBottom: 4 }}>{g.title}</strong>
              <p style={{ margin: 0, fontSize: 13.5, color: '#fecdd3' }}>{g.quote}</p>
            </div>
          ))}
        </div>

        <div
          style={{
            background: 'var(--c-surface)',
            padding: 30,
            borderRadius: 26,
            border: '2px solid rgba(245, 158, 11, 0.45)',
          }}
        >
          <span style={{ color: '#fde68a', fontSize: 12, fontWeight: 700 }}>
            <Sparkles size={13} style={{ verticalAlign: 'middle', marginRight: 5 }} />
            CHỌN LOẠI BÀN BẾP TỪ ÂM KHỬ KHÓI TRƯỚC KHI ĐẾN
          </span>
          <h2 className={styles.sectionHeading} style={{ margin: '4px 0 8px' }}>
            Sơ Đồ Bàn Băng Chuyền &amp; Bàn Tròn Sum Vầy
          </h2>

          <div className={styles.boothMapGrid}>
            {[
              { zone: 'Ghế Đôi Sát Đường Băng Chuyền Lạnh (1–2 khách)', sub: 'Nồi cá nhân · Gắp đĩa trực tiếp' },
              { zone: 'Bàn Tròn Bếp Âm Khử Khói (4–6 khách)', sub: 'Đỉnh đồng Uyên Ương lớn giữa bàn' },
              { zone: 'Phòng VIP Đại Yến Mặt Đá Cẩm Thạch (8–14 khách)', sub: '2 Đỉnh lẩu đôi & Phục vụ riêng' },
            ].map((b) => {
              const active = resv.form.seatingZone === b.zone;
              return (
                <button
                  key={b.zone}
                  type="button"
                  className={`${styles.roundBoothBtn} ${active ? styles.roundBoothBtnActive : ''}`}
                  onClick={() => resv.updateField('seatingZone', b.zone)}
                >
                  <div style={{ fontSize: 22, marginBottom: 4 }}>{active ? '🍲' : '⭕'}</div>
                  <strong style={{ display: 'block', fontSize: 14.5, color: '#fde68a' }}>{b.zone}</strong>
                  <small style={{ color: '#fecdd3', fontSize: 12 }}>{b.sub}</small>
                </button>
              );
            })}
          </div>

          {resv.confirmed ? (
            <div style={{ padding: 20, background: '#064e3b', borderRadius: 14 }}>
              <strong>🍲 ĐÃ KHÓA BÀN LẨU · MÃ: {resv.confirmed.bookingCode}</strong>
              <p style={{ margin: '6px 0 12px' }}>
                Hẹn đón <strong>{resv.confirmed.guestName}</strong> tại <em>{resv.confirmed.seatingZone}</em> lúc {resv.confirmed.timeSlot} ({resv.confirmed.date}).
              </p>
              <button type="button" className={styles.brothBtn} onClick={resv.resetConfirmation}>
                Đặt thêm bàn mới
              </button>
            </div>
          ) : (
            <form onSubmit={resv.submitReservation}>
              <div className={styles.horizontalBookStrip}>
                <input
                  className={styles.potInput}
                  placeholder="Tên người đặt bàn..."
                  value={resv.form.guestName}
                  onChange={(e) => resv.updateField('guestName', e.target.value)}
                />
                <input
                  className={styles.potInput}
                  placeholder="Số điện thoại (09...)"
                  value={resv.form.phone}
                  onChange={(e) => resv.updateField('phone', e.target.value)}
                />
                <input
                  type="date"
                  className={styles.potInput}
                  value={resv.form.date}
                  onChange={(e) => resv.updateField('date', e.target.value)}
                />
                <select
                  className={styles.potInput}
                  value={resv.form.timeSlot}
                  onChange={(e) => resv.updateField('timeSlot', e.target.value)}
                >
                  <option value="12:00">12:00 — Băng Chuyền Trưa</option>
                  <option value="19:00">19:00 — Đại Yến Múa Mì</option>
                  <option value="21:15">21:15 — Tặng Nồi Lẩu 0,00 €</option>
                </select>
                <button type="submit" className={styles.brothBtn}>
                  🍲 Khóa Bàn Ngay
                </button>
              </div>
              {resv.error && <div style={{ color: '#fda4af', fontSize: 13, marginTop: 8 }}>{resv.error}</div>}
            </form>
          )}
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerCols3}>
          <div>
            <strong style={{ fontFamily: 'var(--f-heading)', color: '#fde68a', fontSize: 18 }}>
              🍲 ĐỈNH HƯƠNG ĐÀI HOTPOT
            </strong>
            <p style={{ fontSize: 13, margin: '6px 0 0' }}>
              102 Cao Thắng, Quận 3, TP.HCM · Mở cửa 11:00 – 01:00 sáng
            </p>
          </div>
          <div>
            <strong style={{ fontFamily: 'var(--f-heading)', color: '#6ee7b7', fontSize: 18 }}>
              🌿 CỐT THANG NINH 18 GIỜ
            </strong>
            <p style={{ fontSize: 13, margin: '6px 0 0' }}>
              100% xương ống tủy bò &amp; thảo mộc Tứ Xuyên · Không bột cốt pha sẵn
            </p>
          </div>
          <div>
            <strong style={{ fontFamily: 'var(--f-heading)', color: '#fde68a', fontSize: 18 }}>
              🛎️ GIAO NỒI LẨU TẬN NHÀ
            </strong>
            <p style={{ fontSize: 13, margin: '6px 0 0' }}>
              Mượn miễn phí bếp từ &amp; nồi đồng 2 ngăn · Hotline: 028 3929 8899
            </p>
          </div>
        </div>
      </footer>
        </div>

        {/* CỘT PHẢI GHIM CỐ ĐỊNH TRỰC TIẾP: PHIẾU GỌI MÓN MÁY TÍNH BẢNG TẠI BÀN B-08! */}
        <aside className={styles.liveTableBillSidebar} aria-label="Phiếu bàn lẩu trực tiếp">
          <div className={styles.billTicketHeader}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 11, color: '#6ee7b7', fontWeight: 700 }}>
                ● TABLET ORDER · BÀN B-08
              </span>
              <span style={{ fontSize: 11.5, color: '#fde68a', fontWeight: 700 }}>
                {cart.totalCount} đĩa
              </span>
            </div>
            <strong style={{ fontFamily: 'var(--f-heading)', fontSize: 21, color: '#fff1f2', display: 'block', marginTop: 4 }}>
              Phiếu Mâm Lẩu Trực Tiếp
            </strong>
          </div>

          <div className={styles.billItemsScroll}>
            {cart.lastOrderCode ? (
              <div style={{ padding: 14, background: 'rgba(16, 185, 129, 0.2)', border: '1px solid #34d399', borderRadius: 12 }}>
                <strong style={{ color: '#6ee7b7', fontSize: 13.5 }}>
                  🔔 Đã báo bếp lên mâm: {cart.lastOrderCode}
                </strong>
              </div>
            ) : cart.items.length === 0 ? (
              <div style={{ padding: '24px 8px', textAlign: 'center', color: '#fecdd3', fontSize: 13 }}>
                <div style={{ fontSize: 30, marginBottom: 8 }}>🥢</div>
                Bấm <strong>&ldquo;+ Gắp Thả Nồi!&rdquo;</strong> trên đường băng chuyền đang chạy bên trái để đĩa rơi thẳng vào phiếu bàn này!
              </div>
            ) : (
              cart.items.map((it) => (
                <div
                  key={it.key}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 8,
                    padding: '10px 0',
                    borderBottom: '1px dashed rgba(255,255,255,0.14)',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 13.2, lineHeight: 1.3 }}>{it.name}</div>
                    <small style={{ color: '#fde68a', fontSize: 11.5 }}>
                      {formatVnd(it.unitPrice)} × {it.quantity}
                    </small>
                  </div>
                  <div style={{ display: 'flex', gap: 5 }}>
                    <button
                      type="button"
                      onClick={() => cart.updateQuantity(it.key, -1)}
                      style={{ width: 24, height: 24, borderRadius: 6, border: '1px solid rgba(255,255,255,0.25)', background: '#2a1218', color: '#fff', cursor: 'pointer' }}
                    >
                      -
                    </button>
                    <button
                      type="button"
                      onClick={() => cart.updateQuantity(it.key, 1)}
                      style={{ width: 24, height: 24, borderRadius: 6, border: '1px solid rgba(245,158,11,0.5)', background: '#be123c', color: '#fff', cursor: 'pointer' }}
                    >
                      +
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          <div style={{ borderTop: '1.5px solid rgba(245, 158, 11, 0.4)', paddingTop: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, marginBottom: 10 }}>
              <span>Tạm tính bàn B-08:</span>
              <span style={{ color: '#fde68a', fontSize: 18 }}>{formatVnd(cart.totalAmount)}</span>
            </div>
            <input
              className={styles.potInput}
              style={{ width: '100%', height: 38, marginBottom: 8, fontSize: 13 }}
              placeholder="SĐT xác nhận / tích điểm (09...)"
              value={orderPhone}
              onChange={(e) => setOrderPhone(e.target.value)}
            />
            {cart.orderError && (
              <div style={{ color: '#fda4af', fontSize: 12, marginBottom: 8 }}>{cart.orderError}</div>
            )}
            <button
              type="button"
              className={styles.brothBtn}
              style={{ width: '100%' }}
              onClick={() => cart.submitOrder(orderPhone)}
            >
              🔔 Bấm Chuông Báo Bếp Dọn Lẩu
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
};
