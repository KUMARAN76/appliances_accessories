import { z } from 'zod';
export declare const productImageInputSchema: z.ZodObject<{
    url: z.ZodString;
    publicId: z.ZodString;
    alt: z.ZodDefault<z.ZodOptional<z.ZodPipe<z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>, z.ZodString>>>;
    width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
}, z.core.$strip>;
export type ProductImageInput = z.input<typeof productImageInputSchema>;
/** Cross-field pricing rules. The same rule is enforced by DB check constraints. */
export declare const productInputSchema: z.ZodObject<{
    name: z.ZodPipe<z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>, z.ZodString>;
    slug: z.ZodPreprocess<z.ZodOptional<z.ZodString>, unknown>;
    sku: z.ZodPreprocess<z.ZodNullable<z.ZodPipe<z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>, z.ZodString>>, unknown>;
    categoryId: z.ZodUUID;
    brand: z.ZodDefault<z.ZodPipe<z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>, z.ZodString>>;
    shortDescription: z.ZodDefault<z.ZodPipe<z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>, z.ZodString>>;
    description: z.ZodDefault<z.ZodPipe<z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>, z.ZodString>>;
    compatibility: z.ZodDefault<z.ZodArray<z.ZodPipe<z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>, z.ZodString>>>;
    pricingType: z.ZodEnum<{
        FIXED_PRICE: "FIXED_PRICE";
        CONTACT_FOR_PRICE: "CONTACT_FOR_PRICE";
    }>;
    sellingPrice: z.ZodPreprocess<z.ZodNullable<z.ZodCoercedNumber<unknown>>, unknown>;
    originalPrice: z.ZodPreprocess<z.ZodNullable<z.ZodCoercedNumber<unknown>>, unknown>;
    stockQuantity: z.ZodPreprocess<z.ZodNullable<z.ZodCoercedNumber<unknown>>, unknown>;
    availability: z.ZodEnum<{
        AVAILABLE: "AVAILABLE";
        LIMITED_STOCK: "LIMITED_STOCK";
        OUT_OF_STOCK: "OUT_OF_STOCK";
    }>;
    isFeatured: z.ZodDefault<z.ZodBoolean>;
    isActive: z.ZodDefault<z.ZodBoolean>;
    images: z.ZodDefault<z.ZodArray<z.ZodObject<{
        url: z.ZodString;
        publicId: z.ZodString;
        alt: z.ZodDefault<z.ZodOptional<z.ZodPipe<z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>, z.ZodString>>>;
        width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    }, z.core.$strip>>>;
}, z.core.$strip>;
export type ProductInput = z.output<typeof productInputSchema>;
export type ProductFormValues = z.input<typeof productInputSchema>;
export declare const productListQuerySchema: z.ZodObject<{
    limit: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    search: z.ZodOptional<z.ZodString>;
    category: z.ZodOptional<z.ZodString>;
    featured: z.ZodOptional<z.ZodEnum<{
        true: "true";
        false: "false";
    }>>;
    sort: z.ZodDefault<z.ZodEnum<{
        name: "name";
        featured: "featured";
        newest: "newest";
        price_asc: "price_asc";
        price_desc: "price_desc";
    }>>;
    page: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
}, z.core.$strip>;
export declare const adminProductListQuerySchema: z.ZodObject<{
    limit: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    search: z.ZodOptional<z.ZodString>;
    categoryId: z.ZodOptional<z.ZodUUID>;
    availability: z.ZodOptional<z.ZodEnum<{
        AVAILABLE: "AVAILABLE";
        LIMITED_STOCK: "LIMITED_STOCK";
        OUT_OF_STOCK: "OUT_OF_STOCK";
    }>>;
    active: z.ZodOptional<z.ZodEnum<{
        true: "true";
        false: "false";
    }>>;
    page: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
}, z.core.$strip>;
