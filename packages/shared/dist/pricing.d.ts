/** Returns a whole-number discount percentage only when both prices are valid. */
export declare function discountPercent(selling: number | null | undefined, original: number | null | undefined): number | null;
export declare function formatPrice(amount: number, currencyCode?: string, locale?: string): string;
export declare function slugify(input: string): string;
