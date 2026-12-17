import { z } from 'zod';
import { requiredText, slugSchema, text, uuidSchema } from './common.js';

export const categoryInputSchema = z.object({
  name: requiredText(100, 'Category name'),
  slug: z.preprocess((v) => (v === '' ? undefined : v), slugSchema.optional()),
  description: text(1000).default(''),
  imageUrl: z.string().trim().max(600).nullable().default(null),
  imagePublicId: z.string().trim().max(300).nullable().default(null),
  isActive: z.boolean().default(true),
  displayOrder: z.coerce.number({ error: 'Enter a whole number' }).int('Enter a whole number').min(0).max(9999).default(0),
});
export type CategoryInput = z.output<typeof categoryInputSchema>;
export type CategoryFormValues = z.input<typeof categoryInputSchema>;

export const categoryDeleteSchema = z.object({ reassignToCategoryId: uuidSchema.optional() });

export const serviceInputSchema = z.object({
  name: requiredText(100, 'Service name'),
  slug: z.preprocess((v) => (v === '' ? undefined : v), slugSchema.optional()),
  summary: text(280).default(''),
  description: text(4000).default(''),
  iconKey: z.enum(['ac', 'fridge', 'washer', 'other']).default('other'),
  isActive: z.boolean().default(true),
  displayOrder: z.coerce.number({ error: 'Enter a whole number' }).int('Enter a whole number').min(0).max(9999).default(0),
});
export type ServiceInput = z.output<typeof serviceInputSchema>;
export type ServiceFormValues = z.input<typeof serviceInputSchema>;
