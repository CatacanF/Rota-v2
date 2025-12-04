import React, { createContext, useContext } from 'react';
import { Card, CardHeader, CardContent, CardTitle } from '../ui/Card';
import { TurkishStock, KeyMetrics } from '../../types/financial.types';
import { formatCurrency, formatPercent, cn } from '../../utils/formatters';
import {
    TrendingUp,
    TrendingDown,
    Building2,
    DollarSign,
    BarChart3,
    X
} from 'lucide-react';

// Context for compound components
interface StockDetailContextType {
    stock: TurkishStock;
    onClose?: () => void;
}

const StockDetailContext = createContext<StockDetailContextType | null>(null);

function useStockDetailContext() {
    const context = useContext(StockDetailContext);
    if (!context) {
        throw new Error('StockDetail compound components must be used within StockDetail');
    }
    return context;
}

// ============ COMPOUND COMPONENTS ============

// Main Container
interface StockDetailProps {
    stock: TurkishStock;
    children: React.ReactNode;
    onClose?: () => void;
    className?: string;
}

function StockDetail({ stock, children, onClose, className }: StockDetailProps) {
    return (
        <StockDetailContext.Provider value={{ stock, onClose }}>
            <div className={cn(
                'bg-white dark:bg-slate-800 rounded-xl shadow-elevated border border-gray-100 dark:border-gray-700',
                className
            )}>
                {children}
            </div>
        </StockDetailContext.Provider>
    );
}

// Header Component
function Header() {
    const { stock, onClose } = useStockDetailContext();
    const isPositive = stock.changePercent >= 0;

    return (
        <div className="p-6 border-b border-gray-100 dark:border-gray-700">
            <div className="flex items-start justify-between">
                <div>
                    <div className="flex items-center gap-3">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                            {stock.ticker}
                        </h2>
                        {stock.quality && (
                            <span className="text-yellow-500">{stock.quality}</span>
                        )}
                    </div>
                    <p className="text-gray-500 dark:text-gray-400 mt-1">{stock.name}</p>
                </div>
                {onClose && (
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                    >
                        <X className="w-5 h-5 text-gray-500" />
                    </button>
                )}
            </div>
            <div className="mt-4 flex items-end gap-4">
                <div className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                    {formatCurrency(stock.price)}
                </div>
                <div className={cn(
                    'flex items-center gap-1 text-lg font-semibold pb-1',
                    isPositive ? 'text-bullish' : 'text-bearish'
                )}>
                    {isPositive ? <TrendingUp className="w-5 h-5" /> : <TrendingDown className="w-5 h-5" />}
                    {formatPercent(stock.changePercent)}
                </div>
            </div>
        </div>
    );
}

// Metrics Component
function Metrics() {
    const { stock } = useStockDetailContext();

    const metrics = [
        { label: 'Open', value: formatCurrency(stock.open), icon: DollarSign },
        { label: 'High', value: formatCurrency(stock.high), icon: TrendingUp },
        { label: 'Low', value: formatCurrency(stock.low), icon: TrendingDown },
        { label: 'Volume', value: stock.volume?.toLocaleString() || 'N/A', icon: BarChart3 },
        { label: 'Dividend Yield', value: stock.dividendYield ? `${stock.dividendYield}%` : 'N/A', icon: DollarSign },
    ];

    return (
        <div className="p-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {metrics.map((metric) => (
                <div key={metric.label} className="text-center">
                    <div className="flex items-center justify-center mb-2">
                        <metric.icon className="w-4 h-4 text-gray-400" />
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">{metric.label}</p>
                    <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                        {metric.value}
                    </p>
                </div>
            ))}
        </div>
    );
}

// Dividend Component  
function Dividend() {
    const { stock } = useStockDetailContext();

    if (!stock.dividendYield) {
        return null;
    }

    return (
        <div className="p-6 border-t border-gray-100 dark:border-gray-700">
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
                Dividend Information
            </h3>
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Yield</p>
                    <p className="text-lg font-bold text-primary">{stock.dividendYield}%</p>
                </div>
                {stock.exDate && (
                    <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Ex-Dividend Date</p>
                        <p className="text-lg font-semibold">{stock.exDate}</p>
                    </div>
                )}
                {stock.paymentDate && (
                    <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Payment Date</p>
                        <p className="text-lg font-semibold">{stock.paymentDate}</p>
                    </div>
                )}
            </div>
        </div>
    );
}

// Attach compound components
StockDetail.Header = Header;
StockDetail.Metrics = Metrics;
StockDetail.Dividend = Dividend;

export { StockDetail };
