import { z } from 'zod';
export declare const categoryInputSchema: z.ZodObject<{
    name: z.ZodPipe<z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>, z.ZodString>;
    slug: z.ZodPreprocess<z.ZodOptional<z.ZodString>, unknown>;
    description: z.ZodDefault<z.ZodPipe<z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>, z.ZodString>>;
    imageUrl: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    imagePublicId: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    isActive: z.ZodDefault<z.ZodBoolean>;
    displayOrder: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
}, z.core.$strip>;
export type CategoryInput = z.output<typeof categoryInputSchema>;
export type CategoryFormValues = z.input<typeof categoryInputSchema>;
export declare const categoryDeleteSchema: z.ZodObject<{
    reassignToCategoryId: z.ZodOptional<z.ZodUUID>;
}, z.core.$strip>;
export declare const serviceInputSchema: z.ZodObject<{
    name: z.ZodPipe<z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>, z.ZodString>;
    slug: z.ZodPreprocess<z.ZodOptional<z.ZodString>, unknown>;
    summary: z.ZodDefault<z.ZodPipe<z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>, z.ZodString>>;
    description: z.ZodDefault<z.ZodPipe<z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>, z.ZodString>>;
    iconKey: z.ZodDefault<z.ZodEnum<{
        ac: "ac";
        fridge: "fridge";
        washer: "washer";
        other: "other";
    }>>;
    isActive: z.ZodDefault<z.ZodBoolean>;
    displayOrder: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
}, z.core.$strip>;
export type ServiceInput = z.output<typeof serviceInputSchema>;
export type ServiceFormValues = z.input<typeof serviceInputSchema>;
