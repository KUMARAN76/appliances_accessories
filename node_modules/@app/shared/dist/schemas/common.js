import { z } from 'zod';
/** Strips ASCII control characters (keeps tab/newline) and trims. */
const clean = (value) => 
// eslint-disable-next-line no-control-regex
value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim();
export const text = (max) => z.string().transform(clean).pipe(z.string().max(max));
export const requiredText = (max, label = 'This field') => z.string().transform(clean).pipe(z.string().min(1, `${label} is required`).max(max));
export const slugSchema = z
    .string()
    .trim()
    .toLowerCase()
    .min(1, 'Slug is required')
    .max(160)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Use lowercase letters, numbers and single hyphens');
export const phoneSchema = z
    .string()
    .trim()
    .regex(/^\+?[0-9][0-9\s()-]{5,20}$/, 'Enter a valid mobile number')
    .refine((v) => {
    const digits = v.replace(/\D/g, '').length;
    return digits >= 7 && digits <= 15;
}, 'Enter a valid mobile number');
export const uuidSchema = z.uuid();
/** http(s) only – blocks javascript: and data: URLs reaching an href. */
export const httpUrl = z
    .string()
    .trim()
    .max(500)
    .refine((v) => {
    try {
        const p = new URL(v).protocol;
        return p === 'http:' || p === 'https:';
    }
    catch {
        return false;
    }
}, 'Enter a full URL beginning with https://');
export const optionalHttpUrl = z.union([z.literal(''), httpUrl]);
export const pageQuery = {
    page: z.coerce.number().int().min(1).max(100000).default(1),
};
export const moneySchema = z.coerce
    .number({ error: 'Enter a valid amount' })
    .positive('Amount must be greater than zero')
    .max(99999999.99, 'Amount is too large')
    .refine((v) => Math.round(v * 100) === Number((v * 100).toFixed(6)), 'Use at most two decimal places');
