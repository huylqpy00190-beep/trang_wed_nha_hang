export type DishAvailability = 'available' | 'limited' | 'sold_out';

export type TrattoriaCategory =
  | 'antipasti'
  | 'primi'
  | 'pizza'
  | 'secondi'
  | 'dolci'
  | 'vino';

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

export interface TrattoriaDish {
  id: string;
  slug: string;
  name: string;
  italianName: string;
  category: TrattoriaCategory;
  price: number;
  availability: DishAvailability;
  remainingPortions?: number;
  isSignature?: boolean;
  isVegetarian?: boolean;
  prepMinutes: number;
  kcal: number;
  originNote: string;
  shortDesc: string;
  storyDesc: string;
  ingredients: string[];
  allergens: string[];
  images: string[];
  winePairing?: {
    name: string;
    glassPrice: number;
    note: string;
  };
  optionGroups: DishOptionGroup[];
}

export interface VoucherItem {
  code: string;
  title: string;
  subtitle: string;
  category: 'order' | 'booking' | 'member';
  discountType: 'percent' | 'fixed';
  discountValue: number; // e.g., 15 (%) or 50000 (VND)
  maxDiscount?: number;
  minOrderAmount: number;
  validUntil: string;
  status: 'active' | 'upcoming' | 'expired';
  conditions: string;
}

export interface TrattoriaCartItem {
  lineKey: string;
  dishId: string;
  slug: string;
  name: string;
  image: string;
  basePrice: number;
  optionsExtra: number;
  selectedOptionsLabel: string;
  kitchenNote: string;
  quantity: number;
}

export interface DraftOrderRecord {
  draftId: string;
  createdAt: string;
  customerName: string;
  phone: string;
  email: string;
  fulfillmentType: 'delivery' | 'pickup' | 'dine_in_table';
  addressOrPickupInfo: string;
  paymentMethodLabel: string;
  items: TrattoriaCartItem[];
  subtotal: number;
  discountAmount: number;
  packagingOrDeliveryFee: number;
  totalAmount: number;
  voucherCode?: string;
  note?: string;
}

export interface TrattoriaBookingRecord {
  bookingRef: string;
  createdAt: string;
  guestName: string;
  phone: string;
  email: string;
  date: string;
  timeSlot: string;
  guests: number;
  seatingArea: string;
  occasion: string;
  specialRequest: string;
}

export interface LocalUserProfile {
  fullName: string;
  email: string;
  phone: string;
  defaultAddress: string;
  favoriteWine: string;
  memberTier: string;
  joinedAt: string;
}
