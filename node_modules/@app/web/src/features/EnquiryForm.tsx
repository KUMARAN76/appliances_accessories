import { buildWhatsAppUrl } from '@app/shared';
import { CheckCircle2, Mail, MessageCircle } from 'lucide-react';
import { useMemo, useState, type FormEvent } from 'react';
import { useSettings } from '@/features/settings/SettingsContext';
import { Button, buttonClass } from '@/components/ui/Button';
import { SelectField, TextAreaField, TextField } from '@/components/ui/Field';

interface Props { productName?: string; productCategory?: string; serviceName?: string; showQuantity?: boolean }
interface Values { customerName: string; phone: string; email: string; customerType: string; applianceBrand: string; applianceModel: string; quantity: string; message: string }
const initial: Values = { customerName: '', phone: '', email: '', customerType: 'RETAIL', applianceBrand: '', applianceModel: '', quantity: '1', message: '' };

function createMessage(values: Values, props: Props) {
  return [
    'Hello, I would like to make an enquiry.',
    `Name: ${values.customerName}`,
    `Phone: ${values.phone}`,
    values.email ? `Email: ${values.email}` : '',
    `Customer type: ${values.customerType === 'BUSINESS' ? 'Business' : 'Retail'}`,
    props.productName ? `Product: ${props.productName}` : '',
    props.productCategory ? `Category: ${props.productCategory}` : '',
    props.serviceName ? `Service: ${props.serviceName}` : '',
    values.applianceBrand ? `Appliance brand: ${values.applianceBrand}` : '',
    values.applianceModel ? `Appliance model: ${values.applianceModel}` : '',
    props.showQuantity !== false && values.quantity ? `Quantity: ${values.quantity}` : '',
    values.message ? `Message: ${values.message}` : '',
  ].filter(Boolean).join('\n');
}

export function EnquiryForm(props: Props) {
  const { settings } = useSettings();
  const [values, setValues] = useState<Values>(initial);
  const [attempted, setAttempted] = useState(false);
  const [prepared, setPrepared] = useState(false);
  const message = useMemo(() => createMessage(values, props), [values, props]);
  const whatsappUrl = buildWhatsAppUrl(settings?.whatsappNumber, message);
  const emailUrl = settings?.email ? `mailto:${settings.email}?subject=${encodeURIComponent(props.productName ? `Product enquiry: ${props.productName}` : 'Website enquiry')}&body=${encodeURIComponent(message)}` : null;
  const update = (key: keyof Values, value: string) => setValues((current) => ({ ...current, [key]: value }));
  const valid = values.customerName.trim().length > 0 && values.phone.trim().length >= 7 && (!values.email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email));
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault(); setAttempted(true);
    if (!valid) return;
    setPrepared(true);
  };

  if (prepared) return (
    <div className="border-t-4 border-green-700 bg-white p-5 md:p-8" data-testid="enquiry-ready">
      <CheckCircle2 className="size-10 text-green-700" aria-hidden />
      <h2 className="mt-3 text-3xl">Your enquiry is ready</h2>
      <p className="mt-2 text-muted">Choose how you would like to send it. WhatsApp opens a chat with your message filled in. Email opens your email application. Your enquiry is not stored by this static website.</p>
      <div className="mt-5 flex flex-wrap gap-3">
        {whatsappUrl && <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={buttonClass('whatsapp')}><MessageCircle className="size-5"/>Send with WhatsApp</a>}
        {emailUrl && <a href={emailUrl} className={buttonClass('primary')}><Mail className="size-5"/>Send with Email</a>}
        {!whatsappUrl && !emailUrl && <p role="alert" className="text-red-700">Please configure a business WhatsApp number or email address in public/data/business.json.</p>}
      </div>
      <Button variant="ghost" className="mt-5" onClick={() => setPrepared(false)}>Edit enquiry</Button>
    </div>
  );

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4 sm:grid-cols-2" aria-label="Enquiry form">
      <TextField label="Your name" required autoComplete="name" value={values.customerName} onChange={(e) => update('customerName', e.target.value)} />
      {attempted && !values.customerName.trim() && <p className="text-sm text-red-700">Please enter your name.</p>}
      <TextField label="Mobile number" required type="tel" inputMode="tel" autoComplete="tel" value={values.phone} onChange={(e) => update('phone', e.target.value)} />
      {attempted && values.phone.trim().length < 7 && <p className="text-sm text-red-700">Please enter a valid contact number.</p>}
      <TextField label="Email" type="email" autoComplete="email" value={values.email} onChange={(e) => update('email', e.target.value)} />
      <SelectField label="I am a" value={values.customerType} onChange={(e) => update('customerType', e.target.value)}><option value="RETAIL">Retail customer</option><option value="BUSINESS">Business customer</option></SelectField>
      <TextField label="Appliance brand" value={values.applianceBrand} onChange={(e) => update('applianceBrand', e.target.value)} />
      <TextField label="Appliance model" value={values.applianceModel} onChange={(e) => update('applianceModel', e.target.value)} />
      {props.showQuantity !== false && <TextField label="Quantity required" type="number" min={1} value={values.quantity} onChange={(e) => update('quantity', e.target.value)} />}
      <TextAreaField className="sm:col-span-2" label="Message" value={values.message} onChange={(e) => update('message', e.target.value)} placeholder="Tell us which part or product you need. You can include the appliance model or any other details." />
      {attempted && values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email) && <p className="text-sm text-red-700 sm:col-span-2">Please enter a valid email address.</p>}
      <div className="sm:col-span-2"><Button type="submit" className="w-full px-8 sm:w-auto">Continue with enquiry</Button><p className="mt-2 text-xs text-muted">Your message will be prepared for WhatsApp or email. It is only sent when you choose one of those options.</p></div>
    </form>
  );
}
