import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Layers } from 'lucide-react';
import { SmartImage } from '@assets/SmartImage';
import {
  getAllSites,
  getTransportMode,
  SiteCategoryGroup,
  useBreakpoint,
} from '@core/index';
import { HeadlessTabs } from '@primitives/HeadlessTabs';
import { LanguageSwitcher } from '../../../components/shared/LanguageSwitcher';
import styles from './PlatformHubPage.module.css';

type FilterTab = 'all' | SiteCategoryGroup;

const CATEGORY_TABS: readonly { id: FilterTab; label: string }[] = [
  { id: 'all', label: 'Tất cả (10)' },
  { id: 'haute-gastronomy', label: 'Haute Gastronomy' },
  { id: 'asian-heritage', label: 'Asian Heritage' },
  { id: 'craft-casual', label: 'Craft & Grill' },
  { id: 'modern-lifestyle', label: 'Modern Lifestyle' },
];

export const PlatformHubPage: React.FC = () => {
  const sites = getAllSites();
  const bp = useBreakpoint();
  const transportMode = getTransportMode();
  const [activeCategory, setActiveCategory] = useState<FilterTab>('all');

  const filteredSites = useMemo(
    () =>
      activeCategory === 'all'
        ? sites
        : sites.filter((site) => site.categoryGroup === activeCategory),
    [activeCategory, sites]
  );

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <header className={styles.header}>
          <div>
            <span className={styles.eyebrow}>
              <Layers size={14} />
              ARCHITECTURE FOUNDATION · PHASE 1 READY
            </span>
            <h1 className={styles.title}>10 Independent Restaurant Websites Platform</h1>
            <p className={styles.subtitle}>
              Hệ thống quản lý 10 website nhà hàng hoàn toàn độc lập về UI/UX, Scoped Design Tokens,
              Dynamic Fonts, Motion Profiles và Sub-Routing trên một lõi dữ liệu Multi-Tenant duy nhất.
            </p>
          </div>
          <LanguageSwitcher variant="dark" showGlobe />
        </header>

        <section className={styles.telemetryBar} aria-label="Thông số nền tảng">
          <div className={styles.metricCard}>
            <div className={styles.metricLabel}>Registered Websites</div>
            <div className={styles.metricValue}>{sites.length} Isolated Micro-Sites</div>
          </div>
          <div className={styles.metricCard}>
            <div className={styles.metricLabel}>Active Breakpoint</div>
            <div className={styles.metricValue}>
              {bp.current.toUpperCase()} · {bp.width}px
            </div>
          </div>
          <div className={styles.metricCard}>
            <div className={styles.metricLabel}>Data Transport Core</div>
            <div className={styles.metricValue}>{transportMode}</div>
          </div>
          <div className={styles.metricCard}>
            <div className={styles.metricLabel}>Bundle Strategy</div>
            <div className={styles.metricValue}>10 Lazy Route Chunks</div>
          </div>
        </section>

        <HeadlessTabs
          ariaLabel="Lọc nhóm phong cách nhà hàng"
          tabs={CATEGORY_TABS}
          activeTab={activeCategory}
          onChange={setActiveCategory}
          listClassName={styles.filterRow}
          tabClassName={styles.filterBtn}
          activeTabClassName={styles.filterBtnActive}
        />

        <section className={styles.sitesGrid} aria-label="Danh sách 10 website độc lập">
          {filteredSites.map((site) => (
            <article key={site.id} className={styles.siteCard}>
              <SmartImage
                src={site.heroImage}
                alt={site.brandName}
                aspectRatio="16 / 9"
                fallbackLabel={site.brandName}
                fallbackBg={site.design.palette.background}
                fallbackAccent={site.design.palette.primary}
              />
              <div className={styles.cardBody}>
                <div className={styles.cardMeta}>
                  <span>
                    #{site.orderNumber} · {site.slug}
                  </span>
                  <div className={styles.paletteDots} title="Scoped Palette Tokens">
                    <span
                      className={styles.dot}
                      style={{ backgroundColor: site.design.palette.background }}
                    />
                    <span
                      className={styles.dot}
                      style={{ backgroundColor: site.design.palette.primary }}
                    />
                    <span
                      className={styles.dot}
                      style={{ backgroundColor: site.design.palette.accent }}
                    />
                  </div>
                </div>

                <h2 className={styles.cardBrand}>{site.brandName}</h2>
                <div className={styles.cardConcept}>{site.conceptTitle}</div>

                <div className={styles.archetypeBox}>
                  <div>
                    <strong>Nav:</strong> {site.uxArchetype.navigationParadigm}
                  </div>
                  <div>
                    <strong>Menu UX:</strong> {site.uxArchetype.menuInteraction}
                  </div>
                  <div>
                    <strong>Motion:</strong> {site.design.motionProfile} ·{' '}
                    <strong>Font:</strong> {site.design.fonts.heading}
                  </div>
                </div>

                <div className={styles.cardActions}>
                  <Link to={site.routeBase} className={styles.primaryLink}>
                    Mở Foundation Shell →
                  </Link>
                  <Link to={site.previewRoute} className={styles.secondaryLink}>
                    Preview
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
};
