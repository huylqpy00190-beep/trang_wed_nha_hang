import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { resolveStandaloneSite } from '@core/site-engine';
import { PlatformDock } from '@platform/components/PlatformDock/PlatformDock';
import { SiteErrorBoundary } from '@primitives/SiteErrorBoundary';
import { getLazySiteComponent, LAZY_SITE_ROUTES } from './siteRoutes';

const PlatformHubPage = lazy(() =>
  import('@platform/pages/PlatformHubPage/PlatformHubPage').then((m) => ({
    default: m.PlatformHubPage,
  }))
);

const ViewportPreviewPage = lazy(() =>
  import('@platform/pages/ViewportPreviewPage/ViewportPreviewPage').then((m) => ({
    default: m.ViewportPreviewPage,
  }))
);

const ScrollToTopOnNavigate: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
};

const RouteSuspenseFallback: React.FC = () => (
  <div
    role="status"
    aria-live="polite"
    style={{
      minHeight: '100dvh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#090b10',
      color: '#e5e7eb',
      fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
      fontSize: '0.875rem',
      letterSpacing: '0.04em',
    }}
  >
    Đang khởi tạo không gian nhà hàng độc lập...
  </div>
);

export const AppRouter: React.FC = () => {
  const standaloneSite = resolveStandaloneSite();

  // Mode A: Single-Domain Standalone Deployment (VITE_STANDALONE_SITE=<slug or id>)
  if (standaloneSite) {
    const StandaloneComponent = getLazySiteComponent(standaloneSite.slug);
    return (
      <BrowserRouter>
        <ScrollToTopOnNavigate />
        <Suspense fallback={<RouteSuspenseFallback />}>
          <SiteErrorBoundary siteLabel={standaloneSite.brandName}>
            <Routes>
              <Route path="/*" element={<StandaloneComponent />} />
            </Routes>
          </SiteErrorBoundary>
        </Suspense>
      </BrowserRouter>
    );
  }

  // Mode B: Multi-Site Platform Showcase (/ , /preview/:siteSlug , /sites/:siteSlug/*)
  return (
    <BrowserRouter>
      <ScrollToTopOnNavigate />
      <Suspense fallback={<RouteSuspenseFallback />}>
        <Routes>
          <Route path="/" element={<PlatformHubPage />} />
          <Route path="/preview/:siteSlug" element={<ViewportPreviewPage />} />

          {LAZY_SITE_ROUTES.map(({ slug, manifest, pathPattern, Component }) => (
            <Route
              key={slug}
              path={pathPattern}
              element={
                <SiteErrorBoundary siteLabel={manifest.brandName}>
                  <Component />
                  <PlatformDock activeSite={manifest} />
                </SiteErrorBoundary>
              }
            />
          ))}

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
};
