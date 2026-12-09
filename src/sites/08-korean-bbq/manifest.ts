import type { SiteManifest } from '@core/site-engine/types';

export const koreanBbqManifest: SiteManifest = {
  id: 'korean-bbq',
  slug: '08-korean-bbq',
  orderNumber: '08',
  routeBase: '/sites/08-korean-bbq',
  previewRoute: '/preview/08-korean-bbq',
  publicAssetDir: '/assets/sites/08-korean-bbq',
  conceptTitle: 'Prime Charcoal Korean Grillhouse',
  brandName: 'HWARO MEISTER',
  tagline: 'Wet-Aged Hanwoo Cuts, Binchotan Grill & 12 Artisanal Banchan',
  description:
    'Nhà hàng nướng than hoa Hàn Quốc đương đại tông đá bazan đen và lửa hồng hổ phách, chuyên biệt hóa trải nghiệm chọn Set thịt theo sơ đồ pha lóc và Panchan ăn kèm.',
  categoryGroup: 'craft-casual',
  cuisineLabel: 'Modern Korean Charcoal BBQ & Soju Pairing',
  address: '88 Nguyễn Thị Minh Khai, Quận 3, TP. Hồ Chí Minh',
  hotline: '+84 28 3930 8899',
  openingHours: 'Hằng ngày · 11:30 – 23:30',
  heroImage: 'https://images.unsplash.com/photo-1544025162-d76694265947',
  galleryImages: [
    'https://images.unsplash.com/photo-1555939594-58d7cb561ad1',
    'https://images.unsplash.com/photo-1529006557810-274b9b2fc783',
  ],
  design: {
    themeMode: 'dark',
    palette: {
      background: '#111010',
      surface: '#1C1918',
      primary: '#E85D24',
      secondary: '#9E2A2B',
      accent: '#F4A261',
      text: '#F7F3EE',
      muted: '#A89F96',
    },
    fonts: {
      heading: 'Archivo',
      body: 'Be Vietnam Pro',
      accent: 'Lexend',
      googleFontsQuery: 'family=Archivo:wght@600;700;800&family=Lexend:wght@500;600',
    },
    borderRadiusToken: '8px',
    motionProfile: 'ember-sizzle',
  },
  uxArchetype: {
    navigationParadigm: 'Industrial Basalt Header + Sticky Butcher Cut Category Matrix',
    layoutTopology: 'Bold Butcher-Block Grids, Marbling Score Meters & Grill Temp Tags',
    menuInteraction: 'Butcher Cut Anatomy Filter + Group Grill Platter & Banchan Pairing',
    bookingFlow: 'Smokeless Grill Table + Dedicated Grillmaster Service Reservation',
    cartCheckoutFlow: 'Ready-to-Grill Home BBQ Box & Marinated Cut Kit Checkout',
  },
};
