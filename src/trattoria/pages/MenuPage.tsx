import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Leaf, RotateCcw, Search, SlidersHorizontal, Wine, X } from 'lucide-react';
import { formatVnd, useDocumentTheme } from '../../hooks/useDocumentTheme';
import { getTrilingualSearchBlob } from '../../i18n/I18nContext';
import { ClickSpark, GlareHover } from '../../components/reactbits';
import { useTrattoria } from '../context/TrattoriaStore';
import { TRATTORIA_CATEGORIES, TRATTORIA_DISHES } from '../data/trattoriaData';
import {
  CulinaryHoverImage,
  ScrollReveal,
  TrattoriaLoader,
} from '../motion/MotionPrimitives';
import { TrattoriaDish } from '../types';
import theme from '../styles/TrattoriaTheme.module.css';
import styles from './MenuPage.module.css';

function normalizeVi(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase();
}

export const MenuPage: React.FC = () => {
  useDocumentTheme('Thực Đơn 5 Chặng Chuẩn Ý — Casa Fiorentina', '#f7f1e5');
  const { addToCart } = useTrattoria();

  const [category, setCategory] = useState<string>('all');
  const [search, setSearch] = useState<string>('');
  const [priceRange, setPriceRange] = useState<'all' | 'under250' | '250to400' | 'over400'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'available' | 'limited' | 'sold_out'>('all');
  const [onlyVeg, setOnlyVeg] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');
  const [isFiltering, setIsFiltering] = useState<boolean>(false);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState<boolean>(false);

  const activeAdvancedCount =
    (priceRange !== 'all' ? 1 : 0) + (statusFilter !== 'all' ? 1 : 0) + (onlyVeg ? 1 : 0);

  const triggerSmoothFilter = (fn: () => void) => {
    setIsFiltering(true);
    fn();
    setTimeout(() => setIsFiltering(false), 180);
  };

  const filteredDishes = useMemo(() => {
    const q = normalizeVi(search.trim());
    const list = TRATTORIA_DISHES.filter((d) => {
      if (category !== 'all' && d.category !== category) return false;
      if (statusFilter !== 'all' && d.availability !== statusFilter) return false;
      if (onlyVeg && !d.isVegetarian) return false;
      if (priceRange === 'under250' && d.price >= 250000) return false;
      if (priceRange === '250to400' && (d.price < 250000 || d.price > 400000)) return false;
      if (priceRange === 'over400' && d.price <= 400000) return false;
      if (q) {
        const hay = normalizeVi(
          getTrilingualSearchBlob([d.name, d.italianName, d.shortDesc, ...d.ingredients])
        ).replace(/ß/g, 'ss');
        if (!hay.includes(q.replace(/ß/g, 'ss'))) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [category, search, priceRange, statusFilter, onlyVeg, sortBy]);

  const resetAllFilters = () => {
    triggerSmoothFilter(() => {
      setCategory('all');
      setSearch('');
      setPriceRange('all');
      setStatusFilter('all');
      setOnlyVeg(false);
      setSortBy('featured');
    });
  };

  const quickAdd = (dish: TrattoriaDish) => {
    if (dish.availability === 'sold_out') return;
    addToCart({
      dishId: dish.id,
      slug: dish.slug,
      name: dish.name,
      image: dish.images[0],
      basePrice: dish.price,
      optionsExtra: 0,
      selectedOptionsLabel: 'Tiêu chuẩn Trattoria',
      kitchenNote: '',
      quantity: 1,
    });
    setJustAddedId(dish.id);
    setTimeout(() => setJustAddedId((p) => (p === dish.id ? null : p)), 1300);
  };

  return (
    <div>
      {/* Compact Editorial Masthead — Không lặp lại Hero Trang Chủ */}
      <div className={theme.pageMasthead}>
        <div className={theme.mastheadInner}>
          <div className={theme.breadcrumb}>
            <Link to="/trang-chu">Trang chủ</Link> <span>/</span> <span>Thực đơn nhà hàng</span>
          </div>
          <span className={theme.italicEyebrow}>La Carta Completa · 16 Món Ăn &amp; Rượu Vang Tuyển Chọn</span>
          <h1 className={theme.pageTitle}>Thực Đơn Truyền Thống Vùng Tuscany</h1>
          <p style={{ margin: 0, color: 'var(--c-muted)', maxWidth: 680 }}>
            Tra cứu theo 5 chặng bữa ăn chuẩn Ý, lọc theo mức giá, chế độ ăn chay hoặc trạng thái
            phục vụ trực tiếp từ bếp lò củi hôm nay.
          </p>
        </div>
      </div>

      <div className={`${theme.container} ${styles.catalogLayout}`}>
        {/* Thanh Chọn Nhanh Chặng Món Trên Mobile/Tablet Dọc — Giúp Khách Thấy Món Ngay Lập Tức */}
        <div className={styles.mobileQuickCatStrip} role="tablist" aria-label="Chặng món ăn nhanh">
          {TRATTORIA_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`${styles.mobileCatChip} ${category === cat.id ? styles.mobileCatChipActive : ''}`}
              onClick={() => triggerSmoothFilter(() => setCategory(cat.id))}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className={styles.mobileFilterToggleRow}>
          <button
            type="button"
            className={theme.btnOutline}
            style={{ width: '100%', justifyContent: 'space-between', gap: 10, padding: '8px 16px' }}
            onClick={() => setMobileFiltersOpen((v) => !v)}
          >
            <span style={{ textAlign: 'left', fontSize: 13.5 }}>
              <SlidersHorizontal size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />
              Lọc Giá &amp; Chế Độ Ăn{activeAdvancedCount > 0 ? ` (${activeAdvancedCount})` : ''}
            </span>
            <span style={{ whiteSpace: 'nowrap', flexShrink: 0, fontWeight: 600, fontSize: 13 }}>
              {mobileFiltersOpen ? 'Thu gọn ▲' : 'Bộ lọc ▼'}
            </span>
          </button>
        </div>

        {/* Cột Bộ Lọc Chuyên Dụng Bên Trái */}
        <aside
          className={`${styles.filterSidebar} ${mobileFiltersOpen ? styles.filterSidebarMobileOpen : ''}`}
        >
          <div className={styles.sidebarHeader}>
            <strong>
              <SlidersHorizontal size={15} style={{ verticalAlign: 'middle', marginRight: 6 }} />
              Bộ Lọc Thực Đơn
            </strong>
            <button type="button" className={styles.resetLink} onClick={resetAllFilters}>
              Đặt lại
            </button>
          </div>

          <div className={styles.filterGroup}>
            <span className={styles.groupLabel}>Chặng Bữa Ăn Ý</span>
            <div className={styles.catList}>
              {TRATTORIA_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={`${styles.catBtn} ${category === cat.id ? styles.catBtnActive : ''}`}
                  onClick={() => triggerSmoothFilter(() => setCategory(cat.id))}
                >
                  <span>{cat.label}</span>
                  <em>{cat.italian}</em>
                </button>
              ))}
            </div>
          </div>

          <div className={styles.filterGroup}>
            <span className={styles.groupLabel}>Khoảng Giá</span>
            {[
              { id: 'all', label: 'Tất cả mức giá' },
              { id: 'under250', label: 'Dưới 10,00 €' },
              { id: '250to400', label: '10,00 € – 16,00 €' },
              { id: 'over400', label: 'Trên 16,00 € (Steak & Chai Vang)' },
            ].map((p) => (
              <label key={p.id} className={styles.radioRow}>
                <input
                  type="radio"
                  name="priceRange"
                  checked={priceRange === p.id}
                  onChange={() =>
                    triggerSmoothFilter(() => setPriceRange(p.id as typeof priceRange))
                  }
                />
                <span>{p.label}</span>
              </label>
            ))}
          </div>

          <div className={styles.filterGroup}>
            <span className={styles.groupLabel}>Trạng Thái Phục Vụ Hôm Nay</span>
            {[
              { id: 'all', label: 'Tất cả trạng thái' },
              { id: 'available', label: 'Đang sẵn sàng phục vụ' },
              { id: 'limited', label: 'Giới hạn phần trong ngày' },
              { id: 'sold_out', label: 'Tạm hết suất hôm nay' },
            ].map((st) => (
              <label key={st.id} className={styles.radioRow}>
                <input
                  type="radio"
                  name="statusFilter"
                  checked={statusFilter === st.id}
                  onChange={() =>
                    triggerSmoothFilter(() => setStatusFilter(st.id as typeof statusFilter))
                  }
                />
                <span>{st.label}</span>
              </label>
            ))}
          </div>

          <div className={styles.filterGroup}>
            <label className={styles.radioRow}>
              <input
                type="checkbox"
                checked={onlyVeg}
                onChange={(e) => triggerSmoothFilter(() => setOnlyVeg(e.target.checked))}
              />
              <span>
                <Leaf size={14} color="#3d6f45" style={{ verticalAlign: 'middle' }} /> Chỉ hiện món
                Chay (Vegetarian)
              </span>
            </label>
          </div>
        </aside>

        {/* Vùng Danh Sách Món Bên Phải */}
        <section>
          <div className={styles.topSearchRow}>
            <div className={styles.searchWrap}>
              <Search size={17} className={styles.searchIcon} />
              <input
                type="search"
                className={`${theme.inputField} ${styles.searchInput}`}
                placeholder="Tìm tên món Việt / Ý hoặc nguyên liệu (VD: Burrata, Truffle, Carbonara, Bò)..."
                aria-label="Tìm kiếm món ăn trong thực đơn"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              {search && (
                <button
                  type="button"
                  className={styles.clearSearchBtn}
                  onClick={() => setSearch('')}
                  aria-label="Xóa từ khóa tìm kiếm"
                >
                  <X size={15} />
                </button>
              )}
            </div>

            <select
              className={theme.inputField}
              style={{ width: 'auto', minWidth: 210 }}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              aria-label="Sắp xếp thực đơn"
            >
              <option value="featured">Sắp xếp: Đề xuất của Bếp trưởng</option>
              <option value="price-asc">Giá: Thấp đến Cao</option>
              <option value="price-desc">Giá: Cao đến Thấp</option>
            </select>
          </div>

          <div className={styles.resultMeta}>
            Hiển thị <strong>{filteredDishes.length}</strong> / {TRATTORIA_DISHES.length} món trong
            thực đơn
          </div>

          {/* Trạng thái Loading Thương hiệu khi chuyển bộ lọc */}
          {isFiltering ? (
            <TrattoriaLoader
              compact
              label="Đang chọn lọc món ăn từ bếp lò củi..."
            />
          ) : filteredDishes.length === 0 ? (
            /* Trạng thái Empty khi không khớp bộ lọc */
            <div className={theme.stateBox}>
              <h3 style={{ fontFamily: 'var(--f-heading)', fontSize: 22, margin: '0 0 8px' }}>
                Không tìm thấy món ăn phù hợp với điều kiện lọc
              </h3>
              <p style={{ color: 'var(--c-muted)', margin: '0 0 20px' }}>
                Thử mở rộng khoảng giá hoặc xóa từ khóa tìm kiếm để khám phá trọn vẹn 16 món ăn
                truyền thống của Casa Fiorentina.
              </p>
              <button type="button" className={theme.btnPrimary} onClick={resetAllFilters}>
                <RotateCcw size={15} /> Xóa Tất Cả Bộ Lọc
              </button>
            </div>
          ) : (
            <div className={styles.menuGrid}>
              {filteredDishes.map((dish, idx) => {
                const isSoldOut = dish.availability === 'sold_out';
                return (
                  <ScrollReveal
                    key={dish.id}
                    variant="card-cascade"
                    delayMs={(idx % 6) * 55}
                  >
                    <article
                      className={`${styles.menuCard} ${isSoldOut ? styles.menuCardSoldOut : ''} ${justAddedId === dish.id ? styles.menuCardAdded : ''}`}
                      style={{ height: '100%' }}
                    >
                      <GlareHover
                        width="100%"
                        borderRadius="0px"
                        borderColor="transparent"
                        glareColor="#fff6e6"
                        glareOpacity={0.22}
                        variant="sheen"
                        mode="hover"
                      >
                        <Link to={`/menu/${dish.slug}`} className={styles.cardThumbWrap} style={{ width: '100%' }}>
                          <CulinaryHoverImage
                            primarySrc={dish.images[0]}
                            secondarySrc={dish.images[1]}
                            alt={dish.name}
                            aspectRatio="4 / 3.8"
                          />
                          {dish.isVegetarian && (
                            <span className={styles.vegPill}>🌿 Vegetarian</span>
                          )}
                        </Link>
                      </GlareHover>

                    <div className={styles.cardBody}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'center' }}>
                        <span className={styles.italianSub}>{dish.italianName}</span>
                        {dish.availability === 'available' && (
                          <span className={theme.badgeAvailable}>Còn món</span>
                        )}
                        {dish.availability === 'limited' && (
                          <span className={theme.badgeLimited}>
                            Còn {dish.remainingPortions} phần
                          </span>
                        )}
                        {isSoldOut && <span className={theme.badgeSoldOut}>Tạm hết</span>}
                      </div>

                      <Link to={`/menu/${dish.slug}`} className={styles.cardTitle}>
                        <h3>{dish.name}</h3>
                      </Link>

                      <p className={styles.cardDesc}>{dish.shortDesc}</p>

                      {dish.winePairing && (
                        <div className={styles.wineTag}>
                          <Wine size={13} /> Gợi ý vang: {dish.winePairing.name}
                        </div>
                      )}

                      <div className={styles.cardBottom}>
                        <strong className={styles.cardPrice}>{formatVnd(dish.price)}</strong>
                        <div style={{ display: 'flex', gap: 8 }}>
                          <Link
                            to={`/menu/${dish.slug}`}
                            className={theme.btnOutline}
                            style={{ height: 38, padding: '0 14px', fontSize: 13 }}
                          >
                            Chi tiết
                          </Link>
                          <ClickSpark sparkColor="#a8442a" sparkCount={7} sparkRadius={18} duration={360} disabled={isSoldOut}>
                            <button
                              type="button"
                              disabled={isSoldOut}
                              className={theme.btnPrimary}
                              style={{ height: 38, padding: '0 16px', fontSize: 13 }}
                              onClick={() => quickAdd(dish)}
                            >
                              {isSoldOut ? (
                                'Hết suất'
                              ) : justAddedId === dish.id ? (
                                <>
                                  <Check size={14} /> Đã thêm
                                </>
                              ) : (
                                '+ Thêm'
                              )}
                            </button>
                          </ClickSpark>
                        </div>
                      </div>
                    </div>
                    </article>
                  </ScrollReveal>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
