// src/services/api.ts

import axios from 'axios';
import { StockQuote, DividendInfo, EconomicEvent, ApiStats } from '../types/financial.types';

// Use the proxy defined in vite.config.ts
const apiClient = axios.create({
    baseURL: '/api',
    headers: {
        'Content-Type': 'application/json',
    },
});

// A simple utility function to replace placeholders in the URL
const replaceTicker = (url: string, ticker: string): string => {
    return url.replace('{ticker}', ticker);
};


// --- Financial API Functions (Base Layer) ---

export const financialApi = {
    /** Get real-time quote for a single stock */
    getStockQuote: async (ticker: string): Promise<StockQuote> => {
        const url = replaceTicker('/stocks/{ticker}/quote', ticker);
        const response = await apiClient.get<StockQuote>(url);
        return response.data;
    },

    /** Get dividend information for a stock */
    getDividendInfo: async (ticker: string): Promise<DividendInfo> => {
        const url = replaceTicker('/stocks/{ticker}/dividends', ticker);
        const response = await apiClient.get<DividendInfo>(url);
        return response.data;
    },

    /** Get the economic calendar */
    getEconomicCalendar: async (country: 'TR' | string = 'TR'): Promise<EconomicEvent[]> => {
        const response = await apiClient.get<EconomicEvent[]>('/economic-calendar', {
            params: { country },
        });
        return response.data;
    },

    /** Get the API usage statistics */
    getApiStats: async (): Promise<ApiStats> => {
        const response = await apiClient.get<ApiStats>('/stats');
        return response.data;
    }
    // ... other endpoints will be added here
};
