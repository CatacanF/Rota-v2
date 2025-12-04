// src/utils/formatters.ts

import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Re-export cn from dedicated utility (for backwards compatibility)
export { cn } from './cn';

/**
 * Formats a number as a currency string (Turkish Lira).
 * @param value The number to format.
 */
export const formatCurrency = (value: number): string => {
    return new Intl.NumberFormat('tr-TR', {
        style: 'currency',
        currency: 'TRY',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(value);
};

/**
 * Formats a number as a percentage string.
 * @param value The number (e.g., 0.92 for 92%).
 */
export const formatPercent = (value: number): string => {
    return new Intl.NumberFormat('en-US', {
        style: 'percent',
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
    }).format(value);
};

/**
 * Formats a number to a fixed number of decimal places.
 * @param value The number to format.
 * @param decimals The number of decimal places.
 */
export const formatNumber = (value: number, decimals: number = 2): string => {
    return value.toFixed(decimals);
};

/**
 * Formats time in milliseconds to a readable string with unit.
 * @param ms Time in milliseconds.
 */
export const formatMs = (ms: number): string => {
    if (ms < 1000) {
        return `${formatNumber(ms, 0)}ms`;
    }
    return `${formatNumber(ms / 1000, 1)}s`;
};

// Format bytes
export function formatBytes(bytes: number): string {
    if (bytes >= 1e9) return `${(bytes / 1e9).toFixed(1)} GB`;
    if (bytes >= 1e6) return `${(bytes / 1e6).toFixed(1)} MB`;
    if (bytes >= 1e3) return `${(bytes / 1e3).toFixed(1)} KB`;
    return `${bytes} B`;
}

// Format date
export function formatDate(date: string): string {
    return new Date(date).toLocaleDateString('tr-TR', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    });
}

// Days until date
export function daysUntil(dateStr: string): number {
    const date = new Date(dateStr);
    const today = new Date();
    const diff = date.getTime() - today.getTime();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
}
