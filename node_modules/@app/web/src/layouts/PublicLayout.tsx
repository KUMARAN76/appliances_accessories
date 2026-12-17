import { AnimatePresence, m } from 'framer-motion';
import { Mail, MapPin, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router';
import { buildWhatsAppUrl } from '@app/shared';
import { LinkButton } from '@/components/ui/Button';
import { useSettings } from '@/features/settings/SettingsContext';
import { imageUrl } from '@/utils/images';
import { telHref } from '@/utils/format';

const NAV = [
  ['/products', 'Products'], ['/projects', 'Projects'], ['/services', 'Services'], ['/about', 'About'], ['/contact', 'Contact'],
] as const;

export function BrandMark({ light = false }: { light?: boolean }) {
  const { settings } = useSettings();
  if (settings?.logoUrl) {
    return <img src={imageUrl(settings.logoUrl, 240)} alt={settings.businessName} className="h-10 max-w-44 object-contain" />;
  }
  return (
    <span className={`font-display text-xl leading-tight font-bold md:text-2xl ${light ? 'text-white' : 'text-navy-950'}`}>
      {settings?.businessName ?? ' '}
    </span>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { settings } = useSettings();
  useEffect(() => { setOpen(false); }, [pathname]);
  const link = ({ isActive }: { isActive: boolean }) =>
    `flex min-h-11 items-center px-3 font-medium border-b-2 ${isActive ? 'border-orange-500 text-navy-950' : 'border-transparent text-muted hover:text-navy-950'}`;
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <div className="shell flex h-16 items-center justify-between gap-4">
        <Link to="/" className="min-w-0 truncate"><BrandMark /></Link>
        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {NAV.map(([to, label]) => <NavLink key={to} to={to} className={link}>{label}</NavLink>)}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          {settings?.phone && (
            <a href={telHref(settings.phone)} className="hidden items-center gap-2 font-semibold whitespace-nowrap text-navy-800 lg:inline-flex">
              <Phone className="size-4" aria-hidden />{settings.phone}
            </a>
          )}
          <LinkButton to="/enquiry">Send enquiry</LinkButton>
        </div>
        <button type="button" className="-mr-2 flex size-11 shrink-0 items-center justify-center md:hidden" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((v) => !v)}>
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
      </div>
      <AnimatePresence initial={false}>
        {open && (
          <m.nav id="mobile-nav" aria-label="Mobile" initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} transition={{ duration: 0.18 }} className="overflow-hidden border-t border-line bg-white md:hidden">
            <div className="shell flex flex-col py-2">
              {NAV.map(([to, label]) => <NavLink key={to} to={to} className={link}>{label}</NavLink>)}
              <LinkButton to="/enquiry" className="mt-2">Send enquiry</LinkButton>
            </div>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function Footer() {
  const { settings: s } = useSettings();
  const socials = [
    [s?.facebookUrl, 'Facebook'], [s?.instagramUrl, 'Instagram'], [s?.youtubeUrl, 'YouTube'],
  ] as const;
  const hasContact = s && (s.phone || s.email || s.address);
  return (
    <footer className="bg-navy-950 text-navy-100">
      <div className="shell grid gap-10 py-12 md:grid-cols-[2fr_1fr_1.5fr]">
        <div className="max-w-md">
          <BrandMark light />
          {s?.description && <p className="mt-3 text-navy-200">{s.description}</p>}
          {socials.some(([u]) => u) && (
            <ul className="mt-3 flex flex-wrap gap-x-4">
              {socials.filter(([u]) => u).map(([url, label]) => (
                <li key={label}><a href={url!} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center underline hover:text-orange-300">{label}</a></li>
              ))}
            </ul>
          )}
        </div>
        <nav aria-label="Footer">
          <h2 className="font-sans text-base font-semibold text-white">Pages</h2>
          <ul className="mt-3 space-y-2">
            {NAV.map(([to, label]) => <li key={to}><Link to={to} className="hover:text-white hover:underline">{label}</Link></li>)}
          </ul>
        </nav>
        {hasContact && (
          <div>
            <h2 className="font-sans text-base font-semibold text-white">Contact</h2>
            <ul className="mt-3 space-y-2">
              {s.phone && <li className="flex gap-2"><Phone className="mt-1 size-4 shrink-0" aria-hidden /><a href={telHref(s.phone)} className="hover:underline">{s.phone}</a></li>}
              {s.email && <li className="flex gap-2"><Mail className="mt-1 size-4 shrink-0" aria-hidden /><a href={`mailto:${s.email}`} className="hover:underline">{s.email}</a></li>}
              {s.address && <li className="flex gap-2"><MapPin className="mt-1 size-4 shrink-0" aria-hidden /><span className="whitespace-pre-line">{s.address}</span></li>}
            </ul>
          </div>
        )}
      </div>
      <div className="border-t border-white/15">
        <p className="shell py-4 text-sm text-navy-200">© {new Date().getFullYear()} {s?.businessName}</p>
      </div>
    </footer>
  );
}

function FloatingWhatsApp() {
  const { settings } = useSettings();
  const { pathname } = useLocation();
  const href = buildWhatsAppUrl(settings?.whatsappNumber, `Hello ${settings?.businessName ?? ''}, I have a question.`);
  if (!href || pathname === '/enquiry') return null;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" data-testid="floating-whatsapp"
      className="fixed right-4 bottom-4 z-30 flex size-13 items-center justify-center rounded-full bg-whatsapp text-white transition-colors hover:bg-green-700">
      <MessageCircle className="size-6" aria-hidden />
    </a>
  );
}

export function PublicLayout() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-3">Skip to content</a>
      <Header />
      <m.main id="main" key={pathname} className="flex-1" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.15 }}>
        <Outlet />
      </m.main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
