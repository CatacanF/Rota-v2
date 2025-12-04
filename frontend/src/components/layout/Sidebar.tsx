// src/components/layout/Sidebar.tsx

import { NavLink } from 'react-router-dom';
import { LayoutDashboard, TrendingUp, Calendar, Zap, Settings } from 'lucide-react';
import { ThemeToggle } from '../ui/ThemeToggle';
import { cn } from '../../utils/cn';

const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
    { name: 'Stocks', icon: TrendingUp, path: '/stocks' },
    { name: 'Calendar', icon: Calendar, path: '/calendar' },
    { name: 'API Stats', icon: Zap, path: '/stats' },
    { name: 'Settings', icon: Settings, path: '/settings' },
];

/**
 * Fixed sidebar navigation for the application.
 */
export const Sidebar = () => {
    return (
        <aside className="hidden lg:block w-64 border-r border-border bg-card h-screen fixed top-0 left-0 p-4 flex flex-col">
            <div className="mb-8 p-2">
                <h1 className="text-2xl font-bold text-primary">Rota-v1</h1>
                <p className="text-sm text-muted">Financial Dashboard</p>
            </div>

            <nav className="flex-grow space-y-2">
                {navItems.map((item) => (
                    <NavLink
                        key={item.name}
                        to={item.path}
                        className={({ isActive }) =>
                            cn(
                                'flex items-center space-x-3 p-3 rounded-lg transition-colors font-medium',
                                isActive
                                    ? 'bg-primary/10 text-primary border-r-4 border-primary'
                                    : 'text-foreground hover:bg-border/50'
                            )
                        }
                    >
                        <item.icon className="h-5 w-5" />
                        <span>{item.name}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="flex justify-between items-center p-2 border-t border-border mt-4">
                <span className="text-sm text-muted">Theme</span>
                <ThemeToggle />
            </div>
        </aside>
    );
};
