import React, { lazy } from 'react';
import { getSiteBySlug, SiteManifest, SiteSlug } from '@core/site-engine';

export interface LazySiteRouteEntry {
  slug: SiteSlug;
  manifest: SiteManifest;
  pathPattern: `/sites/${SiteSlug}/*`;
  Component: React.LazyExoticComponent<React.ComponentType>;
}

const SITE_COMPONENT_LOADERS: Record<
  SiteSlug,
  React.LazyExoticComponent<React.ComponentType>
> = {
  '01-fine-dining': lazy(() => import('@sites/01-fine-dining')),
  '02-japanese-omakase': lazy(() => import('@sites/02-japanese-omakase')),
  '03-italian-trattoria': lazy(() => import('@sites/03-italian-trattoria')),
  '04-smash-burger': lazy(() => import('@sites/04-smash-burger')),
  '05-vietnamese-heritage': lazy(() => import('@sites/05-vietnamese-heritage')),
  '06-cyberpunk-izakaya': lazy(() => import('@sites/06-cyberpunk-izakaya')),
  '07-nordic-organic': lazy(() => import('@sites/07-nordic-organic')),
  '08-korean-bbq': lazy(() => import('@sites/08-korean-bbq')),
  '09-parisian-cafe': lazy(() => import('@sites/09-parisian-cafe')),
  '10-rooftop-lounge': lazy(() => import('@sites/10-rooftop-lounge')),
};

export const LAZY_SITE_ROUTES: readonly LazySiteRouteEntry[] = (
  Object.keys(SITE_COMPONENT_LOADERS) as SiteSlug[]
).map((slug) => {
  const manifest = getSiteBySlug(slug);
  if (!manifest) {
    throw new Error(`Missing manifest registration for site slug "${slug}"`);
  }
  return {
    slug,
    manifest,
    pathPattern: `/sites/${slug}/*`,
    Component: SITE_COMPONENT_LOADERS[slug],
  };
});

export function getLazySiteComponent(
  slug: SiteSlug
): React.LazyExoticComponent<React.ComponentType> {
  return SITE_COMPONENT_LOADERS[slug];
}
