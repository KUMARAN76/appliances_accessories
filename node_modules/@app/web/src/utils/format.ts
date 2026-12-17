export const formatDateTime = (iso: string) =>
  new Date(iso).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`;
