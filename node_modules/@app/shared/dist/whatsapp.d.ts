/** Builds an official click-to-chat link. Returns null when no usable number exists. */
export declare function buildWhatsAppUrl(number: string | null | undefined, message?: string): string | null;
/** Converts a customer's typed number to wa.me digits using the configured country code. */
export declare function toInternationalDigits(phone: string, countryCode: string): string;
export interface EnquiryWhatsAppDetails {
    reference: string;
    customerName: string;
    productName?: string | null;
    categoryName?: string | null;
    serviceName?: string | null;
    quantity?: number | null;
    message?: string | null;
}
export declare function buildEnquiryWhatsAppMessage(d: EnquiryWhatsAppDetails): string;
