export const TEMPLATE_IDS = [
  'luxury',
  'japanese',
  'italian',
  'street-food',
  'burger',
  'seafood',
  'vietnamese',
  'cyberpunk',
  'organic',
  'cafe',
  'steakhouse',
  'korean-bbq',
  'glassmorphism',
  'rooftop',
] as const;

export type TemplateId = (typeof TEMPLATE_IDS)[number];

export type TemplateCategoryGroup =
  | 'heritage-asia'
  | 'euro-fine'
  | 'street-grill'
  | 'modern-lounge';

export type RestaurantType =
  | 'fine-dining'
  | 'asian-cuisine'
  | 'grill-burger'
  | 'seafood-organic'
  | 'cafe-lounge';

export interface TemplatePalette {
  background: string;
  surface: string;
  primary: string;
  secondary: string;
  accent: string;
  text: string;
  muted: string;
}

export interface TemplateFontSpec {
  heading: string;
  body: string;
  accent: string;
}

export interface TemplateDesignSpec {
  themeMode: 'dark' | 'light';
  palette: TemplatePalette;
  fonts: TemplateFontSpec;
  borderRadiusToken: string;
  layoutBlueprint: string;
  motionSignature: string;
  responsiveStrategy: string;
}

export interface TemplateRegistryItem {
  id: TemplateId;
  orderNumber: string;
  routeBase: `/templates/${TemplateId}`;
  previewRoute: `/preview/${TemplateId}`;
  legacyDemoRoute?: string;
  name: string;
  brandName: string;
  tagline: string;
  description: string;
  categoryGroup: TemplateCategoryGroup;
  restaurantType: RestaurantType;
  cuisineLabel: string;
  address: string;
  hotline: string;
  openingHours: string;
  heroImage: string;
  galleryImages: string[];
  design: TemplateDesignSpec;
}

export function isTemplateId(value: string | undefined): value is TemplateId {
  if (!value) return false;
  return (TEMPLATE_IDS as readonly string[]).includes(value);
}
