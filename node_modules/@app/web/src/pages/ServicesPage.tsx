import type { ServiceDto } from '@app/shared';
import { useEffect, useState } from 'react';
import { ApplianceArt } from '@/components/ApplianceArt';
import { Reveal } from '@/components/Reveal';
import { LinkButton } from '@/components/ui/Button';
import { EmptyBlock } from '@/components/ui/States';
import { catalogueRepository } from '@/services/catalogue.repository';
import { usePageMeta } from '@/hooks/usePageMeta';
import { Wrench } from 'lucide-react';

export default function ServicesPage() {
  const [data, setData] = useState<ServiceDto[]>([]);
  useEffect(() => { catalogueRepository.getServices().then((items) => setData(items as ServiceDto[])).catch(() => setData([])); }, []);
  usePageMeta({ title: 'Appliance repair services', description: 'AC installation and repair, refrigerator repair, washing machine repair and other appliance repair services.' });
  return <><div className="blueprint text-white"><div className="shell py-10 md:py-14"><h1 className="text-5xl md:text-6xl">Repair services</h1><p className="mt-3 max-w-[55ch] text-lg text-navy-100">Tell us what you need and enquire about availability.</p></div></div><div className="shell py-8 md:py-12">{!data.length ? <EmptyBlock icon={Wrench} title="Services will be listed here soon"><LinkButton to="/contact">Contact us</LinkButton></EmptyBlock> : <div className="divide-y divide-line">{data.map((service) => <Reveal key={service.id}><section className="grid gap-5 py-8 md:grid-cols-[9rem_1fr_auto] md:items-center md:gap-10" aria-labelledby={`svc-${service.id}`}><ApplianceArt kind={service.iconKey} className="size-24 text-navy-800 md:size-32"/><div className="max-w-[65ch]"><h2 id={`svc-${service.id}`} className="text-3xl md:text-4xl">{service.name}</h2><p className="mt-2 whitespace-pre-line">{service.description || service.summary}</p></div><LinkButton to={`/enquiry?service=${service.slug}`} className="justify-self-start px-6">Enquire about this service</LinkButton></section></Reveal>)}</div>}</div></>;
}
