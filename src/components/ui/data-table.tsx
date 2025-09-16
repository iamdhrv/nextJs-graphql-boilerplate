'use client';

import { useState, useMemo } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import {
  ChevronUp,
  ChevronDown,
  Search,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  DataTableProps,
  DataTableColumn,
  SortConfig,
  FilterConfig,
} from '@/types/data-table';

/**
 * Reusable DataTable component with sorting, filtering, and pagination
 */
export function DataTable<T extends Record<string, unknown>>({
  data,
  columns,
  actions = [],
  searchable = true,
  sortable = true,
  selectable = false,
  loading = false,
  emptyMessage = 'No data available',
  className,
  pagination,
  onPageChange,
  onSort,
  onFilter,
  onSelectionChange,
  selectedRows = [],
}: DataTableProps<T>) {
  const [localSort, setLocalSort] = useState<SortConfig | null>(null);
  const [localFilters, setLocalFilters] = useState<FilterConfig>({});
  const [localSelectedRows, setLocalSelectedRows] = useState<T[]>(selectedRows);

  /**
   * Handle sorting
   */
  const handleSort = (key: string) => {
    if (!sortable) return;

    const newSort: SortConfig = {
      key,
      direction:
        localSort?.key === key && localSort.direction === 'asc'
          ? 'desc'
          : 'asc',
    };

    setLocalSort(newSort);
    onSort?.(newSort);
  };

  /**
   * Handle search/filter
   */
  const handleSearch = (search: string) => {
    const newFilters = { ...localFilters, search };
    setLocalFilters(newFilters);
    onFilter?.(newFilters);
  };

  /**
   * Handle row selection
   */
  const handleRowSelection = (row: T, checked: boolean) => {
    let newSelection: T[];

    if (checked) {
      newSelection = [...localSelectedRows, row];
    } else {
      newSelection = localSelectedRows.filter(
        selectedRow => selectedRow !== row
      );
    }

    setLocalSelectedRows(newSelection);
    onSelectionChange?.(newSelection);
  };

  /**
   * Handle select all
   */
  const handleSelectAll = (checked: boolean) => {
    const newSelection = checked ? [...data] : [];
    setLocalSelectedRows(newSelection);
    onSelectionChange?.(newSelection);
  };

  /**
   * Render cell content based on column type
   */
  const renderCellContent = (
    column: DataTableColumn<T>,
    value: unknown,
    row: T
  ): React.ReactNode => {
    if (column.render) {
      return column.render(value, row);
    }

    switch (column.type) {
      case 'badge':
        return <Badge variant="secondary">{String(value)}</Badge>;
      case 'boolean':
        return (
          <Badge variant={value ? 'default' : 'secondary'}>
            {value ? 'Yes' : 'No'}
          </Badge>
        );
      case 'date':
        return new Date(value as string | number | Date).toLocaleDateString();
      case 'actions':
        return (
          <div className="flex gap-2">
            {actions.map((action, index) => {
              if (action.hidden?.(row)) return null;

              const Icon = action.icon;
              return (
                <Button
                  key={index}
                  variant={action.variant || 'ghost'}
                  size="sm"
                  onClick={() => action.onClick(row)}
                  disabled={action.disabled?.(row)}
                >
                  {Icon && <Icon className="h-4 w-4" />}
                  {action.label}
                </Button>
              );
            })}
          </div>
        );
      default:
        return String(value) || '';
    }
  };

  /**
   * Check if row is selected
   */
  const isRowSelected = (row: T) => {
    return localSelectedRows.some(selectedRow => selectedRow === row);
  };

  /**
   * Check if all rows are selected
   */
  const isAllSelected = useMemo(() => {
    return data.length > 0 && localSelectedRows.length === data.length;
  }, [data.length, localSelectedRows.length]);

  /**
   * Check if some rows are selected (indeterminate state)
   */
  const isSomeSelected = useMemo(() => {
    return (
      localSelectedRows.length > 0 && localSelectedRows.length < data.length
    );
  }, [data.length, localSelectedRows.length]);

  return (
    <div className={cn('space-y-4', className)}>
      {/* Search */}
      {searchable && (
        <div className="flex items-center space-x-2">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search..."
              className="pl-8"
              onChange={e => handleSearch(e.target.value)}
            />
          </div>
        </div>
      )}

      {/* Table */}
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              {selectable && (
                <TableHead className="w-12">
                  <input
                    type="checkbox"
                    checked={isAllSelected}
                    ref={el => {
                      if (el) el.indeterminate = isSomeSelected;
                    }}
                    onChange={e => handleSelectAll(e.target.checked)}
                    className="rounded border-gray-300"
                  />
                </TableHead>
              )}
              {columns.map(column => (
                <TableHead
                  key={column.key as string}
                  className={cn(
                    column.width && `w-[${column.width}]`,
                    column.align === 'center' && 'text-center',
                    column.align === 'right' && 'text-right',
                    sortable &&
                      column.sortable !== false &&
                      'cursor-pointer hover:bg-muted/50'
                  )}
                  onClick={() =>
                    column.sortable !== false &&
                    handleSort(column.key as string)
                  }
                >
                  <div className="flex items-center gap-2">
                    {column.label}
                    {sortable && column.sortable !== false && (
                      <div className="flex flex-col">
                        <ChevronUp
                          className={cn(
                            'h-3 w-3',
                            localSort?.key === column.key &&
                              localSort.direction === 'asc'
                              ? 'text-foreground'
                              : 'text-muted-foreground'
                          )}
                        />
                        <ChevronDown
                          className={cn(
                            'h-3 w-3 -mt-1',
                            localSort?.key === column.key &&
                              localSort.direction === 'desc'
                              ? 'text-foreground'
                              : 'text-muted-foreground'
                          )}
                        />
                      </div>
                    )}
                  </div>
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell
                  colSpan={columns.length + (selectable ? 1 : 0)}
                  className="text-center py-8"
                >
                  <LoadingSpinner className="mx-auto" />
                </TableCell>
              </TableRow>
            ) : data.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={columns.length + (selectable ? 1 : 0)}
                  className="text-center py-8 text-muted-foreground"
                >
                  {emptyMessage}
                </TableCell>
              </TableRow>
            ) : (
              data.map((row, index) => (
                <TableRow
                  key={index}
                  className={isRowSelected(row) ? 'bg-muted/50' : ''}
                >
                  {selectable && (
                    <TableCell>
                      <input
                        type="checkbox"
                        checked={isRowSelected(row)}
                        onChange={e =>
                          handleRowSelection(row, e.target.checked)
                        }
                        className="rounded border-gray-300"
                      />
                    </TableCell>
                  )}
                  {columns.map(column => (
                    <TableCell
                      key={column.key as string}
                      className={cn(
                        column.align === 'center' && 'text-center',
                        column.align === 'right' && 'text-right'
                      )}
                    >
                      {renderCellContent(column, row[column.key], row)}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      {pagination && (
        <div className="flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            Showing {(pagination.page - 1) * pagination.limit + 1} to{' '}
            {Math.min(pagination.page * pagination.limit, pagination.total)} of{' '}
            {pagination.total} results
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange?.(1)}
              disabled={pagination.page === 1}
            >
              <ChevronsLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange?.(pagination.page - 1)}
              disabled={pagination.page === 1}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <span className="text-sm">
              Page {pagination.page} of{' '}
              {Math.ceil(pagination.total / pagination.limit)}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange?.(pagination.page + 1)}
              disabled={
                pagination.page >=
                Math.ceil(pagination.total / pagination.limit)
              }
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                onPageChange?.(Math.ceil(pagination.total / pagination.limit))
              }
              disabled={
                pagination.page >=
                Math.ceil(pagination.total / pagination.limit)
              }
            >
              <ChevronsRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
