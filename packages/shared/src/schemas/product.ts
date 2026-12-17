import { z } from 'zod';
import { AVAILABILITY, DEFAULT_PAGE_SIZE, MAX_PAGE_SIZE, PRICING_TYPES, PRODUCT_MAX_IMAGES } from '../constants/index.js';
import { moneySchema, pageQuery, requiredText, slugSchema, text, uuidSchema } from './common.js';

export const productImageInputSchema = z.object({
  url: z.string().trim().min(1).max(600),
  publicId: z.string().trim().min(1).max(300),
  alt: text(200).optional().default(''),
  width: z.number().int().positive().nullable().optional(),
  height: z.number().int().positive().nullable().optional(),
});
export type ProductImageInput = z.input<typeof productImageInputSchema>;

const emptyToNull = (v: unknown) => (v === '' || v === undefined ? null : v);

const productFields = z.object({
  name: requiredText(160, 'Product name'),
  slug: z.preprocess((v) => (v === '' ? undefined : v), slugSchema.optional()),
  sku: z.preprocess(emptyToNull, requiredText(64, 'SKU').nullable()),
  categoryId: uuidSchema.refine(Boolean, 'Choose a category'),
  brand: text(80).default(''),
  shortDescription: text(280).default(''),
  description: text(10000).default(''),
  compatibility: z.array(requiredText(120)).max(100).default([]),
  pricingType: z.enum(PRICING_TYPES),
  sellingPrice: z.preprocess(emptyToNull, moneySchema.nullable()),
  originalPrice: z.preprocess(emptyToNull, moneySchema.nullable()),
  stockQuantity: z.preprocess(
    emptyToNull,
    z.coerce.number({ error: 'Enter a whole number' }).int('Enter a whole number').min(0, 'Cannot be negative').max(1000000).nullable(),
  ),
  availability: z.enum(AVAILABILITY),
  isFeatured: z.boolean().default(false),
  isActive: z.boolean().default(true),
  images: z.array(productImageInputSchema).max(PRODUCT_MAX_IMAGES, `Up to ${PRODUCT_MAX_IMAGES} images`).default([]),
});

/** Cross-field pricing rules. The same rule is enforced by DB check constraints. */
export const productInputSchema = productFields.superRefine((d, ctx) => {
  if (d.pricingType === 'FIXED_PRICE') {
    if (d.sellingPrice === null) {
      ctx.addIssue({ code: 'custom', path: ['sellingPrice'], message: 'Selling price is required for a fixed price' });
    }
    if (d.originalPrice !== null && d.sellingPrice !== null && d.originalPrice <= d.sellingPrice) {
      ctx.addIssue({ code: 'custom', path: ['originalPrice'], message: 'Original price must be higher than the selling price' });
    }
  } else {
    if (d.sellingPrice !== null) {
      ctx.addIssue({ code: 'custom', path: ['sellingPrice'], message: 'Leave empty when the price is on request' });
    }
    if (d.originalPrice !== null) {
      ctx.addIssue({ code: 'custom', path: ['originalPrice'], message: 'Leave empty when the price is on request' });
    }
  }
});
export type ProductInput = z.output<typeof productInputSchema>;
export type ProductFormValues = z.input<typeof productInputSchema>;

export const productListQuerySchema = z.object({
  ...pageQuery,
  limit: z.coerce.number().int().min(1).max(MAX_PAGE_SIZE).default(DEFAULT_PAGE_SIZE),
  search: z.string().trim().max(120).optional(),
  category: z.string().trim().max(160).optional(),
  featured: z.enum(['true', 'false']).optional(),
  sort: z.enum(['featured', 'newest', 'price_asc', 'price_desc', 'name']).default('featured'),
});

export const adminProductListQuerySchema = z.object({
  ...pageQuery,
  limit: z.coerce.number().int().min(1).max(100).default(20),
  search: z.string().trim().max(120).optional(),
  categoryId: uuidSchema.optional(),
  availability: z.enum(AVAILABILITY).optional(),
  active: z.enum(['true', 'false']).optional(),
});
