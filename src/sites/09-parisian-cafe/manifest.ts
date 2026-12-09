import type { SiteManifest } from '@core/site-engine/types';

export const parisianCafeManifest: SiteManifest = {
  id: 'parisian-cafe',
  slug: '09-parisian-cafe',
  orderNumber: '09',
  routeBase: '/sites/09-parisian-cafe',
  previewRoute: '/preview/09-parisian-cafe',
  publicAssetDir: '/assets/sites/09-parisian-cafe',
  conceptTitle: 'Parisian Patisserie & Tea Salon',
  brandName: 'MAISON CÉLESTE',
  tagline: 'Haute Pâtisserie, Grand Cru Tea Salon & Artisanal Viennoiserie',
  description:
    'Tiệm bánh ngọt và trà chiều Paris thanh nhã sắc kem bơ Chantilly, hồng phấn Rosewater và đồng cổ với tủ kính trưng bày bánh Vitrine và đặt khay trà chiều.',
  categoryGroup: 'haute-gastronomy',
  cuisineLabel: 'French Haute Patisserie & Specialty Salon de Thé',
  address: '19 Đồng Khởi, Quận 1, TP. Hồ Chí Minh',
  hotline: '+84 28 3822 1919',
  openingHours: 'Hằng ngày · 07:30 – 21:00',
  heroImage: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c',
  galleryImages: [
    'https://images.unsplash.com/photo-1509440159596-0249088772ff',
    'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085',
  ],
  design: {
    themeMode: 'light',
    palette: {
      background: '#FFF9F5',
      surface: '#F7ECE4',
      primary: '#8E5543',
      secondary: '#C98A82',
      accent: '#B5894A',
      text: '#2B1E1A',
      muted: '#7A655D',
    },
    fonts: {
      heading: 'Bodoni Moda',
      body: 'Mulish',
      accent: 'Dancing Script',
      googleFontsQuery:
        'family=Bodoni+Moda:ital,opsz,wght@0,6..96,500;0,6..96,700;1,6..96,400&family=Mulish:wght@400;600;700',
    },
    borderRadiusToken: '24px',
    motionProfile: 'parisian-silk',
  },
  uxArchetype: {
    navigationParadigm: 'Delicate Boutique Ribbon Header + Gift Box Floating Counter',
    layoutTopology: 'Pastel Vitrine Lookbook Carousel & Cameo Oval Product Frames',
    menuInteraction: 'Build-Your-Own Macaron/Pastry Gift Box & Tea Pairing Selector',
    bookingFlow: 'Afternoon High-Tea Tiered Stand Slot & Window Salon Table Picker',
    cartCheckoutFlow: 'Ribbon-Wrapped Gift Message Card & Scheduled Celebration Delivery',
  },
};
