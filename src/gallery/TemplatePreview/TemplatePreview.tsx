import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Monitor,
  Smartphone,
  Tablet,
} from 'lucide-react';
import { LanguageSwitcher } from '../../shared/components';
import { useDocumentTheme } from '../../shared/hooks';
import { isTemplateId } from '../../shared/models';
import { getTemplateById, TEMPLATE_REGISTRY } from '../../shared/services';
import styles from './TemplatePreview.module.css';

type ViewportSize = 'desktop' | 'tablet' | 'mobile';

const VIEWPORT_WIDTHS: Record<ViewportSize, string> = {
  desktop: '100%',
  tablet: '768px',
  mobile: '390px',
};

interface LocationStateWithGallery {
  fromGallery?: string;
}

export const TemplatePreview: React.FC = () => {
  const { templateId } = useParams<{ templateId: string }>();
  const location = useLocation();
  const navigate = useNavigate();

  const [viewport, setViewport] = useState<ViewportSize>('desktop');
  const [subPath, setSubPath] = useState<string>('');
  const [isFrameLoading, setIsFrameLoading] = useState<boolean>(true);

  const navState = location.state as LocationStateWithGallery | null;
  const backToGalleryUrl =
    navState?.fromGallery && navState.fromGallery.startsWith('/')
      ? navState.fromGallery
      : '/';

  const validId = isTemplateId(templateId) ? templateId : null;
  const meta = validId ? getTemplateById(validId) : null;

  useDocumentTheme(
    meta
      ? `Preview Studio: ${meta.name} — ${meta.brandName}`
      : 'Không tìm thấy mẫu Preview — Restaurant Template Gallery',
    '#080a0f'
  );

  const targetUrl = meta ? `${meta.routeBase}${subPath}` : '/';
  const iframeUrl = `${targetUrl}?embed=preview`;

  useEffect(() => {
    setIsFrameLoading(true);
  }, [iframeUrl]);

  // Empty / Not-Found Guard when templateId does not match any of the 14 templates
  if (!validId || !meta) {
    return (
      <div className={styles.previewRoot}>
        <header className={styles.toolbar}>
          <Link to={backToGalleryUrl} className={styles.toolLink}>
            <ArrowLeft size={14} /> Quay lại Gallery
          </Link>
          <LanguageSwitcher variant="dark" compact />
        </header>

        <main className={styles.notFoundWrap}>
          <div className={styles.notFoundCard} role="alert">
            <AlertCircle size={38} color="#e5b84b" />
            <h1 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 30, margin: 0 }}>
              Không tìm thấy mẫu Preview “{templateId}”
            </h1>
            <p style={{ margin: 0, color: '#94a3b8', fontSize: 14, lineHeight: 1.6 }}>
              Hệ thống hiện cung cấp chính xác 14 mẫu website nhà hàng độc lập. Vui lòng quay lại
              trang trung tâm Gallery hoặc chọn nhanh một mẫu hợp lệ bên dưới.
            </p>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
              {TEMPLATE_REGISTRY.slice(0, 4).map((item) => (
                <Link key={item.id} to={item.previewRoute} className={styles.toolLink}>
                  #{item.orderNumber} {item.name}
                </Link>
              ))}
            </div>

            <Link to={backToGalleryUrl} className={styles.openFullBtn}>
              <ArrowLeft size={15} /> Quay lại Gallery 14 Mẫu
            </Link>
          </div>
        </main>
      </div>
    );
  }

  const idx = TEMPLATE_REGISTRY.findIndex((t) => t.id === validId);
  const prev =
    TEMPLATE_REGISTRY[(idx - 1 + TEMPLATE_REGISTRY.length) % TEMPLATE_REGISTRY.length];
  const next = TEMPLATE_REGISTRY[(idx + 1) % TEMPLATE_REGISTRY.length];

  return (
    <div className={styles.previewRoot}>
      <header className={styles.toolbar}>
        <div className={styles.leftGroup}>
          <Link to={backToGalleryUrl} className={styles.toolLink}>
            <ArrowLeft size={14} /> Quay lại Gallery
          </Link>

          <Link
            to={prev.previewRoute}
            state={{ fromGallery: backToGalleryUrl }}
            className={styles.toolLink}
            title={prev.name}
            aria-label={`Preview mẫu trước: ${prev.name}`}
          >
            <ChevronLeft size={14} />
          </Link>

          <select
            className={styles.templateSelect}
            aria-label="Chuyển nhanh giữa 14 mẫu website"
            value={meta.id}
            onChange={(e) =>
              navigate(`/preview/${e.target.value}`, {
                state: { fromGallery: backToGalleryUrl },
              })
            }
          >
            {TEMPLATE_REGISTRY.map((tpl) => (
              <option key={tpl.id} value={tpl.id}>
                #{tpl.orderNumber}. {tpl.name} — {tpl.brandName}
              </option>
            ))}
          </select>

          <Link
            to={next.previewRoute}
            state={{ fromGallery: backToGalleryUrl }}
            className={styles.toolLink}
            title={next.name}
            aria-label={`Preview mẫu tiếp theo: ${next.name}`}
          >
            <ChevronRight size={14} />
          </Link>
        </div>

        <div className={styles.centerGroup} role="group" aria-label="Chế độ màn hình Responsive">
          <button
            type="button"
            className={`${styles.toolBtn} ${viewport === 'desktop' ? styles.toolBtnActive : ''}`}
            onClick={() => setViewport('desktop')}
          >
            <Monitor size={14} /> Desktop
          </button>
          <button
            type="button"
            className={`${styles.toolBtn} ${viewport === 'tablet' ? styles.toolBtnActive : ''}`}
            onClick={() => setViewport('tablet')}
          >
            <Tablet size={14} /> Tablet 768px
          </button>
          <button
            type="button"
            className={`${styles.toolBtn} ${viewport === 'mobile' ? styles.toolBtnActive : ''}`}
            onClick={() => setViewport('mobile')}
          >
            <Smartphone size={14} /> Mobile 390px
          </button>
        </div>

        <div className={styles.rightGroup}>
          <LanguageSwitcher variant="dark" compact />
          <Link
            to={targetUrl}
            state={{ fromGallery: backToGalleryUrl }}
            className={styles.openFullBtn}
          >
            <span>Open Demo</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </header>

      <div className={styles.specRibbon}>
        <div className={styles.metaCluster}>
          <span className={styles.swatchGroup} title="Bảng màu Design System">
            {[
              meta.design.palette.background,
              meta.design.palette.primary,
              meta.design.palette.secondary,
              meta.design.palette.accent,
            ].map((hex, i) => (
              <span key={i} className={styles.swatchDot} style={{ backgroundColor: hex }} />
            ))}
          </span>
          <span>
            <strong>Phong cách:</strong> {meta.cuisineLabel}
          </span>
          <span>
            <strong>Bố cục:</strong> {meta.design.layoutBlueprint}
          </span>
          <span>
            <strong>Typography:</strong> {meta.design.fonts.heading} + {meta.design.fonts.body}
          </span>
        </div>

        <div className={styles.subRouteStrip}>
          {[
            { path: '', label: 'Trang chủ' },
            { path: '/menu', label: 'Thực đơn' },
            { path: '/booking', label: 'Đặt bàn' },
            { path: '/cart', label: 'Giỏ hàng' },
            { path: '/promotions', label: 'Khuyến mãi' },
            { path: '/account', label: 'SSO Auth' },
          ].map((item) => (
            <button
              key={item.label}
              type="button"
              className={`${styles.toolBtn} ${subPath === item.path ? styles.toolBtnActive : ''}`}
              style={{ height: 28, padding: '0 11px', fontSize: 11.5 }}
              onClick={() => setSubPath(item.path)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <main className={styles.stageArea}>
        <div className={styles.viewportFrameWrap} style={{ width: VIEWPORT_WIDTHS[viewport] }}>
          {isFrameLoading && (
            <div className={styles.frameLoadingOverlay} role="status" aria-live="polite">
              <div className={styles.spinnerRing} aria-hidden="true" />
              <span>Đang tải khung xem trước {meta.name}...</span>
            </div>
          )}
          <iframe
            key={iframeUrl}
            src={iframeUrl}
            title={`Preview ${meta.brandName}`}
            className={styles.previewIframe}
            onLoad={() => setIsFrameLoading(false)}
          />
        </div>
      </main>
    </div>
  );
};
