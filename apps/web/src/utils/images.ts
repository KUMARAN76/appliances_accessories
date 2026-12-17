const MARK = '/image/upload/';

/** Asks Cloudinary for a resized, modern-format copy. Other URLs pass through unchanged. */
export function imageUrl(url: string, width: number): string {
  if (!url.startsWith('https://res.cloudinary.com/') || !url.includes(MARK)) return url;
  return url.replace(MARK, `${MARK}f_auto,q_auto,c_limit,w_${width}/`);
}
export function imageSrcSet(url: string, widths: number[]): string | undefined {
  if (!url.startsWith('https://res.cloudinary.com/')) return undefined;
  return widths.map((w) => `${imageUrl(url, w)} ${w}w`).join(', ');
}
