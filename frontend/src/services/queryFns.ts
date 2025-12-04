import { StockQuote, DividendInfo, ApiStats, CacheStats } from '../types/financial.types';

const API_BASE = '/api';

// Generic fetch wrapper
async function fetchEndpoint<T>(endpoint: string, options?: RequestInit): Promise<T> {
    const response = await fetch(`${API_BASE}${endpoint}`, {
        headers: {
            'Content-Type': 'application/json',
        },
        ...options,
    });

    if (!response.ok) {
        throw new Error(`API Error: ${response.status} - ${response.statusText}`);
    }

    return response.json();
}

// ============ Stock Query Functions ============

export const stockQueries = {
    // Get single stock quote
    getQuote: async (ticker: string): Promise<StockQuote> => {
        return fetchEndpoint(`/stocks/${ticker}/quote`);
    },

    // Get multiple stock quotes
    getMultipleQuotes: async (tickers: string[]): Promise<Record<string, StockQuote>> => {
        return fetchEndpoint(`/stocks/multiple?tickers=${tickers.join(',')}`);
    },

    // Get dividend info
    getDividends: async (ticker: string): Promise<DividendInfo> => {
        return fetchEndpoint(`/dividends/${ticker}`);
    },

    // Get all Turkish dividends
    getAllDividends: async () => {
        return fetchEndpoint('/dividends/all');
    },

    // Get upcoming dividends
    getUpcomingDividends: async () => {
        return fetchEndpoint('/dividends/upcoming');
    },

    // Get company info
    getCompany: async (ticker: string) => {
        return fetchEndpoint(`/stocks/${ticker}/company`);
    },

    // Get key metrics
    getMetrics: async (ticker: string) => {
        return fetchEndpoint(`/stocks/${ticker}/metrics`);
    },

    // Get technical analysis
    getTechnical: async (ticker: string, periods: number[] = [20, 50, 200]) => {
        return fetchEndpoint(`/stocks/${ticker}/technical?periods=${periods.join(',')}`);
    },
};

// ============ API Stats Query Functions ============

export const statsQueries = {
    // Get rate limiter stats
    getRateLimitStats: async (): Promise<{ stats: Record<string, ApiStats> }> => {
        return fetchEndpoint('/rate-limit/stats');
    },

    // Get rate limiter health
    getRateLimitHealth: async () => {
        return fetchEndpoint('/rate-limit/health');
    },

    // Get cache stats
    getCacheStats: async (): Promise<CacheStats> => {
        return fetchEndpoint('/cache/stats');
    },

    // Clear expired cache
    clearCache: async () => {
        return fetchEndpoint('/cache/clear', { method: 'POST' });
    },
};

// ============ Calendar Query Functions ============

export const calendarQueries = {
    // Get economic calendar
    getEvents: async (country: string = 'TR') => {
        return fetchEndpoint(`/economic-calendar?country=${country}`);
    },
};

// ============ Health Query Functions ============

export const healthQueries = {
    check: async () => {
        return fetchEndpoint('/health');
    },
};
