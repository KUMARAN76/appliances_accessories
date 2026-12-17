/** Returns a whole-number discount percentage only when both prices are valid. */
export function discountPercent(selling: number | null | undefined, original: number | null | undefined): number | null {
  if (!selling || !original || selling <= 0 || original <= selling) return null;
  const pct = Math.round(((original - selling) / original) * 100);
  return pct > 0 ? pct : null;
}

export function formatPrice(amount: number, currencyCode = 'INR', locale = 'en-IN'): string {
  try {
    return new Intl.NumberFormat(locale, {
      style: 'currency', currency: currencyCode, maximumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    }).format(amount);
  } catch {
    return `${currencyCode} ${amount.toFixed(2)}`;
  }
}

export function slugify(input: string): string {
  return input
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 150);
}
