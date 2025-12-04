// src/components/layout/Header.tsx

import { Menu, UserCircle } from 'lucide-react';
import { Button } from '../ui/Button';
import { ThemeToggle } from '../ui/ThemeToggle';

/**
 * Top header bar for the main content area.
 */
export const Header = () => {
    // TODO: Add logic for mobile sidebar toggle
    return (
        <header className="sticky top-0 z-10 bg-background border-b border-border p-4 shadow-sm lg:ml-64">
            <div className="flex justify-between items-center h-full">
                <div className="flex items-center lg:hidden">
                    <Button variant="ghost" size="icon" aria-label="Open menu">
                        <Menu className="h-6 w-6" />
                    </Button>
                    <h1 className="text-xl font-bold ml-3 text-primary">Rota-v1</h1>
                </div>

                <div className="flex-grow max-w-xl hidden lg:block">
                    {/* Placeholder for Search or Command Bar */}
                    <input
                        type="text"
                        placeholder="Search stocks, data, or settings (WIP)"
                        className="w-full p-2 border border-border rounded-lg bg-card focus:ring-2 focus:ring-primary focus:border-primary transition"
                    />
                </div>

                <div className="flex items-center space-x-3">
                    <div className="hidden lg:block">
                        <ThemeToggle />
                    </div>
                    <Button variant="ghost" size="icon" aria-label="User profile">
                        <UserCircle className="h-6 w-6" />
                    </Button>
                </div>
            </div>
        </header>
    );
};
