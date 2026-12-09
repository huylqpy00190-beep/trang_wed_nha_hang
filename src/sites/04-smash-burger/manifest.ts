import type { SiteManifest } from '@core/site-engine/types';

export const smashBurgerManifest: SiteManifest = {
  id: 'smash-burger',
  slug: '04-smash-burger',
  orderNumber: '04',
  routeBase: '/sites/04-smash-burger',
  previewRoute: '/preview/04-smash-burger',
  publicAssetDir: '/assets/sites/04-smash-burger',
  conceptTitle: 'American Craft Smash Burger',
  brandName: 'STACK & SEAR LAB',
  tagline: 'Crispy-Edge Wagyu Smash, Craft Shakes & Combo Builder',
  description:
    'Phong cách Fast-Casual hiện đại đậm chất Pop-Art Mỹ với bố cục Split-Screen năng động, trình dựng tầng Burger tương tác thời gian thực và giỏ hàng Kiosk siêu tốc.',
  categoryGroup: 'craft-casual',
  cuisineLabel: 'American Smash Burger & Craft Milkshakes',
  address: '115 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh',
  hotline: '+84 28 3888 4545',
  openingHours: 'Hằng ngày · 10:00 – 01:00 sáng',
  heroImage: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd',
  galleryImages: [
    'https://images.unsplash.com/photo-1550547660-d9450f859349',
    'https://images.unsplash.com/photo-1561758033-d89a9ad46330',
  ],
  design: {
    themeMode: 'light',
    palette: {
      background: '#FFFDF7',
      surface: '#FFF3D6',
      primary: '#E03E1A',
      secondary: '#18181B',
      accent: '#F59E0B',
      text: '#141416',
      muted: '#52525B',
    },
    fonts: {
      heading: 'Syne',
      body: 'Plus Jakarta Sans',
      accent: 'Oswald',
      googleFontsQuery: 'family=Oswald:wght@600;700&family=Syne:wght@700;800',
    },
    borderRadiusToken: '20px',
    motionProfile: 'snappy-kinetic',
  },
  uxArchetype: {
    navigationParadigm: 'Bold Pill Top Bar + Persistent Bottom Combo Tray Dock',
    layoutTopology: 'High-Contrast Split-Screen Kiosk Grid & Bold Sticker Badges',
    menuInteraction: 'Interactive Patty/Cheese/Sauce Stack Builder + 1-Tap Upsell Sides',
    bookingFlow: 'Instant Booth Party Counter & Game-Night Group Pass',
    cartCheckoutFlow: '1-Screen Express Pickup / Express Delivery Receipt Drawer',
  },
};
