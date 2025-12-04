import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Utility function to conditionally join class names and safely merge Tailwind classes.
 * Ensures that conflicting Tailwind classes (e.g., 'p-4' and 'p-8') are resolved correctly.
 */
export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}
