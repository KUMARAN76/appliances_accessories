import { LinkButton } from '@/components/ui/Button';
import { useSettings } from '@/features/settings/SettingsContext';
import { usePageMeta } from '@/hooks/usePageMeta';

export default function AboutPage() {
  const { settings: s } = useSettings();
  usePageMeta({ title: 'About us', description: s?.description });
  const blocks = [
    ['What we offer', s?.aboutOffer], ['Spare parts', s?.aboutParts], ['Repair expertise', s?.aboutRepair], ['How we work with customers', s?.aboutApproach],
  ].filter(([, t]) => t) as [string, string][];
  return (
    <>
      <div className="blueprint text-white">
        <div className="shell py-10 md:py-14">
          <h1 className="text-5xl md:text-6xl">About {s?.businessName}</h1>
          {s?.aboutIntro && <p className="mt-4 max-w-[60ch] text-lg whitespace-pre-line text-navy-100">{s.aboutIntro}</p>}
        </div>
      </div>
      <div className="bg-white">
        <dl className="shell grid gap-x-14 gap-y-8 py-10 md:grid-cols-2 md:py-14">
          {blocks.map(([title, text]) => (
            <div key={title}>
              <dt className="font-display text-3xl font-bold">{title}</dt>
              <dd className="mt-2 max-w-[60ch] whitespace-pre-line text-muted">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="shell flex flex-wrap gap-3 py-10">
        <LinkButton to="/products">Explore Products</LinkButton>
        <LinkButton to="/contact" variant="secondary">Contact Us</LinkButton>
      </div>
    </>
  );
}
