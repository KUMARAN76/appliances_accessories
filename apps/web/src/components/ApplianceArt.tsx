/** Line drawings shared by categories, services and products without a photo. */
export type ArtKey = 'ac' | 'fridge' | 'washer' | 'other';

export function artForSlug(slug: string): ArtKey {
  if (/air|^ac|-ac|condition/.test(slug)) return 'ac';
  if (/fridge|refriger/.test(slug)) return 'fridge';
  if (/wash/.test(slug)) return 'washer';
  return 'other';
}

const art: Record<ArtKey, React.ReactNode> = {
  ac: (
    <>
      <rect x="8" y="26" width="104" height="38" rx="5" />
      <path d="M8 52h104M18 58h70" />
      <circle cx="100" cy="39" r="2.5" className="fill-orange-500 stroke-none" />
      <path d="M30 74c-4 7 4 9 0 16M60 74c-4 7 4 9 0 16M90 74c-4 7 4 9 0 16" className="stroke-orange-500" />
    </>
  ),
  fridge: (
    <>
      <rect x="32" y="6" width="56" height="104" rx="5" />
      <path d="M32 42h56M42 20v12M42 52v22M42 110v5M78 110v5" />
      <circle cx="74" cy="76" r="2.5" className="fill-orange-500 stroke-none" />
    </>
  ),
  washer: (
    <>
      <rect x="22" y="8" width="76" height="102" rx="5" />
      <path d="M22 28h76" />
      <circle cx="60" cy="68" r="26" />
      <path d="M43 68c6-6 11 6 17 0s11 6 17 0" className="stroke-orange-500" />
      <circle cx="84" cy="18" r="3" />
      <path d="M32 18h22" />
    </>
  ),
  other: (
    <>
      <rect x="20" y="22" width="80" height="76" rx="3" />
      <rect x="44" y="46" width="32" height="28" />
      <path d="M52 22V10M68 22V10M52 110V98M68 110V98M20 50H8M20 70H8M112 50h-12M112 70h-12" />
      <circle cx="60" cy="60" r="4" className="fill-orange-500 stroke-none" />
    </>
  ),
};

export function ApplianceArt({ kind, className = '' }: { kind: ArtKey; className?: string }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      {art[kind]}
    </svg>
  );
}
