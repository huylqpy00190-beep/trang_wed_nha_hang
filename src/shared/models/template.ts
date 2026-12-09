export const SITE_IDS = [
  'fine-dining',
  'japanese-omakase',
  'italian-trattoria',
  'smash-burger',
  'vietnamese-heritage',
  'cyberpunk-izakaya',
  'nordic-organic',
  'korean-bbq',
  'parisian-cafe',
  'rooftop-lounge',
] as const;

export type SiteId = (typeof SITE_IDS)[number];

// Alias kept so all tenant-partitioned domain services & hooks work without duplication
export const TEMPLATE_IDS = SITE_IDS;
export type TemplateId = SiteId;

export type SiteCategoryGroup =
  | 'haute-gastronomy'
  | 'asian-heritage'
  | 'craft-casual'
  | 'modern-lifestyle';

export interface SitePalette {
  background: string;
  surface: string;
  primary: string;
  secondary: string;
  accent: string;
  text: string;
  muted: string;
}

export function isSiteId(value: string | undefined): value is SiteId {
  if (!value) return false;
  return (SITE_IDS as readonly string[]).includes(value);
}

export const isTemplateId = isSiteId;
