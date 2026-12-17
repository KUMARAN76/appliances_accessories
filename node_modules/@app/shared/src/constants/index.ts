export const PRICING_TYPES = ['FIXED_PRICE', 'CONTACT_FOR_PRICE'] as const;
export type PricingType = (typeof PRICING_TYPES)[number];

export const AVAILABILITY = ['AVAILABLE', 'LIMITED_STOCK', 'OUT_OF_STOCK'] as const;
export type Availability = (typeof AVAILABILITY)[number];
export const AVAILABILITY_LABELS: Record<Availability, string> = {
  AVAILABLE: 'Available',
  LIMITED_STOCK: 'Limited stock',
  OUT_OF_STOCK: 'Out of stock',
};

export const CUSTOMER_TYPES = ['RETAIL', 'MECHANIC', 'OTHER'] as const;
export type CustomerType = (typeof CUSTOMER_TYPES)[number];
export const CUSTOMER_TYPE_LABELS: Record<CustomerType, string> = {
  RETAIL: 'Retail customer',
  MECHANIC: 'Mechanic or technician',
  OTHER: 'Other',
};

export const ENQUIRY_STATUSES = ['NEW', 'CONTACTED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED'] as const;
export type EnquiryStatus = (typeof ENQUIRY_STATUSES)[number];
export const ENQUIRY_STATUS_LABELS: Record<EnquiryStatus, string> = {
  NEW: 'New',
  CONTACTED: 'Contacted',
  IN_PROGRESS: 'In progress',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled',
};

/** What is known about the owner notification email. "SENT" means the provider accepted it, not that it arrived. */
export const EMAIL_STATUSES = ['PENDING', 'ACCEPTED', 'FAILED', 'NOT_CONFIGURED'] as const;
export type EmailStatus = (typeof EMAIL_STATUSES)[number];
export const EMAIL_STATUS_LABELS: Record<EmailStatus, string> = {
  PENDING: 'Sending',
  ACCEPTED: 'Accepted by email provider',
  FAILED: 'Failed to send',
  NOT_CONFIGURED: 'Email not configured',
};

export const UPLOAD_MAX_BYTES = 5 * 1024 * 1024;
export const UPLOAD_ALLOWED_MIME = ['image/jpeg', 'image/png', 'image/webp'] as const;
export const UPLOAD_ALLOWED_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp'] as const;
export const PRODUCT_MAX_IMAGES = 8;
export const DEFAULT_PAGE_SIZE = 12;
export const MAX_PAGE_SIZE = 48;
