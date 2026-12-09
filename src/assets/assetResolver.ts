/**
 * Resolves a public static file partitioned under `/assets/sites/<siteSlug>/...`
 */
export function resolveSitePublicAsset(siteSlug: string, relativePath: string): string {
  const cleanRel = relativePath.replace(/^\/+/, '');
  return `/assets/sites/${siteSlug}/${cleanRel}`;
}

/**
 * Appends responsive width & quality parameters to CDN/Unsplash image URLs.
 */
export function buildResponsiveImageUrl(src: string, width = 960, quality = 80): string {
  if (!src || src.startsWith('data:') || src.startsWith('/')) return src;
  if (src.includes('images.unsplash.com')) {
    const base = src.split('?')[0];
    return `${base}?auto=format&fit=crop&w=${width}&q=${quality}`;
  }
  return src;
}

export function buildResponsiveSrcSet(
  src: string,
  widths: readonly number[] = [480, 800, 1200, 1600]
): string | undefined {
  if (!src || !src.includes('images.unsplash.com')) return undefined;
  return widths.map((w) => `${buildResponsiveImageUrl(src, w)} ${w}w`).join(', ');
}

/**
 * Generates an instant zero-network SVG data-URI fallback matching a site's brand palette.
 */
export function createBrandPlaceholderSvg(
  label: string,
  bgHex = '#111318',
  accentHex = '#d4af37'
): string {
  const safeLabel = label.replace(/[<>&"']/g, '').slice(0, 32);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="800" height="500">
    <rect width="800" height="500" fill="${bgHex}"/>
    <rect x="28" y="28" width="744" height="444" fill="none" stroke="${accentHex}" stroke-opacity="0.32" stroke-width="1.5"/>
    <circle cx="400" cy="220" r="34" fill="none" stroke="${accentHex}" stroke-opacity="0.55" stroke-width="1.5"/>
    <text x="400" y="295" text-anchor="middle" fill="${accentHex}" font-family="sans-serif" font-size="20" font-weight="600" letter-spacing="3">${safeLabel}</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}
