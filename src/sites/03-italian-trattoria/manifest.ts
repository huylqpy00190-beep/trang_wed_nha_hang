import type { SiteManifest } from '@core/site-engine/types';

export const italianTrattoriaManifest: SiteManifest = {
  id: 'italian-trattoria',
  slug: '03-italian-trattoria',
  orderNumber: '03',
  routeBase: '/sites/03-italian-trattoria',
  previewRoute: '/preview/03-italian-trattoria',
  publicAssetDir: '/assets/sites/03-italian-trattoria',
  conceptTitle: 'Tuscan Wood-Fired Trattoria',
  brandName: 'CASA FIORENTINA',
  tagline: 'Handmade Pasta, 450°C Brick Oven & Tuscan Cellar',
  description:
    'Trattoria gia truyền vùng Tuscany ấm áp sắc đất nung Terracotta và lá Ô-liu, nổi bật với thực đơn tạp chí ẩm thực Ý và gợi ý rượu vang Chianti.',
  categoryGroup: 'haute-gastronomy',
  cuisineLabel: 'Artisanal Tuscan & Neapolitan Kitchen',
  address: '42 Xuân Thủy, Thảo Điền, TP. Thủ Đức, TP. Hồ Chí Minh',
  hotline: '+84 28 3744 2299',
  openingHours: 'Hằng ngày · 11:00 – 22:30',
  heroImage: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5',
  galleryImages: [
    'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38',
    'https://images.unsplash.com/photo-1551183053-bf91a1d81141',
  ],
  design: {
    themeMode: 'light',
    palette: {
      background: '#FAF4E8',
      surface: '#F1E6D2',
      primary: '#A63A22',
      secondary: '#3D5A45',
      accent: '#C88A36',
      text: '#261C15',
      muted: '#6E5D4F',
    },
    fonts: {
      heading: 'Playfair Display',
      body: 'Lora',
      accent: 'DM Serif Display',
      googleFontsQuery:
        'family=Lora:ital,wght@0,400;0,600;1,400&family=Playfair+Display:ital,wght@0,600;0,700;1,500',
    },
    borderRadiusToken: '12px',
    motionProfile: 'warm-artisanal',
  },
  uxArchetype: {
    navigationParadigm: 'Classic Centered Crest Header + Sticky Course Ribbon',
    layoutTopology: 'Warm Editorial Magazine Spread & Rustic Arch Photo Frames',
    menuInteraction: 'Antipasti-Primi-Secondi Course Tabs + Fresh Pasta Dough Customizer',
    bookingFlow: 'Courtyard Patio vs. Brick-Oven Dining Room Table Reservation',
    cartCheckoutFlow: 'Family-Style Hot Delivery & Wood-Fired Pizza Box Tracker',
  },
};
