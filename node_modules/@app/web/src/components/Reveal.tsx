import { m } from 'framer-motion';
import type { ReactNode } from 'react';

/** A short, once-only section entrance. MotionConfig disables movement for reduced-motion users. */
export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <m.div className={className} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.35, ease: 'easeOut' }}>
      {children}
    </m.div>
  );
}
