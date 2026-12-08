import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  Columns2,
  ExternalLink,
  Eye,
  History,
  LayoutGrid,
  Monitor,
  RotateCcw,
  Search,
  Sparkles,
  UserCheck,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { getTrilingualSearchBlob } from '../../i18n/I18nContext';
import { useSharedAuth } from '../../shared/auth';
import {
  CountUp,
  GlareHover,
  LanguageSwitcher,
  LocalizedBlurText,
  ShinyText,
  SpotlightCard,
} from '../../shared/components';
import { scrollToSection, useDocumentTheme } from '../../shared/hooks';
import {
  RestaurantType,
  TemplateId,
  TemplateRegistryItem,
} from '../../shared/models';
import { TEMPLATE_REGISTRY } from '../../shared/services';
import { normalizeSearchText } from '../../shared/utils/validators';
import styles from './GalleryPage.module.css';

type RestaurantTypeFilter = 'all' | RestaurantType;
type ModeFilter = 'all' | 'dark' | 'light';
type GridDensity = 'three' | 'two';

const VALID_RESTAURANT_TYPES: readonly RestaurantType[] = [
  'fine-dining',
  'asian-cuisine',
  'grill-burger',
  'seafood-organic',
  'cafe-lounge',
];

const RESTAURANT_TYPE_LABELS: Record<RestaurantType, string> = {
  'fine-dining': 'Fine Dining & Âu Châu',
  'asian-cuisine': 'Ẩm Thực Nhật · Việt · Hàn',
  'grill-burger': 'Steakhouse · Burger & Đường Phố',
  'seafood-organic': 'Hải Sản & Hữu Cơ',
  'cafe-lounge': 'Cafe · Bánh Ngọt · Bar & Rooftop',
};

const SPOTLIGHT_IDS: TemplateId[] = ['luxury', 'burger', 'cyberpunk', 'korean-bbq'];
const QUICK_SEARCH_SUGGESTIONS = ['Luxury', 'Burger', 'Japanese', 'Seafood', 'Rooftop'];

function isRestaurantType(val: string | null): val is RestaurantType {
  return Boolean(val && (VALID_RESTAURANT_TYPES as readonly string[]).includes(val));
}

const PreviewImageWithSkeleton: React.FC<{
  src: string;
  alt: string;
  brandName: string;
  className: string;
  eager?: boolean;
}> = ({ src, alt, brandName, className, eager = false }) => {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading');
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    setStatus('loading');
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setStatus('loaded');
    }
  }, [src]);

  if (status === 'error') {
    return (
      <div className={styles.imgFallbackCover} role="img" aria-label={alt}>
        <span>{brandName}</span>
        <small style={{ fontSize: 12, opacity: 0.75, fontFamily: 'var(--g-font-sans)' }}>
          {alt}
        </small>
      </div>
    );
  }

  return (
    <>
      {status === 'loading' && <div className={styles.imgSkeletonLayer} aria-hidden="true" />}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        onLoad={() => setStatus('loaded')}
        onError={() => setStatus('error')}
        className={`${className} ${
          status === 'loaded' ? styles.previewImgLoaded : styles.previewImgHidden
        }`}
      />
    </>
  );
};

export const GalleryPage: React.FC = () => {
  useDocumentTheme(
    'Restaurant Template Gallery — 14 Mẫu Website Nhà Hàng Cao Cấp',
    '#080a0f'
  );
  const { user } = useSharedAuth();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();

  const rawType = searchParams.get('type');
  const restaurantType: RestaurantTypeFilter = isRestaurantType(rawType) ? rawType : 'all';
  const rawTheme = searchParams.get('theme');
  const mode: ModeFilter = rawTheme === 'dark' || rawTheme === 'light' ? rawTheme : 'all';
  const query = searchParams.get('q') ?? '';

  const [density, setDensity] = useState<GridDensity>('three');
  const [isFiltering, setIsFiltering] = useState<boolean>(false);
  const [heroActiveId, setHeroActiveId] = useState<TemplateId>('luxury');
  const [quickInspectTpl, setQuickInspectTpl] = useState<TemplateRegistryItem | null>(null);
  const filterTimerRef = useRef<number | null>(null);

  const currentGalleryPath = `${location.pathname}${location.search}`;

  useEffect(() => {
    return () => {
      if (filterTimerRef.current !== null) {
        window.clearTimeout(filterTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!quickInspectTpl) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setQuickInspectTpl(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [quickInspectTpl]);

  const updateParams = (
    patch: Partial<{ type: RestaurantTypeFilter; theme: ModeFilter; q: string }>,
    withLoadingPulse = false
  ) => {
    if (withLoadingPulse) {
      setIsFiltering(true);
      if (filterTimerRef.current !== null) {
        window.clearTimeout(filterTimerRef.current);
      }
      filterTimerRef.current = window.setTimeout(() => {
        setIsFiltering(false);
      }, 150);
    }

    const next = new URLSearchParams(searchParams);
    const nextType = patch.type ?? restaurantType;
    const nextTheme = patch.theme ?? mode;
    const nextQ = patch.q !== undefined ? patch.q : query;

    if (nextType === 'all') next.delete('type');
    else next.set('type', nextType);

    if (nextTheme === 'all') next.delete('theme');
    else next.set('theme', nextTheme);

    if (!nextQ) next.delete('q');
    else next.set('q', nextQ);

    setSearchParams(next, { replace: true });
  };

  const resetAllFilters = () => {
    updateParams({ type: 'all', theme: 'all', q: '' }, true);
  };

  const typeCounts = useMemo(() => {
    const counts: Record<RestaurantTypeFilter, number> = {
      all: TEMPLATE_REGISTRY.length,
      'fine-dining': 0,
      'asian-cuisine': 0,
      'grill-burger': 0,
      'seafood-organic': 0,
      'cafe-lounge': 0,
    };
    for (const tpl of TEMPLATE_REGISTRY) {
      counts[tpl.restaurantType] += 1;
    }
    return counts;
  }, []);

  const themeCounts = useMemo(() => {
    let dark = 0;
    let light = 0;
    for (const tpl of TEMPLATE_REGISTRY) {
      if (tpl.design.themeMode === 'dark') dark += 1;
      else light += 1;
    }
    return { all: TEMPLATE_REGISTRY.length, dark, light };
  }, []);

  const heroTemplates = useMemo(
    () =>
      SPOTLIGHT_IDS.map(
        (id) => TEMPLATE_REGISTRY.find((t) => t.id === id) ?? TEMPLATE_REGISTRY[0]
      ),
    []
  );

  const activeHeroTpl = useMemo(
    () => TEMPLATE_REGISTRY.find((t) => t.id === heroActiveId) ?? TEMPLATE_REGISTRY[0],
    [heroActiveId]
  );

  const filteredTemplates = useMemo(() => {
    const q = normalizeSearchText(query);
    return TEMPLATE_REGISTRY.filter((tpl) => {
      if (restaurantType !== 'all' && tpl.restaurantType !== restaurantType) return false;
      if (mode !== 'all' && tpl.design.themeMode !== mode) return false;
      if (q) {
        const blob = normalizeSearchText(
          getTrilingualSearchBlob([
            tpl.id,
            tpl.orderNumber,
            tpl.name,
            tpl.brandName,
            tpl.cuisineLabel,
            tpl.tagline,
            tpl.description,
            RESTAURANT_TYPE_LABELS[tpl.restaurantType],
          ])
        );
        if (!blob.includes(q)) return false;
      }
      return true;
    });
  }, [mode, query, restaurantType]);

  const restaurantTypeTabs: Array<{ id: RestaurantTypeFilter; label: string }> = [
    { id: 'all', label: `Tất cả loại hình (${typeCounts.all})` },
    {
      id: 'fine-dining',
      label: `${RESTAURANT_TYPE_LABELS['fine-dining']} (${typeCounts['fine-dining']})`,
    },
    {
      id: 'asian-cuisine',
      label: `${RESTAURANT_TYPE_LABELS['asian-cuisine']} (${typeCounts['asian-cuisine']})`,
    },
    {
      id: 'grill-burger',
      label: `${RESTAURANT_TYPE_LABELS['grill-burger']} (${typeCounts['grill-burger']})`,
    },
    {
      id: 'seafood-organic',
      label: `${RESTAURANT_TYPE_LABELS['seafood-organic']} (${typeCounts['seafood-organic']})`,
    },
    {
      id: 'cafe-lounge',
      label: `${RESTAURANT_TYPE_LABELS['cafe-lounge']} (${typeCounts['cafe-lounge']})`,
    },
  ];

  return (
    <div className={styles.galleryRoot}>
      <div className={styles.architecturalGridBg} aria-hidden="true" />

      {/* 1. STICKY ATELIER TOP HEADER */}
      <header className={styles.topHeader}>
        <div className={styles.topHeaderInner}>
          <div className={styles.brandGroup}>
            <div className={styles.brandCrest} aria-hidden="true">
              14
            </div>
            <div>
              <p className={styles.brandEyebrow}>ATELIER GASTRONOMIE · TEMPLATE GALLERY</p>
              <p className={styles.brandSubline}>
                Bộ Sưu Tập 14 Mẫu Website Nhà Hàng Độc Lập · Tích Hợp Shared Services &amp; SSO
              </p>
            </div>
          </div>

          <div className={styles.headerRight}>
            <Link
              to="/templates/italian/account"
              state={{ fromGallery: currentGalleryPath }}
              className={styles.headerPill}
            >
              <UserCheck size={14} color={user ? '#86efac' : '#e5b84b'} />
              <span>{user ? user.fullName : 'Tài khoản SSO'}</span>
            </Link>

            <Link
              to="/trang-chu"
              className={styles.headerPill}
              title="Trải nghiệm hệ thống 10 trang Casa Fiorentina đang bảo toàn"
            >
              <UtensilsCrossed size={14} />
              <span>Hệ 10 Trang</span>
            </Link>

            <Link
              to="/legacy-gallery"
              className={styles.headerPill}
              title="Xem Gallery 13 bản demo cũ đang bảo toàn"
            >
              <History size={14} />
              <span>Lưu Trữ 13 Demo</span>
            </Link>

            <LanguageSwitcher variant="dark" showGlobe />
          </div>
        </div>
      </header>

      {/* 2. EDITORIAL HERO & INTERACTIVE SPOTLIGHT STAGE */}
      <section className={styles.heroWrap}>
        <div>
          <span className={styles.heroKicker}>
            <Sparkles size={13} />
            <ShinyText color="#e5b84b" shineColor="#fff7d6" speed={4} trigger="view">
              Curated Culinary Web Architecture · 2026 Edition
            </ShinyText>
          </span>

          <h1 className={styles.heroTitle}>
            <LocalizedBlurText
              text="Khám Phá 14 Mẫu Website Nhà Hàng Độc Bản & Cao Cấp"
              blur={5}
              distance={10}
              delay={35}
              stepDuration={0.26}
            />
          </h1>

          <p className={styles.heroDescription}>
            Từ khán phòng Fine Dining đạt chuẩn Michelin, quầy Omakase gỗ Hinoki, tiệm Smash Burger
            Mỹ sôi động đến không gian Cyberpunk Ramen 2099 và Korean Charcoal BBQ — mỗi mẫu sở hữu
            bố cục, hệ chữ, bảng màu và trải nghiệm đặt món / đặt bàn riêng biệt.
          </p>

          <div className={styles.heroCtaRow}>
            <button
              type="button"
              className={styles.heroPrimaryBtn}
              onClick={() => scrollToSection('bo-suu-tap-14-mau')}
            >
              Xem Trọn Bộ 14 Mẫu <ArrowRight size={16} />
            </button>

            <Link
              to={activeHeroTpl.previewRoute}
              state={{ fromGallery: currentGalleryPath }}
              className={styles.heroSecondaryBtn}
            >
              <Monitor size={16} /> Mở Preview Studio Đa Màn Hình
            </Link>
          </div>

          <div className={styles.metricsStrip}>
            <div className={styles.metricItem}>
              <span className={styles.metricValue}>
                <CountUp to={14} duration={1.2} />
              </span>
              <span className={styles.metricLabel}>Mẫu Website Độc Lập</span>
            </div>
            <div className={styles.metricItem}>
              <span className={styles.metricValue}>
                <CountUp to={14} duration={1.2} />
              </span>
              <span className={styles.metricLabel}>Design System Riêng</span>
            </div>
            <div className={styles.metricItem}>
              <span className={styles.metricValue}>
                <CountUp to={3} duration={1.0} />
              </span>
              <span className={styles.metricLabel}>Chế Độ Preview Responsive</span>
            </div>
            <div className={styles.metricItem}>
              <span className={styles.metricValue}>
                <CountUp to={3} duration={1.0} suffix=" NN" />
              </span>
              <span className={styles.metricLabel}>Đa Ngôn Ngữ DE · EN · VI</span>
            </div>
          </div>
        </div>

        {/* Visual Focal Point: Interactive Featured Browser Showcase */}
        <div className={styles.focalStageWrap}>
          <div className={styles.focalWindow}>
            <div className={styles.windowBar}>
              <div className={styles.windowDots} aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span className={styles.windowUrl} data-no-i18n="true">
                {activeHeroTpl.routeBase}
              </span>
              <span style={{ fontSize: 11, color: '#94a3b8', fontWeight: 600 }}>
                #{activeHeroTpl.orderNumber} / 14
              </span>
            </div>

            <GlareHover
              width="100%"
              borderRadius="0px"
              borderColor="transparent"
              glareColor="#fff6db"
              glareOpacity={0.24}
              variant="sheen"
              mode="hover"
            >
              <div className={styles.focalMediaBox}>
                <PreviewImageWithSkeleton
                  src={activeHeroTpl.heroImage}
                  alt={`${activeHeroTpl.name} — ${activeHeroTpl.brandName}`}
                  brandName={activeHeroTpl.brandName}
                  className={styles.focalHeroImg}
                  eager
                />
                <div className={styles.focalScrim}>
                  <div className={styles.focalTopBadges}>
                    <span className={styles.focalStyleBadge}>
                      {RESTAURANT_TYPE_LABELS[activeHeroTpl.restaurantType]}
                    </span>
                    <div className={styles.focalSwatches} title="Bảng màu Design System">
                      {[
                        activeHeroTpl.design.palette.background,
                        activeHeroTpl.design.palette.primary,
                        activeHeroTpl.design.palette.secondary,
                        activeHeroTpl.design.palette.accent,
                      ].map((hex, i) => (
                        <span key={i} style={{ backgroundColor: hex }} />
                      ))}
                    </div>
                  </div>

                  <div className={styles.focalBottomContent}>
                    <div>
                      <span
                        style={{
                          fontSize: 11.5,
                          letterSpacing: '0.08em',
                          textTransform: 'uppercase',
                          color: '#fde68a',
                          fontWeight: 700,
                        }}
                      >
                        {activeHeroTpl.name}
                      </span>
                      <h2
                        className={styles.focalBrandTitle}
                        style={{
                          fontFamily: `'${activeHeroTpl.design.fonts.heading}', Georgia, serif`,
                        }}
                      >
                        {activeHeroTpl.brandName}
                      </h2>
                      <p className={styles.focalSubDesc}>{activeHeroTpl.tagline}</p>
                    </div>

                    <div className={styles.focalActionBtns}>
                      <Link
                        to={activeHeroTpl.previewRoute}
                        state={{ fromGallery: currentGalleryPath }}
                        className={styles.previewBtn}
                      >
                        <Eye size={14} />
                        <span>Preview</span>
                      </Link>
                      <Link
                        to={activeHeroTpl.routeBase}
                        state={{ fromGallery: currentGalleryPath }}
                        className={styles.openDemoBtn}
                      >
                        <span>Open Demo</span>
                        <ArrowRight size={14} className={styles.arrowIcon} />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </GlareHover>
          </div>

          <div
            className={styles.focalSelectorStrip}
            role="tablist"
            aria-label="Chọn mẫu tiêu điểm trên sân khấu chính"
          >
            {heroTemplates.map((tpl) => {
              const active = tpl.id === activeHeroTpl.id;
              return (
                <button
                  key={tpl.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`${styles.focalTabBtn} ${active ? styles.focalTabBtnActive : ''}`}
                  onClick={() => setHeroActiveId(tpl.id)}
                >
                  <span className={styles.focalTabNum}>MẪU #{tpl.orderNumber}</span>
                  <span className={styles.focalTabName}>{tpl.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. FILTER BY RESTAURANT TYPE, SEARCH BY NAME & DENSITY BAR */}
      <section id="bo-suu-tap-14-mau" className={styles.controlSection}>
        <div className={styles.controlPanel}>
          <div className={styles.filterTopRow}>
            <div
              className={styles.categoryTabs}
              role="tablist"
              aria-label="Lọc theo loại nhà hàng"
            >
              {restaurantTypeTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={restaurantType === tab.id}
                  className={`${styles.catChip} ${
                    restaurantType === tab.id ? styles.catChipActive : ''
                  }`}
                  onClick={() => updateParams({ type: tab.id }, true)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className={styles.segmentedGroup} role="group" aria-label="Lọc sắc thái Sáng Tối">
              {(
                [
                  { id: 'all', label: `Sáng & Tối (${themeCounts.all})` },
                  { id: 'dark', label: `Dark (${themeCounts.dark})` },
                  { id: 'light', label: `Light (${themeCounts.light})` },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`${styles.segBtn} ${mode === item.id ? styles.segBtnActive : ''}`}
                  onClick={() => updateParams({ theme: item.id }, true)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.filterBottomRow}>
            <div className={styles.searchWrap}>
              <Search size={15} className={styles.searchIcon} />
              <input
                type="search"
                className={styles.searchInput}
                placeholder="Tìm theo tên mẫu hoặc thương hiệu (VD: Luxury, Burger, Shun-An, Casa Fiorentina)..."
                aria-label="Tìm kiếm theo tên mẫu nhà hàng"
                value={query}
                onChange={(e) => updateParams({ q: e.target.value }, false)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape' && query) {
                    updateParams({ q: '' }, false);
                  }
                }}
              />
              {query && (
                <button
                  type="button"
                  className={styles.clearSearchBtn}
                  onClick={() => updateParams({ q: '' }, false)}
                  aria-label="Xóa từ khóa tìm kiếm"
                >
                  <X size={13} />
                </button>
              )}
            </div>

            <div className={styles.rightToggles}>
              <span className={styles.resultSummary} role="status" aria-live="polite">
                Hiển thị <strong>{filteredTemplates.length}</strong> / {TEMPLATE_REGISTRY.length}{' '}
                mẫu website
              </span>

              {(restaurantType !== 'all' || mode !== 'all' || query.trim() !== '') && (
                <button
                  type="button"
                  className={styles.suggestionPill}
                  onClick={resetAllFilters}
                >
                  <RotateCcw size={12} style={{ verticalAlign: 'middle', marginRight: 5 }} />
                  Đặt lại
                </button>
              )}

              <div className={styles.segmentedGroup} role="group" aria-label="Bố cục cột hiển thị">
                <button
                  type="button"
                  className={`${styles.segBtn} ${density === 'three' ? styles.segBtnActive : ''}`}
                  onClick={() => setDensity('three')}
                  title="Hiển thị lưới 3 cột tiêu chuẩn"
                >
                  <LayoutGrid size={13} /> 3 Cột
                </button>
                <button
                  type="button"
                  className={`${styles.segBtn} ${density === 'two' ? styles.segBtnActive : ''}`}
                  onClick={() => setDensity('two')}
                  title="Hiển thị lưới 2 cột ảnh lớn"
                >
                  <Columns2 size={13} /> 2 Cột Lớn
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 14 RESTAURANT WEBSITE CARDS (WITH LOADING & EMPTY STATES) */}
      <main className={styles.catalogMain} aria-busy={isFiltering}>
        {isFiltering ? (
          <div
            className={`${styles.templateGrid} ${
              density === 'two' ? styles.templateGridWide : ''
            }`}
            role="status"
            aria-label="Đang lọc danh sách mẫu website nhà hàng"
          >
            {Array.from({ length: density === 'two' ? 4 : 6 }).map((_, idx) => (
              <div key={idx} className={styles.skeletonCard}>
                <div className={styles.skeletonThumb} />
                <div className={styles.skeletonBody}>
                  <div className={styles.skeletonLineShort} />
                  <div className={styles.skeletonLineTitle} />
                  <div className={styles.skeletonLineDesc} />
                  <div className={styles.skeletonBtnRow} />
                </div>
              </div>
            ))}
          </div>
        ) : filteredTemplates.length === 0 ? (
          <div className={styles.emptyBox} role="status">
            <h2 style={{ fontFamily: 'var(--g-font-display)', fontSize: 30, margin: '0 0 8px' }}>
              Không tìm thấy mẫu website khớp điều kiện tìm kiếm
            </h2>
            <p style={{ color: 'var(--g-muted)', margin: '0 auto', maxWidth: 540 }}>
              {query.trim()
                ? `Không có mẫu nào khớp từ khóa “${query.trim()}” trong bộ lọc hiện tại.`
                : 'Bộ lọc hiện tại chưa có mẫu phù hợp.'}{' '}
              Bạn có thể thử một trong các từ khóa gợi ý bên dưới hoặc khôi phục toàn bộ 14 mẫu:
            </p>

            <div className={styles.suggestionStrip}>
              {QUICK_SEARCH_SUGGESTIONS.map((kw) => (
                <button
                  key={kw}
                  type="button"
                  className={styles.suggestionPill}
                  onClick={() => updateParams({ type: 'all', theme: 'all', q: kw }, true)}
                >
                  Thử tìm: {kw}
                </button>
              ))}
            </div>

            <button type="button" className={styles.heroPrimaryBtn} onClick={resetAllFilters}>
              <RotateCcw size={15} /> Đặt Lại Toàn Bộ Bộ Lọc (Xem 14 Mẫu)
            </button>
          </div>
        ) : (
          <div
            className={`${styles.templateGrid} ${
              density === 'two' ? styles.templateGridWide : ''
            }`}
          >
            {filteredTemplates.map((tpl) => {
              const cardCssVars = {
                '--card-accent': tpl.design.palette.primary,
                '--card-secondary': tpl.design.palette.secondary,
              } as React.CSSProperties;

              return (
                <div key={tpl.id} className={styles.cardOuter} style={cardCssVars}>
                  <SpotlightCard
                    theme="dark"
                    spotlightColor={tpl.design.palette.primary}
                    intensity={0.18}
                    spotlightSize={280}
                    borderGlow={0.65}
                    smoothing={0.28}
                    style={
                      {
                        height: '100%',
                        padding: 0,
                        borderRadius: 22,
                        '--spotlight-card-surface': 'transparent',
                        '--spotlight-card-border': 'transparent',
                        '--spotlight-card-shadow': 'none',
                      } as React.CSSProperties
                    }
                  >
                    <article className={styles.cardArticle}>
                      <div className={styles.cardAccentBar} aria-hidden="true" />

                      {/* 1) ẢNH PREVIEW KÈM SKELETON LOADING, HOVER & THUMBNAIL MÓN */}
                      <GlareHover
                        width="100%"
                        borderRadius="0px"
                        borderColor="transparent"
                        glareColor="#ffffff"
                        glareOpacity={0.2}
                        variant="sheen"
                        mode="hover"
                      >
                        <div className={styles.previewMediaStage}>
                          <div className={styles.previewBezelTop}>
                            <span className={styles.templateIndexBadge}>
                              TEMPLATE #{tpl.orderNumber}
                            </span>

                            <div
                              className={styles.palettePill}
                              title={`Bảng màu ${tpl.name} (${tpl.design.themeMode})`}
                            >
                              {[
                                tpl.design.palette.background,
                                tpl.design.palette.primary,
                                tpl.design.palette.secondary,
                                tpl.design.palette.accent,
                              ].map((hex, idx) => (
                                <span
                                  key={idx}
                                  className={styles.paletteDot}
                                  style={{ backgroundColor: hex }}
                                />
                              ))}
                              <span className={styles.themeModeTag}>
                                {tpl.design.themeMode === 'dark' ? 'DARK' : 'LIGHT'}
                              </span>
                            </div>
                          </div>

                          <PreviewImageWithSkeleton
                            src={tpl.heroImage}
                            alt={`${tpl.name} — ${tpl.brandName}`}
                            brandName={tpl.brandName}
                            className={styles.previewImg}
                          />

                          <button
                            type="button"
                            className={styles.quickZoomBtn}
                            onClick={() => setQuickInspectTpl(tpl)}
                          >
                            <Eye size={13} /> Xem Nhanh Thông Số
                          </button>

                          <div className={styles.previewGradientFloor} aria-hidden="true" />

                          <div className={styles.previewBottomMeta}>
                            <div className={styles.brandOverlayBox}>
                              <span
                                className={styles.brandOverlayName}
                                style={{
                                  fontFamily: `'${tpl.design.fonts.heading}', Georgia, serif`,
                                }}
                              >
                                {tpl.brandName}
                              </span>
                              <span className={styles.brandOverlayRoute} data-no-i18n="true">
                                {tpl.routeBase}
                              </span>
                            </div>

                            <div className={styles.dishThumbPair} aria-hidden="true">
                              {tpl.galleryImages.slice(0, 2).map((thumbUrl, i) => (
                                <img
                                  key={i}
                                  src={thumbUrl}
                                  alt=""
                                  className={styles.miniDishThumb}
                                  loading="lazy"
                                />
                              ))}
                            </div>
                          </div>
                        </div>
                      </GlareHover>

                      {/* NỘI DUNG THẺ: PHONG CÁCH / LOẠI NHÀ HÀNG, TÊN MẪU, MÔ TẢ, PREVIEW & OPEN DEMO */}
                      <div className={styles.cardContent}>
                        {/* 4) PHONG CÁCH & LOẠI NHÀ HÀNG */}
                        <div className={styles.styleRow}>
                          <span className={styles.styleBadge}>
                            <span className={styles.styleDot} aria-hidden="true" />
                            <span>
                              {RESTAURANT_TYPE_LABELS[tpl.restaurantType]} · {tpl.cuisineLabel}
                            </span>
                          </span>
                        </div>

                        {/* 2) TÊN MẪU */}
                        <h2 className={styles.templateNameHeading}>
                          {tpl.orderNumber}. {tpl.name}
                        </h2>
                        <p className={styles.templateTagline}>{tpl.tagline}</p>

                        {/* 3) MÔ TẢ */}
                        <p className={styles.templateDesc}>{tpl.description}</p>

                        <div className={styles.archMetaBox}>
                          <div className={styles.archMetaLine} title={tpl.design.layoutBlueprint}>
                            <strong>Bố cục:</strong> {tpl.design.layoutBlueprint}
                          </div>
                          <div className={styles.archMetaLine}>
                            <strong>Typography:</strong> {tpl.design.fonts.heading} +{' '}
                            {tpl.design.fonts.body}
                          </div>
                        </div>

                        {/* 5) NÚT PREVIEW & 6) NÚT OPEN DEMO */}
                        <div className={styles.ctaButtonGroup}>
                          <Link
                            to={tpl.previewRoute}
                            state={{ fromGallery: currentGalleryPath }}
                            className={styles.previewBtn}
                            aria-label={`Preview mẫu ${tpl.name}`}
                          >
                            <Monitor size={14} />
                            <span>Preview</span>
                          </Link>

                          <Link
                            to={tpl.routeBase}
                            state={{ fromGallery: currentGalleryPath }}
                            className={styles.openDemoBtn}
                            aria-label={`Open Demo mẫu ${tpl.name}`}
                          >
                            <span>Open Demo</span>
                            <ArrowRight size={14} className={styles.arrowIcon} />
                          </Link>

                          <a
                            href={tpl.routeBase}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.newTabIconBtn}
                            title={`Mở ${tpl.name} trong tab mới`}
                            aria-label={`Mở ${tpl.name} trong tab mới`}
                          >
                            <ExternalLink size={14} />
                          </a>
                        </div>
                      </div>
                    </article>
                  </SpotlightCard>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* 5. QUICK INSPECT LIGHTBOX MODAL */}
      {quickInspectTpl && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label={`Thông tin chi tiết mẫu ${quickInspectTpl.name}`}
          onClick={() => setQuickInspectTpl(null)}
        >
          <div className={styles.modalCard} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalMediaCol}>
              <img
                src={quickInspectTpl.heroImage}
                alt={quickInspectTpl.brandName}
                className={styles.modalHeroImg}
              />
              <div className={styles.modalThumbRow}>
                {quickInspectTpl.galleryImages.slice(0, 3).map((img, i) => (
                  <img key={i} src={img} alt={`${quickInspectTpl.name} ${i + 1}`} />
                ))}
              </div>
            </div>

            <div className={styles.modalInfoCol}>
              <div className={styles.modalHeaderRow}>
                <div>
                  <span className={styles.styleBadge}>
                    #{quickInspectTpl.orderNumber} ·{' '}
                    {RESTAURANT_TYPE_LABELS[quickInspectTpl.restaurantType]}
                  </span>
                  <h2
                    style={{
                      fontFamily: 'var(--g-font-display)',
                      fontSize: 30,
                      margin: '10px 0 4px',
                    }}
                  >
                    {quickInspectTpl.name}
                  </h2>
                  <div
                    style={{
                      color: '#fde68a',
                      fontWeight: 700,
                      fontSize: 14,
                    }}
                  >
                    {quickInspectTpl.brandName}
                  </div>
                </div>

                <button
                  type="button"
                  className={styles.modalCloseBtn}
                  onClick={() => setQuickInspectTpl(null)}
                  aria-label="Đóng cửa sổ xem nhanh"
                >
                  <X size={16} />
                </button>
              </div>

              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.65, color: '#cbd5e1' }}>
                {quickInspectTpl.description}
              </p>

              <div className={styles.modalSpecList}>
                <div>
                  <strong>Route độc lập:</strong>{' '}
                  <code data-no-i18n="true">{quickInspectTpl.routeBase}/*</code>
                </div>
                <div>
                  <strong>Loại nhà hàng:</strong> {quickInspectTpl.cuisineLabel}
                </div>
                <div>
                  <strong>Kiến trúc Layout:</strong> {quickInspectTpl.design.layoutBlueprint}
                </div>
                <div>
                  <strong>Hiệu ứng đặc trưng:</strong> {quickInspectTpl.design.motionSignature}
                </div>
                <div>
                  <strong>Chiến lược Responsive:</strong>{' '}
                  {quickInspectTpl.design.responsiveStrategy}
                </div>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: 10,
                  marginTop: 'auto',
                }}
              >
                <Link
                  to={quickInspectTpl.previewRoute}
                  state={{ fromGallery: currentGalleryPath }}
                  className={styles.previewBtn}
                  onClick={() => setQuickInspectTpl(null)}
                >
                  <Monitor size={15} />
                  <span>Preview</span>
                </Link>
                <Link
                  to={quickInspectTpl.routeBase}
                  state={{ fromGallery: currentGalleryPath }}
                  className={styles.openDemoBtn}
                  onClick={() => setQuickInspectTpl(null)}
                >
                  <span>Open Demo</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 6. FOOTER */}
      <footer className={styles.galleryFooter}>
        <div className={styles.footerInner}>
          <span>
            Atelier Gastronomie — Nền tảng 14 mẫu website nhà hàng dùng chung 1 tầng Dịch vụ Dữ liệu
            &amp; Xác thực SSO.
          </span>
          <div className={styles.footerLinks}>
            <Link to="/preview/luxury">Preview Studio</Link>
            <Link to="/trang-chu">Hệ 10 Trang Casa Fiorentina</Link>
            <Link to="/legacy-gallery">Gallery 13 Bản Demo Bảo Toàn</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};
