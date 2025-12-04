// src/hooks/useTheme.ts

import { create } from 'zustand';

type Theme = 'light' | 'dark';

interface ThemeStore {
    theme: Theme;
    setTheme: (theme: Theme) => void;
    toggleTheme: () => void;
}

// Initial theme determination
const getInitialTheme = (): Theme => {
    if (typeof window !== 'undefined' && localStorage.getItem('theme')) {
        return localStorage.getItem('theme') as Theme;
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

// Apply the theme class to the document root
const applyTheme = (theme: Theme) => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    localStorage.setItem('theme', theme);
};

// Initialize the theme immediately upon module load
const initialTheme = getInitialTheme();
applyTheme(initialTheme);

export const useTheme = create<ThemeStore>((set, get) => ({
    theme: initialTheme,
    setTheme: (theme: Theme) => {
        applyTheme(theme);
        set({ theme });
    },
    toggleTheme: () => {
        const newTheme = get().theme === 'light' ? 'dark' : 'light';
        applyTheme(newTheme);
        set({ theme: newTheme });
    },
}));
