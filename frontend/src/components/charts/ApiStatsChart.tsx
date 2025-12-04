import React from 'react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Cell
} from 'recharts';
import { Card, CardHeader, CardContent, CardTitle } from '../ui/Card';
import { ApiStats } from '../../types/financial.types';

interface ApiStatsChartProps {
    data: ApiStats[];
}

export const ApiStatsChart: React.FC<ApiStatsChartProps> = ({ data }) => {
    const chartData = data.map(stat => ({
        name: stat.source.charAt(0).toUpperCase() + stat.source.slice(1),
        success: stat.successRate,
        cache: (stat.cacheHits / stat.totalCalls * 100) || 0,
    }));

    return (
        <Card>
            <CardHeader>
                <CardTitle>API Performance</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                            <XAxis
                                dataKey="name"
                                tick={{ fontSize: 12, fill: '#6b7280' }}
                                tickLine={false}
                                axisLine={false}
                            />
                            <YAxis
                                tick={{ fontSize: 12, fill: '#6b7280' }}
                                tickLine={false}
                                axisLine={false}
                                domain={[0, 100]}
                                unit="%"
                            />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: '#fff',
                                    border: '1px solid #e5e7eb',
                                    borderRadius: '8px',
                                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                                }}
                                formatter={(value: number) => [`${value.toFixed(1)}%`]}
                            />
                            <Bar
                                dataKey="success"
                                name="Success Rate"
                                fill="#10b981"
                                radius={[4, 4, 0, 0]}
                            />
                            <Bar
                                dataKey="cache"
                                name="Cache Hit Rate"
                                fill="#3b82f6"
                                radius={[4, 4, 0, 0]}
                            />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
                <div className="flex justify-center gap-6 mt-4">
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded bg-primary" />
                        <span className="text-sm text-gray-600 dark:text-gray-400">Success Rate</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded bg-secondary" />
                        <span className="text-sm text-gray-600 dark:text-gray-400">Cache Hit Rate</span>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};
