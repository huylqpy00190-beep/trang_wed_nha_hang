import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutGrid, MonitorSmartphone } from 'lucide-react';
import { getAllSites, getPlatformRuntimeMode, SiteManifest } from '@core/site-engine';
import { LanguageSwitcher } from '../../../components/shared/LanguageSwitcher';
import styles from './PlatformDock.module.css';

export interface PlatformDockProps {
  activeSite: SiteManifest;
}

/**
 * Floating Platform Utility Dock:
 * Does NOT impose any layout or CSS onto the mounted restaurant website.
 * Auto-hides inside responsive preview iframes (`?preview=1`) and standalone single-site builds.
 */
export const PlatformDock: React.FC<PlatformDockProps> = ({ activeSite }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const sites = getAllSites();

  const isPreviewIframe = new URLSearchParams(location.search).get('preview') === '1';
  if (isPreviewIframe || getPlatformRuntimeMode() === 'standalone') {
    return null;
  }

  return (
    <aside className={styles.dock} aria-label="Thanh công cụ chuyển đổi nền tảng">
      <Link to="/" className={styles.dockLink} title="Quay về Platform Hub">
        <LayoutGrid size={13} />
        <span>Hub</span>
      </Link>

      <Link
        to={activeSite.previewRoute}
        className={styles.dockLink}
        title="Kiểm tra Responsive Preview"
      >
        <MonitorSmartphone size={13} />
        <span>Responsive</span>
      </Link>

      <select
        aria-label="Chuyển nhanh giữa 10 website"
        className={styles.siteSelect}
        value={activeSite.slug}
        onChange={(e) => navigate(`/sites/${e.target.value}`)}
      >
        {sites.map((site) => (
          <option key={site.id} value={site.slug}>
            #{site.orderNumber} · {site.brandName}
          </option>
        ))}
      </select>

      <LanguageSwitcher variant="dark" compact hideFlagOnMobile />
    </aside>
  );
};
