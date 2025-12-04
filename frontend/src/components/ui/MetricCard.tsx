// src/components/ui/MetricCard.tsx

import { ArrowUp, ArrowDown, TrendingUp, Zap } from 'lucide-react';
import { Card } from './Card';
import { cn } from '../../utils/cn';

interface MetricCardProps {
    title: string;
    value: string | number;
    trend: string;
    /** 'up' for positive trend (green/bullish), 'down' for negative (red/bearish), 'neutral' otherwise */
    trendType?: 'up' | 'down' | 'neutral';
    icon?: React.ElementType; // Icon component from lucide-react
}

/**
 * Reusable card component for displaying a single key metric (KPI).
 */
export const MetricCard: React.FC<MetricCardProps> = ({
    title,
    value,
    trend,
    trendType = 'neutral',
    icon: Icon = TrendingUp,
}) => {
    const trendColorClass =
        trendType === 'up'
            ? 'text-bullish' // Green for positive
            : trendType === 'down'
                ? 'text-bearish' // Red for negative
                : 'text-muted'; // Neutral color

    const TrendIcon =
        trendType === 'up'
            ? ArrowUp
            : trendType === 'down'
                ? ArrowDown
                : TrendingUp;

    return (
        <Card className="flex flex-col justify-between h-full hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between">
                <h3 className="text-sm font-medium text-muted">{title}</h3>
                <Icon className="h-5 w-5 text-secondary" />
            </div>

            <div className="my-4">
                <div className="text-3xl font-bold">{value}</div>
            </div>

            <p className={cn('flex items-center text-sm font-medium', trendColorClass)}>
                <TrendIcon className="h-4 w-4 mr-1" />
                {trend}
            </p>
        </Card>
    );
};
