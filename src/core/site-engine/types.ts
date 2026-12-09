import type { MotionProfileId } from '@animations/motionProfiles';
import type { SiteFontSpec } from '@assets/fontManager';
import type { SiteCategoryGroup, SiteId, SitePalette } from '@shared/models';

export type SiteSlug =
  | '01-fine-dining'
  | '02-japanese-omakase'
  | '03-italian-trattoria'
  | '04-smash-burger'
  | '05-vietnamese-heritage'
  | '06-cyberpunk-izakaya'
  | '07-nordic-organic'
  | '08-korean-bbq'
  | '09-parisian-cafe'
  | '10-rooftop-lounge';

export type SiteRuntimeMode = 'showcase' | 'standalone';

/**
 * 5-Axis UX Archetype Specification guaranteeing all 10 restaurant websites
 * possess structurally distinct navigation, layout, ordering, and booking flows.
 */
export interface UxArchetypeSpec {
  navigationParadigm: string;
  layoutTopology: string;
  menuInteraction: string;
  bookingFlow: string;
  cartCheckoutFlow: string;
}

export interface SiteDesignSpec {
  themeMode: 'dark' | 'light';
  palette: SitePalette;
  fonts: SiteFontSpec;
  borderRadiusToken: string;
  motionProfile: MotionProfileId;
}

export interface SiteManifest {
  id: SiteId;
  slug: SiteSlug;
  orderNumber: string;
  routeBase: `/sites/${SiteSlug}`;
  previewRoute: `/preview/${SiteSlug}`;
  publicAssetDir: `/assets/sites/${SiteSlug}`;
  conceptTitle: string;
  brandName: string;
  tagline: string;
  description: string;
  categoryGroup: SiteCategoryGroup;
  cuisineLabel: string;
  address: string;
  hotline: string;
  openingHours: string;
  heroImage: string;
  galleryImages: readonly string[];
  design: SiteDesignSpec;
  uxArchetype: UxArchetypeSpec;
}

export interface SiteSubrouteDescriptor {
  segment: '' | 'menu' | 'booking' | 'cart' | 'checkout' | 'about' | 'contact' | 'account';
  label: string;
  responsibility: string;
}

export const SITE_SUBROUTE_BLUEPRINTS: readonly SiteSubrouteDescriptor[] = [
  { segment: '', label: 'Trang chủ', responsibility: 'Hero nhận diện & Luồng dẫn dắt đặc trưng' },
  { segment: 'menu', label: 'Thực đơn', responsibility: 'Danh mục món, bộ lọc & tương tác chọn món riêng' },
  { segment: 'booking', label: 'Đặt bàn', responsibility: 'Trải nghiệm chọn khung giờ / không gian ngồi riêng' },
  { segment: 'cart', label: 'Giỏ món', responsibility: 'Quản lý món đã chọn phân vùng theo siteId' },
  { segment: 'checkout', label: 'Thanh toán', responsibility: 'Xác nhận hình thức phục vụ & áp dụng ưu đãi' },
  { segment: 'about', label: 'Câu chuyện', responsibility: 'Bản sắc ẩm thực, bếp trưởng & triết lý nguyên liệu' },
  { segment: 'contact', label: 'Liên hệ', responsibility: 'Bản đồ, giờ mở cửa & gửi yêu cầu tư vấn tiệc' },
  { segment: 'account', label: 'Thành viên', responsibility: 'Tài khoản SSO & lịch sử đơn/đặt bàn của nhà hàng' },
] as const;
