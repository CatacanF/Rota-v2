import React, { useState } from 'react';
import { useWatchlistStocks } from '../hooks/useStocks';
import { DataTable } from '../components/ui/DataTable';
import { StockDetail } from '../components/dashboard/StockDetail';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input'; // Assuming we might have this, or I'll use standard input
import { Search, RefreshCw, AlertCircle } from 'lucide-react';
import { formatCurrency, formatPercent } from '../utils/formatters';
import { TurkishStock } from '../types/financial.types';

export const Stocks: React.FC = () => {
    const { data: stocks, isLoading, isError, refetch } = useWatchlistStocks();
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedStock, setSelectedStock] = useState<TurkishStock | null>(null);

    // Filter stocks based on search
    const filteredStocks = stocks?.filter(stock =>
        stock.ticker.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (stock.companyName && stock.companyName.toLowerCase().includes(searchQuery.toLowerCase()))
    ) || [];

    if (isError) {
        return (
            <div className="flex flex-col items-center justify-center h-64 text-center">
                <AlertCircle className="w-12 h-12 text-red-500 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Failed to load stocks</h3>
                <p className="text-gray-500 mb-4">There was an error connecting to the financial API.</p>
                <Button onClick={() => refetch()}>Try Again</Button>
            </div>
        );
    }

    return (
        <div className="space-y-6 relative">
            {/* Page Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Stocks Screener</h1>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                        Monitor real-time prices and dividend information for BIST companies.
                    </p>
                </div>
                <div className="flex items-center gap-2 w-full sm:w-auto">
                    <div className="relative flex-grow sm:flex-grow-0">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search ticker..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full sm:w-64 pl-9 pr-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                        />
                    </div>
                    <Button
                        variant="outline"
                        size="icon"
                        onClick={() => refetch()}
                        isLoading={isLoading}
                        title="Refresh Data"
                    >
                        <RefreshCw className="w-4 h-4" />
                    </Button>
                </div>
            </div>

            {/* Data Table */}
            <DataTable data={filteredStocks} pageSize={8}>
                <DataTable.Header>
                    <DataTable.HeaderCell sortKey="ticker">Ticker</DataTable.HeaderCell>
                    <DataTable.HeaderCell sortKey="price">Price</DataTable.HeaderCell>
                    <DataTable.HeaderCell sortKey="changePercent">Change</DataTable.HeaderCell>
                    <DataTable.HeaderCell sortKey="volume">Volume</DataTable.HeaderCell>
                    <DataTable.HeaderCell>Actions</DataTable.HeaderCell>
                </DataTable.Header>
                <DataTable.Body>
                    {(stock) => (
                        <>
                            <DataTable.Cell>
                                <div>
                                    <div className="font-bold text-gray-900 dark:text-gray-100">{stock.ticker}</div>
                                    <div className="text-xs text-gray-500 truncate max-w-[150px]">{stock.companyName}</div>
                                </div>
                            </DataTable.Cell>
                            <DataTable.Cell>
                                <span className="font-mono font-medium">{formatCurrency(stock.price)}</span>
                            </DataTable.Cell>
                            <DataTable.Cell>
                                <span className={stock.changePercent >= 0 ? 'text-green-600 dark:text-green-400 font-medium' : 'text-red-600 dark:text-red-400 font-medium'}>
                                    {formatPercent(stock.changePercent)}
                                </span>
                            </DataTable.Cell>
                            <DataTable.Cell>
                                <span className="text-gray-600 dark:text-gray-400">
                                    {(stock.volume / 1000000).toFixed(1)}M
                                </span>
                            </DataTable.Cell>
                            <DataTable.Cell>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => setSelectedStock(stock as TurkishStock)}
                                >
                                    View Details
                                </Button>
                            </DataTable.Cell>
                        </>
                    )}
                </DataTable.Body>
                <DataTable.Pagination totalItems={filteredStocks.length} />
            </DataTable>

            {/* Detail Overlay/Modal */}
            {selectedStock && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fadeIn">
                    <div className="w-full max-w-2xl animate-slideIn">
                        <StockDetail
                            stock={selectedStock}
                            onClose={() => setSelectedStock(null)}
                        >
                            <StockDetail.Header />
                            <StockDetail.Metrics />
                            <StockDetail.Dividend />
                        </StockDetail>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Stocks;
