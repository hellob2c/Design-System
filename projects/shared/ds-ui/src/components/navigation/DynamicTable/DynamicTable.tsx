'use client';

import React, { useState, useMemo } from 'react';
import {
  ChevronUp,
  ChevronDown,
  ChevronsUpDown,
  Search,
  Filter,
  Eye,
  Pencil,
  Trash2,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Download,
  RefreshCw,
  SlidersHorizontal,
  X,
  Sun,
  Moon,
} from 'lucide-react';
import { cn } from '../../../utils/cn';
import styles from './DynamicTable.module.css';

export type SortDirection = 'asc' | 'desc' | null;

export interface TableColumn<T = any> {
  key: string;
  header: string;
  accessor?: (row: T) => any;
  sortable?: boolean;
  filterable?: boolean;
  filterType?: 'text' | 'select' | 'boolean';
  filterOptions?: { label: string; value: string | number }[];
  align?: 'left' | 'center' | 'right';
  width?: string | number;
  minWidth?: string | number;
  render?: (value: any, row: T, index: number) => React.ReactNode;
  className?: string;
  headerClassName?: string;
}

export interface TableAction<T = any> {
  key?: string;
  label?: string;
  icon?: React.ReactNode;
  variant?: 'view' | 'edit' | 'delete' | 'custom';
  color?: 'primary' | 'secondary' | 'danger' | 'warning' | 'info' | 'success' | 'ghost';
  tooltip?: string;
  hidden?: (row: T) => boolean;
  disabled?: (row: T) => boolean;
  onClick: (row: T, index: number) => void;
}

export interface DynamicTableProps<T = any> {
  /** Title displayed at the top of the table */
  title?: React.ReactNode;
  /** Subtitle or description under the title */
  description?: React.ReactNode;
  /** Action node rendered on the right side of the header (e.g. "Add User" button) */
  headerActions?: React.ReactNode;

  /** Data records */
  data: T[];
  /** Column definitions */
  columns: TableColumn<T>[];
  /** Unique key extractor for each row */
  rowKey?: (row: T, index: number) => string | number;

  /** Built-in and customizable action buttons (View, Edit, Delete) */
  actions?: TableAction<T>[];
  onView?: (row: T, index: number) => void;
  onEdit?: (row: T, index: number) => void;
  onDelete?: (row: T, index: number) => void;
  actionColumnTitle?: string;
  actionColumnWidth?: string | number;
  actionColumnAlign?: 'left' | 'center' | 'right';

  /** Global Search */
  searchable?: boolean;
  searchPlaceholder?: string;
  searchQuery?: string;
  onSearchChange?: (query: string) => void;

  /** Column Filters */
  showColumnFilters?: boolean;

  /** Sorting */
  sortable?: boolean;
  defaultSortKey?: string;
  defaultSortDirection?: SortDirection;
  onSortChange?: (key: string, direction: SortDirection) => void;

  /** Pagination */
  pagination?: boolean;
  pageSize?: number;
  pageSizeOptions?: number[];
  currentPage?: number;
  onPageChange?: (page: number) => void;
  onPageSizeChange?: (pageSize: number) => void;
  totalItems?: number; // for server-side pagination
  serverSide?: boolean; // when true, skip client-side sort/filter/pagination

  /** Selection / Checkboxes */
  selectable?: boolean;
  selectedRows?: T[];
  onSelectionChange?: (selected: T[]) => void;

  /** Export / Refresh */
  showExport?: boolean;
  onExport?: (data: T[]) => void;
  showRefresh?: boolean;
  onRefresh?: () => void;
  isRefreshing?: boolean;

  /** Visual states */
  loading?: boolean;
  emptyState?: React.ReactNode;
  striped?: boolean;
  bordered?: boolean;
  hoverable?: boolean;
  compact?: boolean;
  stickyHeader?: boolean;
  maxHeight?: string | number;

  /** Styling & Classes */
  className?: string;
  headerClassName?: string;
  tableClassName?: string;
  rowClassName?: (row: T, index: number) => string;

  /** Explicit Theme Override ('light' | 'dark' | 'auto') */
  theme?: 'light' | 'dark' | 'auto';
  showThemeToggle?: boolean;
  onThemeToggle?: (theme: 'light' | 'dark') => void;
}

export function DynamicTable<T extends Record<string, any>>({
  title,
  description,
  headerActions,
  data = [],
  columns = [],
  rowKey,
  actions,
  onView,
  onEdit,
  onDelete,
  actionColumnTitle = 'Actions',
  actionColumnWidth = '140px',
  actionColumnAlign = 'center',
  searchable = true,
  searchPlaceholder = 'Search records...',
  searchQuery: controlledSearch,
  onSearchChange,
  showColumnFilters = false,
  sortable = true,
  defaultSortKey,
  defaultSortDirection = 'asc',
  onSortChange,
  pagination = true,
  pageSize: initialPageSize = 10,
  pageSizeOptions = [5, 10, 25, 50, 100],
  currentPage: controlledPage,
  onPageChange,
  onPageSizeChange,
  totalItems: controlledTotal,
  serverSide = false,
  selectable = false,
  selectedRows: controlledSelected,
  onSelectionChange,
  showExport = false,
  onExport,
  showRefresh = false,
  onRefresh,
  isRefreshing = false,
  loading = false,
  emptyState,
  striped = true,
  bordered = true,
  hoverable = true,
  compact = false,
  stickyHeader = false,
  maxHeight,
  className,
  headerClassName,
  tableClassName,
  rowClassName,
  theme: controlledTheme,
  showThemeToggle = false,
  onThemeToggle,
}: DynamicTableProps<T>) {
  // --- Internal State ---
  const [internalTheme, setInternalTheme] = useState<'light' | 'dark'>('light');
  const activeTheme = controlledTheme && controlledTheme !== 'auto' ? controlledTheme : internalTheme;

  const toggleTheme = () => {
    const next = activeTheme === 'dark' ? 'light' : 'dark';
    if (!controlledTheme || controlledTheme === 'auto') {
      setInternalTheme(next);
    }
    onThemeToggle?.(next);
  };

  const [internalSearch, setInternalSearch] = useState('');
  const [internalSortKey, setInternalSortKey] = useState<string | null>(defaultSortKey || null);
  const [internalSortDir, setInternalSortDir] = useState<SortDirection>(
    defaultSortKey ? defaultSortDirection : null
  );
  const [internalPage, setInternalPage] = useState(1);
  const [internalPageSize, setInternalPageSize] = useState(initialPageSize);
  const [internalSelected, setInternalSelected] = useState<T[]>([]);
  const [columnFilters, setColumnFilters] = useState<Record<string, string>>({});
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);

  // Controlled vs Uncontrolled sync
  const search = controlledSearch !== undefined ? controlledSearch : internalSearch;
  const page = controlledPage !== undefined ? controlledPage : internalPage;
  const pageSize = internalPageSize;
  const selected = controlledSelected !== undefined ? controlledSelected : internalSelected;

  const handleSearchChange = (val: string) => {
    if (controlledSearch === undefined) setInternalSearch(val);
    onSearchChange?.(val);
    if (!serverSide) {
      if (controlledPage === undefined) setInternalPage(1);
      onPageChange?.(1);
    }
  };

  const handleSort = (key: string) => {
    if (!sortable) return;
    let nextDir: SortDirection = 'asc';
    if (internalSortKey === key) {
      if (internalSortDir === 'asc') nextDir = 'desc';
      else if (internalSortDir === 'desc') nextDir = null;
      else nextDir = 'asc';
    }
    setInternalSortKey(nextDir ? key : null);
    setInternalSortDir(nextDir);
    onSortChange?.(key, nextDir);
  };

  // --- Filtering & Searching (Client-side) ---
  const filteredData = useMemo(() => {
    if (serverSide) return data;

    let res = [...data];

    // Global search
    if (search.trim()) {
      const q = search.toLowerCase().trim();
      res = res.filter((row) => {
        return columns.some((col) => {
          const val = col.accessor ? col.accessor(row) : row[col.key];
          if (val === null || val === undefined) return false;
          return String(val).toLowerCase().includes(q);
        });
      });
    }

    // Column filters
    Object.entries(columnFilters).forEach(([colKey, filterVal]) => {
      if (!filterVal) return;
      res = res.filter((row) => {
        const col = columns.find((c) => c.key === colKey);
        const val = col?.accessor ? col.accessor(row) : row[colKey];
        if (val === null || val === undefined) return false;
        return String(val).toLowerCase().includes(filterVal.toLowerCase().trim());
      });
    });

    // Sorting
    if (internalSortKey && internalSortDir) {
      const col = columns.find((c) => c.key === internalSortKey);
      res.sort((a, b) => {
        const valA = col?.accessor ? col.accessor(a) : a[internalSortKey];
        const valB = col?.accessor ? col.accessor(b) : b[internalSortKey];

        if (valA === valB) return 0;
        if (valA === null || valA === undefined) return 1;
        if (valB === null || valB === undefined) return -1;

        if (typeof valA === 'number' && typeof valB === 'number') {
          return internalSortDir === 'asc' ? valA - valB : valB - valA;
        }

        const cmp = String(valA).localeCompare(String(valB), undefined, { numeric: true });
        return internalSortDir === 'asc' ? cmp : -cmp;
      });
    }

    return res;
  }, [data, columns, search, columnFilters, internalSortKey, internalSortDir, serverSide]);

  // --- Total & Pagination Computation ---
  const totalRecords = serverSide ? (controlledTotal ?? data.length) : filteredData.length;
  const totalPages = Math.max(1, Math.ceil(totalRecords / pageSize));

  const pagedData = useMemo(() => {
    if (serverSide || !pagination) return filteredData;
    const startIndex = (page - 1) * pageSize;
    return filteredData.slice(startIndex, startIndex + pageSize);
  }, [filteredData, page, pageSize, pagination, serverSide]);

  const changePage = (newPage: number) => {
    const clamped = Math.min(Math.max(1, newPage), totalPages);
    if (controlledPage === undefined) setInternalPage(clamped);
    onPageChange?.(clamped);
  };

  const changePageSize = (newSize: number) => {
    setInternalPageSize(newSize);
    onPageSizeChange?.(newSize);
    if (controlledPage === undefined) setInternalPage(1);
    onPageChange?.(1);
  };

  // --- Row Key Helper ---
  const getRowKey = (row: T, idx: number): string | number => {
    if (rowKey) return rowKey(row, idx);
    if (row.id !== undefined) return row.id;
    if (row._id !== undefined) return row._id;
    if (row.key !== undefined) return row.key;
    return idx;
  };

  // --- Selection Handlers ---
  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    let next: T[] = [];
    if (e.target.checked) {
      next = [...pagedData];
    }
    if (controlledSelected === undefined) setInternalSelected(next);
    onSelectionChange?.(next);
  };

  const handleSelectRow = (row: T, idx: number) => {
    const rKey = getRowKey(row, idx);
    const exists = selected.some((s, i) => getRowKey(s, i) === rKey);
    let next: T[];
    if (exists) {
      next = selected.filter((s, i) => getRowKey(s, i) !== rKey);
    } else {
      next = [...selected, row];
    }
    if (controlledSelected === undefined) setInternalSelected(next);
    onSelectionChange?.(next);
  };

  const isRowSelected = (row: T, idx: number) => {
    const rKey = getRowKey(row, idx);
    return selected.some((s, i) => getRowKey(s, i) === rKey);
  };

  const isAllSelected = pagedData.length > 0 && pagedData.every((r, i) => isRowSelected(r, i));
  const isPartiallySelected =
    pagedData.some((r, i) => isRowSelected(r, i)) && !isAllSelected;

  // --- Action Resolution ---
  const resolvedActions: TableAction<T>[] = useMemo(() => {
    const list: TableAction<T>[] = [];
    if (onView) {
      list.push({
        key: 'view',
        label: 'View',
        variant: 'view',
        color: 'info',
        icon: <Eye className="w-4 h-4" />,
        onClick: onView,
      });
    }
    if (onEdit) {
      list.push({
        key: 'edit',
        label: 'Edit',
        variant: 'edit',
        color: 'primary',
        icon: <Pencil className="w-4 h-4" />,
        onClick: onEdit,
      });
    }
    if (onDelete) {
      list.push({
        key: 'delete',
        label: 'Delete',
        variant: 'delete',
        color: 'danger',
        icon: <Trash2 className="w-4 h-4" />,
        onClick: onDelete,
      });
    }
    if (actions && actions.length > 0) {
      list.push(...actions);
    }
    return list;
  }, [actions, onView, onEdit, onDelete]);

  const hasActions = resolvedActions.length > 0;

  // --- CSV Export Helper ---
  const handleExportCSV = () => {
    if (onExport) {
      onExport(filteredData);
      return;
    }
    if (!filteredData.length) return;

    const headers = columns.map((c) => `"${c.header.replace(/"/g, '""')}"`);
    const rows = filteredData.map((row) =>
      columns
        .map((col) => {
          const val = col.accessor ? col.accessor(row) : row[col.key];
          const str = val === null || val === undefined ? '' : String(val);
          return `"${str.replace(/"/g, '""')}"`;
        })
        .join(',')
    );

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `table_export_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const isLight = activeTheme === 'light';

  return (
    <div
      className={cn(
        styles.root,
        isLight ? styles.light : styles.dark,
        className
      )}
    >
      {/* 1. Header Section: Title, Description, and Top Actions */}
      {(title || description || headerActions || searchable || showExport || showRefresh || showThemeToggle) && (
        <div
          className={cn(
            styles.headerContainer,
            'p-4 sm:p-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between',
            headerClassName
          )}
        >
          {/* Left: Title & Description */}
          <div>
            {title && (
              <h3 className={cn('text-lg sm:text-xl font-bold tracking-tight flex items-center gap-2', styles.titleText)}>
                {title}
              </h3>
            )}
            {description && (
              <p className={cn('text-xs sm:text-sm mt-1', styles.descText)}>
                {description}
              </p>
            )}
          </div>

          {/* Right: Search, Filter toggler, Refresh, Export, Theme Toggle, Custom Actions */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            {/* Search Input */}
            {searchable && (
              <div className="relative min-w-[200px] sm:min-w-[260px] flex-1 sm:flex-initial">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  placeholder={searchPlaceholder}
                  className={cn(
                    'w-full pl-9 pr-8 py-2 text-xs sm:text-sm rounded-xl border focus:outline-none transition-all',
                    styles.searchInput
                  )}
                />
                {search && (
                  <button
                    onClick={() => handleSearchChange('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5 rounded-full"
                    title="Clear search"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            )}

            {/* Filter Toggle Button */}
            {showColumnFilters && (
              <button
                type="button"
                onClick={() => setFilterDrawerOpen(!filterDrawerOpen)}
                className={cn(
                  'inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium rounded-xl border transition-colors',
                  styles.btnDefault,
                  filterDrawerOpen || Object.values(columnFilters).some(Boolean)
                    ? 'border-orange-500 text-orange-600 bg-orange-50'
                    : ''
                )}
              >
                <Filter className="w-4 h-4" />
                <span className="hidden sm:inline">Filters</span>
                {Object.values(columnFilters).filter(Boolean).length > 0 && (
                  <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-orange-500 text-white font-semibold">
                    {Object.values(columnFilters).filter(Boolean).length}
                  </span>
                )}
              </button>
            )}

            {/* Refresh Button */}
            {showRefresh && (
              <button
                type="button"
                onClick={onRefresh}
                disabled={isRefreshing || loading}
                title="Refresh Table"
                className={cn('p-2 rounded-xl border transition', styles.btnDefault)}
              >
                <RefreshCw className={cn('w-4 h-4', (isRefreshing || loading) && 'animate-spin')} />
              </button>
            )}

            {/* Export CSV Button */}
            {showExport && (
              <button
                type="button"
                onClick={handleExportCSV}
                title="Export to CSV"
                className={cn(
                  'inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium rounded-xl border transition',
                  styles.btnDefault
                )}
              >
                <Download className="w-4 h-4" />
                <span className="hidden sm:inline">Export</span>
              </button>
            )}

            {/* Theme Toggle Button */}
            {showThemeToggle && (
              <button
                type="button"
                onClick={toggleTheme}
                title={`Switch to ${isLight ? 'dark' : 'light'} mode`}
                className={cn(
                  'inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium rounded-xl border transition shadow-xs',
                  styles.btnDefault
                )}
              >
                {isLight ? (
                  <>
                    <Moon className="w-4 h-4 text-indigo-500" />
                    <span>Dark</span>
                  </>
                ) : (
                  <>
                    <Sun className="w-4 h-4 text-amber-500" />
                    <span>Light</span>
                  </>
                )}
              </button>
            )}

            {/* Custom Header Actions */}
            {headerActions && <div className="flex items-center gap-2">{headerActions}</div>}
          </div>
        </div>
      )}

      {/* 2. Collapsible Column Filters Bar */}
      {showColumnFilters && filterDrawerOpen && (
        <div className={cn(styles.filterPanel, 'p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3')}>
          {columns
            .filter((c) => c.filterable !== false)
            .map((col) => (
              <div key={col.key} className="flex flex-col gap-1">
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                  {col.header}
                </label>
                {col.filterType === 'select' && col.filterOptions ? (
                  <select
                    value={columnFilters[col.key] || ''}
                    onChange={(e) =>
                      setColumnFilters((prev) => ({ ...prev, [col.key]: e.target.value }))
                    }
                    className={cn('py-1.5 px-2.5 text-xs rounded-lg border focus:outline-none', styles.filterInput)}
                  >
                    <option value="">All</option>
                    {col.filterOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    type="text"
                    placeholder={`Filter by ${col.header}...`}
                    value={columnFilters[col.key] || ''}
                    onChange={(e) =>
                      setColumnFilters((prev) => ({ ...prev, [col.key]: e.target.value }))
                    }
                    className={cn('py-1.5 px-2.5 text-xs rounded-lg border focus:outline-none', styles.filterInput)}
                  />
                )}
              </div>
            ))}
          <div className="flex items-end justify-start gap-2 pt-2 sm:col-span-full">
            <button
              type="button"
              onClick={() => setColumnFilters({})}
              className="text-xs text-rose-500 hover:text-rose-600 font-medium underline"
            >
              Reset Filters
            </button>
          </div>
        </div>
      )}

      {/* 3. Table Element Container */}
      <div
        className="w-full overflow-x-auto relative"
        style={{ maxHeight: maxHeight || undefined, overflowY: maxHeight ? 'auto' : undefined }}
      >
        <table
          className={cn(
            'w-full text-left border-collapse text-xs sm:text-sm',
            tableClassName
          )}
        >
          {/* Table Head */}
          <thead
            className={cn(
              'font-semibold text-[11px] sm:text-xs uppercase tracking-wider select-none',
              stickyHeader && 'sticky top-0 z-10 backdrop-blur-sm'
            )}
          >
            <tr>
              {/* Checkbox column */}
              {selectable && (
                <th className="py-3.5 px-4 w-10 text-center">
                  <input
                    type="checkbox"
                    checked={isAllSelected}
                    ref={(el) => {
                      if (el) el.indeterminate = isPartiallySelected;
                    }}
                    onChange={handleSelectAll}
                    className="rounded border-slate-300 text-orange-500 focus:ring-orange-500 w-4 h-4 cursor-pointer"
                  />
                </th>
              )}

              {/* Data Columns */}
              {columns.map((col) => {
                const isSorted = internalSortKey === col.key;
                const canSort = sortable && col.sortable !== false;

                return (
                  <th
                    key={col.key}
                    style={{
                      width: col.width,
                      minWidth: col.minWidth,
                      textAlign: col.align || 'left',
                    }}
                    className={cn(
                      'py-3.5 px-4 font-semibold whitespace-nowrap transition-colors',
                      canSort && 'cursor-pointer',
                      col.headerClassName
                    )}
                    onClick={() => canSort && handleSort(col.key)}
                  >
                    <div
                      className={cn(
                        'flex items-center gap-1.5',
                        col.align === 'center' && 'justify-center',
                        col.align === 'right' && 'justify-end'
                      )}
                    >
                      <span>{col.header}</span>
                      {canSort && (
                        <span className="opacity-60">
                          {isSorted && internalSortDir === 'asc' ? (
                            <ChevronUp className="w-3.5 h-3.5 text-orange-500 stroke-[2.5]" />
                          ) : isSorted && internalSortDir === 'desc' ? (
                            <ChevronDown className="w-3.5 h-3.5 text-orange-500 stroke-[2.5]" />
                          ) : (
                            <ChevronsUpDown className="w-3 h-3 opacity-60" />
                          )}
                        </span>
                      )}
                    </div>
                  </th>
                );
              })}

              {/* Actions Column Header */}
              {hasActions && (
                <th
                  style={{ width: actionColumnWidth, textAlign: actionColumnAlign }}
                  className="py-3.5 px-4 font-semibold whitespace-nowrap"
                >
                  {actionColumnTitle}
                </th>
              )}
            </tr>
          </thead>

          {/* Table Body */}
          <tbody className="divide-y divide-slate-100">
            {/* Loading Overlay / Skeleton */}
            {loading ? (
              Array.from({ length: pageSize > 5 ? 5 : pageSize }).map((_, i) => (
                <tr key={`skeleton-${i}`} className="animate-pulse">
                  {selectable && (
                    <td className="py-4 px-4 text-center">
                      <div className="w-4 h-4 bg-slate-200 rounded mx-auto" />
                    </td>
                  )}
                  {columns.map((c) => (
                    <td key={c.key} className="py-4 px-4">
                      <div className="h-4 bg-slate-200 rounded w-3/4" />
                    </td>
                  ))}
                  {hasActions && (
                    <td className="py-4 px-4">
                      <div className="h-4 bg-slate-200 rounded w-16 mx-auto" />
                    </td>
                  )}
                </tr>
              ))
            ) : pagedData.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length + (selectable ? 1 : 0) + (hasActions ? 1 : 0)}
                  className="py-12 px-4 text-center text-slate-400"
                >
                  {emptyState || (
                    <div className="flex flex-col items-center justify-center gap-2">
                      <div className="p-3 bg-slate-100 rounded-full text-slate-400">
                        <SlidersHorizontal className="w-6 h-6" />
                      </div>
                      <p className="font-medium text-slate-600">
                        No records found
                      </p>
                      <p className="text-xs text-slate-400">
                        Try adjusting your filters or search keywords.
                      </p>
                    </div>
                  )}
                </td>
              </tr>
            ) : (
              pagedData.map((row, idx) => {
                const isSelected = isRowSelected(row, idx);
                const rKey = getRowKey(row, idx);

                return (
                  <tr
                    key={rKey}
                    className={cn(
                      'transition-colors',
                      striped && idx % 2 === 1 && styles.striped,
                      isSelected && 'bg-orange-50/60',
                      rowClassName?.(row, idx)
                    )}
                  >
                    {/* Checkbox column */}
                    {selectable && (
                      <td className="py-3 px-4 text-center">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => handleSelectRow(row, idx)}
                          className="rounded border-slate-300 text-orange-500 focus:ring-orange-500 w-4 h-4 cursor-pointer"
                        />
                      </td>
                    )}

                    {/* Data cells */}
                    {columns.map((col) => {
                      const val = col.accessor ? col.accessor(row) : row[col.key];

                      return (
                        <td
                          key={col.key}
                          style={{
                            textAlign: col.align || 'left',
                            width: col.width,
                            minWidth: col.minWidth,
                          }}
                          className={cn(
                            'py-3.5 px-4 align-middle',
                            compact && 'py-2 px-3',
                            col.className
                          )}
                        >
                          {col.render ? col.render(val, row, idx) : val !== null && val !== undefined ? String(val) : '-'}
                        </td>
                      );
                    })}

                    {/* Iconic Actions column */}
                    {hasActions && (
                      <td
                        style={{ textAlign: actionColumnAlign }}
                        className={cn('py-3 px-4 align-middle whitespace-nowrap', compact && 'py-2 px-3')}
                      >
                        <div
                          className={cn(
                            'inline-flex items-center gap-1.5',
                            actionColumnAlign === 'center' && 'justify-center',
                            actionColumnAlign === 'right' && 'justify-end'
                          )}
                        >
                          {resolvedActions.map((act, actIdx) => {
                            if (act.hidden?.(row)) return null;
                            const disabled = act.disabled?.(row);

                            return (
                              <button
                                key={act.key || actIdx}
                                type="button"
                                disabled={disabled}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  act.onClick(row, idx);
                                }}
                                title={act.tooltip || act.label}
                                className={cn(
                                  'p-1.5 sm:p-2 rounded-lg border transition-all duration-150 inline-flex items-center justify-center',
                                  act.variant === 'view' && 'text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 border-emerald-200/60',
                                  act.variant === 'edit' && 'text-amber-600 hover:text-amber-700 hover:bg-amber-50 border-amber-200/60',
                                  act.variant === 'delete' && 'text-rose-600 hover:text-rose-700 hover:bg-rose-50 border-rose-200/60',
                                  (!act.variant || act.variant === 'custom') && 'text-slate-600 hover:text-slate-900 border-slate-200',
                                  disabled && 'opacity-40 cursor-not-allowed'
                                )}
                              >
                                {act.icon}
                              </button>
                            );
                          })}
                        </div>
                      </td>
                    )}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* 4. Footer Pagination Bar */}
      {pagination && (
        <div className={cn(styles.paginationBar, 'p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm')}>
          {/* Left: Info & Records count */}
          <div className="flex items-center gap-2">
            <span>
              Showing{' '}
              <strong>
                {totalRecords === 0 ? 0 : (page - 1) * pageSize + 1}
              </strong>{' '}
              to{' '}
              <strong>
                {Math.min(page * pageSize, totalRecords)}
              </strong>{' '}
              of <strong>{totalRecords}</strong> entries
            </span>
            {selected.length > 0 && (
              <span className="ml-2 text-orange-600 font-medium">
                ({selected.length} selected)
              </span>
            )}
          </div>

          {/* Right: Page Size selector & Navigation Buttons */}
          <div className="flex items-center gap-3">
            {/* Page Size Dropdown */}
            {pageSizeOptions.length > 0 && (
              <div className="flex items-center gap-1.5">
                <span>Rows:</span>
                <select
                  value={pageSize}
                  onChange={(e) => changePageSize(Number(e.target.value))}
                  className={cn('rounded-lg px-2 py-1 font-medium focus:outline-none cursor-pointer', styles.pageSelect)}
                >
                  {pageSizeOptions.map((sz) => (
                    <option key={sz} value={sz}>
                      {sz}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Pagination Controls */}
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => changePage(1)}
                disabled={page <= 1}
                className={cn('p-1.5 rounded-lg border disabled:opacity-30 disabled:cursor-not-allowed transition', styles.btnDefault)}
                title="First Page"
              >
                <ChevronsLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => changePage(page - 1)}
                disabled={page <= 1}
                className={cn('p-1.5 rounded-lg border disabled:opacity-30 disabled:cursor-not-allowed transition', styles.btnDefault)}
                title="Previous Page"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <span className="px-3 py-1 font-semibold">
                {page} / {totalPages}
              </span>

              <button
                type="button"
                onClick={() => changePage(page + 1)}
                disabled={page >= totalPages}
                className={cn('p-1.5 rounded-lg border disabled:opacity-30 disabled:cursor-not-allowed transition', styles.btnDefault)}
                title="Next Page"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => changePage(totalPages)}
                disabled={page >= totalPages}
                className={cn('p-1.5 rounded-lg border disabled:opacity-30 disabled:cursor-not-allowed transition', styles.btnDefault)}
                title="Last Page"
              >
                <ChevronsRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
export default DynamicTable;
