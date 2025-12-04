// src/components/dashboard/StockCard.tsx

import { Card } from '../ui/Card';
import { cn } from '../../utils/cn';
import { ArrowUp, ArrowDown, DollarSign } from 'lucide-react';
import { StockQuote } from '../../types/financial.types';

interface StockCardProps {
    stock: StockQuote;
    onClick?: () => void;
}

/**
 * Reusable card component to display a summary of a single stock's quote.
 * Optimized for quick-glance monitoring on the dashboard.
 */
export const StockCard: React.FC<StockCardProps> = ({ stock, onClick }) => {
    const isPositive = stock.changePercent > 0;
    const changeColorClass = isPositive ? 'text-bullish' : 'text-bearish';
    const ChangeIcon = isPositive ? ArrowUp : ArrowDown;

    // Use a sensible fallback for company name if not present (for mock data)
    const companyName = stock.companyName || 'BIST Stock';

    return (
        <Card
            className="hover:shadow-elevated transition-all cursor-pointer flex items-start space-x-4"
            onClick={onClick}
        >
            <div className="p-3 rounded-full bg-primary/10 text-primary">
                <DollarSign className="h-6 w-6" />
            </div>

            <div className="flex-grow">
                <h3 className="font-bold text-xl mb-1">{stock.ticker}</h3>
                <p className="text-muted text-sm truncate max-w-[200px]">{companyName}</p>
            </div>

            <div className="text-right">
                {/* Current Price */}
                <div className="text-2xl font-extrabold text-foreground">
                    {stock.price.toFixed(2)} ₺
                </div>

                {/* Price Change */}
                <div className={cn(changeColorClass, 'font-semibold text-sm flex items-center justify-end mt-1')}>
                    <ChangeIcon className="h-3 w-3 mr-1" />
                    {Math.abs(stock.changePercent).toFixed(2)}%
                </div>
            </div>
        </Card>
    );
};
