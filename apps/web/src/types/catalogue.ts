export type ProductCondition = 'new' | 'used' | 'seconds' | 'refurbished';
export type ProductKind = 'spare-part' | 'accessory' | 'appliance';
export type ProductAvailability = 'IN_STOCK' | 'OUT_OF_STOCK' | 'ON_REQUEST' | 'DISCONTINUED';
export type ProductPricingType = 'FIXED_PRICE' | 'ON_REQUEST';

export interface CatalogueImage {
  url: string;
  alt: string;
}

export interface CatalogueProduct {
  id: string;
  slug: string;
  name: string;
  sku: string | null;
  brand: string;
  shortDescription: string;
  description: string;
  productType: ProductKind;
  condition: ProductCondition;
  pricingType: ProductPricingType;
  sellingPrice: number | null;
  originalPrice: number | null;
  availability: ProductAvailability;
  isFeatured: boolean;
  categoryId: string;
  compatibility: string[];
  images: CatalogueImage[];
}

export interface CatalogueCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  imageUrl: string | null;
  isActive: boolean;
  displayOrder: number;
}

export interface BusinessProfile {
  businessName: string;
  logoUrl: string | null;
  tagline: string;
  description: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  address: string;
  mapUrl: string;
  workingHours: string;
  facebookUrl: string;
  instagramUrl: string;
  youtubeUrl: string;
  seoTitle: string;
  seoDescription: string;
  currencyCode: string;
  heroHeadline: string;
  heroText: string;
  whyChooseUs: { title: string; text: string }[];
  trustHeading: string;
  trustText: string;
  aboutIntro: string;
  aboutOffer: string;
  aboutParts: string;
  aboutRepair: string;
  aboutApproach: string;
}
