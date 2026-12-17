import { buildWhatsAppUrl } from '@app/shared';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import type { ReactNode } from 'react';
import { buttonClass } from '@/components/ui/Button';
import { EnquiryForm } from '@/features/EnquiryForm';
import { useSettings } from '@/features/settings/SettingsContext';
import { usePageMeta } from '@/hooks/usePageMeta';
import { telHref } from '@/utils/format';

function Row({ icon: Icon, label, children }: { icon: typeof Phone; label: string; children: ReactNode }) {
  return (
    <div className="flex gap-3 border-b border-line py-4">
      <Icon className="mt-1 size-5 shrink-0 text-orange-600" aria-hidden />
      <div>
        <dt className="text-sm text-muted">{label}</dt>
        <dd className="font-medium">{children}</dd>
      </div>
    </div>
  );
}

export default function ContactPage() {
  const { settings: s } = useSettings();
  usePageMeta({ title: 'Contact us', description: s ? `Contact ${s.businessName} about spare parts or appliance repairs.` : undefined });
  const wa = buildWhatsAppUrl(s?.whatsappNumber, 'Hello, I would like to ask about a spare part or a repair.');
  const hasDetails = s && (s.phone || s.email || s.address || s.workingHours || wa);
  return (
    <div className="shell grid gap-10 py-8 md:py-12 lg:grid-cols-[1fr_1.5fr]">
      <div>
        <h1 className="text-5xl">Contact us</h1>
        {hasDetails ? (
          <dl className="mt-4 border-t border-line" data-testid="contact-details">
            {s.phone && <Row icon={Phone} label="Phone"><a href={telHref(s.phone)} className="hover:underline">{s.phone}</a></Row>}
            {s.email && <Row icon={Mail} label="Email"><a href={`mailto:${s.email}`} className="hover:underline">{s.email}</a></Row>}
            {s.address && (
              <Row icon={MapPin} label="Address">
                <span className="whitespace-pre-line">{s.address}</span>
                {s.mapUrl && <a href={s.mapUrl} target="_blank" rel="noopener noreferrer" className="mt-1 block font-semibold text-navy-800 underline">Open in maps</a>}
              </Row>
            )}
            {s.workingHours && <Row icon={Clock} label="Working hours"><span className="whitespace-pre-line">{s.workingHours}</span></Row>}
          </dl>
        ) : <p className="mt-4 text-muted">Use the form to send us your question.</p>}
        {wa && (
          <a href={wa} target="_blank" rel="noopener noreferrer" className={buttonClass('whatsapp', 'mt-5')} data-testid="contact-whatsapp">
            <MessageCircle className="size-5" aria-hidden />Chat on WhatsApp
          </a>
        )}
      </div>
      <div className="relative border border-line bg-white p-4 md:p-6">
        <h2 className="mb-4 text-3xl">Send us a message</h2>
        <EnquiryForm />
      </div>
    </div>
  );
}
