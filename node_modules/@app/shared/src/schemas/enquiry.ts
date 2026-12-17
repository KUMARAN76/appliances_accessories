import { z } from 'zod';
import { CUSTOMER_TYPES, ENQUIRY_STATUSES } from '../constants/index.js';
import { pageQuery, phoneSchema, requiredText, text, uuidSchema } from './common.js';

const emptyToUndefined = (v: unknown) => (v === '' || v === null ? undefined : v);

/**
 * Public enquiry payload. It deliberately has no product name, category or price:
 * the server reads those from the database using productId.
 * `website` is a honeypot; real visitors never see it.
 */
export const enquiryInputSchema = z.object({
  customerName: requiredText(120, 'Your name'),
  phone: phoneSchema,
  email: z.preprocess(emptyToUndefined, z.email('Enter a valid email address').max(254).optional()),
  productId: z.preprocess(emptyToUndefined, uuidSchema.optional()),
  serviceId: z.preprocess(emptyToUndefined, uuidSchema.optional()),
  applianceBrand: text(80).default(''),
  applianceModel: text(80).default(''),
  quantity: z.preprocess(
    emptyToUndefined,
    z.coerce.number({ error: 'Enter a whole number' }).int('Enter a whole number').min(1, 'Must be at least 1').max(100000).optional(),
  ),
  customerType: z.enum(CUSTOMER_TYPES).default('RETAIL'),
  message: text(2000).default(''),
  website: z.string().max(500).optional(),
});
export type EnquiryInput = z.output<typeof enquiryInputSchema>;
export type EnquiryFormValues = z.input<typeof enquiryInputSchema>;

export const enquiryStatusSchema = z.object({ status: z.enum(ENQUIRY_STATUSES) });

const dateOnly = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use YYYY-MM-DD');

export const adminEnquiryListQuerySchema = z.object({
  ...pageQuery,
  limit: z.coerce.number().int().min(1).max(100).default(20),
  search: z.string().trim().max(120).optional(),
  status: z.enum(ENQUIRY_STATUSES).optional(),
  from: dateOnly.optional(),
  to: dateOnly.optional(),
});
