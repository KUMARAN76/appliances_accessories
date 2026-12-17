import { z } from 'zod';
import { optionalHttpUrl, requiredText, text } from './common.js';

const blockItem = z.object({ title: requiredText(80, 'Title'), text: text(400).default('') });
export type ContentBlock = z.output<typeof blockItem>;

const whatsappNumber = z
  .string()
  .trim()
  .transform((v) => v.replace(/[\s()+-]/g, ''))
  .pipe(z.string().regex(/^$|^[1-9][0-9]{7,14}$/, 'Use the country code and number, digits only, for example 919800000000'));

export const settingsInputSchema = z.object({
  businessName: requiredText(120, 'Business name'),
  logoUrl: z.string().trim().max(600).nullable().default(null),
  logoPublicId: z.string().trim().max(300).nullable().default(null),
  tagline: text(160).default(''),
  description: text(1000).default(''),
  phone: text(40).default(''),
  whatsappNumber: whatsappNumber.default(''),
  email: z.union([z.literal(''), z.email('Enter a valid email address')]).default(''),
  address: text(500).default(''),
  mapUrl: optionalHttpUrl.default(''),
  workingHours: text(500).default(''),
  facebookUrl: optionalHttpUrl.default(''),
  instagramUrl: optionalHttpUrl.default(''),
  youtubeUrl: optionalHttpUrl.default(''),
  seoTitle: text(70).default(''),
  seoDescription: text(170).default(''),
  currencyCode: z.string().trim().toUpperCase().regex(/^[A-Z]{3}$/, 'Use a 3-letter currency code such as INR').default('INR'),
  phoneCountryCode: z.string().trim().regex(/^[1-9][0-9]{0,3}$/, 'Digits only, for example 91').default('91'),
  heroHeadline: requiredText(120, 'Hero headline'),
  heroText: text(400).default(''),
  whyChooseUs: z.array(blockItem).max(6).default([]),
  trustHeading: text(120).default(''),
  trustText: text(1500).default(''),
  aboutIntro: text(2000).default(''),
  aboutOffer: text(2000).default(''),
  aboutParts: text(2000).default(''),
  aboutRepair: text(2000).default(''),
  aboutApproach: text(2000).default(''),
});
export type SettingsInput = z.output<typeof settingsInputSchema>;
export type SettingsFormValues = z.input<typeof settingsInputSchema>;
