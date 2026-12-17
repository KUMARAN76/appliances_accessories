import { describe, expect, it } from 'vitest';
import { buildEnquiryWhatsAppMessage, buildWhatsAppUrl, toInternationalDigits } from './whatsapp.js';
import { discountPercent, slugify } from './pricing.js';
import { productInputSchema } from './schemas/product.js';
import { enquiryInputSchema } from './schemas/enquiry.js';
import { settingsInputSchema } from './schemas/settings.js';

const base = {
  name: 'Part', sku: '', categoryId: '3f0c1a52-6c55-4f3b-9f0a-0d4b5a1e7c11', pricingType: 'FIXED_PRICE',
  sellingPrice: 100, originalPrice: '', stockQuantity: '', availability: 'AVAILABLE',
};

describe('pricing rules', () => {
  it('requires a selling price for FIXED_PRICE', () => {
    expect(productInputSchema.safeParse({ ...base, sellingPrice: '' }).success).toBe(false);
  });
  it('rejects a zero price', () => {
    expect(productInputSchema.safeParse({ ...base, sellingPrice: 0 }).success).toBe(false);
  });
  it('rejects an original price at or below selling price', () => {
    expect(productInputSchema.safeParse({ ...base, originalPrice: 100 }).success).toBe(false);
    expect(productInputSchema.safeParse({ ...base, originalPrice: 120 }).success).toBe(true);
  });
  it('rejects prices on CONTACT_FOR_PRICE', () => {
    expect(productInputSchema.safeParse({ ...base, pricingType: 'CONTACT_FOR_PRICE' }).success).toBe(false);
    expect(productInputSchema.safeParse({ ...base, pricingType: 'CONTACT_FOR_PRICE', sellingPrice: '' }).success).toBe(true);
  });
  it('computes discounts only from valid data', () => {
    expect(discountPercent(80, 100)).toBe(20);
    expect(discountPercent(100, 100)).toBeNull();
    expect(discountPercent(120, 100)).toBeNull();
    expect(discountPercent(null, 100)).toBeNull();
    expect(discountPercent(100, null)).toBeNull();
  });
});

describe('whatsapp links', () => {
  it('builds an encoded wa.me URL', () => {
    expect(buildWhatsAppUrl('+91 98000-00000', 'a b&c')).toBe('https://wa.me/919800000000?text=a%20b%26c');
  });
  it('returns null without a usable number', () => {
    expect(buildWhatsAppUrl('')).toBeNull();
    expect(buildWhatsAppUrl('123')).toBeNull();
  });
  it('includes the enquiry details', () => {
    const m = buildEnquiryWhatsAppMessage({ reference: 'ENQ-1', customerName: 'A', productName: 'P', categoryName: 'C', quantity: 2, message: 'hi' });
    for (const s of ['ENQ-1', 'Name: A', 'Product: P', 'Category: C', 'Quantity: 2', 'Message: hi']) expect(m).toContain(s);
  });
  it('normalises customer numbers', () => {
    expect(toInternationalDigits('09800000000', '91')).toBe('919800000000');
    expect(toInternationalDigits('98000 00000', '91')).toBe('919800000000');
    expect(toInternationalDigits('+1 415 555 0100', '91')).toBe('14155550100');
    expect(toInternationalDigits('919800000000', '91')).toBe('919800000000');
  });
});

describe('enquiry schema', () => {
  it('needs name and valid phone', () => {
    expect(enquiryInputSchema.safeParse({ customerName: '', phone: '98' }).success).toBe(false);
    expect(enquiryInputSchema.safeParse({ customerName: 'A', phone: '+91 98000 00000' }).success).toBe(true);
  });
  it('drops browser-sent product names', () => {
    const r = enquiryInputSchema.parse({ customerName: 'A', phone: '9800000000', productName: 'Fake', price: 1 });
    expect(r).not.toHaveProperty('productName');
    expect(r).not.toHaveProperty('price');
  });
});

describe('settings schema', () => {
  it('rejects javascript: links', () => {
    const r = settingsInputSchema.safeParse({ businessName: 'B', heroHeadline: 'H', mapUrl: 'javascript:alert(1)' });
    expect(r.success).toBe(false);
  });
  it('normalises the WhatsApp number', () => {
    const r = settingsInputSchema.parse({ businessName: 'B', heroHeadline: 'H', whatsappNumber: '+91 98000 00000' });
    expect(r.whatsappNumber).toBe('919800000000');
  });
});

describe('slugify', () => {
  it('creates clean slugs', () => expect(slugify('  Run Capacitor 35µF / 440V! ')).toBe('run-capacitor-35-f-440v'));
});
