import type { FieldValues, Path, UseFormSetError } from 'react-hook-form';
import { ApiError } from '@/services/api';

/** Copies API field errors onto the form and returns a message for anything else. */
export function applyServerErrors<T extends FieldValues>(err: unknown, setError: UseFormSetError<T>): string {
  if (err instanceof ApiError) {
    for (const [k, message] of Object.entries(err.fields ?? {})) setError(k as Path<T>, { type: 'server', message });
    return err.message;
  }
  return 'Something went wrong. Try again';
}
