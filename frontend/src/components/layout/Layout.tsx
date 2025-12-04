// src/components/layout/Layout.tsx

import React from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { Toaster } from 'react-hot-toast';

interface LayoutProps {
    children: React.ReactNode;
}

/**
 * The main application layout, including sidebar and header.
 */
export const Layout: React.FC<LayoutProps> = ({ children }) => {
    return (
        <div className="min-h-screen flex">
            {/* 1. Sidebar */}
            <Sidebar />

            <div className="flex-1 flex flex-col lg:ml-64">
                {/* 2. Header */}
                <Header />

                {/* 3. Main Content Area */}
                <main className="flex-1 p-6 lg:p-8">
                    {children}
                </main>
            </div>

            {/* Global Toast Notifications */}
            <Toaster />
        </div>
    );
};
