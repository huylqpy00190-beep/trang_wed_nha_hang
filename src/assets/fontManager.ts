import { useEffect } from 'react';

export interface SiteFontSpec {
  heading: string;
  body: string;
  accent?: string;
  googleFontsQuery?: string;
}

const injectedFontKeys = new Set<string>();

/**
 * Dynamically injects a site-specific Google Fonts stylesheet on demand.
 * Prevents loading 30+ fonts upfront in index.html and deduplicates requests across SPA navigations.
 */
export function loadSiteGoogleFonts(siteSlug: string, googleFontsQuery?: string): void {
  if (typeof document === 'undefined' || !googleFontsQuery) return;

  const cacheKey = `${siteSlug}:${googleFontsQuery}`;
  if (injectedFontKeys.has(cacheKey)) return;

  const existing = document.querySelector(`link[data-site-font="${siteSlug}"]`);
  if (existing) {
    injectedFontKeys.add(cacheKey);
    return;
  }

  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = `https://fonts.googleapis.com/css2?${googleFontsQuery}&display=swap`;
  link.dataset.siteFont = siteSlug;
  document.head.appendChild(link);
  injectedFontKeys.add(cacheKey);
}

export function useSiteFonts(siteSlug: string, fonts: SiteFontSpec): void {
  useEffect(() => {
    loadSiteGoogleFonts(siteSlug, fonts.googleFontsQuery);
  }, [fonts.googleFontsQuery, siteSlug]);
}
