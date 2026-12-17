import type { CategoryDto, ProductSummaryDto, ServiceDto } from '@app/shared';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { m } from 'framer-motion';
import { Link } from 'react-router';
import { buildWhatsAppUrl } from '@app/shared';
import { ApplianceArt, artForSlug } from '@/components/ApplianceArt';
import { HeroDiagram, PARTS } from '@/components/HeroDiagram';
import { ProductGrid } from '@/components/ProductParts';
import { Reveal } from '@/components/Reveal';
import { LinkButton } from '@/components/ui/Button';
import { ProductGridSkeleton } from '@/components/ui/States';
import { useSettings } from '@/features/settings/SettingsContext';
import { useEffect, useState } from 'react';
import { catalogueRepository } from '@/services/catalogue.repository';
import { usePageMeta } from '@/hooks/usePageMeta';
import { telHref } from '@/utils/format';

function Hero() {
  const { settings } = useSettings();
  return (
    <section className="blueprint overflow-hidden text-white">
      <div className="shell grid items-center gap-8 py-10 md:py-14 lg:grid-cols-[1fr_1.05fr] lg:gap-12 lg:py-16">
        <m.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <h1 className="text-[2.6rem] leading-[1.02] font-bold sm:text-6xl lg:text-[4.25rem]">{settings?.heroHeadline}</h1>
          {settings?.heroText && <p className="mt-5 max-w-xl text-lg text-navy-100">{settings.heroText}</p>}
          <div className="mt-7 flex flex-wrap gap-3">
            <LinkButton to="/products" className="px-6">Explore Products</LinkButton>
            <LinkButton to="/contact" variant="onDark" className="px-6">Contact Us</LinkButton>
          </div>
        </m.div>
        <figure className="mx-auto w-full max-w-md lg:max-w-[29rem]">
          <HeroDiagram />
          <figcaption>
            <ol className="mt-3 grid grid-cols-2 gap-x-6 gap-y-1 text-sm text-navy-100 sm:grid-cols-3">
              {PARTS.map((part, i) => (
                <li key={part} className="flex gap-2"><span className="font-semibold text-orange-300 tabular-nums">{i + 1}</span>{part}</li>
              ))}
            </ol>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function Categories() {
  const [data, setData] = useState<CategoryDto[]>([]);
  useEffect(() => { catalogueRepository.getCategories().then(setData).catch(() => setData([])); }, []);
  if (!data.length) return null;
  return (
    <section aria-labelledby="cat-heading" className="border-b border-line bg-white">
      <div className="shell py-12 md:py-16">
        <h2 id="cat-heading" className="text-4xl">Shop by appliance</h2>
        <ul className="mt-6 grid grid-cols-2 border-t border-l border-line lg:grid-cols-4">
          {data.map((c) => (
            <li key={c.id} className="border-r border-b border-line">
              <Link to={`/products?category=${c.slug}`} className="group flex h-full flex-col gap-3 p-4 transition-colors duration-150 hover:bg-navy-950 hover:text-white md:p-6">
                {c.imageUrl
                  ? <img src={c.imageUrl} alt="" loading="lazy" className="size-20 object-contain md:size-28" />
                  : <ApplianceArt kind={artForSlug(c.slug)} className="size-20 text-navy-800 group-hover:text-white md:size-28" />}
                <span className="font-display text-xl leading-tight font-bold md:text-2xl">{c.name}</span>
                {c.description && <span className="hidden text-base text-muted group-hover:text-navy-100 md:block">{c.description}</span>}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Featured() {
  const [data, setData] = useState<ProductSummaryDto[] | null>(null);
  useEffect(() => { catalogueRepository.getProducts().then((items) => setData(items.filter((item) => item.isFeatured).slice(0, 8))).catch(() => setData([])); }, []);
  if (data && !data.length) return null;
  return (
    <section aria-labelledby="featured-heading" className="shell py-12 md:py-16">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h2 id="featured-heading" className="text-4xl">Featured parts</h2>
        <Link to="/products" className="font-semibold text-navy-800 underline underline-offset-4 hover:text-orange-600">See all products</Link>
      </div>
      <div className="mt-6">
        {!data && <ProductGridSkeleton count={4} />}
        {data && <ProductGrid products={data} />}
      </div>
    </section>
  );
}

function WhyChooseUs() {
  const { settings } = useSettings();
  if (!settings?.whyChooseUs.length) return null;
  return (
    <section aria-labelledby="why-heading" className="border-y border-line bg-white">
      <Reveal className="shell grid gap-8 py-12 md:py-16 lg:grid-cols-[1fr_2fr]">
        <h2 id="why-heading" className="text-4xl">Why choose us</h2>
        <dl className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
          {settings.whyChooseUs.map((b) => (
            <div key={b.title} className="border-l-3 border-orange-500 pl-4">
              <dt className="font-display text-2xl leading-tight font-semibold">{b.title}</dt>
              <dd className="mt-1 text-muted">{b.text}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}

function Services() {
  const [data, setData] = useState<ServiceDto[]>([]);
  useEffect(() => { catalogueRepository.getServices().then((items) => setData(items as ServiceDto[])).catch(() => setData([])); }, []);
  if (!data.length) return null;
  return (
    <section aria-labelledby="svc-heading" className="shell py-12 md:py-16">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 id="svc-heading" className="text-4xl">Repair services</h2>
          <Link to="/services" className="font-semibold text-navy-800 underline underline-offset-4 hover:text-orange-600">View services</Link>
        </div>
        <ul className="mt-6 divide-y divide-line border-y border-line">
          {data.map((s) => (
            <li key={s.id}>
              <Link to={`/enquiry?service=${s.slug}`} className="group grid grid-cols-[3.5rem_1fr] items-center gap-x-4 py-4 hover:bg-white md:grid-cols-[4rem_1fr_1.4fr_auto] md:px-2">
                <ApplianceArt kind={s.iconKey} className="size-12 text-navy-800" />
                <span className="font-display text-2xl leading-tight font-semibold">{s.name}</span>
                <span className="col-start-2 text-muted md:col-start-3">{s.summary}</span>
                <span className="col-start-2 font-semibold text-orange-600 group-hover:underline md:col-start-4">Enquire</span>
              </Link>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

function Trust() {
  const { settings } = useSettings();
  if (!settings?.trustHeading && !settings?.trustText) return null;
  return (
    <section aria-labelledby="trust-heading" className="bg-navy-800 text-white">
      <Reveal className="shell grid gap-5 py-12 md:grid-cols-2 md:gap-12 md:py-16">
        <h2 id="trust-heading" className="text-4xl md:text-5xl">{settings.trustHeading}</h2>
        <p className="max-w-[60ch] text-lg text-navy-100">{settings.trustText}</p>
      </Reveal>
    </section>
  );
}

function EnquiryBand() {
  const { settings: s } = useSettings();
  const wa = buildWhatsAppUrl(s?.whatsappNumber);
  const contact = [
    s?.phone && { icon: Phone, text: s.phone, href: telHref(s.phone) },
    wa && { icon: MessageCircle, text: 'WhatsApp', href: wa },
    s?.email && { icon: Mail, text: s.email, href: `mailto:${s.email}` },
    s?.address && { icon: MapPin, text: s.address, href: s.mapUrl || undefined },
  ].filter(Boolean) as { icon: typeof Phone; text: string; href?: string }[];
  return (
    <section aria-labelledby="enquire-heading" className="border-t-4 border-orange-500 bg-white">
      <div className="shell grid gap-8 py-12 md:grid-cols-[1.4fr_1fr] md:py-16">
        <div>
          <h2 id="enquire-heading" className="text-4xl md:text-5xl">Can't find the part you need?</h2>
          <p className="mt-3 max-w-[55ch] text-lg text-muted">Tell us your appliance brand and model. We will let you know what we can do.</p>
          <LinkButton to="/enquiry" className="mt-5 px-6">Send enquiry</LinkButton>
        </div>
        {contact.length > 0 && (
          <ul className="space-y-3 self-center">
            {contact.map(({ icon: Icon, text, href }) => (
              <li key={text} className="flex gap-3">
                <Icon className="mt-1 size-5 shrink-0 text-orange-600" aria-hidden />
                {href ? <a href={href} className="font-medium hover:underline" {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{text}</a> : <span className="font-medium">{text}</span>}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export default function HomePage() {
  usePageMeta({ isHome: true });
  return (
    <>
      <Hero />
      <Categories />
      <Featured />
      <WhyChooseUs />
      <Services />
      <Trust />
      <EnquiryBand />
    </>
  );
}
