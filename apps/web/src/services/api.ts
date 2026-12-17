import type { ApiFailure, ApiSuccess, PageMeta } from '@app/shared';

const BASE = `${import.meta.env.VITE_API_URL ?? ''}/api/v1`;

export class ApiError extends Error {
  constructor(public status: number, public code: string, message: string, public fields?: Record<string, string>) {
    super(message);
  }
}

export interface ApiResult<T> { data: T; meta?: PageMeta }

type Body = object | FormData | undefined;

export async function request<T>(path: string, options: { method?: string; body?: Body; signal?: AbortSignal } = {}): Promise<ApiResult<T>> {
  const isForm = options.body instanceof FormData;
  let res: Response;
  try {
    res = await fetch(`${BASE}${path}`, {
      method: options.method ?? 'GET',
      credentials: 'include',
      signal: options.signal,
      headers: options.body && !isForm ? { 'Content-Type': 'application/json' } : undefined,
      body: options.body ? (isForm ? (options.body as FormData) : JSON.stringify(options.body)) : undefined,
    });
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') throw err;
    throw new ApiError(0, 'NETWORK', 'Could not reach the server. Check your connection and try again');
  }
  const json = (await res.json().catch(() => null)) as ApiSuccess<T> | ApiFailure | null;
  if (!res.ok || !json || !json.success) {
    const e = json && !json.success ? json.error : null;
    throw new ApiError(res.status, e?.code ?? 'UNKNOWN', e?.message ?? 'The server returned an unexpected response', e?.fields);
  }
  return { data: json.data, meta: json.meta };
}

export const api = {
  get: <T,>(path: string, signal?: AbortSignal) => request<T>(path, { signal }),
  post: <T,>(path: string, body?: Body) => request<T>(path, { method: 'POST', body }),
  put: <T,>(path: string, body?: Body) => request<T>(path, { method: 'PUT', body }),
  patch: <T,>(path: string, body?: Body) => request<T>(path, { method: 'PATCH', body }),
  del: <T,>(path: string, body?: Body) => request<T>(path, { method: 'DELETE', body }),
};

export function queryString(params: Record<string, string | number | undefined | null>) {
  const q = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) if (v !== undefined && v !== null && v !== '') q.set(k, String(v));
  const s = q.toString();
  return s ? `?${s}` : '';
}
