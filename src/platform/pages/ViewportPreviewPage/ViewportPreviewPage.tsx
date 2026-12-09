import React, { useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { getAllSites, getSiteBySlug, VIEWPORT_PRESETS, ViewportPreset } from '@core/index';
import { cls } from '@primitives/cls';
import styles from './ViewportPreviewPage.module.css';

export const ViewportPreviewPage: React.FC = () => {
  const { siteSlug } = useParams<{ siteSlug: string }>();
  const navigate = useNavigate();
  const sites = getAllSites();
  const site = getSiteBySlug(siteSlug);
  const [preset, setPreset] = useState<ViewportPreset>(VIEWPORT_PRESETS[3]);

  if (!site) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className={styles.studio}>
      <header className={styles.toolbar}>
        <div className={styles.leftGroup}>
          <Link to="/" className={styles.backLink}>
            ← Platform Hub
          </Link>
          <select
            aria-label="Chọn website xem trước"
            value={site.slug}
            onChange={(e) => navigate(`/preview/${e.target.value}`)}
            style={{
              padding: '7px 10px',
              borderRadius: 8,
              background: '#161c2a',
              color: '#fff',
              border: '1px solid rgba(255,255,255,0.16)',
            }}
          >
            {sites.map((item) => (
              <option key={item.id} value={item.slug}>
                #{item.orderNumber} · {item.brandName}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.presetGroup} role="group" aria-label="Kích thước màn hình">
          {VIEWPORT_PRESETS.map((vp) => (
            <button
              key={vp.id}
              type="button"
              onClick={() => setPreset(vp)}
              className={cls(
                styles.presetBtn,
                preset.id === vp.id && styles.presetBtnActive
              )}
            >
              {vp.label}
            </button>
          ))}
        </div>

        <div className={styles.rightGroup}>
          <Link to={site.routeBase} className={styles.openFullLink}>
            Mở toàn màn hình ↗
          </Link>
        </div>
      </header>

      <div className={styles.canvas}>
        <iframe
          title={`Preview ${site.brandName}`}
          src={`${site.routeBase}?preview=1`}
          className={styles.frame}
          style={{
            width: preset.width,
            maxWidth: '100%',
            height: preset.height,
          }}
        />
      </div>
    </div>
  );
};
