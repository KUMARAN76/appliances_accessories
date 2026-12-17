import { useEffect } from 'react';
import { useSettings } from '@/features/settings/SettingsContext';

function setMeta(selector: string, attr: 'name' | 'property', key: string, content: string | null) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!content) { el?.remove(); return; }
  if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el); }
  el.content = content;
}

/** Keeps head tags right during client-side navigation. First paint comes from the server (see modules/seo). */
export function usePageMeta(meta: { title?: string; description?: string; image?: string | null; noindex?: boolean; isHome?: boolean }) {
  const { settings } = useSettings();
  useEffect(() => {
    if (!settings) return;
    const title = meta.isHome ? settings.seoTitle || settings.businessName : meta.title ? `${meta.title} | ${settings.businessName}` : settings.businessName;
    const description = meta.description || settings.seoDescription || settings.description;
    document.title = title;
    setMeta('meta[name="description"]', 'name', 'description', description);
    setMeta('meta[property="og:title"]', 'property', 'og:title', title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', description);
    setMeta('meta[property="og:url"]', 'property', 'og:url', location.origin + location.pathname);
    setMeta('meta[property="og:image"]', 'property', 'og:image', meta.image ? new URL(meta.image, location.origin).href : null);
    setMeta('meta[name="robots"]', 'name', 'robots', meta.noindex ? 'noindex' : null);
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.appendChild(canonical); }
    canonical.href = location.origin + location.pathname;
  }, [settings, meta.title, meta.description, meta.image, meta.noindex, meta.isHome]);
}
