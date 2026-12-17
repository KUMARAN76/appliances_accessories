import { UPLOAD_ALLOWED_MIME, UPLOAD_MAX_BYTES, type UploadedImageDto } from '@app/shared';
import { useRef, useState, type ReactNode } from 'react';
import { api, ApiError } from '@/services/api';
import { Button } from './Button';

/** Client-side checks give quick feedback; the server repeats them against the file's actual bytes. */
export function checkImageFile(file: File): string | null {
  if (!(UPLOAD_ALLOWED_MIME as readonly string[]).includes(file.type)) return 'Choose a JPG, PNG or WebP image';
  if (file.size > UPLOAD_MAX_BYTES) return `Images must be ${UPLOAD_MAX_BYTES / 1024 / 1024} MB or smaller`;
  return null;
}

export async function uploadImage(file: File): Promise<UploadedImageDto> {
  const form = new FormData();
  form.append('file', file);
  return (await api.post<UploadedImageDto>('/admin/uploads', form)).data;
}

/** Hidden file input opened by a button. Handles validation, upload and error display. */
export function UploadButton({ label, onUploaded, variant = 'secondary', testId, children, multiple }: {
  label: string; onUploaded: (img: UploadedImageDto) => void; variant?: 'secondary' | 'ghost'; testId?: string; children?: ReactNode; multiple?: boolean;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onChange = async (files: FileList | null) => {
    setError(null);
    if (!files?.length) return;
    setBusy(true);
    for (const file of Array.from(files)) {
      const problem = checkImageFile(file);
      if (problem) { setError(problem); continue; }
      try {
        onUploaded(await uploadImage(file));
      } catch (e) {
        setError(e instanceof ApiError ? e.message : 'Upload failed. Try again');
      }
    }
    setBusy(false);
    if (input.current) input.current.value = '';
  };

  return (
    <div>
      <input ref={input} type="file" multiple={multiple} accept={UPLOAD_ALLOWED_MIME.join(',')} className="sr-only" tabIndex={-1} aria-label={label} data-testid={testId} onChange={(e) => void onChange(e.target.files)} />
      <Button variant={variant} disabled={busy} onClick={() => input.current?.click()}>{children}{busy ? 'Uploading…' : label}</Button>
      {error && <p role="alert" className="mt-1 text-sm font-medium text-red-700">{error}</p>}
    </div>
  );
}

/** A single image such as a logo or category picture. */
export function SingleImageField({ label, url, onChange }: { label: string; url: string | null; onChange: (img: UploadedImageDto | null) => void }) {
  return (
    <div>
      <p className="mb-1 font-medium">{label} <span className="text-sm font-normal text-muted">(optional)</span></p>
      <div className="flex flex-wrap items-center gap-3">
        {url && <img src={url} alt="" className="size-20 border border-line bg-ground object-contain" />}
        <UploadButton label={url ? 'Replace image' : 'Upload image'} onUploaded={onChange} />
        {url && <Button variant="ghost" onClick={() => onChange(null)}>Remove</Button>}
      </div>
    </div>
  );
}
