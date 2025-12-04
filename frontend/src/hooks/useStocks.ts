// src/hooks/useStocks.ts

import { useQuery } from '@tanstack/react-query';
import { financialApi } from '../services/api';
import { StockQuote } from '../types/financial.types';

// Mock list of Turkish dividend stocks (BIST) for the dashboard watchlist
const WATCHLIST_TICKERS = ['GARAN.IS', 'EREGL.IS', 'KOZAL.IS', 'TUPRS.IS', 'ASELS.IS', 'THYAO.IS'];

// Function to fetch quotes for multiple tickers (simulated, as our mock API only has single-quote endpoint)
// In a real scenario, this would hit a batch endpoint like /stocks/multiple
const fetchWatchlistQuotes = async (): Promise<StockQuote[]> => {
    // We simulate fetching multiple quotes by running requests in parallel
    const quotePromises = WATCHLIST_TICKERS.map(ticker =>
        financialApi.getStockQuote(ticker).catch(e => {
            console.error(`Error fetching quote for ${ticker}:`, e);
            // Return a partial or error object instead of failing the whole query
            return {
                ticker,
                companyName: `${ticker} (Data Unavailable)`,
                price: 0, change: 0, changePercent: 0,
                high: 0, low: 0, volume: 0, timestamp: new Date().toISOString(), sector: 'N/A'
            } as StockQuote;
        })
    );

    return Promise.all(quotePromises);
};


/**
 * Custom hook to fetch the Turkish dividend stock watchlist quotes.
 * Uses React Query for caching, retries, and background updates.
 */
export const useWatchlistStocks = () => {
    return useQuery({
        queryKey: ['watchlistStocks'],
        queryFn: fetchWatchlistQuotes,
        // Configuration for real-time dashboards
        refetchInterval: 30000, // Refresh every 30 seconds
        staleTime: 60000,       // Data is considered fresh for 1 minute
    });
};
