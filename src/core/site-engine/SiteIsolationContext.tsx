import React, { createContext, useCallback, useContext, useEffect, useMemo } from 'react';
import { SiteMotionProvider } from '@animations/MotionPrimitives';
import { useSiteFonts } from '@assets/fontManager';
import { SiteManifest, SiteRuntimeMode } from './types';

export interface SiteIsolationContextValue {
  manifest: SiteManifest;
  runtimeMode: SiteRuntimeMode;
  /**
   * Resolves an internal sub-path cleanly in both Showcase mode (`/sites/<slug>/menu`)
   * and Standalone single-domain mode (`/menu`).
   */
  resolvePath: (subPath?: string) => string;
}

const SiteIsolationContext = createContext<SiteIsolationContextValue | null>(null);

export interface SiteIsolationProviderProps {
  manifest: SiteManifest;
  scopedClassName: string;
  runtimeMode?: SiteRuntimeMode;
  children: React.ReactNode;
}

/**
 * Runtime Sandbox Boundary for an Independent Restaurant Website:
 * 1. Injects ONLY this site's Google Fonts asynchronously.
 * 2. Scopes document title, theme-color meta, and body data-active-site with clean unmount teardown.
 * 3. Applies the site's MotionProfileSpec and scoped CSS Module custom properties (--site-*).
 */
export const SiteIsolationProvider: React.FC<SiteIsolationProviderProps> = ({
  manifest,
  scopedClassName,
  runtimeMode = 'showcase',
  children,
}) => {
  useSiteFonts(manifest.slug, manifest.design.fonts);

  useEffect(() => {
    const prevTitle = document.title;
    const prevBodyBg = document.body.style.backgroundColor;
    const prevBodyColor = document.body.style.color;
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    const prevThemeContent = metaTheme?.getAttribute('content') ?? null;

    document.title = `${manifest.brandName} — ${manifest.conceptTitle}`;
    document.body.dataset.activeSite = manifest.id;
    document.body.style.backgroundColor = manifest.design.palette.background;
    document.body.style.color = manifest.design.palette.text;
    if (metaTheme) {
      metaTheme.setAttribute('content', manifest.design.palette.background);
    }

    return () => {
      document.title = prevTitle;
      delete document.body.dataset.activeSite;
      document.body.style.backgroundColor = prevBodyBg;
      document.body.style.color = prevBodyColor;
      if (metaTheme && prevThemeContent !== null) {
        metaTheme.setAttribute('content', prevThemeContent);
      }
    };
  }, [
    manifest.brandName,
    manifest.conceptTitle,
    manifest.design.palette.background,
    manifest.design.palette.text,
    manifest.id,
  ]);

  const resolvePath = useCallback(
    (subPath = ''): string => {
      const clean = subPath.replace(/^\/+/, '');
      if (runtimeMode === 'standalone') {
        return clean ? `/${clean}` : '/';
      }
      return clean ? `${manifest.routeBase}/${clean}` : manifest.routeBase;
    },
    [manifest.routeBase, runtimeMode]
  );

  const value = useMemo<SiteIsolationContextValue>(
    () => ({
      manifest,
      runtimeMode,
      resolvePath,
    }),
    [manifest, resolvePath, runtimeMode]
  );

  return (
    <SiteIsolationContext.Provider value={value}>
      <SiteMotionProvider profileId={manifest.design.motionProfile}>
        <div
          className={scopedClassName}
          data-site-root={manifest.slug}
          data-theme-mode={manifest.design.themeMode}
        >
          {children}
        </div>
      </SiteMotionProvider>
    </SiteIsolationContext.Provider>
  );
};

export function useCurrentSite(): SiteIsolationContextValue {
  const ctx = useContext(SiteIsolationContext);
  if (!ctx) {
    throw new Error('useCurrentSite must be called inside a mounted <SiteIsolationProvider>');
  }
  return ctx;
}
