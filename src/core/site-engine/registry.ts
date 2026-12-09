import { fineDiningManifest } from '@sites/01-fine-dining/manifest';
import { japaneseOmakaseManifest } from '@sites/02-japanese-omakase/manifest';
import { italianTrattoriaManifest } from '@sites/03-italian-trattoria/manifest';
import { smashBurgerManifest } from '@sites/04-smash-burger/manifest';
import { vietnameseHeritageManifest } from '@sites/05-vietnamese-heritage/manifest';
import { cyberpunkIzakayaManifest } from '@sites/06-cyberpunk-izakaya/manifest';
import { nordicOrganicManifest } from '@sites/07-nordic-organic/manifest';
import { koreanBbqManifest } from '@sites/08-korean-bbq/manifest';
import { parisianCafeManifest } from '@sites/09-parisian-cafe/manifest';
import { rooftopLoungeManifest } from '@sites/10-rooftop-lounge/manifest';
import type { SiteId } from '@shared/models';
import type { SiteManifest, SiteRuntimeMode, SiteSlug } from './types';

export const SITE_MANIFEST_LIST: readonly SiteManifest[] = [
  fineDiningManifest,
  japaneseOmakaseManifest,
  italianTrattoriaManifest,
  smashBurgerManifest,
  vietnameseHeritageManifest,
  cyberpunkIzakayaManifest,
  nordicOrganicManifest,
  koreanBbqManifest,
  parisianCafeManifest,
  rooftopLoungeManifest,
] as const;

const siteByIdMap = new Map<SiteId, SiteManifest>(
  SITE_MANIFEST_LIST.map((manifest) => [manifest.id, manifest])
);

const siteBySlugMap = new Map<string, SiteManifest>(
  SITE_MANIFEST_LIST.map((manifest) => [manifest.slug, manifest])
);

export function getAllSites(): readonly SiteManifest[] {
  return SITE_MANIFEST_LIST;
}

export function getSiteById(siteId: SiteId): SiteManifest {
  const found = siteByIdMap.get(siteId);
  if (!found) {
    throw new Error(`Unknown SiteId "${siteId}" in site registry.`);
  }
  return found;
}

export function getSiteBySlug(slug: string | undefined): SiteManifest | undefined {
  if (!slug) return undefined;
  return siteBySlugMap.get(slug);
}

/**
 * Supports deploying any single restaurant website onto its own standalone domain
 * simply by setting VITE_STANDALONE_SITE=<siteId or siteSlug> at build/dev time.
 */
export function resolveStandaloneSite(): SiteManifest | null {
  const raw = import.meta.env?.VITE_STANDALONE_SITE;
  if (typeof raw !== 'string' || !raw.trim()) return null;
  const key = raw.trim();
  return siteBySlugMap.get(key) ?? siteByIdMap.get(key as SiteId) ?? null;
}

export function getPlatformRuntimeMode(): SiteRuntimeMode {
  return resolveStandaloneSite() ? 'standalone' : 'showcase';
}

export function isSiteSlug(value: string | undefined): value is SiteSlug {
  return Boolean(value && siteBySlugMap.has(value));
}
