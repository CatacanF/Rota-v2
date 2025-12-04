import React, { useState } from 'react';
import {
    BarChart3,
    Activity,
    Database,
    Clock,
    TrendingUp,
    Calendar,
    Sun,
    Moon
} from 'lucide-react';
import { MetricCard } from '../components/ui/MetricCard';
import { StockCard } from '../components/dashboard/StockCard';
import { PriceChart } from '../components/charts/PriceChart';
import { ApiStatsChart } from '../components/charts/ApiStatsChart';
import { mockTurkishStocks, mockApiStats, mockPriceHistory } from '../services/mockData';

export const Dashboard: React.FC = () => {
    const [darkMode, setDarkMode] = useState(false);

    // Calculate totals from mock data
    const totalCacheHits = mockApiStats.reduce((acc, s) => acc + s.cacheHits, 0);
    const totalCalls = mockApiStats.reduce((acc, s) => acc + s.totalCalls, 0);
    const cacheHitRate = ((totalCacheHits / totalCalls) * 100).toFixed(1);
    const avgSuccessRate = (mockApiStats.reduce((acc, s) => acc + s.successRate, 0) / mockApiStats.length).toFixed(1);

    return (
        <div className={darkMode ? 'dark' : ''}>
            <div className="min-h-screen bg-gray-50 dark:bg-slate-900 transition-colors duration-300">
                {/* Header */}
                <header className="bg-white dark:bg-slate-800 shadow-sm border-b border-gray-100 dark:border-slate-700">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-primary rounded-lg">
                                    <TrendingUp className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                                        Rota Dashboard
                                    </h1>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">
                                        Turkish Dividend Stocks
                                    </p>
                                </div>
                            </div>
                            <button
                                onClick={() => setDarkMode(!darkMode)}
                                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors"
                            >
                                {darkMode ? (
                                    <Sun className="w-5 h-5 text-yellow-500" />
                                ) : (
                                    <Moon className="w-5 h-5 text-gray-600" />
                                )}
                            </button>
                        </div>
                    </div>
                </header>

                {/* Main Content */}
                <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    {/* Metrics Row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        <MetricCard
                            title="Total Stocks"
                            value={mockTurkishStocks.length}
                            trend="+2 this week"
                            trendType="up"
                            icon={BarChart3}
                        />
                        <MetricCard
                            title="Cache Hit Rate"
                            value={`${cacheHitRate}%`}
                            trend="90% avg"
                            trendType="up"
                            icon={Database}
                        />
                        <MetricCard
                            title="API Success"
                            value={`${avgSuccessRate}%`}
                            trend="Perfect"
                            trendType="up"
                            icon={Activity}
                        />
                        <MetricCard
                            title="Avg Response"
                            value="148ms"
                            trend="↓ from 2.4s"
                            trendType="up"
                            icon={Clock}
                        />
                    </div>

                    {/* Two Column Layout */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Left Column - Turkish Stocks */}
                        <div>
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                                    🇹🇷 Turkish Dividend Watchlist
                                </h2>
                                <span className="text-sm text-gray-500 dark:text-gray-400">
                                    {mockTurkishStocks.length} stocks
                                </span>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {mockTurkishStocks.map((stock) => (
                                    <StockCard
                                        key={stock.ticker}
                                        stock={stock}
                                        onClick={() => console.log(`Clicked ${stock.ticker}`)}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* Right Column - Charts */}
                        <div className="space-y-6">
                            <PriceChart data={mockPriceHistory} title="TCELL.IS Price History" />
                            <ApiStatsChart data={mockApiStats} />
                        </div>
                    </div>

                    {/* Rate Limiter Status */}
                    <div className="mt-8">
                        <div className="bg-gradient-primary rounded-xl p-6 text-white">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h3 className="text-lg font-semibold mb-1">
                                        ✅ Rate Limiter Active
                                    </h3>
                                    <p className="text-sm opacity-90">
                                        All API calls are protected with intelligent caching and rate limiting
                                    </p>
                                </div>
                                <div className="text-right">
                                    <div className="text-3xl font-bold">100%</div>
                                    <div className="text-sm opacity-90">Success Rate</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>

                {/* Footer */}
                <footer className="border-t border-gray-100 dark:border-slate-700 mt-12">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                        <p className="text-center text-sm text-gray-500 dark:text-gray-400">
                            Rota-v1 Dashboard • Rate Limiter System Active •
                            <span className="text-primary ml-1">API: localhost:8000</span>
                        </p>
                    </div>
                </footer>
            </div>
        </div>
    );
};

export default Dashboard;
