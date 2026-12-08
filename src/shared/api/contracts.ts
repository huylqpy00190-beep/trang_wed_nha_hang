import {
  BookingRecord,
  CartLineItem,
  ContactInquiryRecord,
  DishAvailability,
  FulfillmentType,
  MemberUser,
  MenuCategory,
  MenuDish,
  OrderRecord,
  ReviewRecord,
  SeatingZone,
  TemplateId,
  TimeSlotOption,
  VoucherRule,
} from '../models';

export type TransportMode = 'http-backend' | 'local-storage';

export interface ServiceResult<T> {
  ok: boolean;
  data?: T;
  error?: string;
}

export interface MenuQueryFilter {
  category?: string;
  search?: string;
  priceRange?: 'all' | 'under250' | '250to400' | 'over400';
  availability?: 'all' | DishAvailability;
  onlyVegetarian?: boolean;
  dietaryTag?: string;
  sortBy?: 'featured' | 'price-asc' | 'price-desc';
}

export interface CreateOrderInput {
  templateId: TemplateId;
  ownerEmail?: string;
  customerName: string;
  phone: string;
  email: string;
  fulfillmentType: FulfillmentType;
  address?: string;
  pickupTime?: string;
  bookingRef?: string;
  paymentMethod: string;
  voucherCode?: string;
  note?: string;
  items: CartLineItem[];
}

export interface CreateBookingInput {
  templateId: TemplateId;
  ownerEmail?: string;
  guestName: string;
  phone: string;
  email: string;
  date: string;
  timeSlot: string;
  guests: number;
  seatingZoneId: string;
  occasion: string;
  specialRequest: string;
}

export interface CreateReviewInput {
  templateId: TemplateId;
  dishId?: string;
  authorName: string;
  authorEmail?: string;
  occasionOrRole: string;
  rating: number;
  comment: string;
}

export interface CreateContactInput {
  templateId: TemplateId;
  ownerEmail?: string;
  name: string;
  emailOrPhone: string;
  topic: string;
  message: string;
}

export interface UnifiedPlatformApiContract {
  getTransportMode(): TransportMode;
  getCategories(templateId: TemplateId): MenuCategory[];
  getDishes(templateId: TemplateId, filter?: MenuQueryFilter): MenuDish[];
  getDishBySlug(templateId: TemplateId, slug: string): MenuDish | undefined;
  getSeatingZones(templateId: TemplateId): SeatingZone[];
  getTimeSlots(templateId: TemplateId, date: string, seatingZoneId: string): TimeSlotOption[];
  getVouchers(templateId: TemplateId): VoucherRule[];
  getReviews(templateId: TemplateId, dishId?: string): ReviewRecord[];
  createReview(input: CreateReviewInput): ServiceResult<ReviewRecord>;
  submitContact(input: CreateContactInput): ServiceResult<ContactInquiryRecord>;
  createOrder(input: CreateOrderInput, user: MemberUser | null): ServiceResult<OrderRecord>;
  createBooking(input: CreateBookingInput): ServiceResult<BookingRecord>;
}
