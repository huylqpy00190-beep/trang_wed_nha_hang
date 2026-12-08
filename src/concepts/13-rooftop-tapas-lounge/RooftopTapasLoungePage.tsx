import React, { useState } from 'react';
import { Disc3, Pause, Play, Sparkles } from 'lucide-react';
import { DemoNavigatorBar } from '../../components/shared/DemoNavigatorBar';
import {
  ConceptReveal,
  ScrollProgressRibbon,
} from '../../components/shared/ConceptSignatureFx';
import {
  CipherRevealText,
  ConcaveShowcaseRail,
  LuminousWaveText,
  RibbonCursorTrail,
  SilkAuroraCanvas,
  TactileKeycaps,
} from '../../components/shared/ReactBitsProFx';
import { IMG } from '../../data/conceptsCatalog';
import { DishItem } from '../../types/concept';
import { formatVnd, useDocumentTheme } from '../../hooks/useDocumentTheme';
import { useMenuFilter } from '../../hooks/useMenuFilter';
import { useCartEngine } from '../../hooks/useCartEngine';
import { useReservationEngine } from '../../hooks/useReservationEngine';
import styles from './RooftopTapasLoungePage.module.css';

const ROOFTOP_DISHES: DishItem[] = [
  {
    id: 'rf-1',
    name: 'Cocktail Cielo Starlight — Gin Hoa Đậu Biếc & Bọt Cam Bergamot',
    category: 'mixology',
    abvNote: 'ABV 14% · Ánh nhũ ngân hà tầng 58',
    price: 260000,
    description: 'Lấp lánh bụi bạc thực phẩm như dải ngân hà khi khuấy nhẹ dưới ánh đèn Neon bàn DJ.',
    image: IMG.rooftop.neonDrink,
    featured: true,
  },
  {
    id: 'rf-2',
    name: 'Khay Tapas Đùi Heo Muối Iberico 36 Tháng & Phô Mai Manchego',
    category: 'tapas',
    abvNote: 'Hợp vị: Smoked Negroni & Deep House',
    price: 490000,
    description: 'Dùng kèm quả sung tươi, mật ong hoa rừng Tây Ban Nha và bánh mì nướng dầu ô-liu.',
    image: IMG.rooftop.charcuterie,
    featured: true,
  },
  {
    id: 'rf-3',
    name: 'Velvet Horizon — Bourbon Ủ Thùng Vang Đỏ & Khói Vỏ Quế Ceylon',
    category: 'mixology',
    abvNote: 'ABV 21% · Đốt khói quế tại bàn',
    price: 290000,
    description: 'Bartender khò trực tiếp thanh quế Ceylon giải phóng tầng hương gỗ cay nồng giữa gió đêm.',
    image: IMG.rooftop.cocktail,
    featured: true,
  },
  {
    id: 'rf-4',
    name: 'Bạch Tuộc Địa Trung Hải Nướng Than Hồng & Sốt Ớt Khói Paprika',
    category: 'tapas',
    abvNote: 'Hợp vị: Sunset Paloma 108 BPM',
    price: 365000,
    description: 'Râu bạch tuộc giòn sần sật trên nền kem khoai tây nghiền nghệ tây vàng óng.',
    image: IMG.rooftop.tapas,
  },
];

interface VinylTrackMood {
  id: string;
  title: string;
  bpm: string;
  djSet: string;
  primary: string;
  secondary: string;
  glow: string;
  eqSpeed: string;
  comboName: string;
  comboPrice: number;
  comboDesc: string;
  comboImg: string;
}

const VINYL_TRACKS: VinylTrackMood[] = [
  {
    id: 'house',
    title: '🎧 Skyline Deep House',
    bpm: '124 BPM · SIDE A',
    djSet: 'DJ Mateo · Electric Cyan & Cyber Violet',
    primary: '#00f5d4',
    secondary: '#8b5cf6',
    glow: 'rgba(0, 245, 212, 0.35)',
    eqSpeed: '0.48s',
    comboName: 'Combo Cyber Beat: 2 Ly Cielo Starlight Gin + Bạch Tuộc Khói Paprika',
    comboPrice: 790000,
    comboDesc: 'Nhịp bass Deep House sôi động cùng ly Gin hoa đậu biếc phát sáng xanh ngọc dưới đèn UV.',
    comboImg: IMG.rooftop.neonDrink,
  },
  {
    id: 'sunset',
    title: '🌅 Sunset Bossa Vinyl',
    bpm: '108 BPM · SIDE B',
    djSet: 'Vinyl Sunset Session · Amber & Flamingo Rose',
    primary: '#f59e0b',
    secondary: '#ec4899',
    glow: 'rgba(245, 158, 11, 0.38)',
    eqSpeed: '0.88s',
    comboName: 'Combo Golden Horizon: Aperol Bergamot Fizz + Khay Tapas Địa Trung Hải',
    comboPrice: 680000,
    comboDesc: 'Giai điệu Bossa Nova êm ái lúc 17:45 khi mặt trời nhuộm cam rực đường chân trời sông Sài Gòn.',
    comboImg: IMG.rooftop.hero,
  },
  {
    id: 'velvet',
    title: '🎷 Midnight Velvet Sax',
    bpm: '92 BPM · LATE NIGHT',
    djSet: 'Live Tenor Saxophone · Neon Magenta & Starlight',
    primary: '#f72585',
    secondary: '#38bdf8',
    glow: 'rgba(247, 37, 133, 0.38)',
    eqSpeed: '1.18s',
    comboName: 'Combo Midnight Velvet: Bourbon Khói Quế + Đùi Heo Muối Iberico 36 Tháng',
    comboPrice: 840000,
    comboDesc: 'Tiếng kèn Saxophone trầm lắng lúc nửa đêm quyện hương Bourbon khói quế nồng nàn.',
    comboImg: IMG.rooftop.cocktail,
  },
];

const EQ_DELAYS = ['0s', '0.18s', '0.07s', '0.29s', '0.14s', '0.35s', '0.05s', '0.24s', '0.11s', '0.31s', '0.19s', '0.09s'];

const SKY_PODS = [
  { id: 'Sofa Kính Vô Cực Sát Mép Tầng 58', tag: 'View sông 270°', note: 'Tối đa 4 khách' },
  { id: 'Quầy Bar Đĩa Than Vinyl & Mixology', tag: 'Cạnh DJ & Bartender', note: '1–3 khách' },
  { id: 'Cabana Vòm Sao Riêng Tư VIP', tag: 'Rèm nhung & Loa riêng', note: '6–10 khách' },
];

export const RooftopTapasLoungePage: React.FC = () => {
  useDocumentTheme('CIELO 58 — Vinyl DJ Skylounge & Liquid Neon Mixology', '#050611');
  const { activeCategory, setActiveCategory, searchQuery, setSearchQuery, filteredDishes } =
    useMenuFilter(ROOFTOP_DISHES);
  const cart = useCartEngine('rooftop');
  const resv = useReservationEngine('rooftop', SKY_PODS[0].id);

  const [trackIdx, setTrackIdx] = useState(0);
  const [isSpinning, setIsSpinning] = useState(true);
  const [selectedPod, setSelectedPod] = useState(SKY_PODS[0].id);
  const [orderPhone, setOrderPhone] = useState('');

  const track = VINYL_TRACKS[trackIdx];

  const handleSelectPod = (podId: string) => {
    setSelectedPod(podId);
    resv.updateField('seatingZone', podId);
  };

  return (
    <div
      className={styles.root}
      style={
        {
          '--mood-primary': track.primary,
          '--mood-secondary': track.secondary,
          '--mood-glow': track.glow,
          '--eq-speed': track.eqSpeed,
        } as React.CSSProperties
      }
    >
      <ScrollProgressRibbon
        gradient={`linear-gradient(90deg, ${track.primary}, ${track.secondary}, #fbbf24)`}
      />
      <RibbonCursorTrail
        variant="neon-arc"
        primaryColor={track.primary}
        secondaryColor={track.secondary}
      />
      <DemoNavigatorBar currentSlug="13-rooftop-tapas-lounge" positionOverride="bottom-left" />

      {/* 1. PENTHOUSE TELEMETRY HUD CAPSULE (KHÔNG DÙNG DẢI 4 LINK CÔNG SỞ!) */}
      <header className={styles.header}>
        <a href="#top" className={styles.skyBrand}>
          CIELO 58 // 230M
        </a>

        <div style={{ fontFamily: 'var(--f-mono)', fontSize: 11.5, color: 'var(--mood-primary)', display: 'flex', alignItems: 'center', gap: 10 }}>
          <span>◉ ON DECK: {track.title}</span>
          <span style={{ opacity: 0.5 }}>|</span>
          <a href="#thuc-don" style={{ color: '#e2e8f0', textDecoration: 'none' }}>MIXOLOGY</a>
          <a href="#dat-ban" style={{ color: '#e2e8f0', textDecoration: 'none' }}>58F VIP PASS</a>
        </div>

        <button
          type="button"
          className={styles.velvetBtn}
          onClick={() => cart.setIsOpen(true)}
        >
          🍸 VIP Bar Tab [{cart.totalCount}]
        </button>
      </header>

      {/* 2. HERO BÀN XOAY ĐĨA THAN 33-RPM & 12 CỘT SÓNG NHẠC ĐỔI TOÀN BỘ MÀU NEON TRANG */}
      <section id="top" className={styles.horizonHero} style={{ position: 'relative', overflow: 'hidden' }}>
        <SilkAuroraCanvas
          mode="neon-filaments"
          colors={[track.primary, track.secondary, '#fbbf24']}
          speed={isSpinning ? 1.35 : 0.25}
          intensity={1.15}
        />
        <div className={styles.heroTopMeta} style={{ position: 'relative', zIndex: 1 }}>
          <div className={styles.altitudeBar}>
            <span>
              <CipherRevealText text="✦ ALTITUDE 230M · FLOOR 58" glyphSet="cyber" />
            </span>
            <span>ANALOG VINYL SOUND SYSTEM</span>
            <span>{track.bpm}</span>
          </div>
          <span style={{ fontFamily: 'var(--f-mono)', fontSize: 12, color: '#cbd5e1' }}>
            Đổi đĩa Vinyl bên dưới để biến đổi toàn bộ ánh đèn Neon tầng 58
          </span>
        </div>

        <h1 className={styles.heroTitle} style={{ position: 'relative', zIndex: 1 }}>
          <LuminousWaveText
            text="Xoay Đĩa Than 33-RPM, Nhịp Sóng Âm Neon & Ly Cocktail Dâng Sáng Giữa Trời Sao"
            shineColor={track.primary}
          />
        </h1>
        <div style={{ position: 'relative', zIndex: 1, display: 'flex', justifyContent: 'center', marginBottom: 16 }}>
          <TactileKeycaps
            dark
            activeId={String(trackIdx)}
            accentColor={track.primary}
            accentDarkColor={track.secondary}
            keys={VINYL_TRACKS.map((vt, i) => ({
              id: String(i),
              keyLegend: String(i + 1),
              label: vt.title,
            }))}
            onTrigger={(id) => setTrackIdx(Number(id))}
          />
        </div>

        <div id="ban-dj" className={styles.djSkylineSplit}>
          {/* TRÁI: BÀN XOAY VINYL 33-RPM + CẦN KIM TONEARM + 12 CỘT SÓNG EQUALIZER */}
          <div className={styles.turntableConsole}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
              <div>
                <span style={{ fontFamily: 'var(--f-mono)', fontSize: 11, color: 'var(--mood-primary)' }}>
                  NOW SPINNING ON TECHNICS DECK //
                </span>
                <div style={{ fontFamily: 'var(--f-heading)', fontSize: 20, fontWeight: 700 }}>
                  {track.title}
                </div>
                <small style={{ color: 'var(--c-muted)' }}>{track.djSet}</small>
              </div>

              <button
                type="button"
                className={`${styles.velvetBtn} ${styles.glassBtn}`}
                onClick={() => setIsSpinning((s) => !s)}
              >
                {isSpinning ? <Pause size={14} /> : <Play size={14} />}
                {isSpinning ? 'Nhấc Kim Dừng Đĩa' : 'Hạ Kim Quay Đĩa'}
              </button>
            </div>

            <div className={styles.deckPlatterRow}>
              {/* Đĩa Than Grooved LP & Cần Kim Tonearm */}
              <div className={styles.platterStage}>
                <div className={`${styles.vinylDisc} ${!isSpinning ? styles.vinylDiscPaused : ''}`}>
                  <div className={styles.vinylCenterLabel}>
                    <span>CIELO 58</span>
                    <span className={styles.vinylSpindleHole} />
                    <span>33 RPM</span>
                  </div>
                </div>

                <div
                  className={`${styles.tonearmPivot} ${!isSpinning ? styles.tonearmPivotPaused : ''}`}
                  aria-hidden="true"
                >
                  <div className={styles.tonearmRod}>
                    <span className={styles.tonearmHead} />
                  </div>
                </div>
              </div>

              {/* 12 Cột Sóng Âm Equalizer Nhảy Sống Động */}
              <div className={styles.equalizerBox}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--f-mono)', fontSize: 11.5 }}>
                  <span style={{ color: 'var(--mood-primary)' }}>
                    <Disc3 size={13} style={{ verticalAlign: 'middle', marginRight: 5 }} />
                    LIVE SPECTRUM ANALYZER
                  </span>
                  <span>{isSpinning ? 'ON AIR' : 'MUTED'}</span>
                </div>

                <div className={styles.eqBarsRow} aria-hidden="true">
                  {EQ_DELAYS.map((d, idx) => (
                    <span
                      key={idx}
                      className={`${styles.eqBar} ${!isSpinning ? styles.eqBarPaused : ''}`}
                      style={{ animationDelay: d }}
                    />
                  ))}
                </div>

                <p style={{ margin: 0, fontSize: 13.5, color: '#cbd5e1' }}>
                  Chọn 1 trong 3 đĩa Vinyl bên dưới — nhịp sóng nhạc, màu đèn Neon toàn quán và combo
                  Cocktail gợi ý sẽ chuyển theo tức thì:
                </p>
              </div>
            </div>

            {/* 3 Nút Chọn Bản Phối Đĩa Than */}
            <div className={styles.trackSelectorRow}>
              {VINYL_TRACKS.map((t, idx) => (
                <button
                  key={t.id}
                  type="button"
                  className={`${styles.trackChip} ${trackIdx === idx ? styles.trackChipActive : ''}`}
                  onClick={() => {
                    setTrackIdx(idx);
                    setIsSpinning(true);
                  }}
                >
                  <div style={{ fontWeight: 800, marginBottom: 2 }}>{t.title}</div>
                  <div style={{ fontSize: 10.5, opacity: 0.78 }}>{t.bpm}</div>
                </button>
              ))}
            </div>
          </div>

          {/* PHẢI: CỬA SỔ ĐÀI NGẮM TẦNG 58 & COMBO GHÉP ĐÔI THEO ĐĨA NHẠC */}
          <div className={styles.skyWindowCard}>
            <img src={track.comboImg} alt={track.comboName} />
            <div className={styles.skyWindowHud}>
              <span style={{ fontFamily: 'var(--f-mono)', fontSize: 11, color: 'var(--mood-primary)' }}>
                PAIRED MIXOLOGY &amp; TAPAS FOR {track.bpm}
              </span>
              <h2 style={{ fontFamily: 'var(--f-heading)', fontSize: 21, margin: '6px 0 8px' }}>
                {track.comboName}
              </h2>
              <p style={{ margin: '0 0 14px', fontSize: 14, color: '#cbd5e1' }}>{track.comboDesc}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                <strong style={{ fontFamily: 'var(--f-mono)', fontSize: 20, color: 'var(--mood-primary)' }}>
                  {formatVnd(track.comboPrice)}
                </strong>
                <button
                  type="button"
                  className={styles.velvetBtn}
                  onClick={() => {
                    cart.addItem({
                      dishId: `vinyl-${track.id}`,
                      name: track.comboName,
                      unitPrice: track.comboPrice,
                      optionSummary: `Ghép theo đĩa ${track.title}`,
                      image: track.comboImg,
                    });
                    cart.setIsOpen(true);
                  }}
                >
                  + Đặt Combo Theo Nhạc Này
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. THỰC ĐƠN LIQUID-WAVE NEON COCKTAIL & TAPAS (SÓNG RƯỢU DÂNG ĐẦY KHI HOVER) */}
      <section id="thuc-don" className={styles.section}>
        <ConcaveShowcaseRail
          heading="Vòm Sáng Neon Cocktail & Tapas Tầng 58"
          items={ROOFTOP_DISHES.map((d) => ({
            id: d.id,
            image: d.image,
            title: d.name,
            subtitle: `${formatVnd(d.price)} · ${d.abvNote || ''}`,
          }))}
          onSelectItem={(item) => {
            const found = ROOFTOP_DISHES.find((r) => r.id === item.id);
            if (found) {
              cart.addItem({
                dishId: found.id,
                name: found.name,
                unitPrice: found.price,
                optionSummary: found.abvNote,
                image: found.image,
              });
              cart.setIsOpen(true);
            }
          }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16 }}>
          <div>
            <span style={{ fontFamily: 'var(--f-mono)', fontSize: 12, color: 'var(--mood-primary)' }}>
              LIQUID NEON INFUSION // RÊ CHUỘT ĐỂ XEM SÓNG COCKTAIL DÂNG ĐẦY LY
            </span>
            <h2 className={styles.sectionHeading} style={{ marginBottom: 0 }}>
              Thực Đơn Signature Mixology &amp; Tapas Đêm
            </h2>
          </div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
            {[
              { id: 'all', label: 'Tất Cả Thực Đơn' },
              { id: 'mixology', label: 'Signature Mixology' },
              { id: 'tapas', label: 'Đĩa Tapas Tây Ban Nha' },
            ].map((c) => (
              <button
                key={c.id}
                type="button"
                className={`${styles.velvetBtn} ${activeCategory !== c.id ? styles.glassBtn : ''}`}
                onClick={() => setActiveCategory(c.id)}
              >
                {c.label}
              </button>
            ))}

            <input
              type="search"
              className={styles.skyInput}
              style={{ width: 250 }}
              placeholder="Tìm Gin, Bourbon, Iberico..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className={styles.tapasStaggerGrid}>
          {filteredDishes.map((dish, idx) => (
            <div key={dish.id} className={styles.tapasStaggerItem}>
              <ConceptReveal persona="rooftop" delayMs={idx * 80}>
                <article className={styles.liquidCocktailCard}>
                  {/* Sóng Cocktail Neon dâng từ 0% -> 100% phía dưới chữ */}
                  <span className={styles.liquidFillWave} aria-hidden="true" />

                  <div className={styles.cocktailThumbWrap}>
                    <img src={dish.image} alt={dish.name} />
                  </div>

                  <div className={styles.cocktailContent}>
                    <div>
                      <span style={{ fontFamily: 'var(--f-mono)', fontSize: 11.5, color: 'var(--mood-primary)' }}>
                        {dish.abvNote}
                      </span>
                      <h3 style={{ fontFamily: 'var(--f-heading)', fontSize: 19, margin: '4px 0 6px' }}>
                        {dish.name}
                      </h3>
                      <p style={{ margin: 0, fontSize: 13.5, color: '#cbd5e1' }}>{dish.description}</p>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, paddingTop: 8 }}>
                      <strong style={{ fontFamily: 'var(--f-mono)', fontSize: 18, color: '#ffffff' }}>
                        {formatVnd(dish.price)}
                      </strong>
                      <button
                        type="button"
                        className={styles.velvetBtn}
                        style={{ height: 36, padding: '0 16px' }}
                        onClick={() => {
                          cart.addItem({
                            dishId: dish.id,
                            name: dish.name,
                            unitPrice: dish.price,
                            optionSummary: dish.abvNote,
                            image: dish.image,
                          });
                          cart.setIsOpen(true);
                        }}
                      >
                        + Rót Lên Bàn
                      </button>
                    </div>
                  </div>
                </article>
              </ConceptReveal>
            </div>
          ))}
        </div>
      </section>

      {/* 4. GIỚI THIỆU ĐÀI NGẮM 230M & PHÒNG THU ĐĨA THAN */}
      <section id="khong-gian" className={styles.section}>
        <ConceptReveal persona="rooftop">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 22 }}>
            {[
              {
                code: '01 // 230M GLASS DECK',
                title: 'Lan Can Kính Vô Cực Không Viền 360°',
                desc: 'Ngắm trọn khúc uốn sông Sài Gòn và rừng cao ốc rực sáng từ độ cao 230 mét.',
              },
              {
                code: '02 // ANALOG HI-FI',
                title: 'Tủ 1.200 Đĩa Than Vinyl Nguyên Bản',
                desc: 'Hệ thống loa kèn gỗ Klipschorn tái tạo chất âm ấm áp không nén suốt đêm.',
              },
              {
                code: '03 // ROTARY DISTILLERY',
                title: 'Chưng Cất Thảo Mộc Lạnh Chân Không',
                desc: 'Giữ nguyên hương hoa đậu biếc, vỏ cam Bergamot và gỗ sồi hun khói trong từng giọt rượu.',
              },
            ].map((item) => (
              <div
                key={item.code}
                style={{
                  background: 'var(--c-surface)',
                  padding: 26,
                  borderRadius: 22,
                  border: '1px solid rgba(255,255,255,0.12)',
                }}
              >
                <span style={{ fontFamily: 'var(--f-mono)', fontSize: 11.5, color: 'var(--mood-primary)' }}>
                  {item.code}
                </span>
                <h3 style={{ fontFamily: 'var(--f-heading)', fontSize: 20, margin: '8px 0' }}>
                  {item.title}
                </h3>
                <p style={{ margin: 0, color: 'var(--c-muted)', fontSize: 14 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </ConceptReveal>
      </section>

      {/* 5. CẤP THẺ TỪ THANG MÁY RIÊNG TẦNG 58 HOLOGRAM TRỰC TIẾP (KHÔNG DÙNG KHUNG 2 CỘT CŨ!) */}
      <section id="dat-ban" className={styles.section}>
        <div className={styles.pressAwardsStrip}>
          {[
            {
              award: 'ASIA TOP 50 SKYBARS // #09',
              quote: '“Khi DJ thả đĩa Midnight Sax và ánh đèn chuyển tím hồng trên tầng 58, đẹp như một thước phim điện ảnh — Khánh Linh & Tuấn Kiệt.”',
            },
            {
              award: 'HI-FI ANALOG VINYL SOUND',
              quote: '“Hệ thống loa kèn gỗ tái tạo âm thanh đĩa than cực sang và êm, trò chuyện rõ ràng không hề chói tai — Ms. Sophia Trương.”',
            },
            {
              award: 'CELEBRATION & PROPOSAL PERK',
              quote: 'Đặt trước Sky-Pod kỷ niệm tặng ngay 01 Bản Nhạc Đĩa Than Yêu Cầu & Pháo Sáng Champagne tại bàn!',
            },
          ].map((p) => (
            <article key={p.award} className={styles.pressGlassBadge}>
              <span style={{ fontFamily: 'var(--f-mono)', fontSize: 11, color: 'var(--mood-primary)' }}>
                <Sparkles size={12} style={{ verticalAlign: 'middle', marginRight: 5 }} />
                {p.award}
              </span>
              <p style={{ margin: '8px 0 0', fontSize: 13.8, color: '#e2e8f0' }}>{p.quote}</p>
            </article>
          ))}
        </div>

        <div className={styles.vipPassGenerator}>
          {/* Cột Trái: Cấu hình Thẻ Thang Máy Riêng Tầng 58 */}
          <div>
            <span style={{ fontFamily: 'var(--f-mono)', fontSize: 11.5, color: 'var(--mood-primary)' }}>
              PRIVATE EXPRESS ELEVATOR // CẤP THẺ LÊN THẲNG TẦNG 58
            </span>
            <h2 className={styles.sectionHeading} style={{ marginTop: 4 }}>
              Khởi Tạo Thẻ VIP Sky-Pod &amp; Giờ Nhạc Vinyl
            </h2>

            <div className={styles.podSelectorGrid}>
              {SKY_PODS.map((pod) => (
                <button
                  key={pod.id}
                  type="button"
                  className={`${styles.podChoiceBtn} ${selectedPod === pod.id ? styles.podChoiceBtnActive : ''}`}
                  onClick={() => handleSelectPod(pod.id)}
                >
                  <div style={{ fontFamily: 'var(--f-mono)', fontSize: 10.5, color: 'var(--mood-primary)' }}>
                    {pod.tag}
                  </div>
                  <div style={{ fontWeight: 700, fontSize: 12.5, margin: '3px 0' }}>{pod.id}</div>
                  <small style={{ color: 'var(--c-muted)', fontSize: 11 }}>{pod.note}</small>
                </button>
              ))}
            </div>

            {resv.confirmed ? (
              <div style={{ padding: 20, background: 'rgba(16, 185, 129, 0.18)', border: '1px solid #34d399', borderRadius: 18 }}>
                <strong>✨ THẺ VIP THANG MÁY ĐÃ KÍCH HOẠT · {resv.confirmed.bookingCode}</strong>
                <p style={{ margin: '6px 0 12px', fontSize: 14 }}>
                  Quý khách <strong>{resv.confirmed.guestName}</strong> xuất trình thẻ Hologram bên phải tại Sảnh Thang Máy Riêng lúc {resv.confirmed.timeSlot} ({resv.confirmed.date}).
                </p>
                <button type="button" className={styles.velvetBtn} onClick={resv.resetConfirmation}>
                  Tạo thẻ VIP khác
                </button>
              </div>
            ) : (
              <form onSubmit={resv.submitReservation} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <input
                  className={styles.skyInput}
                  placeholder="Tên in lên thẻ VIP..."
                  value={resv.form.guestName}
                  onChange={(e) => resv.updateField('guestName', e.target.value)}
                />
                <input
                  className={styles.skyInput}
                  placeholder="Số điện thoại nhận mã QR (09...)"
                  value={resv.form.phone}
                  onChange={(e) => resv.updateField('phone', e.target.value)}
                />
                <input
                  type="date"
                  className={styles.skyInput}
                  value={resv.form.date}
                  onChange={(e) => resv.updateField('date', e.target.value)}
                />
                <select
                  className={styles.skyInput}
                  value={resv.form.timeSlot}
                  onChange={(e) => resv.updateField('timeSlot', e.target.value)}
                >
                  <option value="17:45">17:45 — Sunset Bossa Session</option>
                  <option value="20:30">20:30 — Skyline Deep House</option>
                  <option value="22:30">22:30 — Midnight Velvet Sax</option>
                </select>
                {resv.error && (
                  <div style={{ gridColumn: '1 / -1', color: '#fda4af', fontSize: 13 }}>{resv.error}</div>
                )}
                <button type="submit" className={styles.velvetBtn} style={{ gridColumn: '1 / -1', height: 46 }}>
                  ⚡ Kích Hoạt Thẻ Thang Máy Tầng 58
                </button>
              </form>
            )}
          </div>

          {/* Cột Phải: Tấm Thẻ Từ Hologram Cập Nhật Trực Tiếp Khi Khách Gõ Tên! */}
          <div className={styles.holoElevatorCard}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 11, color: 'var(--mood-primary)', fontWeight: 700 }}>
                CIELO 58 // VIP ACCESS
              </span>
              <span style={{ fontSize: 10.5, padding: '2px 8px', borderRadius: 99, border: '1px solid var(--mood-primary)' }}>
                ELV-58F
              </span>
            </div>

            <div>
              <div style={{ fontSize: 10, color: 'var(--c-muted)' }}>GUEST HOLDER</div>
              <div style={{ fontSize: 18, fontWeight: 700, color: '#ffffff', margin: '2px 0 10px' }}>
                {resv.form.guestName.trim() || 'YOUR NAME ON PASS'}
              </div>

              <div style={{ fontSize: 10, color: 'var(--c-muted)' }}>ASSIGNED SKY-POD</div>
              <div style={{ fontSize: 12.5, color: 'var(--mood-primary)', margin: '2px 0 10px' }}>
                {selectedPod}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5 }}>
                <span>DATE: {resv.form.date}</span>
                <span>TIME: {resv.form.timeSlot}</span>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
              <div className={styles.qrMatrixBox} aria-hidden="true">
                {[1,1,1,0,1, 1,0,1,1,0, 1,1,0,1,1, 0,1,1,0,1, 1,0,1,1,1].map((bit, i) => (
                  <span key={i} className={`${styles.qrCell} ${bit === 0 ? styles.qrCellBlank : ''}`} />
                ))}
              </div>
              <div style={{ textAlign: 'right', fontSize: 10.5, color: '#cbd5e1' }}>
                <div>{resv.confirmed ? resv.confirmed.bookingCode : 'STATUS: READY'}</div>
                <div style={{ color: 'var(--mood-primary)' }}>{track.bpm}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerCols3}>
          <div>
            <strong style={{ fontFamily: 'var(--f-heading)', color: '#fff', fontSize: 17 }}>
              CIELO 58 SKYLOUNGE
            </strong>
            <p style={{ fontSize: 13, margin: '6px 0 0' }}>
              Tầng 58 Tòa Tháp Tài Chính, Quận 1 · Thang máy tốc độ cao Sảnh B
            </p>
          </div>
          <div>
            <strong style={{ fontFamily: 'var(--f-heading)', color: 'var(--mood-primary)', fontSize: 17 }}>
              VINYL RESIDENCY
            </strong>
            <p style={{ fontSize: 13, margin: '6px 0 0' }}>
              17:30 Sunset Bossa · 20:30 Deep House · 22:30 Live Tenor Saxophone
            </p>
          </div>
          <div>
            <strong style={{ fontFamily: 'var(--f-heading)', color: '#fff', fontSize: 17 }}>
              DRESS CODE &amp; HOURS
            </strong>
            <p style={{ fontSize: 13, margin: '6px 0 0' }}>
              Smart Chic (Không dép lê/áo ba lỗ) · Mở cửa 17:00 – 02:00 sáng
            </p>
          </div>
        </div>
      </footer>

      {cart.isOpen && (
        <div className={styles.drawerBackdrop} onClick={() => cart.setIsOpen(false)}>
          <aside className={styles.drawerPanel} onClick={(e) => e.stopPropagation()}>
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  borderBottom: '1px solid rgba(255,255,255,0.15)',
                  paddingBottom: 12,
                }}
              >
                <strong style={{ fontFamily: 'var(--f-heading)', fontSize: 19 }}>
                  Thực Đơn Bàn Đêm Tầng 58
                </strong>
                <button
                  type="button"
                  onClick={() => cart.setIsOpen(false)}
                  style={{ color: '#fff', background: 'none', border: 'none', cursor: 'pointer' }}
                >
                  ✕
                </button>
              </div>
              {cart.lastOrderCode ? (
                <p style={{ color: '#4ade80', marginTop: 16 }}>
                  Quầy Bar &amp; Bếp Tapas đã nhận yêu cầu: {cart.lastOrderCode}
                </p>
              ) : cart.items.length === 0 ? (
                <p style={{ color: 'var(--c-muted)', marginTop: 18 }}>
                  Chưa chọn Cocktail hoặc đĩa Tapas.
                </p>
              ) : (
                cart.items.map((it) => (
                  <div
                    key={it.key}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      padding: '12px 0',
                      borderBottom: '1px dashed rgba(255,255,255,0.15)',
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 700 }}>{it.name}</div>
                      <small style={{ color: 'var(--mood-primary)' }}>
                        {it.optionSummary} · {formatVnd(it.unitPrice)} × {it.quantity}
                      </small>
                    </div>
                    <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                      <button type="button" onClick={() => cart.updateQuantity(it.key, -1)}>
                        -
                      </button>
                      <button type="button" onClick={() => cart.updateQuantity(it.key, 1)}>
                        +
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
            {cart.items.length > 0 && (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, marginBottom: 10 }}>
                  <span>Tổng cộng:</span>
                  <span style={{ color: 'var(--mood-primary)' }}>{formatVnd(cart.totalAmount)}</span>
                </div>
                <input
                  className={styles.skyInput}
                  style={{ width: '100%', marginBottom: 10 }}
                  placeholder="Số điện thoại xác nhận (09...)"
                  value={orderPhone}
                  onChange={(e) => setOrderPhone(e.target.value)}
                />
                {cart.orderError && (
                  <div style={{ color: '#fda4af', fontSize: 12.5, marginBottom: 8 }}>
                    {cart.orderError}
                  </div>
                )}
                <button
                  type="button"
                  className={styles.velvetBtn}
                  style={{ width: '100%' }}
                  onClick={() => cart.submitOrder(orderPhone)}
                >
                  Xác Nhận Chuẩn Bị Bàn Tầng 58
                </button>
              </div>
            )}
          </aside>
        </div>
      )}
    </div>
  );
};
