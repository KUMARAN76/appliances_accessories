import { useCallback, useEffect, useState } from 'react';
import type { PageMeta } from '@app/shared';
import { api, ApiError } from '@/services/api';

export interface ApiState<T> {
  data: T | null; meta?: PageMeta; loading: boolean; error: ApiError | null; reload: () => void;
  setData: (d: T) => void;
}

/** Loads `path`, cancels stale requests when it changes. Pass null to skip. */
export function useApi<T>(path: string | null): ApiState<T> {
  const [state, setState] = useState<{ data: T | null; meta?: PageMeta; error: ApiError | null; loading: boolean }>({
    data: null, error: null, loading: path !== null,
  });
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (path === null) { setState({ data: null, error: null, loading: false }); return; }
    const controller = new AbortController();
    setState((s) => ({ ...s, loading: true, error: null }));
    api.get<T>(path, controller.signal)
      .then((r) => setState({ data: r.data, meta: r.meta, error: null, loading: false }))
      .catch((e: unknown) => {
        if (e instanceof DOMException && e.name === 'AbortError') return;
        setState({ data: null, error: e instanceof ApiError ? e : new ApiError(0, 'UNKNOWN', 'Something went wrong'), loading: false });
      });
    return () => controller.abort();
  }, [path, tick]);

  const reload = useCallback(() => setTick((t) => t + 1), []);
  const setData = useCallback((data: T) => setState((s) => ({ ...s, data })), []);
  return { ...state, reload, setData };
}
