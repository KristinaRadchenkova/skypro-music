import { useEffect, useState } from 'react';
import { describeError } from '@/utils/describeError';

export interface RemoteData<T> {
  data: T | null;
  isLoading: boolean;
  error: string | null;
}

const initial = <T>(): RemoteData<T> => ({
  data: null,
  isLoading: true,
  error: null,
});

export function useRemoteData<T>(
  load: () => Promise<T>,
  fallbackError: string,
  enabled = true,
): RemoteData<T> {
  const [state, setState] = useState<RemoteData<T>>(initial);

  useEffect(() => {
    if (!enabled) return undefined;

    let cancelled = false;

    setState(initial());

    load()
      .then((data) => {
        if (!cancelled) setState({ data, isLoading: false, error: null });
      })
      .catch((requestError: unknown) => {
        if (cancelled) return;

        setState({
          data: null,
          isLoading: false,
          error: describeError(requestError, fallbackError),
        });
      });

    return () => {
      cancelled = true;
    };
  }, [enabled, fallbackError, load]);

  return state;
}
