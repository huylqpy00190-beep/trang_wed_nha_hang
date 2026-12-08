import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AlertCircle, ArrowLeft, Check, Clock, Flame, ShoppingBag, Wine } from 'lucide-react';
import { formatVnd, useDocumentTheme } from '../../hooks/useDocumentTheme';
import { ClickSpark, DishZoomLens, SpotlightCard } from '../../components/reactbits';
import { useTrattoria } from '../context/TrattoriaStore';
import { TRATTORIA_DISHES } from '../data/trattoriaData';
import { ScrollReveal } from '../motion/MotionPrimitives';
import theme from '../styles/TrattoriaTheme.module.css';
import styles from './FoodDetailPage.module.css';

export const FoodDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { addToCart } = useTrattoria();

  const dish = useMemo(() => TRATTORIA_DISHES.find((d) => d.slug === slug), [slug]);

  useDocumentTheme(
    dish ? `${dish.name} — Casa Fiorentina` : 'Không tìm thấy món ăn — Casa Fiorentina',
    '#f7f1e5'
  );

  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [selectedChoices, setSelectedChoices] = useState<Record<string, string>>({});
  const [includeWine, setIncludeWine] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [kitchenNote, setKitchenNote] = useState('');
  const [addingState, setAddingState] = useState<'idle' | 'loading' | 'done'>('idle');

  useEffect(() => {
    setActiveImgIdx(0);
    setIncludeWine(false);
    setQuantity(1);
    setKitchenNote('');
    if (dish) {
      const defaults: Record<string, string> = {};
      dish.optionGroups.forEach((g) => {
        if (g.choices[0]) defaults[g.id] = g.choices[0].id;
      });
      setSelectedChoices(defaults);
    }
  }, [dish]);

  // Error / Empty Guard nếu URL không khớp món ăn nào
  if (!dish) {
    return (
      <div className={theme.container} style={{ paddingBlock: 64 }}>
        <div className={theme.stateBox}>
          <AlertCircle size={38} color="#b02e26" style={{ marginBottom: 10 }} />
          <h1 style={{ fontFamily: 'var(--f-heading)', fontSize: 26, margin: '0 0 10px' }}>
            Không tìm thấy món ăn này trong thực đơn
          </h1>
          <p style={{ color: 'var(--c-muted)', marginBottom: 22 }}>
            Đường dẫn món ăn có thể đã thay đổi hoặc món theo mùa đã ngừng phục vụ.
          </p>
          <Link to="/menu" className={theme.btnPrimary}>
            <ArrowLeft size={16} /> Quay Lại Thực Đơn Chính
          </Link>
        </div>
      </div>
    );
  }

  const optionsExtra = dish.optionGroups.reduce((sum, group) => {
    const pickedId = selectedChoices[group.id];
    const choice = group.choices.find((c) => c.id === pickedId);
    return sum + (choice?.extraPrice ?? 0);
  }, 0);

  const wineExtra = includeWine && dish.winePairing ? dish.winePairing.glassPrice : 0;
  const singleUnitTotal = dish.price + optionsExtra + wineExtra;
  const lineTotal = singleUnitTotal * quantity;

  const buildOptionsSummary = () => {
    const labels: string[] = [];
    dish.optionGroups.forEach((group) => {
      const picked = group.choices.find((c) => c.id === selectedChoices[group.id]);
      if (picked) labels.push(picked.label);
    });
    if (includeWine && dish.winePairing) {
      labels.push(`Kèm 1 ly vang ${dish.winePairing.name}`);
    }
    return labels.length ? labels.join(' · ') : 'Tiêu chuẩn Trattoria';
  };

  const handleAdd = (goToCartAfter = false) => {
    if (dish.availability === 'sold_out') return;
    setAddingState('loading');
    setTimeout(() => {
      addToCart({
        dishId: dish.id,
        slug: dish.slug,
        name: dish.name,
        image: dish.images[0],
        basePrice: dish.price,
        optionsExtra: optionsExtra + wineExtra,
        selectedOptionsLabel: buildOptionsSummary(),
        kitchenNote,
        quantity,
      });
      setAddingState('done');
      if (goToCartAfter) {
        navigate('/cart');
      } else {
        setTimeout(() => setAddingState('idle'), 1600);
      }
    }, 220);
  };

  const relatedDishes = TRATTORIA_DISHES.filter(
    (d) => d.category === dish.category && d.id !== dish.id
  ).slice(0, 3);

  return (
    <div className={theme.container} style={{ paddingTop: 28 }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12,
          marginBottom: 6,
        }}
      >
        <div className={theme.breadcrumb} style={{ marginBottom: 0 }}>
          <Link to="/trang-chu">Trang chủ</Link> <span>/</span> <Link to="/menu">Thực đơn</Link>{' '}
          <span>/</span> <span>{dish.name}</span>
        </div>

        <button
          type="button"
          className={theme.btnOutline}
          style={{ height: 36, padding: '0 14px', fontSize: 13 }}
          onClick={() => (window.history.length > 1 ? navigate(-1) : navigate('/menu'))}
        >
          <ArrowLeft size={14} /> Quay lại
        </button>
      </div>

      <div className={styles.detailGrid}>
        {/* Cột Trái: Thư Viện Ảnh Vòm + Câu Chuyện & Thành Phần */}
        <ScrollReveal variant="arch-unveil">
          <div className={styles.mainArchFrame}>
            <DishZoomLens
              key={activeImgIdx}
              src={dish.images[activeImgIdx] ?? dish.images[0]}
              alt={dish.name}
              zoom={1.95}
            />
          </div>

          {dish.images.length > 1 && (
            <div className={styles.thumbStrip}>
              {dish.images.map((url, idx) => (
                <button
                  key={idx}
                  type="button"
                  className={`${styles.thumbBtn} ${activeImgIdx === idx ? styles.thumbBtnActive : ''}`}
                  onClick={() => setActiveImgIdx(idx)}
                >
                  <img src={url} alt={`${dish.name} góc ${idx + 1}`} />
                </button>
              ))}
            </div>
          )}

          <div className={styles.storyCard}>
            <span className={theme.italicEyebrow}>Câu Chuyện Chế Biến &amp; Nguồn Gốc</span>
            <h2 style={{ fontFamily: 'var(--f-heading)', fontSize: 22, margin: '6px 0 12px' }}>
              {dish.originNote}
            </h2>
            <p style={{ margin: '0 0 20px', color: 'var(--c-muted)' }}>{dish.storyDesc}</p>

            <div className={styles.metaColumns}>
              <div>
                <strong>Thành phần nguyên liệu chính:</strong>
                <ul>
                  {dish.ingredients.map((ing) => (
                    <li key={ing}>{ing}</li>
                  ))}
                </ul>
              </div>
              <div>
                <strong>Lưu ý dị ứng (Allergens):</strong>
                <ul>
                  {dish.allergens.map((al) => (
                    <li key={al}>{al}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Cột Phải: Bảng Tùy Chọn & Đặt Món */}
        <ScrollReveal variant="glide-right" delayMs={100}>
          <aside className={styles.configPanel}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <span className={theme.italicEyebrow}>{dish.italianName}</span>
            {dish.availability === 'available' && (
              <span className={theme.badgeAvailable}>Đang phục vụ nóng</span>
            )}
            {dish.availability === 'limited' && (
              <span className={theme.badgeLimited}>
                Giới hạn còn {dish.remainingPortions} phần tối nay
              </span>
            )}
            {dish.availability === 'sold_out' && (
              <span className={theme.badgeSoldOut}>Tạm hết suất hôm nay</span>
            )}
          </div>

          <h1 className={styles.dishHeading}>{dish.name}</h1>
          <p style={{ color: 'var(--c-muted)', margin: '0 0 16px' }}>{dish.shortDesc}</p>

          <div className={styles.quickSpecs}>
            <span>
              <Clock size={14} /> Chuẩn bị: {dish.prepMinutes} phút
            </span>
            <span>
              <Flame size={14} /> Năng lượng: {dish.kcal} kcal
            </span>
          </div>

          <div className={styles.basePriceRow}>
            <span>Đơn giá tiêu chuẩn:</span>
            <strong>{formatVnd(dish.price)}</strong>
          </div>

          {/* Các Nhóm Tùy Chọn Thực Tế */}
          {dish.optionGroups.map((group) => (
            <div key={group.id} className={styles.optionBlock}>
              <span className={theme.fieldLabel}>
                {group.title} {group.required && <em style={{ color: 'var(--c-primary)' }}>*</em>}
              </span>
              <div className={styles.choiceList}>
                {group.choices.map((ch) => {
                  const checked = selectedChoices[group.id] === ch.id;
                  return (
                    <label
                      key={ch.id}
                      className={`${styles.choiceCard} ${checked ? styles.choiceCardSelected : ''}`}
                    >
                      <input
                        type="radio"
                        name={group.id}
                        checked={checked}
                        onChange={() =>
                          setSelectedChoices((p) => ({ ...p, [group.id]: ch.id }))
                        }
                      />
                      <span>{ch.label}</span>
                      {ch.extraPrice > 0 && (
                        <strong>+{formatVnd(ch.extraPrice)}</strong>
                      )}
                    </label>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Gợi ý Rượu Vang Sommelier */}
          {dish.winePairing && (
            <SpotlightCard
              theme="light"
              spotlightColor="rgba(168, 68, 42, 0.16)"
              borderGlow={0.4}
              style={{
                padding: 0,
                borderRadius: 12,
                '--spotlight-card-surface': 'transparent',
                '--spotlight-card-shadow': 'none',
              } as React.CSSProperties}
            >
              <label className={styles.wineAddonBox} style={{ margin: 0 }}>
                <input
                  type="checkbox"
                  checked={includeWine}
                  onChange={(e) => setIncludeWine(e.target.checked)}
                />
                <div>
                  <div style={{ fontWeight: 600, color: 'var(--c-accent)' }}>
                    <Wine size={15} style={{ verticalAlign: 'middle', marginRight: 5 }} />
                    Ghép đôi 1 ly {dish.winePairing.name} (+{formatVnd(dish.winePairing.glassPrice)})
                  </div>
                  <div style={{ fontSize: 13.5, color: 'var(--c-muted)', marginTop: 2 }}>
                    {dish.winePairing.note}
                  </div>
                </div>
              </label>
            </SpotlightCard>
          )}

          {/* Ghi chú riêng cho Bếp */}
          <div style={{ marginTop: 16 }}>
            <label className={theme.fieldLabel}>Ghi chú riêng cho Bếp trưởng (Tùy chọn)</label>
            <input
              type="text"
              className={theme.inputField}
              placeholder="VD: Ít tiêu đen, không hành tây, cắt nhỏ cho bé..."
              value={kitchenNote}
              onChange={(e) => setKitchenNote(e.target.value)}
            />
          </div>

          {/* Bộ Đếm Số Lượng & Nút Hành Động */}
          <div className={styles.qtyAndTotalRow}>
            <div className={styles.qtyControl}>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Giảm số lượng"
              >
                −
              </button>
              <span key={quantity} className={styles.qtyTick}>
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Tăng số lượng"
              >
                +
              </button>
            </div>

            <div style={{ textAlign: 'right' }}>
              <span style={{ fontSize: 13, color: 'var(--c-muted)', display: 'block' }}>
                Tổng cộng món này:
              </span>
              <strong style={{ fontFamily: 'var(--f-heading)', fontSize: 24, color: 'var(--c-primary)' }}>
                {formatVnd(lineTotal)}
              </strong>
            </div>
          </div>

          {dish.availability === 'sold_out' ? (
            <div className={theme.alertNotice} style={{ marginTop: 14 }}>
              Món ăn này sử dụng hải sản tươi trong ngày và hiện đã hết suất. Quý khách vui lòng
              tham khảo các món gợi ý bên dưới hoặc đặt bàn trước cho ngày mai.
            </div>
          ) : (
            <div className={styles.ctaButtons}>
              <ClickSpark sparkColor="#a8442a" sparkCount={8} sparkRadius={20} duration={380}>
                <button
                  type="button"
                  className={theme.btnPrimary}
                  style={{ width: '100%' }}
                  disabled={addingState === 'loading'}
                  onClick={() => handleAdd(false)}
                >
                  {addingState === 'loading' ? (
                    <>
                      <span className={theme.btnSpinner} /> Đang thêm...
                    </>
                  ) : addingState === 'done' ? (
                    <>
                      <Check size={16} /> Đã Thêm Vào Giỏ Bàn Ăn!
                    </>
                  ) : (
                    <>
                      <ShoppingBag size={16} /> Thêm Vào Giỏ ({formatVnd(lineTotal)})
                    </>
                  )}
                </button>
              </ClickSpark>

              <button
                type="button"
                className={`${theme.btnPrimary} ${theme.btnOlive}`}
                onClick={() => handleAdd(true)}
              >
                Đặt Món Ngay →
              </button>
            </div>
          )}
          </aside>
        </ScrollReveal>
      </div>

      {/* Món Liên Quan Cùng Chặng */}
      {relatedDishes.length > 0 && (
        <section style={{ marginTop: 68, paddingTop: 44, borderTop: '1px solid var(--c-border)' }}>
          <h2 className={theme.sectionTitle}>Món Cùng Chặng Bạn Có Thể Yêu Thích</h2>
          <div className={styles.relatedGrid}>
            {relatedDishes.map((rel) => (
              <Link key={rel.id} to={`/menu/${rel.slug}`} className={styles.relatedCard}>
                <img src={rel.images[0]} alt={rel.name} />
                <div>
                  <h4>{rel.name}</h4>
                  <span>{formatVnd(rel.price)}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Thanh Đặt Món Nhanh Cố Định Đáy Màn Hình Mobile */}
      {dish.availability !== 'sold_out' && (
        <div className={styles.mobileOrderBar}>
          <div>
            <span>Tổng ({quantity} phần):</span>
            <strong>{formatVnd(lineTotal)}</strong>
          </div>
          <button
            type="button"
            className={theme.btnPrimary}
            style={{ height: 44, padding: '0 20px' }}
            disabled={addingState === 'loading'}
            onClick={() => handleAdd(false)}
          >
            {addingState === 'done' ? (
              <>
                <Check size={15} /> Đã thêm!
              </>
            ) : (
              <>
                <ShoppingBag size={15} /> Thêm Vào Giỏ
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
};
