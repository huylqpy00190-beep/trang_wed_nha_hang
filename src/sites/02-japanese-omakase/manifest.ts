import type { SiteManifest } from '@core/site-engine/types';

export const japaneseOmakaseManifest: SiteManifest = {
  id: 'japanese-omakase',
  slug: '02-japanese-omakase',
  orderNumber: '02',
  routeBase: '/sites/02-japanese-omakase',
  previewRoute: '/preview/02-japanese-omakase',
  publicAssetDir: '/assets/sites/02-japanese-omakase',
  conceptTitle: 'Wabi-Sabi Edomae Omakase',
  brandName: 'SHUN-AN (旬庵)',
  tagline: 'Hinoki Counter & Seasonal Kaiseki Stillness',
  description:
    'Không gian giấy dó Washi, gỗ bách Hinoki và khoảng lặng Ma (間) với thanh điều hướng thẻ gỗ dọc và sơ đồ chọn ghế trực tiếp tại quầy bếp trưởng.',
  categoryGroup: 'asian-heritage',
  cuisineLabel: 'Japanese Edomae Sushi & Kaiseki',
  address: '18 Ngô Văn Năm, Khu Phố Nhật, Quận 1, TP. Hồ Chí Minh',
  hotline: '+84 28 3824 5678',
  openingHours: 'Thứ Ba – Chủ Nhật · 11:30–14:00 & 17:30–22:30',
  heroImage: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c',
  galleryImages: [
    'https://images.unsplash.com/photo-1553621042-f6e147245754',
    'https://images.unsplash.com/photo-1580822184713-fc5400e7fe10',
  ],
  design: {
    themeMode: 'light',
    palette: {
      background: '#F6F3EC',
      surface: '#ECE6DA',
      primary: '#8C2D19',
      secondary: '#2F3E34',
      accent: '#B58B4C',
      text: '#1C1B18',
      muted: '#6E695F',
    },
    fonts: {
      heading: 'Noto Serif Display',
      body: 'Be Vietnam Pro',
      accent: 'Shippori Mincho',
      googleFontsQuery: 'family=Noto+Serif+Display:ital,wght@0,400;0,600;1,400',
    },
    borderRadiusToken: '0px',
    motionProfile: 'zen-minimal',
  },
  uxArchetype: {
    navigationParadigm: 'Fixed Left Vertical Mokkan Wooden Rail + Mobile Shoji Bottom Drawer',
    layoutTopology: 'Ma (Negative Space) Asymmetric Columns & Vertical Section Seals',
    menuInteraction: 'Seasonal Shun Omakase Sets & Artisanal Wooden Bento Box Selector',
    bookingFlow: 'Interactive 8-Seat Hinoki Counter & Private Tatami Room Map',
    cartCheckoutFlow: 'Minimalist Furoshiki Gift & Bento Takeaway Slip',
  },
};
