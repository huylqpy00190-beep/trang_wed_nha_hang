import type { SiteManifest } from '@core/site-engine/types';

export const vietnameseHeritageManifest: SiteManifest = {
  id: 'vietnamese-heritage',
  slug: '05-vietnamese-heritage',
  orderNumber: '05',
  routeBase: '/sites/05-vietnamese-heritage',
  previewRoute: '/preview/05-vietnamese-heritage',
  publicAssetDir: '/assets/sites/05-vietnamese-heritage',
  conceptTitle: 'Indochine Heritage & Royal Vietnamese',
  brandName: 'ĐÔNG DƯƠNG CỐ ĐÔ',
  tagline: 'Mâm Cơm Di Sản Ba Miền & Mỹ Vị Cung Đình Huế',
  description:
    'Kiến trúc Đông Dương sơn mài đen, xanh ngọc bích và son thếp vàng với luồng kể chuyện văn hóa ba miền và tính năng ghép Mâm Cơm Đoàn Viên truyền thống.',
  categoryGroup: 'asian-heritage',
  cuisineLabel: 'Heritage Vietnamese & Royal Hue Gastronomy',
  address: '68 Pasteur, Quận 1, TP. Hồ Chí Minh',
  hotline: '+84 28 3829 6868',
  openingHours: 'Hằng ngày · 10:30 – 22:00',
  heroImage: 'https://images.unsplash.com/photo-1555126634-323283e090fa',
  galleryImages: [
    'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43',
    'https://images.unsplash.com/photo-1504674900247-0877df9cc836',
  ],
  design: {
    themeMode: 'dark',
    palette: {
      background: '#121815',
      surface: '#1B2520',
      primary: '#D4A359',
      secondary: '#8F2D22',
      accent: '#4E8C73',
      text: '#F4EDE1',
      muted: '#A3ABA5',
    },
    fonts: {
      heading: 'Philosopher',
      body: 'Be Vietnam Pro',
      accent: 'Newsreader',
      googleFontsQuery:
        'family=Newsreader:ital,wght@0,400;1,400&family=Philosopher:ital,wght@0,700;1,400',
    },
    borderRadiusToken: '6px',
    motionProfile: 'heritage-scroll',
  },
  uxArchetype: {
    navigationParadigm: 'Indochine Lattice Top Frame + Regional Chapter Anchor Bar',
    layoutTopology: 'Scroll-Driven Heritage Storytelling & Lacquerware Card Frames',
    menuInteraction: 'Bắc - Trung - Nam Regional Filter + Family Feast Tray (Mâm Cơm) Builder',
    bookingFlow: 'Garden Lotus Pavilion vs. VIP Ancestral Private Dining Room Selector',
    cartCheckoutFlow: 'Banquet Pre-Order & Ceramic Tiffin Home Delivery Checkout',
  },
};
