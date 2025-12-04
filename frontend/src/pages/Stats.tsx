import React from 'react';
import { useApiStats, useCacheStats, useClearCache } from '../hooks/useApiStats';
import { MetricCard } from '../components/ui/MetricCard';
import { ApiStatsChart } from '../components/charts/ApiStatsChart';
import { Card, CardHeader, CardContent, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { formatBytes } from '../utils/formatters';
import {
    Activity,
    Database,
    Zap,
    Clock,
    Trash2,
    RefreshCw,
    CheckCircle,
    XCircle,
    AlertCircle
} from 'lucide-react';

export const Stats: React.FC = () => {
    const { data: apiStats = [], isLoading: statsLoading } = useApiStats();
    const { data: cacheStats } = useCacheStats();
    const clearCache = useClearCache();

    // Calculate totals
    const totalCalls = apiStats.reduce((acc, s) => acc + s.totalCalls, 0);
    const totalSuccess = apiStats.reduce((acc, s) => acc + s.success, 0);
    const totalCacheHits = apiStats.reduce((acc, s) => acc + s.cacheHits, 0);
    const avgSuccessRate = apiStats.length > 0
        ? apiStats.reduce((acc, s) => acc + s.successRate, 0) / apiStats.length
        : 0;
    const cacheHitRate = totalCalls > 0 ? (totalCacheHits / totalCalls * 100) : 0;

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-slate-900 p-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                            API Statistics
                        </h1>
                        <p className="text-gray-500 dark:text-gray-400">
                            Rate limiter and cache performance metrics
                        </p>
                    </div>
                    <Button
                        variant="outline"
                        onClick={() => clearCache.mutate()}
                        disabled={clearCache.isPending}
                    >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Clear Expired Cache
                    </Button>
                </div>

                {/* Metrics Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <MetricCard
                        title="Total API Calls"
                        value={totalCalls.toLocaleString()}
                        trend="All sources"
                        trendValue={1}
                        icon={<Activity className="w-6 h-6 text-primary" />}
                    />
                    <MetricCard
                        title="Success Rate"
                        value={`${avgSuccessRate.toFixed(1)}%`}
                        trend="Excellent"
                        trendValue={avgSuccessRate > 90 ? 1 : -1}
                        icon={<CheckCircle className="w-6 h-6 text-primary" />}
                    />
                    <MetricCard
                        title="Cache Hit Rate"
                        value={`${cacheHitRate.toFixed(1)}%`}
                        trend={cacheHitRate > 80 ? 'Optimal' : 'Needs improvement'}
                        trendValue={cacheHitRate > 80 ? 1 : -1}
                        icon={<Database className="w-6 h-6 text-primary" />}
                    />
                    <MetricCard
                        title="Cache Size"
                        value={cacheStats ? formatBytes(cacheStats.sizeBytes) : '-'}
                        trend={`${cacheStats?.validEntries || 0} entries`}
                        icon={<Zap className="w-6 h-6 text-primary" />}
                    />
                </div>

                {/* Charts and Details */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                    {/* API Performance Chart */}
                    <ApiStatsChart data={apiStats} />

                    {/* Cache Details */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Cache Details</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                <div className="flex justify-between items-center py-3 border-b border-gray-100 dark:border-gray-700">
                                    <span className="text-gray-600 dark:text-gray-400">Total Entries</span>
                                    <span className="font-semibold">{cacheStats?.totalEntries || 0}</span>
                                </div>
                                <div className="flex justify-between items-center py-3 border-b border-gray-100 dark:border-gray-700">
                                    <span className="text-gray-600 dark:text-gray-400">Valid Entries</span>
                                    <span className="font-semibold text-bullish">{cacheStats?.validEntries || 0}</span>
                                </div>
                                <div className="flex justify-between items-center py-3 border-b border-gray-100 dark:border-gray-700">
                                    <span className="text-gray-600 dark:text-gray-400">Expired Entries</span>
                                    <span className="font-semibold text-bearish">{cacheStats?.expiredEntries || 0}</span>
                                </div>
                                <div className="flex justify-between items-center py-3">
                                    <span className="text-gray-600 dark:text-gray-400">Database Size</span>
                                    <span className="font-semibold">{cacheStats ? formatBytes(cacheStats.sizeBytes) : '-'}</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Per-Source Stats */}
                <Card>
                    <CardHeader>
                        <CardTitle>API Source Details</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b border-gray-100 dark:border-gray-700">
                                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600 dark:text-gray-400">Source</th>
                                        <th className="text-right py-3 px-4 text-sm font-semibold text-gray-600 dark:text-gray-400">Total</th>
                                        <th className="text-right py-3 px-4 text-sm font-semibold text-gray-600 dark:text-gray-400">Success</th>
                                        <th className="text-right py-3 px-4 text-sm font-semibold text-gray-600 dark:text-gray-400">Failed</th>
                                        <th className="text-right py-3 px-4 text-sm font-semibold text-gray-600 dark:text-gray-400">Cache Hits</th>
                                        <th className="text-right py-3 px-4 text-sm font-semibold text-gray-600 dark:text-gray-400">Avg Time</th>
                                        <th className="text-right py-3 px-4 text-sm font-semibold text-gray-600 dark:text-gray-400">Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {apiStats.map((stat) => (
                                        <tr key={stat.source} className="border-b border-gray-50 dark:border-gray-800">
                                            <td className="py-3 px-4 font-medium capitalize">{stat.source}</td>
                                            <td className="py-3 px-4 text-right">{stat.totalCalls}</td>
                                            <td className="py-3 px-4 text-right text-bullish">{stat.success}</td>
                                            <td className="py-3 px-4 text-right text-bearish">{stat.failed}</td>
                                            <td className="py-3 px-4 text-right">{stat.cacheHits}</td>
                                            <td className="py-3 px-4 text-right">{stat.avgResponseTime.toFixed(2)}s</td>
                                            <td className="py-3 px-4 text-right">
                                                {stat.successRate > 95 ? (
                                                    <CheckCircle className="w-5 h-5 text-bullish inline" />
                                                ) : stat.successRate > 80 ? (
                                                    <AlertCircle className="w-5 h-5 text-warning inline" />
                                                ) : (
                                                    <XCircle className="w-5 h-5 text-bearish inline" />
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default Stats;
