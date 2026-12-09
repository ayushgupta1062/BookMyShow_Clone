import { useEffect, useState } from 'react';
import { movieAPI } from '../services/api';

export default function useMovieCatalog(query = '') {
  const [attempt, setAttempt] = useState(0);
  const [response, setResponse] = useState(null);
  const [slowRequest, setSlowRequest] = useState(null);
  const key = JSON.stringify([query, attempt]);

  useEffect(() => {
    const controller = new AbortController();
    const config = { signal: controller.signal };
    const timer = setTimeout(() => setSlowRequest(key), 3500);
    const request = query ? movieAPI.search(query, config) : movieAPI.getAll(config);

    request
      .then(({ data }) => {
        if (!Array.isArray(data)) throw new Error('Unexpected catalog response');
        if (!controller.signal.aborted) setResponse({ key, movies: data, error: false });
      })
      .catch(() => {
        if (!controller.signal.aborted) setResponse({ key, movies: [], error: true });
      })
      .finally(() => clearTimeout(timer));

    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, [key, query]);

  const current = response?.key === key ? response : null;
  return {
    movies: current?.movies ?? [],
    error: current?.error ?? false,
    loading: !current,
    waking: !current && slowRequest === key,
    retry: () => setAttempt(value => value + 1),
  };
}
