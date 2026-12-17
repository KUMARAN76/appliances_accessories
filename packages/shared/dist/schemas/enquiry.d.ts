import { z } from 'zod';
/**
 * Public enquiry payload. It deliberately has no product name, category or price:
 * the server reads those from the database using productId.
 * `website` is a honeypot; real visitors never see it.
 */
export declare const enquiryInputSchema: z.ZodObject<{
    customerName: z.ZodPipe<z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>, z.ZodString>;
    phone: z.ZodString;
    email: z.ZodPreprocess<z.ZodOptional<z.ZodEmail>, unknown>;
    productId: z.ZodPreprocess<z.ZodOptional<z.ZodUUID>, unknown>;
    serviceId: z.ZodPreprocess<z.ZodOptional<z.ZodUUID>, unknown>;
    applianceBrand: z.ZodDefault<z.ZodPipe<z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>, z.ZodString>>;
    applianceModel: z.ZodDefault<z.ZodPipe<z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>, z.ZodString>>;
    quantity: z.ZodPreprocess<z.ZodOptional<z.ZodCoercedNumber<unknown>>, unknown>;
    customerType: z.ZodDefault<z.ZodEnum<{
        RETAIL: "RETAIL";
        MECHANIC: "MECHANIC";
        OTHER: "OTHER";
    }>>;
    message: z.ZodDefault<z.ZodPipe<z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>, z.ZodString>>;
    website: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type EnquiryInput = z.output<typeof enquiryInputSchema>;
export type EnquiryFormValues = z.input<typeof enquiryInputSchema>;
export declare const enquiryStatusSchema: z.ZodObject<{
    status: z.ZodEnum<{
        NEW: "NEW";
        CONTACTED: "CONTACTED";
        IN_PROGRESS: "IN_PROGRESS";
        COMPLETED: "COMPLETED";
        CANCELLED: "CANCELLED";
    }>;
}, z.core.$strip>;
export declare const adminEnquiryListQuerySchema: z.ZodObject<{
    limit: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    search: z.ZodOptional<z.ZodString>;
    status: z.ZodOptional<z.ZodEnum<{
        NEW: "NEW";
        CONTACTED: "CONTACTED";
        IN_PROGRESS: "IN_PROGRESS";
        COMPLETED: "COMPLETED";
        CANCELLED: "CANCELLED";
    }>>;
    from: z.ZodOptional<z.ZodString>;
    to: z.ZodOptional<z.ZodString>;
    page: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
}, z.core.$strip>;
