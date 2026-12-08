import { TemplateId } from './template';

export type DishAvailability = 'available' | 'limited' | 'sold_out';

export interface MenuCategory {
  id: string;
  templateId: TemplateId;
  label: string;
  nativeLabel?: string;
}

export interface DishOptionChoice {
  id: string;
  label: string;
  extraPrice: number;
}

export interface DishOptionGroup {
  id: string;
  title: string;
  required?: boolean;
  choices: DishOptionChoice[];
}

export interface MenuDish {
  id: string;
  templateId: TemplateId;
  slug: string;
  name: string;
  subtitle?: string;
  category: string;
  price: number; // Stored in base VND-scale integer for backward compatibility; rendered in EUR (€)
  unitLabel?: string;
  availability: DishAvailability;
  remainingPortions?: number;
  isSignature?: boolean;
  isVegetarian?: boolean;
  prepMinutes: number;
  kcal?: number;
  proteinGrams?: number;
  spiceLevel?: number;
  dietaryTags?: string[];
  ingredients: string[];
  allergens: string[];
  shortDesc: string;
  storyDesc?: string;
  images: string[];
  drinkPairing?: {
    name: string;
    extraPrice: number;
    note: string;
  };
  optionGroups: DishOptionGroup[];
  badge?: string;
}

export interface CartLineItem {
  lineKey: string;
  templateId: TemplateId;
  dishId: string;
  slug: string;
  name: string;
  image: string;
  basePrice: number;
  optionsExtra: number;
  weightKg?: number;
  selectedOptionsLabel: string;
  kitchenNote: string;
  quantity: number;
}

export type FulfillmentType = 'delivery' | 'pickup' | 'dine_in_table';

export interface VoucherRule {
  code: string;
  templateId: TemplateId | 'GLOBAL';
  title: string;
  subtitle: string;
  category: 'order' | 'booking' | 'member';
  discountType: 'percent' | 'fixed';
  discountValue: number;
  maxDiscount?: number;
  minOrderAmount: number;
  requiredCategories?: string[];
  minMatchingItems?: number;
  requiresAuth?: boolean;
  validUntil: string;
  status: 'active' | 'upcoming' | 'expired';
  conditions: string;
}

export interface OrderRecord {
  orderId: string;
  templateId: TemplateId;
  ownerEmail?: string;
  createdAt: string;
  customerName: string;
  phone: string;
  email: string;
  fulfillmentType: FulfillmentType;
  addressOrPickupInfo: string;
  bookingRef?: string;
  paymentMethodLabel: string;
  items: CartLineItem[];
  subtotal: number;
  discountAmount: number;
  packagingFee: number;
  deliveryFee: number;
  totalAmount: number;
  voucherCode?: string;
  note?: string;
  status: 'draft_saved' | 'cancelled';
}

export interface SeatingZone {
  id: string;
  templateId: TemplateId;
  name: string;
  capacityLabel: string;
  minGuests: number;
  maxGuests: number;
  tablesPerSlot: number;
  description: string;
  image: string;
}

export interface TimeSlotOption {
  time: string;
  label: string;
  remainingTables: number;
  isFull: boolean;
}

export interface BookingRecord {
  bookingRef: string;
  templateId: TemplateId;
  ownerEmail?: string;
  createdAt: string;
  guestName: string;
  phone: string;
  email: string;
  date: string;
  timeSlot: string;
  guests: number;
  seatingZoneId: string;
  seatingZoneName: string;
  occasion: string;
  specialRequest: string;
  status: 'confirmed_local' | 'cancelled';
}

export interface ReviewRecord {
  id: string;
  templateId: TemplateId;
  dishId?: string;
  authorName: string;
  authorEmail?: string;
  occasionOrRole: string;
  rating: number; // 1..5
  comment: string;
  createdAt: string;
}

export interface ContactInquiryRecord {
  inquiryId: string;
  templateId: TemplateId;
  ownerEmail?: string;
  name: string;
  emailOrPhone: string;
  topic: string;
  message: string;
  createdAt: string;
}

export interface MemberUser {
  fullName: string;
  email: string;
  phone: string;
  defaultAddress: string;
  favoriteWine: string;
  memberTier: string;
  joinedAt: string;
}
