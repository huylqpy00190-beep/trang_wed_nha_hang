import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Eye, EyeOff, Layers, Monitor, UserCheck } from 'lucide-react';
import { LanguageSwitcher } from '../../components/shared/LanguageSwitcher';
import { useSharedAuth } from '../auth';
import { TemplateId } from '../models';
import { TEMPLATE_REGISTRY } from '../services';
import styles from './PlatformFloatingBar.module.css';

interface PlatformFloatingBarProps {
  currentTemplateId: TemplateId;
}

export const PlatformFloatingBar: React.FC<PlatformFloatingBarProps> = ({
  currentTemplateId,
}) => {
  const location = useLocation();
  const { user } = useSharedAuth();
  const [collapsed, setCollapsed] = useState(false);

  // Hide automatically when rendered inside TemplatePreview iframe
  const searchParams = new URLSearchParams(location.search);
  if (searchParams.get('embed') === 'preview') {
    return null;
  }

  const navState = location.state as { fromGallery?: string } | null;
  const backToGalleryUrl =
    navState?.fromGallery && navState.fromGallery.startsWith('/')
      ? navState.fromGallery
      : '/';

  const idx = TEMPLATE_REGISTRY.findIndex((t) => t.id === currentTemplateId);
  const current = TEMPLATE_REGISTRY[idx] ?? TEMPLATE_REGISTRY[0];
  const prev =
    TEMPLATE_REGISTRY[(idx - 1 + TEMPLATE_REGISTRY.length) % TEMPLATE_REGISTRY.length];
  const next = TEMPLATE_REGISTRY[(idx + 1) % TEMPLATE_REGISTRY.length];

  if (collapsed) {
    return (
      <aside className={styles.floatingDock} aria-label="Thanh chuyển nhanh nền tảng">
        <button
          type="button"
          className={styles.dockBtn}
          onClick={() => setCollapsed(false)}
          title="Mở thanh công cụ Gallery 14 mẫu"
        >
          <Eye size={13} /> #{current.orderNumber} {current.id}
        </button>
      </aside>
    );
  }

  return (
    <aside className={styles.floatingDock} aria-label="Thanh điều hướng nền tảng 14 mẫu">
      <Link to={backToGalleryUrl} className={styles.dockLink} title="Quay lại Restaurant Template Gallery">
        <Layers size={13} /> ← Quay lại Gallery
      </Link>

      <Link
        to={prev.routeBase}
        className={styles.dockLink}
        title={`Mẫu trước: ${prev.name}`}
        aria-label={`Mẫu trước: ${prev.name}`}
      >
        <ChevronLeft size={13} />
      </Link>

      <span className={styles.badge}>
        #{current.orderNumber}/{TEMPLATE_REGISTRY.length} · {current.name}
      </span>

      <Link
        to={next.routeBase}
        className={styles.dockLink}
        title={`Mẫu tiếp theo: ${next.name}`}
        aria-label={`Mẫu tiếp theo: ${next.name}`}
      >
        <ChevronRight size={13} />
      </Link>

      <Link
        to={current.previewRoute}
        className={`${styles.dockLink} ${styles.hideOnMobile}`}
        title="Xem khung Responsive Desktop / Tablet / Mobile"
      >
        <Monitor size={13} /> Preview
      </Link>

      {user && (
        <span className={`${styles.memberTag} ${styles.hideOnMobile}`}>
          <UserCheck size={13} /> {user.fullName.split(' ').slice(-1)[0]}
        </span>
      )}

      <LanguageSwitcher variant="dark" compact hideFlagOnMobile />

      <button
        type="button"
        className={styles.dockBtn}
        onClick={() => setCollapsed(true)}
        title="Thu gọn thanh chuyển mẫu"
        aria-label="Thu gọn thanh chuyển mẫu"
      >
        <EyeOff size={13} />
      </button>
    </aside>
  );
};
