// src/types/financial.types.ts

// --- Financial Data Types ---

/** Core stock quote data from /stocks/{ticker}/quote */
export interface StockQuote {
    ticker: string;
    companyName: string;
    price: number;
    change: number;
    changePercent: number;
    high: number;
    low: number;
    volume: number;
    timestamp: string; // ISO 8601 date string
    sector: string;
}

/** Detailed dividend and ratio information from /stocks/{ticker}/dividends */
export interface DividendInfo {
    ticker: string;
    dividendYield: number; // Current annual yield
    dividendRate: number;  // Annual dividend payment
    payoutRatio: number;
    lastDividendDate: string; // Date of last payment
    exDividendDate: string;   // Ex-dividend date
    dividendFrequency: 'Annual' | 'Quarterly' | 'Semi-Annual';
}

/** Key financial metrics from /stocks/{ticker}/metrics */
export interface KeyMetrics {
    ticker: string;
    marketCap: number;
    peRatio: number;
    pbRatio: number;
    eps: number;
    roe: number; // Return on Equity
}

/** A single event from the Economic Calendar */
export interface EconomicEvent {
    id: string;
    date: string; // ISO 8601 date string
    time: string; // HH:MM time string
    country: 'TR' | 'US' | 'EU' | string;
    event: string;
    importance: 1 | 2 | 3; // 1: Low, 3: High
    actual: number | null;
    forecast: number | null;
    previous: number | null;
}

// --- API and System Status Types ---

/** Metric card data used on the Dashboard and Stats pages */
export interface MetricData {
    title: string;
    value: string | number;
    trend: string;
    isPositive?: boolean;
}

/** Real-time data about the rate-limiting backend */
export interface ApiStats {
    totalRequests: number;
    successfulRequests: number;
    cacheHitRate: number; // 0.0 to 1.0
    avgResponseTimeMs: number;
    lastReset: string;
}

// Turkish Stock (combined view for dashboard)
export interface TurkishStock extends StockQuote {
    dividendYield?: number | null;
    quality?: string;
    exDate?: string;
    paymentDate?: string;
}

// Cache Stats
export interface CacheStats {
    totalEntries: number;
    validEntries: number;
    expiredEntries: number;
    sizeBytes: number;
}
