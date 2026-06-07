import { useState, useEffect } from 'react';
import { api, mockData } from '../api';

export function useApi(endpoint) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function loadData() {
      try {
        setLoading(true);
        setError(null);

        const response = await api[endpoint]();

        // Handle backend responses like:
        // { success: true, data: [...] }
        // or
        // { success: true, data: {...} }
        // or direct arrays/objects
        const normalizedData =
          response?.data !== undefined
            ? response.data
            : response;

        if (!cancelled) {
          setData(normalizedData);
          setLoading(false);
        }
      } catch (err) {
       

        if (!cancelled) {
          const mockKey = endpoint
            .replace('get', '')
            .toLowerCase();

          setData(mockData[mockKey]);
          setError('Using demo data — backend not reachable');
          setLoading(false);
        }
      }
    }

    loadData();

    return () => {
      cancelled = true;
    };
  }, [endpoint]);

  return { data, loading, error };
}