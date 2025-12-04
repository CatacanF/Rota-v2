import React, { createContext, useContext, useState } from 'react';
import { cn } from '../../utils/formatters';
import { ChevronUp, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';

// ============ CONTEXT ============

interface DataTableContextType<T> {
    data: T[];
    sortKey: string | null;
    sortDirection: 'asc' | 'desc';
    setSorting: (key: string) => void;
    currentPage: number;
    pageSize: number;
    setPage: (page: number) => void;
}

const DataTableContext = createContext<DataTableContextType<any> | null>(null);

function useDataTableContext<T>() {
    const context = useContext(DataTableContext);
    if (!context) {
        throw new Error('DataTable components must be within DataTable');
    }
    return context as DataTableContextType<T>;
}

// ============ MAIN TABLE ============

interface DataTableProps<T> {
    data: T[];
    children: React.ReactNode;
    pageSize?: number;
    className?: string;
}

function DataTable<T>({ data, children, pageSize = 10, className }: DataTableProps<T>) {
    const [sortKey, setSortKey] = useState<string | null>(null);
    const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
    const [currentPage, setCurrentPage] = useState(1);

    const setSorting = (key: string) => {
        if (sortKey === key) {
            setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
        } else {
            setSortKey(key);
            setSortDirection('asc');
        }
    };

    // Sort data
    let sortedData = [...data];
    if (sortKey) {
        sortedData.sort((a: any, b: any) => {
            const aVal = a[sortKey];
            const bVal = b[sortKey];
            if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
            if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
            return 0;
        });
    }

    // Paginate
    const start = (currentPage - 1) * pageSize;
    const paginatedData = sortedData.slice(start, start + pageSize);

    return (
        <DataTableContext.Provider value={{
            data: paginatedData,
            sortKey,
            sortDirection,
            setSorting,
            currentPage,
            pageSize,
            setPage: setCurrentPage,
        }}>
            <div className={cn('overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700', className)}>
                <table className="w-full">
                    {children}
                </table>
            </div>
        </DataTableContext.Provider>
    );
}

// ============ HEADER ============

interface HeaderProps {
    children: React.ReactNode;
}

function Header({ children }: HeaderProps) {
    return (
        <thead className="bg-gray-50 dark:bg-slate-700">
            <tr>{children}</tr>
        </thead>
    );
}

// ============ HEADER CELL ============

interface HeaderCellProps {
    children: React.ReactNode;
    sortKey?: string;
    className?: string;
}

function HeaderCell({ children, sortKey, className }: HeaderCellProps) {
    const context = useDataTableContext();
    const isSorted = sortKey && context.sortKey === sortKey;

    return (
        <th
            className={cn(
                'px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider',
                sortKey && 'cursor-pointer hover:text-gray-900 dark:hover:text-white',
                className
            )}
            onClick={() => sortKey && context.setSorting(sortKey)}
        >
            <div className="flex items-center gap-1">
                {children}
                {sortKey && (
                    <span className="ml-1">
                        {isSorted && context.sortDirection === 'asc' && <ChevronUp className="w-4 h-4" />}
                        {isSorted && context.sortDirection === 'desc' && <ChevronDown className="w-4 h-4" />}
                    </span>
                )}
            </div>
        </th>
    );
}

// ============ BODY ============

interface BodyProps<T> {
    children: (item: T, index: number) => React.ReactNode;
}

function Body<T>({ children }: BodyProps<T>) {
    const { data } = useDataTableContext<T>();

    return (
        <tbody className="bg-white dark:bg-slate-800 divide-y divide-gray-100 dark:divide-gray-700">
            {data.map((item, index) => (
                <tr key={index} className="hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors">
                    {children(item, index)}
                </tr>
            ))}
        </tbody>
    );
}

// ============ CELL ============

interface CellProps {
    children: React.ReactNode;
    className?: string;
}

function Cell({ children, className }: CellProps) {
    return (
        <td className={cn('px-4 py-4 text-sm text-gray-700 dark:text-gray-300', className)}>
            {children}
        </td>
    );
}

// ============ PAGINATION ============

interface PaginationProps {
    totalItems: number;
}

function Pagination({ totalItems }: PaginationProps) {
    const { currentPage, pageSize, setPage } = useDataTableContext();
    const totalPages = Math.ceil(totalItems / pageSize);

    if (totalPages <= 1) return null;

    return (
        <div className="flex items-center justify-between px-4 py-3 bg-gray-50 dark:bg-slate-700 border-t border-gray-200 dark:border-gray-600">
            <div className="text-sm text-gray-600 dark:text-gray-400">
                Showing {((currentPage - 1) * pageSize) + 1} to {Math.min(currentPage * pageSize, totalItems)} of {totalItems}
            </div>
            <div className="flex gap-2">
                <button
                    onClick={() => setPage(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                    onClick={() => setPage(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <ChevronRight className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
}

// Attach compound components
DataTable.Header = Header;
DataTable.HeaderCell = HeaderCell;
DataTable.Body = Body;
DataTable.Cell = Cell;
DataTable.Pagination = Pagination;

export { DataTable };
