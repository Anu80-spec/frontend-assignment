import React, { useState, useMemo, useEffect } from 'react';

// Interfaces for component props and data structure
export interface Column<T> {
    key: string;
    title: string;
    dataIndex: keyof T;
    sortable?: boolean;
}

export interface DataTableProps<T> {
    data: T[];
    columns: Column<T>[];
    loading?: boolean;
    selectable?: boolean;
    onRowSelect?: (selectedRows: T[]) => void;
}

const DataTable = <T extends { id: React.Key }>({
    data,
    columns,
    loading = false,
    selectable = false,
    onRowSelect,
}: DataTableProps<T>) => {
    const [sortedData, setSortedData] = useState<T[]>(data);
    const [sortConfig, setSortConfig] = useState<{ key: keyof T; direction: 'ascending' | 'descending' } | null>(null);
    const [selectedRows, setSelectedRows] = useState<T[]>([]);

    useEffect(() => {
        // Reset sorted data and selected rows when the external data changes
        setSortedData(data);
        setSelectedRows([]);
    }, [data]);

    useEffect(() => {
        // Notify parent component of selected rows change
        if (onRowSelect) {
            onRowSelect(selectedRows);
        }
    }, [selectedRows, onRowSelect]);

    // Memoize the sorting logic to prevent unnecessary re-renders
    const sortedItems = useMemo(() => {
        let sortableItems = [...sortedData];
        if (sortConfig !== null) {
            sortableItems.sort((a, b) => {
                const aValue = a[sortConfig.key];
                const bValue = b[sortConfig.key];
                if (aValue < bValue) {
                    return sortConfig.direction === 'ascending' ? -1 : 1;
                }
                if (aValue > bValue) {
                    return sortConfig.direction === 'ascending' ? 1 : -1;
                }
                return 0;
            });
        }
        return sortableItems;
    }, [sortedData, sortConfig]);

    const requestSort = (key: keyof T) => {
        let direction: 'ascending' | 'descending' = 'ascending';
        if (sortConfig && sortConfig.key === key && sortConfig.direction === 'ascending') {
            direction = 'descending';
        }
        setSortConfig({ key, direction });
    };

    const handleRowSelection = (row: T) => {
        if (!selectable) return;

        setSelectedRows(prevSelectedRows => {
            if (prevSelectedRows.includes(row)) {
                return prevSelectedRows.filter(r => r.id !== row.id);
            } else {
                return [...prevSelectedRows, row];
            }
        });
    };

    const isRowSelected = (row: T) => selectedRows.some(selectedRow => selectedRow.id === row.id);

    return (
        <div className="overflow-x-auto rounded-xl shadow-lg border border-gray-200 dark:border-slate-700">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-slate-700 font-inter">
                <thead className="bg-gray-50 dark:bg-slate-800">
                    <tr>
                        {selectable && (
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-slate-400 uppercase tracking-wider">
                                <span className="sr-only">Select</span>
                            </th>
                        )}
                        {columns.map((column) => (
                            <th
                                key={column.key}
                                className={`px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-slate-400 uppercase tracking-wider ${column.sortable ? 'cursor-pointer hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors' : ''}`}
                                onClick={() => column.sortable && requestSort(column.dataIndex)}
                                aria-sort={
                                    sortConfig && sortConfig.key === column.dataIndex
                                        ? sortConfig.direction === 'ascending'
                                            ? 'ascending'
                                            : 'descending'
                                        : undefined
                                }
                            >
                                <span className="flex items-center">
                                    {column.title}
                                    {column.sortable && (
                                        <span className="ml-2 text-xs">
                                            {sortConfig && sortConfig.key === column.dataIndex ? (
                                                sortConfig.direction === 'ascending' ? '▲' : '▼'
                                            ) : (
                                                '◇'
                                            )}
                                        </span>
                                    )}
                                </span>
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="bg-white dark:bg-slate-900 divide-y divide-gray-200 dark:divide-slate-700">
                    {loading ? (
                        <tr>
                            <td colSpan={columns.length + (selectable ? 1 : 0)} className="py-10 text-center text-gray-500 dark:text-slate-400">
                                Loading...
                            </td>
                        </tr>
                    ) : sortedItems.length === 0 ? (
                        <tr>
                            <td colSpan={columns.length + (selectable ? 1 : 0)} className="py-10 text-center text-gray-500 dark:text-slate-400">
                                No data available.
                            </td>
                        </tr>
                    ) : (
                        sortedItems.map((row) => (
                            <tr
                                key={row.id}
                                onClick={() => handleRowSelection(row)}
                                className={`
                                    cursor-pointer hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors
                                    ${isRowSelected(row) ? 'bg-blue-50 dark:bg-sky-900' : ''}
                                `}
                            >
                                {selectable && (
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <input
                                            type="checkbox"
                                            checked={isRowSelected(row)}
                                            onChange={() => handleRowSelection(row)}
                                            className="h-4 w-4 text-blue-600 bg-gray-100 rounded border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-slate-700 dark:border-slate-600"
                                        />
                                    </td>
                                )}
                                {columns.map((column) => (
                                    <td
                                        key={String(column.key)}
                                        className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-slate-100"
                                    >
                                        {String(row[column.dataIndex])}
                                    </td>
                                ))}
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default DataTable;