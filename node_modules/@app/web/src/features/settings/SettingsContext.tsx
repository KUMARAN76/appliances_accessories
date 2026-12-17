import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { BusinessProfile } from '@/types/catalogue';

interface Value { settings: BusinessProfile | null; loading: boolean; failed: boolean; reload: () => void }
const Ctx = createContext<Value>({ settings: null, loading: true, failed: false, reload: () => undefined });

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<BusinessProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [version, setVersion] = useState(0);
  useEffect(() => {
    let active = true;
    setLoading(true);
    fetch('/data/business.json')
      .then((response) => { if (!response.ok) throw new Error('Business settings could not be loaded'); return response.json() as Promise<BusinessProfile>; })
      .then((data) => { if (active) { setSettings(data); setFailed(false); } })
      .catch(() => { if (active) setFailed(true); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [version]);
  const value = useMemo(() => ({ settings, loading, failed, reload: () => setVersion((v) => v + 1) }), [settings, loading, failed]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
export const useSettings = () => useContext(Ctx);
