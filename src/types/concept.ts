export interface ConceptMeta {
  id: string;
  number: string;
  slug: string;
  route: string;
  name: string;
  categoryGroup: 'heritage-asia' | 'euro-fine' | 'modern-grill';
  restaurantBrand: string;
  subtitle: string;
  description: string;
  targetAudience: string;
  layoutSignature: string;
  interactionSignature: string;
  heroImage: string;
  previewDishes: string[];
  palette: {
    primary: string;
    secondary: string;
    background: string;
    surface: string;
    text: string;
    accent: string;
  };
  fonts: {
    heading: string;
    body: string;
    accent: string;
  };
}

export interface DishItem {
  id: string;
  code?: string;
  name: string;
  subName?: string;
  category: string;
  price: number; // VND
  unitLabel?: string; // e.g. "/ phần", "/ kg", "/ set"
  description: string;
  image: string;
  secondaryImage?: string; // e.g. Raw vs Cooked for Seafood
  featured?: boolean;
  badge?: string;
  // Concept-specific rich metadata
  romanOrder?: string; // Luxury
  winePairing?: { name: string; price: number }; // Luxury & Italian
  kcal?: number; // Minimalist
  proteinGrams?: number; // Minimalist
  dietaryTags?: string[]; // Minimalist & Tropical
  spiceLevel?: number; // Street food (1-3)
  toppings?: { name: string; price: number }[]; // Street food
  seasonTag?: string; // Japanese
  sizeSpec?: string; // Seafood (e.g. "2-3 con/kg")
  cookingStyles?: { name: string; extraFee: number }[]; // Seafood
  farmOrigin?: string; // Tropical
  regionTag?: string; // Vietnamese Heritage (Bắc / Trung / Nam)
  donenessNote?: string; // Steakhouse
  salsaHeat?: string; // Mexican Cantina Scoville
  brothPair?: string; // Hotpot
  abvNote?: string; // Rooftop Tapas
}

export interface CategoryItem {
  id: string;
  label: string;
  subLabel?: string;
  icon?: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  role: string;
  rating: number;
  comment: string;
  date: string;
  highlightDish?: string;
}

export interface CartEntry {
  key: string;
  dishId: string;
  name: string;
  unitPrice: number;
  quantity: number; // or weight in kg step for seafood if needed, we store quantity & meta
  weightKg?: number;
  optionSummary?: string;
  extraFee?: number;
  image: string;
}

export interface ReservationRecord {
  bookingCode: string;
  conceptId: string;
  guestName: string;
  phone: string;
  date: string;
  timeSlot: string;
  guests: number;
  seatingZone: string;
  notes: string;
  createdAt: string;
}
