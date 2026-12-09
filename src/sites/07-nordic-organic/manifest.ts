import type { SiteManifest } from '@core/site-engine/types';

export const nordicOrganicManifest: SiteManifest = {
  id: 'nordic-organic',
  slug: '07-nordic-organic',
  orderNumber: '07',
  routeBase: '/sites/07-nordic-organic',
  previewRoute: '/preview/07-nordic-organic',
  publicAssetDir: '/assets/sites/07-nordic-organic',
  conceptTitle: 'Nordic Botanical Farm-to-Table',
  brandName: 'VERDANT NORD',
  tagline: 'Zero-Waste Botanical Kitchen, Macro Bowls & Biodynamic Wines',
  description:
    'Nhà hàng sinh thái Bắc Âu sáng thoáng sắc đá vôi và rêu rừng với bố cục Bento hữu cơ, bộ lọc dinh dưỡng Macro/Kcal trực quan và nguồn gốc nông trại minh bạch.',
  categoryGroup: 'modern-lifestyle',
  cuisineLabel: 'Plant-Forward Nordic & Organic Gastronomy',
  address: '24 Trần Ngọc Diện, Thảo Điền, TP. Thủ Đức, TP. Hồ Chí Minh',
  hotline: '+84 28 3620 7788',
  openingHours: 'Hằng ngày · 08:00 – 21:30',
  heroImage: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c',
  galleryImages: [
    'https://images.unsplash.com/photo-1512621776951-a57141f2eefd',
    'https://images.unsplash.com/photo-1490645935967-10de6ba17061',
  ],
  design: {
    themeMode: 'light',
    palette: {
      background: '#F4F6F1',
      surface: '#E6ECE0',
      primary: '#2D5A3C',
      secondary: '#7C9070',
      accent: '#C27D48',
      text: '#1B241E',
      muted: '#5D6B60',
    },
    fonts: {
      heading: 'Fraunces',
      body: 'Manrope',
      accent: 'IBM Plex Mono',
      googleFontsQuery:
        'family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;1,9..144,400&family=Manrope:wght@400;500;600;700',
    },
    borderRadiusToken: '18px',
    motionProfile: 'organic-breath',
  },
  uxArchetype: {
    navigationParadigm: 'Floating Frosted Botanical Pill Header + Dietary Profile Switcher',
    layoutTopology: 'Airy Nordic Bento Grid & Farm-Origin Provenance Badges',
    menuInteraction: 'Interactive Macro/Calorie/Vegan/Gluten-Free Filter + Harvest Bowl Composer',
    bookingFlow: 'Sunlit Greenhouse Conservatory vs. Herb Garden Terrace Picker',
    cartCheckoutFlow: 'Eco-Returnable Packaging Selector & Carbon-Neutral Delivery Flow',
  },
};
