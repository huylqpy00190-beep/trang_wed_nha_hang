import type { SiteManifest } from '@core/site-engine/types';

export const fineDiningManifest: SiteManifest = {
  id: 'fine-dining',
  slug: '01-fine-dining',
  orderNumber: '01',
  routeBase: '/sites/01-fine-dining',
  previewRoute: '/preview/01-fine-dining',
  publicAssetDir: '/assets/sites/01-fine-dining',
  conceptTitle: 'Michelin French Degustation',
  brandName: "L'ÉCLIPSE NOCTURNE",
  tagline: 'Haute Gastronomie & Private Grand Cru Cellar',
  description:
    'Khán phòng ẩm thực cao cấp ánh nến Obsidian & Champagne 24K với bố cục tạp chí Editorial, thực đơn nếm thử 7 chương và hầm rượu vang Grand Cru.',
  categoryGroup: 'haute-gastronomy',
  cuisineLabel: 'Contemporary French Michelin',
  address: 'Penthouse 38, Đại lộ Lê Lợi, Quận 1, TP. Hồ Chí Minh',
  hotline: '+84 28 3999 8888',
  openingHours: 'Thứ Ba – Chủ Nhật · 18:00 – 23:30',
  heroImage: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0',
  galleryImages: [
    'https://images.unsplash.com/photo-1544025162-d76694265947',
    'https://images.unsplash.com/photo-1559339352-11d035aa65de',
    'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c',
  ],
  design: {
    themeMode: 'dark',
    palette: {
      background: '#09090B',
      surface: '#121216',
      primary: '#C9A96E',
      secondary: '#4A1C24',
      accent: '#E8D3A6',
      text: '#F6F1E7',
      muted: '#A59E92',
    },
    fonts: {
      heading: 'Cormorant Garamond',
      body: 'Be Vietnam Pro',
      accent: 'Cinzel',
      googleFontsQuery:
        'family=Cinzel:wght@400;500;600&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,600',
    },
    borderRadiusToken: '2px',
    motionProfile: 'cinematic-editorial',
  },
  uxArchetype: {
    navigationParadigm: 'Minimal Metallic Top Bar + Fullscreen Velvet Curtain Overlay',
    layoutTopology: 'Asymmetric Editorial Chapters & Roman Numeral Scroll Index',
    menuInteraction: 'Degustation Course Timeline + Sommelier Wine Pairing Toggle',
    bookingFlow: 'Private Salon & Concierge Reservation Modal / Inline Folio',
    cartCheckoutFlow: 'Bespoke Table Reservation & Degustation Pre-Selection',
  },
};
