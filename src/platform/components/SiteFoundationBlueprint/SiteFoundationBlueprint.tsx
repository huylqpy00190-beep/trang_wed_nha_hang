import React from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import {
  RevealOnScroll,
  SitePageTransition,
  StaggerGroup,
  StaggerItem,
  useSiteMotionProfile,
} from '@animations/index';
import { resolveSitePublicAsset, SmartImage } from '@assets/index';
import {
  formatEur,
  SITE_SUBROUTE_BLUEPRINTS,
  useBreakpoint,
  useCurrentSite,
  useSiteCart,
  useSiteMenu,
} from '@core/index';
import { cls } from '@primitives/cls';
import styles from './SiteFoundationBlueprint.module.css';

export interface SiteFoundationBlueprintProps {
  sectionTitle: string;
  sectionRole: string;
}

/**
 * Neutral Phase-1 Architectural Foundation View:
 * Verifies scoped CSS Tokens, isolated Sub-Routing, Dynamic Google Fonts,
 * Motion Profile physics, Responsive Breakpoints, and Multi-Tenant State isolation
 * WITHOUT building premature detailed restaurant UI or duplicating scaffold code.
 */
export const SiteFoundationBlueprint: React.FC<SiteFoundationBlueprintProps> = ({
  sectionTitle,
  sectionRole,
}) => {
  const { manifest, runtimeMode, resolvePath } = useCurrentSite();
  const motionProfile = useSiteMotionProfile();
  const bp = useBreakpoint();
  const location = useLocation();
  const params = useParams<{ dishSlug?: string }>();

  const menu = useSiteMenu(manifest.id);
  const cart = useSiteCart(manifest.id);
  const sampleDish = menu.dishes[0];

  return (
    <div className={styles.shell}>
      <div className={styles.container}>
        <header className={styles.topBar}>
          <div className={styles.brandCluster}>
            <img
              src={resolveSitePublicAsset(manifest.slug, 'emblem.svg')}
              alt={`${manifest.brandName} emblem`}
              className={styles.emblem}
            />
            <div>
              <div className={styles.orderBadge}>
                SITE #{manifest.orderNumber} · {manifest.cuisineLabel} · MODE:{' '}
                {runtimeMode.toUpperCase()}
              </div>
              <h1 className={styles.brandTitle}>{manifest.brandName}</h1>
            </div>
          </div>

          <nav className={styles.subNav} aria-label={`Điều hướng module ${manifest.brandName}`}>
            {SITE_SUBROUTE_BLUEPRINTS.map((route) => {
              const target = resolvePath(route.segment);
              const isActive =
                location.pathname === target ||
                (route.segment !== '' && location.pathname.startsWith(`${target}/`));
              return (
                <Link
                  key={route.segment || 'home'}
                  to={target}
                  className={cls(styles.navPill, isActive && styles.navPillActive)}
                >
                  {route.label}
                </Link>
              );
            })}
          </nav>
        </header>

        <SitePageTransition routeKey={location.pathname}>
          <RevealOnScroll variant="fade-up">
            <section className={styles.heroBanner}>
              <div>
                <span className={styles.stageTag}>
                  Foundation Shell Ready · Route: {sectionTitle}
                  {params.dishSlug ? ` (${params.dishSlug})` : ''}
                </span>
                <h2 className={styles.sectionHeading}>
                  {manifest.conceptTitle} — Khung Nền Tảng Độc Lập
                </h2>
                <p className={styles.lead}>
                  <strong>Vai trò route hiện tại:</strong> {sectionRole}. {manifest.description}
                </p>
                <p className={styles.lead} style={{ marginTop: 10 }}>
                  <em>
                    Giai đoạn 1 chỉ thiết lập kiến trúc cô lập (Zero Detailed UI). Giao diện độc bản
                    sẽ được phát triển trực tiếp trong <code>src/sites/{manifest.slug}/</code>.
                  </em>
                </p>
              </div>

              <SmartImage
                src={manifest.heroImage}
                alt={manifest.brandName}
                aspectRatio="16 / 10"
                priority
                fallbackLabel={manifest.brandName}
                fallbackBg={manifest.design.palette.background}
                fallbackAccent={manifest.design.palette.primary}
              />
            </section>
          </RevealOnScroll>

          <StaggerGroup className={styles.grid}>
            <StaggerItem className={styles.card}>
              <h3 className={styles.cardTitle}>1. 5-Axis UX Archetype Blueprint</h3>
              <div className={styles.kvList}>
                <div className={styles.kvRow}>
                  <span className={styles.kvKey}>Navigation</span>
                  <span className={styles.kvVal}>{manifest.uxArchetype.navigationParadigm}</span>
                </div>
                <div className={styles.kvRow}>
                  <span className={styles.kvKey}>Topology</span>
                  <span className={styles.kvVal}>{manifest.uxArchetype.layoutTopology}</span>
                </div>
                <div className={styles.kvRow}>
                  <span className={styles.kvKey}>Menu UX</span>
                  <span className={styles.kvVal}>{manifest.uxArchetype.menuInteraction}</span>
                </div>
                <div className={styles.kvRow}>
                  <span className={styles.kvKey}>Booking UX</span>
                  <span className={styles.kvVal}>{manifest.uxArchetype.bookingFlow}</span>
                </div>
                <div className={styles.kvRow}>
                  <span className={styles.kvKey}>Checkout UX</span>
                  <span className={styles.kvVal}>{manifest.uxArchetype.cartCheckoutFlow}</span>
                </div>
              </div>
            </StaggerItem>

            <StaggerItem className={styles.card}>
              <h3 className={styles.cardTitle}>2. Scoped Tokens, Fonts &amp; Motion</h3>
              <div className={styles.kvList}>
                <div className={styles.kvRow}>
                  <span className={styles.kvKey}>Heading / Body Font</span>
                  <span className={styles.kvVal}>
                    {manifest.design.fonts.heading} / {manifest.design.fonts.body}
                  </span>
                </div>
                <div className={styles.kvRow}>
                  <span className={styles.kvKey}>Motion Profile</span>
                  <span className={styles.kvVal}>
                    {motionProfile.label} ({motionProfile.revealDuration}s)
                  </span>
                </div>
                <div className={styles.kvRow}>
                  <span className={styles.kvKey}>Active Breakpoint</span>
                  <span className={styles.kvVal}>
                    {bp.current.toUpperCase()} ({bp.width}px)
                  </span>
                </div>
                <div className={styles.kvRow}>
                  <span className={styles.kvKey}>Radius / Mode</span>
                  <span className={styles.kvVal}>
                    {manifest.design.borderRadiusToken} · {manifest.design.themeMode}
                  </span>
                </div>
              </div>

              <div className={styles.swatchRow}>
                {Object.entries(manifest.design.palette).map(([key, hex]) => (
                  <span key={key} className={styles.swatch}>
                    <span className={styles.swatchDot} style={{ backgroundColor: hex }} />
                    {key}: {hex}
                  </span>
                ))}
              </div>
            </StaggerItem>

            <StaggerItem className={styles.card}>
              <h3 className={styles.cardTitle}>3. Multi-Tenant State Isolation Check</h3>
              <div className={styles.kvList}>
                <div className={styles.kvRow}>
                  <span className={styles.kvKey}>Tenant Key (siteId)</span>
                  <span className={styles.kvVal}>{manifest.id}</span>
                </div>
                <div className={styles.kvRow}>
                  <span className={styles.kvKey}>Seed Dishes Ready</span>
                  <span className={styles.kvVal}>{menu.dishes.length} món</span>
                </div>
                <div className={styles.kvRow}>
                  <span className={styles.kvKey}>Isolated Cart Count</span>
                  <span className={styles.kvVal}>
                    {cart.totalCount} món ({formatEur(cart.subtotal)})
                  </span>
                </div>
              </div>

              <div className={styles.sandboxActions}>
                {sampleDish && (
                  <button
                    type="button"
                    className={styles.actionBtn}
                    onClick={() => cart.quickAddDish(sampleDish, 1)}
                  >
                    + Test Giỏ Riêng ({manifest.id})
                  </button>
                )}
                {cart.totalCount > 0 && (
                  <button
                    type="button"
                    className={styles.ghostBtn}
                    onClick={() => cart.clearCart()}
                  >
                    Xóa giỏ test
                  </button>
                )}
              </div>
            </StaggerItem>
          </StaggerGroup>
        </SitePageTransition>
      </div>
    </div>
  );
};
