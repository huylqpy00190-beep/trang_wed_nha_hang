import { getSiteById, SITE_MANIFEST_LIST } from '@core/site-engine/registry';
import type { SiteManifest } from '@core/site-engine/types';
import {
  MenuCategory,
  MenuDish,
  ReviewRecord,
  SeatingZone,
  SiteId,
  VoucherRule,
} from '../models';

export interface SiteDomainCatalog {
  categories: MenuCategory[];
  dishes: MenuDish[];
  seatingZones: SeatingZone[];
  vouchers: VoucherRule[];
  seedReviews: ReviewRecord[];
}

export type TemplateDomainCatalog = SiteDomainCatalog;

const customCatalogRegistry = new Map<SiteId, SiteDomainCatalog>();

/**
 * Allows each of the 10 independent websites to register its own bespoke menu,
 * seating zones, vouchers, and reviews without modifying centralized core services.
 */
export function registerSiteCatalog(siteId: SiteId, catalog: SiteDomainCatalog): void {
  customCatalogRegistry.set(siteId, catalog);
}

export const registerTemplateCatalog = registerSiteCatalog;

export const GLOBAL_PLATFORM_VOUCHERS: VoucherRule[] = [
  {
    code: 'WELCOME10',
    templateId: 'GLOBAL',
    title: 'Ưu đãi Khai vị 10%',
    subtitle: 'Giảm 10% cho đơn đặt món trực tuyến từ 12,00 €',
    category: 'order',
    discountType: 'percent',
    discountValue: 10,
    maxDiscount: 150000,
    minOrderAmount: 300000,
    validUntil: '31/12/2027',
    status: 'active',
    conditions: 'Áp dụng cho mọi đơn đặt món tại website nhà hàng.',
  },
  {
    code: 'VIPMEMBER',
    templateId: 'GLOBAL',
    title: 'Đặc quyền Thành viên SSO',
    subtitle: 'Giảm ngay 4,00 € cho thành viên đã đăng nhập',
    category: 'member',
    discountType: 'fixed',
    discountValue: 100000,
    minOrderAmount: 400000,
    requiresAuth: true,
    validUntil: '31/12/2027',
    status: 'active',
    conditions: 'Yêu cầu đăng nhập tài khoản thành viên SSO.',
  },
];

function buildBaselineSeedCatalog(siteId: SiteId): SiteDomainCatalog {
  const meta = getSiteById(siteId);

  const categories: MenuCategory[] = [
    { id: 'signatures', templateId: siteId, label: 'Món Đặc Trưng' },
    { id: 'mains', templateId: siteId, label: 'Thực Đơn Chính' },
    { id: 'pairings', templateId: siteId, label: 'Thức Uống Phối Vị' },
  ];

  const dishes: MenuDish[] = [
    {
      id: `${siteId}-sig-01`,
      templateId: siteId,
      slug: `${siteId}-tuyet-tac-bep-truong`,
      name: `Đặc Sản Bếp Trưởng — ${meta.brandName}`,
      subtitle: meta.cuisineLabel,
      category: 'signatures',
      price: 450000,
      availability: 'available',
      isSignature: true,
      prepMinutes: 18,
      kcal: 540,
      ingredients: ['Nguyên liệu tuyển chọn theo mùa', 'Sốt thủ công đặc trưng'],
      allergens: [],
      shortDesc: `Món ăn biểu tượng thể hiện trọn vẹn phong cách ${meta.conceptTitle}.`,
      images: [meta.heroImage],
      optionGroups: [],
      badge: 'Signature',
    },
    {
      id: `${siteId}-main-02`,
      templateId: siteId,
      slug: `${siteId}-mon-chinh-thu-cong`,
      name: `Khẩu Phần Tinh Tuyển — ${meta.brandName}`,
      subtitle: 'Seasonal Culinary Craft',
      category: 'mains',
      price: 320000,
      availability: 'available',
      prepMinutes: 15,
      kcal: 480,
      ingredients: ['Thảo mộc tươi', 'Gia vị bản địa chuẩn vị'],
      allergens: [],
      shortDesc: 'Chế biến tươi mới ngay khi nhận yêu cầu từ thực khách.',
      images: [meta.galleryImages[0] ?? meta.heroImage],
      optionGroups: [],
    },
    {
      id: `${siteId}-drink-03`,
      templateId: siteId,
      slug: `${siteId}-thuc-uong-phoi-vi`,
      name: `Thức Uống Thủ Công — ${meta.brandName}`,
      subtitle: 'Artisanal Pairing Beverage',
      category: 'pairings',
      price: 150000,
      availability: 'available',
      isVegetarian: true,
      prepMinutes: 5,
      kcal: 140,
      ingredients: ['Chiết xuất tự nhiên', 'Phối hương theo thực đơn'],
      allergens: [],
      shortDesc: 'Cân bằng vị giác hoàn hảo cùng thực đơn chủ đạo của nhà hàng.',
      images: [meta.galleryImages[1] ?? meta.heroImage],
      optionGroups: [],
    },
  ];

  const seatingZones: SeatingZone[] = [
    {
      id: `${siteId}-zone-signature`,
      templateId: siteId,
      name: `Không Gian Trải Nghiệm Chính — ${meta.brandName}`,
      capacityLabel: '1 – 4 khách',
      minGuests: 1,
      maxGuests: 4,
      tablesPerSlot: 6,
      description: `Vị trí trung tâm thưởng thức trọn vẹn không khí ${meta.conceptTitle}.`,
      image: meta.heroImage,
    },
    {
      id: `${siteId}-zone-private`,
      templateId: siteId,
      name: `Khu Vực Riêng Tư & Hội Nhóm — ${meta.brandName}`,
      capacityLabel: '4 – 10 khách',
      minGuests: 4,
      maxGuests: 10,
      tablesPerSlot: 3,
      description: 'Không gian kín đáo phù hợp tiếp khách, kỷ niệm và sum họp.',
      image: meta.galleryImages[0] ?? meta.heroImage,
    },
  ];

  return {
    categories,
    dishes,
    seatingZones,
    vouchers: GLOBAL_PLATFORM_VOUCHERS,
    seedReviews: [
      {
        id: `rev-${siteId}-seed`,
        templateId: siteId,
        authorName: 'Thực khách Thành viên',
        occasionOrRole: `Trải nghiệm tại ${meta.brandName}`,
        rating: 5,
        comment: `Không gian và phong cách phục vụ mang đậm dấu ấn riêng của ${meta.brandName}.`,
        createdAt: '09/12/2026',
      },
    ],
  };
}

export function getSiteCatalog(siteId: SiteId): SiteDomainCatalog {
  return customCatalogRegistry.get(siteId) ?? buildBaselineSeedCatalog(siteId);
}

export const getTemplateCatalog = getSiteCatalog;

export function getTemplateById(siteId: SiteId): SiteManifest {
  return getSiteById(siteId);
}

export const TEMPLATE_REGISTRY: readonly SiteManifest[] = SITE_MANIFEST_LIST;
