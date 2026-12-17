/** Builds an official click-to-chat link. Returns null when no usable number exists. */
export function buildWhatsAppUrl(number: string | null | undefined, message?: string): string | null {
  const digits = (number ?? '').replace(/\D/g, '');
  if (digits.length < 8 || digits.length > 15) return null;
  const base = `https://wa.me/${digits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** Converts a customer's typed number to wa.me digits using the configured country code. */
export function toInternationalDigits(phone: string, countryCode: string): string {
  const trimmed = phone.trim();
  const digits = trimmed.replace(/\D/g, '');
  if (trimmed.startsWith('+')) return digits;
  if (digits.startsWith('00')) return digits.slice(2);
  const national = digits.replace(/^0+/, '');
  // A number already carrying the country code is longer than a typical 10-digit national number.
  if (national.startsWith(countryCode) && national.length > 10) return national;
  return `${countryCode}${national}`;
}

export interface EnquiryWhatsAppDetails {
  reference: string; customerName: string; productName?: string | null; categoryName?: string | null;
  serviceName?: string | null; quantity?: number | null; message?: string | null;
}

export function buildEnquiryWhatsAppMessage(d: EnquiryWhatsAppDetails): string {
  const lines = [`Hello, I submitted an enquiry on your website.`, `Enquiry ID: ${d.reference}`, `Name: ${d.customerName}`];
  if (d.productName) lines.push(`Product: ${d.productName}`);
  if (d.categoryName) lines.push(`Category: ${d.categoryName}`);
  if (d.serviceName) lines.push(`Service: ${d.serviceName}`);
  if (d.quantity) lines.push(`Quantity: ${d.quantity}`);
  if (d.message) lines.push(`Message: ${d.message}`);
  return lines.join('\n');
}
