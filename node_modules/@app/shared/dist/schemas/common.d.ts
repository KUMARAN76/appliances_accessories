import { z } from 'zod';
export declare const text: (max: number) => z.ZodPipe<z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>, z.ZodString>;
export declare const requiredText: (max: number, label?: string) => z.ZodPipe<z.ZodPipe<z.ZodString, z.ZodTransform<string, string>>, z.ZodString>;
export declare const slugSchema: z.ZodString;
export declare const phoneSchema: z.ZodString;
export declare const uuidSchema: z.ZodUUID;
/** http(s) only – blocks javascript: and data: URLs reaching an href. */
export declare const httpUrl: z.ZodString;
export declare const optionalHttpUrl: z.ZodUnion<readonly [z.ZodLiteral<"">, z.ZodString]>;
export declare const pageQuery: {
    page: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
};
export declare const moneySchema: z.ZodCoercedNumber<unknown>;
