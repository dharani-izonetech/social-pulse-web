import { useState, useEffect, useCallback, useRef } from 'react';
import { handleApiError, ApiError } from '@/api/client';

interface PollingOptions<T> {
    pollingInterval?: number; // in milliseconds
    enabled?: boolean;
}

interface PollingResult<T> {
    data: T | null;
    loading: boolean;
    error: ApiError | null;
    lastUpdated: Date | null;
    refetch: () => Promise<void>;
}

/**
 * Custom hook for dashboard auto-refresh with polling
 */
export function useDashboardPolling<T>(
    fetchFn: () => Promise<T>,
    options: PollingOptions<T> = {}
): PollingResult<T> {
    const { pollingInterval = 60000, enabled = true } = options; // Default 60 seconds

    const [data, setData] = useState<T | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<ApiError | null>(null);
    const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

    const intervalRef = useRef<NodeJS.Timeout | null>(null);

    const fetchData = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const result = await fetchFn();
            setData(result);
            setLastUpdated(new Date());
        } catch (err) {
            const apiError = handleApiError(err);
            setError(apiError);
        } finally {
            setLoading(false);
        }
    }, [fetchFn]);

    useEffect(() => {
        if (!enabled) {
            return;
        }

        // Initial fetch
        fetchData();

        // Set up polling
        intervalRef.current = setInterval(fetchData, pollingInterval);

        // Cleanup on unmount
        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, [fetchData, pollingInterval, enabled]);

    return {
        data,
        loading,
        error,
        lastUpdated,
        refetch: fetchData,
    };
}
