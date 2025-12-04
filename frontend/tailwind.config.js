/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class', // Enables dark mode based on the 'dark' class on the HTML element
    theme: {
        container: {
            center: true,
            padding: '2rem',
            screens: {
                '2xl': '1400px',
            },
        },
        extend: {
            colors: {
                // Neutral colors mapped to CSS variables for dynamic theming
                background: 'var(--color-bg-primary)',
                foreground: 'var(--color-text-primary)',
                muted: 'var(--color-text-secondary)',
                border: 'var(--color-border)',
                card: 'var(--color-bg-secondary)',
                'card-foreground': 'var(--color-text-primary)',

                // Fixed theme colors
                primary: '#10b981',
                secondary: '#3b82f6',
                success: '#059669',
                warning: '#d97706',
                error: '#dc2626',
                bullish: '#10b981',
                bearish: '#ef4444',
            },
            fontFamily: {
                // Custom font stack
                sans: ["Inter", "system-ui", "sans-serif"],
            },
            boxShadow: {
                // Custom shadow depths
                'card': '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
                'elevated': '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 10px 10px -5px rgb(0 0 0 / 0.04)',
            }
        },
    },
    plugins: [],
}
