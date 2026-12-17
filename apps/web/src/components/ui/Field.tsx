import { useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes, type Ref } from 'react';

export const controlClass =
  'block w-full min-h-11 rounded-sm border border-[#98a4b5] bg-white px-3 py-2 text-base text-ink placeholder:text-muted/80 focus:border-navy-800 aria-[invalid=true]:border-red-700 disabled:bg-ground';

interface Wrap { label: string; error?: string; hint?: string; required?: boolean; className?: string }

function FieldWrap({ id, label, error, hint, required, className = '', children }: Wrap & { id: string; children: ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1 block font-medium">
        {label}{required ? <span className="text-orange-600"> *</span> : <span className="text-sm font-normal text-muted"> (optional)</span>}
      </label>
      {children}
      {hint && !error && <p id={`${id}-hint`} className="mt-1 text-sm text-muted">{hint}</p>}
      {error && <p id={`${id}-error`} role="alert" className="mt-1 text-sm font-medium text-red-700">{error}</p>}
    </div>
  );
}
const described = (id: string, error?: string, hint?: string) => (error ? `${id}-error` : hint ? `${id}-hint` : undefined);

export function TextField({ label, error, hint, required, className, ref, ...p }: Wrap & InputHTMLAttributes<HTMLInputElement> & { ref?: Ref<HTMLInputElement> }) {
  const id = useId();
  return (
    <FieldWrap {...{ id, label, error, hint, required, className }}>
      <input id={id} ref={ref} aria-invalid={!!error} aria-required={required} aria-describedby={described(id, error, hint)} className={controlClass} {...p} />
    </FieldWrap>
  );
}
export function TextAreaField({ label, error, hint, required, className, ref, ...p }: Wrap & TextareaHTMLAttributes<HTMLTextAreaElement> & { ref?: Ref<HTMLTextAreaElement> }) {
  const id = useId();
  return (
    <FieldWrap {...{ id, label, error, hint, required, className }}>
      <textarea id={id} ref={ref} rows={4} aria-invalid={!!error} aria-describedby={described(id, error, hint)} className={controlClass} {...p} />
    </FieldWrap>
  );
}
export function SelectField({ label, error, hint, required, className, children, ref, ...p }: Wrap & SelectHTMLAttributes<HTMLSelectElement> & { ref?: Ref<HTMLSelectElement> }) {
  const id = useId();
  return (
    <FieldWrap {...{ id, label, error, hint, required, className }}>
      <select id={id} ref={ref} aria-invalid={!!error} aria-describedby={described(id, error, hint)} className={controlClass} {...p}>{children}</select>
    </FieldWrap>
  );
}
export function CheckboxField({ label, hint, ref, ...p }: { label: string; hint?: string; ref?: Ref<HTMLInputElement> } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="flex min-h-11 items-start gap-3 py-1">
      <input type="checkbox" ref={ref} className="mt-1 size-5 accent-navy-800" {...p} />
      <span>
        <span className="font-medium">{label}</span>
        {hint && <span className="block text-sm text-muted">{hint}</span>}
      </span>
    </label>
  );
}
