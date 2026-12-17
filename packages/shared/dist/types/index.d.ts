import type { Availability, CustomerType, EmailStatus, EnquiryStatus, PricingType } from '../constants/index.js';
import type { ContentBlock } from '../schemas/settings.js';
export interface ApiSuccess<T> {
    success: true;
    data: T;
    meta?: PageMeta;
}
export interface ApiFailure {
    success: false;
    error: {
        code: string;
        message: string;
        fields?: Record<string, string>;
    };
}
export interface PageMeta {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
}
export interface ProductImageDto {
    id: string;
    url: string;
    publicId: string;
    alt: string;
    width: number | null;
    height: number | null;
}
export interface CategoryDto {
    id: string;
    name: string;
    slug: string;
    description: string;
    imageUrl: string | null;
    imagePublicId?: string | null;
    isActive: boolean;
    displayOrder: number;
    productCount?: number;
}
export interface ProductSummaryDto {
    id: string;
    name: string;
    slug: string;
    sku: string | null;
    brand: string;
    shortDescription: string;
    pricingType: PricingType;
    sellingPrice: number | null;
    originalPrice: number | null;
    availability: Availability;
    isFeatured: boolean;
    condition?: 'new' | 'used' | 'seconds' | 'refurbished';
    category: {
        id: string;
        name: string;
        slug: string;
    };
    image: ProductImageDto | null;
}
export interface ProductDetailDto extends ProductSummaryDto {
    description: string;
    compatibility: string[];
    images: ProductImageDto[];
}
export interface AdminProductDto extends ProductDetailDto {
    stockQuantity: number | null;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
    enquiryCount?: number;
}
export interface ServiceDto {
    id: string;
    name: string;
    slug: string;
    summary: string;
    description: string;
    iconKey: 'ac' | 'fridge' | 'washer' | 'other';
    isActive: boolean;
    displayOrder: number;
}
export interface PublicSettingsDto {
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
    whyChooseUs: ContentBlock[];
    trustHeading: string;
    trustText: string;
    aboutIntro: string;
    aboutOffer: string;
    aboutParts: string;
    aboutRepair: string;
    aboutApproach: string;
}
export interface AdminSettingsDto extends PublicSettingsDto {
    logoPublicId: string | null;
    phoneCountryCode: string;
}
export interface EnquiryReceiptDto {
    reference: string;
    productName: string | null;
    categoryName: string | null;
    serviceName: string | null;
    whatsappUrl: string | null;
}
export interface EnquiryListItemDto {
    id: string;
    reference: string;
    customerName: string;
    phone: string;
    email: string | null;
    productName: string | null;
    serviceName: string | null;
    customerType: CustomerType;
    status: EnquiryStatus;
    createdAt: string;
}
export interface EnquiryDetailDto extends EnquiryListItemDto {
    productId: string | null;
    productSlug: string | null;
    productCategory: string | null;
    productSku: string | null;
    applianceBrand: string;
    applianceModel: string;
    quantity: number | null;
    message: string;
    emailStatus: EmailStatus;
    updatedAt: string;
    customerWhatsappUrl: string | null;
}
export interface DashboardDto {
    products: {
        total: number;
        active: number;
        outOfStock: number;
    };
    enquiries: {
        total: number;
        new: number;
        inProgress: number;
    };
    recentEnquiries: EnquiryListItemDto[];
}
export interface AdminUserDto {
    id: string;
    email: string;
    name: string;
}
export interface UploadedImageDto {
    url: string;
    publicId: string;
    width: number | null;
    height: number | null;
}
