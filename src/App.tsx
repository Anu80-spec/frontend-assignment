import React, { useState, useEffect, useMemo } from 'react';

// Reusable InputField Component with new features like clearable and password toggle.
export interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    helperText?: string;
    errorMessage?: string;
    invalid?: boolean;
    variant?: 'filled' | 'outlined' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    clearable?: boolean;
    passwordToggle?: boolean;
}

const InputField: React.FC<InputFieldProps> = ({
    label,
    helperText,
    errorMessage,
    invalid,
    variant = 'outlined',
    size = 'md',
    clearable,
    passwordToggle,
    type = 'text',
    ...props
}) => {
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);
    const isInvalid = invalid || !!errorMessage;

    let baseClasses = 'transition-all duration-300 ease-in-out w-full rounded-lg focus:outline-none font-inter';
    let variantClasses = '';
    switch (variant) {
        case 'filled':
            variantClasses = 'bg-gray-100 dark:bg-slate-700 border-2 border-transparent focus:border-blue-500 dark:focus:border-sky-400';
            break;
        case 'outlined':
            variantClasses = 'bg-transparent border-2 border-gray-300 dark:border-slate-600 focus:border-blue-500 dark:focus:border-sky-400';
            break;
        case 'ghost':
            variantClasses = 'bg-transparent border-b-2 border-gray-300 dark:border-slate-600 focus:border-blue-500 dark:focus:border-sky-400';
            break;
    }

    let sizeClasses = '';
    switch (size) {
        case 'sm':
            sizeClasses = 'py-1 px-3 text-sm';
            break;
        case 'md':
            sizeClasses = 'py-2 px-4 text-base';
            break;
        case 'lg':
            sizeClasses = 'py-3 px-5 text-lg';
            break;
    }

    const inputClasses = `${baseClasses} ${variantClasses} ${sizeClasses} ${
        isInvalid ? 'border-red-500 dark:border-red-400' : ''
    } ${props.disabled ? 'cursor-not-allowed opacity-60' : ''} ${passwordToggle || clearable ? 'pr-10' : ''}`;

    const handleClear = () => {
        if (props.onChange) {
            props.onChange({
                target: { value: '' }
            } as React.ChangeEvent<HTMLInputElement>);
        }
    };

    const inputType = passwordToggle && !isPasswordVisible ? 'password' : type;

    return (
        <div className="flex flex-col gap-1.5 font-inter">
            {label && (
                <label className="text-sm font-medium text-gray-700 dark:text-slate-300">{label}</label>
            )}
            <div className="relative">
                <input
                    className={inputClasses}
                    {...props}
                    type={inputType}
                    aria-invalid={isInvalid}
                    aria-label={label}
                />
                {clearable && props.value && props.value.toString().length > 0 && !props.disabled && (
                    <button
                        type="button"
                        onClick={handleClear}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-slate-500 hover:text-gray-600 dark:hover:text-slate-300 transition-colors duration-200"
                        aria-label="Clear input"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"/>
                        </svg>
                    </button>
                )}
                {passwordToggle && (
                    <button
                        type="button"
                        onClick={() => setIsPasswordVisible(!isPasswordVisible)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-slate-500 hover:text-gray-600 dark:hover:text-slate-300 transition-colors duration-200"
                        aria-label={isPasswordVisible ? "Hide password" : "Show password"}
                    >
                        {isPasswordVisible ? (
                             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M3.981 18.068V19.5a.75.75 0 00.75.75H5.75a.75.75 0 00.75-.75v-1.432M16.5 12a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM17.25 15.75L18 16.5m-3.75-2.25L13.5 12m-2.25 4.5V18a.75.75 0 00.75.75h1.5a.75.75 0 00.75-.75v-1.432M13.5 13.5h-3" />
                            </svg>
                        ) : (
                             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.5 1.5 0 000 2.356c2.56-3.84 6.784-5.184 9.948-5.184s7.388 1.344 9.948 5.184a1.5 1.5 0 000-2.356C19.782 8.482 15.558 7.138 12 7.138s-7.782 1.344-9.964 5.184zM12 12a3 3 0 100-6 3 3 0 000 6z" />
                            </svg>
                        )}
                    </button>
                )}
            </div>
            {helperText && !isInvalid && (
                <p className="text-sm text-gray-500 dark:text-slate-400">{helperText}</p>
            )}
            {errorMessage && isInvalid && (
                <p className="text-sm text-red-500 dark:text-red-400">{errorMessage}</p>
            )}
        </div>
    );
};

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
        setSortedData(data);
        setSelectedRows([]);
    }, [data]);

    useEffect(() => {
        if (onRowSelect) {
            onRowSelect(selectedRows);
        }
    }, [selectedRows, onRowSelect]);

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
            if (prevSelectedRows.some(r => r.id === row.id)) {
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
                                            onClick={(e) => e.stopPropagation()}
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

// Data for the DataTable demo
export interface UserData {
    id: number;
    name: string;
    role: string;
    city: string;
}

const demoData: UserData[] = [
    { id: 1, name: 'Anushree', role: 'Developer', city: 'Bangalore' },
    { id: 2, name: 'Anisha', role: 'Designer', city: 'Mumbai' },
    { id: 3, name: 'Siya', role: 'Project Manager', city: 'Delhi' },
    { id: 4, name: 'Drishti', role: 'QA Engineer', city: 'Pune' },
    { id: 5, name: 'Lakshmi', role: 'Data Analyst', city: 'Chennai' },
    { id: 6, name: 'Priya', role: 'UX Researcher', city: 'Hyderabad' },
];

const demoColumns: Column<UserData>[] = [
    { key: 'id', title: 'ID', dataIndex: 'id', sortable: true },
    { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
    { key: 'role', title: 'Role', dataIndex: 'role', sortable: true },
    { key: 'city', title: 'City', dataIndex: 'city', sortable: true },
];

// Main App component which acts as a demo page
export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [inputValue, setInputValue] = useState('');
  const [selectedUsers, setSelectedUsers] = useState<UserData[]>([]);

  useEffect(() => {
    document.documentElement.className = theme === 'dark' ? 'dark' : '';
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const handleRowSelect = (rows: UserData[]) => {
    setSelectedUsers(rows);
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-slate-900 text-gray-900 dark:text-slate-100 transition-colors duration-500 p-4 sm:p-8 font-inter">
      <header className="flex justify-end p-4">
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full bg-white dark:bg-slate-800 shadow-lg hover:shadow-xl transition-shadow duration-300"
          aria-label="Toggle light/dark theme"
        >
          {theme === 'light' ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-yellow-500" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM7.5 12a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM18.75 9a.75.75 0 01.75-.75h2.25a.75.75 0 010 1.5H19.5a.75.75 0 01-.75-.75zM18.75 15a.75.75 0 01.75-.75h2.25a.75.75 0 010 1.5H19.5a.75.75 0 01-.75-.75zM12 18a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V18a.75.75 0 01.75.75zM4.5 9a.75.75 0 01.75-.75H7.5a.75.75 0 010 1.5H5.25a.75.75 0 01-.75-.75zM4.5 15a.75.75 0 01.75-.75H7.5a.75.75 0 010 1.5H5.25a.75.75 0 01-.75-.75z"/>
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-indigo-500" viewBox="0 0 24 24" fill="currentColor">
              <path d="M21.73 15.22a8.514 8.514 0 01-10.99 4.962 8.514 8.514 0 01-4.962-10.99A9.742 9.742 0 0012 2.25C6.01 2.25 1.25 7.01 1.25 13s4.76 10.75 10.75 10.75c4.78 0 8.875-3.078 10.32-7.53z"/>
            </svg>
          )}
        </button>
      </header>

      <main className="max-w-7xl mx-auto space-y-12">
        <h1 className="text-3xl sm:text-5xl font-extrabold text-center mb-10 text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-sky-400 dark:from-sky-400 dark:to-indigo-500">
          Component Showcase
        </h1>

        <section className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6 sm:p-10 transform hover:scale-[1.01] transition-transform duration-300">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-gray-800 dark:text-gray-200">
            InputField Component
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <InputField
              label="Default Input"
              placeholder="Type something..."
              helperText="This is a default input field."
              value={inputValue}
              onChange={handleInputChange}
            />
            <InputField
              label="Filled Input"
              placeholder="Filled style"
              variant="filled"
              value={inputValue}
              onChange={handleInputChange}
            />
            <InputField
              label="Ghost Input"
              placeholder="Ghost style"
              variant="ghost"
              value={inputValue}
              onChange={handleInputChange}
            />
            <InputField
              label="Invalid State"
              placeholder="Invalid input"
              invalid
              errorMessage="This field is required."
            />
            <InputField
              label="Disabled Input"
              placeholder="Disabled"
              disabled
            />
            <InputField
              label="With Clear Button"
              placeholder="Type to see clear button"
              clearable
              value={inputValue}
              onChange={handleInputChange}
              helperText="The clear button is a new feature for this input."
            />
          </div>
        </section>

        <section className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6 sm:p-10 transform hover:scale-[1.01] transition-transform duration-300">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-gray-800 dark:text-gray-200">
            DataTable Component
          </h2>
          <DataTable
            data={demoData}
            columns={demoColumns}
            selectable
            onRowSelect={handleRowSelect}
          />
          <div className="mt-6 p-4 rounded-lg bg-gray-50 dark:bg-slate-700 shadow-inner">
            <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Selected Users:
            </h3>
            {selectedUsers.length > 0 ? (
              <ul className="space-y-1 text-gray-600 dark:text-gray-400">
                {selectedUsers.map((user) => (
                  <li key={user.id} className="flex items-center space-x-2">
                    <span className="h-2 w-2 bg-blue-500 rounded-full animate-pulse"></span>
                    <span>{user.name} ({user.role})</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500 dark:text-slate-400">
                No users selected. Click a row to select it.
              </p>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
