import type { SiteManifest } from '@core/site-engine/types';

export const rooftopLoungeManifest: SiteManifest = {
  id: 'rooftop-lounge',
  slug: '10-rooftop-lounge',
  orderNumber: '10',
  routeBase: '/sites/10-rooftop-lounge',
  previewRoute: '/preview/10-rooftop-lounge',
  publicAssetDir: '/assets/sites/10-rooftop-lounge',
  conceptTitle: 'Skyline Tapas & Mixology Lounge',
  brandName: 'ALTAIR SKYBAR 52',
  tagline: '360° Horizon Tapas, Signature Molecular Cocktails & Sunset DJ Sessions',
  description:
    'Tầng thượng ngắm trọn đường chân trời thành phố với hiệu ứng kính mờ Midnight Indigo & Đồng ánh kim, bộ lọc cocktail theo hồ sơ hương vị và đặt sofa VIP ngắm hoàng hôn.',
  categoryGroup: 'modern-lifestyle',
  cuisineLabel: 'Mediterranean Fusion Tapas & Bespoke Mixology',
  address: 'Tầng 52, Tháp Tài Chính Bến Nghé, Quận 1, TP. Hồ Chí Minh',
  hotline: '+84 28 3915 5252',
  openingHours: 'Hằng ngày · 16:30 – 02:00 sáng',
  heroImage: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b',
  galleryImages: [
    'https://images.unsplash.com/photo-1559339352-11d035aa65de',
    'https://images.unsplash.com/photo-1414235077428-338989a2e8c0',
  ],
  design: {
    themeMode: 'dark',
    palette: {
      background: '#080C17',
      surface: '#11182B',
      primary: '#E09F5A',
      secondary: '#334E7B',
      accent: '#F3C892',
      text: '#EEF2FA',
      muted: '#8E9BB5',
    },
    fonts: {
      heading: 'Josefin Sans',
      body: 'Plus Jakarta Sans',
      accent: 'Raleway',
      googleFontsQuery: 'family=Josefin+Sans:wght@500;600;700&family=Raleway:wght@400;600',
    },
    borderRadiusToken: '14px',
    motionProfile: 'nocturnal-velvet',
  },
  uxArchetype: {
    navigationParadigm: 'Translucent Glass Horizon Bar + Sunset/Midnight Mood Filter',
    layoutTopology: 'Panoramic Glassmorphism Cards & Flavor-Compass Visualizers',
    menuInteraction: 'Smoky/Citrus/Botanical Spirit Compass + Shared Tapas Flight Builder',
    bookingFlow: 'Skyline Edge Sofa vs. Firepit Cabana VIP Bottle-Service Selector',
    cartCheckoutFlow: 'Table Tab Pre-Authorization & VIP Event Package Checkout',
  },
};
