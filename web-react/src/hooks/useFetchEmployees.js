import { useEffect, useState } from 'react';

export function useFetchEmployees(url) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const ctrl = new AbortController();

        (async () => {
            try {
                setLoading(true);
                setError('');

                const res = await fetch(url, { signal: ctrl.signal });
                if (!res.ok) throw new Error(`HTTP ${res.status}`);

                const ct = res.headers.get('content-type') || '';
                if (!ct.includes('application/json')) throw new Error('Unexpected content-type');

                const json = await res.json();
                if (!ctrl.signal.aborted) setData(json);
            } catch (e) {
                if (!ctrl.signal.aborted && e.name !== 'AbortError') {
                    setError(e.message || 'Request failed');
                }
            } finally {
                if (!ctrl.signal.aborted) setLoading(false);
            }
        })();

        return () => ctrl.abort();
    }, [url]);

    return { data, loading, error };
}
