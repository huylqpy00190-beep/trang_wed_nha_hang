import type { SiteManifest } from '@core/site-engine/types';

export const cyberpunkIzakayaManifest: SiteManifest = {
  id: 'cyberpunk-izakaya',
  slug: '06-cyberpunk-izakaya',
  orderNumber: '06',
  routeBase: '/sites/06-cyberpunk-izakaya',
  previewRoute: '/preview/06-cyberpunk-izakaya',
  publicAssetDir: '/assets/sites/06-cyberpunk-izakaya',
  conceptTitle: 'Neo-Tokyo Night Izakaya',
  brandName: 'NEON RONIN // 2099',
  tagline: 'Yakitori Kushiyaki, Highball Synth-Bar & Late-Night Ramen',
  description:
    'Quán nhậu đêm Neo-Tokyo tương lai với giao diện HUD kỹ thuật số, tìm kiếm lệnh nhanh kiểu Terminal và khay đặt xiên nướng Kushiyaki trượt cạnh.',
  categoryGroup: 'modern-lifestyle',
  cuisineLabel: 'Futuristic Izakaya & Craft Highball Lab',
  address: 'Hẻm Điện Tử Bùi Viện – Phạm Ngũ Lão, Quận 1, TP. Hồ Chí Minh',
  hotline: '+84 28 3920 2099',
  openingHours: 'Hằng ngày · 17:00 – 03:00 sáng',
  heroImage: 'https://images.unsplash.com/photo-1554797589-7241bb691973',
  galleryImages: [
    'https://images.unsplash.com/photo-1569718212165-3a8278d5f624',
    'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b',
  ],
  design: {
    themeMode: 'dark',
    palette: {
      background: '#070812',
      surface: '#101326',
      primary: '#00F0FF',
      secondary: '#FF2A85',
      accent: '#FCEE0A',
      text: '#E6F1FF',
      muted: '#7D8CA8',
    },
    fonts: {
      heading: 'Space Grotesk',
      body: 'Plus Jakarta Sans',
      accent: 'JetBrains Mono',
      googleFontsQuery: 'family=Space+Grotesk:wght@500;700',
    },
    borderRadiusToken: '4px',
    motionProfile: 'cyber-hud',
  },
  uxArchetype: {
    navigationParadigm: 'Tactical HUD Top Telemetry Bar + Floating Bottom Command Dock',
    layoutTopology: 'Chamfered Cyber-Grid Panels, Monospace Coordinates & Neon Telemetry',
    menuInteraction: 'Instant Keyboard/Tag Command Filter + Skewer Flight Quick-Queue',
    bookingFlow: 'Neon Capsule Booth vs. Hologram DJ Bar Pod Matrix',
    cartCheckoutFlow: 'Slide-Out Tactical Order Terminal with Instant QR Pass',
  },
};
