// src/hooks/useApiStats.ts

import { useQuery } from '@tanstack/react-query';
import { financialApi } from '../services/api';

/**
 * Custom hook to fetch the real-time API usage and health statistics.
 * Uses React Query for short-interval polling.
 */
export const useApiStats = () => {
    return useQuery({
        queryKey: ['apiStats'],
        queryFn: financialApi.getApiStats,
        // Polling interval: Check stats every 10 seconds
        refetchInterval: 10000,
    });
};
