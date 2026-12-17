import { X } from 'lucide-react';
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import type { PageMeta } from '@app/shared';
import { Button } from './Button';

export function PageHeader({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
      <h1 className="text-3xl md:text-4xl">{title}</h1>
      {children && <div className="flex flex-wrap gap-2">{children}</div>}
    </div>
  );
}

export function Panel({ title, children, className = '' }: { title?: string; children: ReactNode; className?: string }) {
  return (
    <section className={`rounded-md border border-line bg-white p-4 md:p-5 ${className}`}>
      {title && <h2 className="mb-3 text-2xl">{title}</h2>}
      {children}
    </section>
  );
}

export function Pager({ meta, onPage }: { meta?: PageMeta; onPage: (p: number) => void }) {
  if (!meta || meta.totalPages <= 1) return null;
  return (
    <nav aria-label="Pagination" className="mt-4 flex items-center justify-between gap-3">
      <Button variant="secondary" disabled={meta.page <= 1} onClick={() => onPage(meta.page - 1)}>Previous</Button>
      <span className="text-sm text-muted tabular-nums">Page {meta.page} of {meta.totalPages} ({meta.total})</span>
      <Button variant="secondary" disabled={meta.page >= meta.totalPages} onClick={() => onPage(meta.page + 1)}>Next</Button>
    </nav>
  );
}

export function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
  }, []);
  return (
    <dialog ref={ref} onClose={onClose} aria-label={title} className="m-auto max-h-[90dvh] w-[calc(100vw-1.5rem)] max-w-2xl overflow-y-auto rounded-md bg-white p-0 text-ink backdrop:bg-navy-950/60">
      <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-white px-4 py-3">
        <h2 className="text-2xl">{title}</h2>
        <button type="button" onClick={() => ref.current?.close()} aria-label="Close" className="flex size-11 items-center justify-center"><X aria-hidden /></button>
      </div>
      <div className="p-4">{children}</div>
    </dialog>
  );
}

export function ConfirmDialog({ title, body, confirmLabel, onConfirm, onClose, busy }: { title: string; body: ReactNode; confirmLabel: string; onConfirm: () => void; onClose: () => void; busy?: boolean }) {
  return (
    <Modal title={title} onClose={onClose}>
      <div>{body}</div>
      <div className="mt-5 flex flex-wrap justify-end gap-2">
        <Button variant="secondary" onClick={onClose}>Keep it</Button>
        <Button variant="danger" onClick={onConfirm} disabled={busy}>{confirmLabel}</Button>
      </div>
    </Modal>
  );
}

const ToastCtx = createContext<(message: string, kind?: 'ok' | 'error') => void>(() => undefined);
export const useToast = () => useContext(ToastCtx);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<{ message: string; kind: 'ok' | 'error' } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const show = useCallback((message: string, kind: 'ok' | 'error' = 'ok') => {
    setToast({ message, kind });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 4000);
  }, []);
  return (
    <ToastCtx.Provider value={show}>
      {children}
      <div aria-live="polite" className="pointer-events-none fixed inset-x-3 bottom-4 z-50 flex justify-center">
        {toast && <p role="status" className={`rounded-sm px-4 py-3 font-medium text-white ${toast.kind === 'ok' ? 'bg-navy-950' : 'bg-red-700'}`}>{toast.message}</p>}
      </div>
    </ToastCtx.Provider>
  );
}

const statusTone: Record<string, string> = {
  NEW: 'bg-orange-500 text-white', CONTACTED: 'bg-navy-100 text-navy-950', IN_PROGRESS: 'bg-navy-800 text-white',
  COMPLETED: 'bg-green-700 text-white', CANCELLED: 'bg-ground text-muted border border-line',
};
export function StatusBadge({ status, label }: { status: string; label: string }) {
  return <span className={`inline-block rounded-sm px-2 py-0.5 text-sm font-medium whitespace-nowrap ${statusTone[status] ?? ''}`}>{label}</span>;
}
