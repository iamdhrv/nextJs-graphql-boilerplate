/**
 * Column configuration for DataTable
 */
export interface DataTableColumn<T = Record<string, unknown>> {
  key: keyof T;
  label: string;
  sortable?: boolean;
  searchable?: boolean;
  width?: string;
  align?: 'left' | 'center' | 'right';
  render?: (value: unknown, row: T) => React.ReactNode;
  type?: 'text' | 'number' | 'date' | 'boolean' | 'badge' | 'actions';
}

/**
 * Action configuration for DataTable rows
 */
export interface DataTableAction<T = Record<string, unknown>> {
  label: string;
  icon?: React.ComponentType<{ className?: string }>;
  onClick: (row: T) => void;
  variant?:
    | 'default'
    | 'destructive'
    | 'outline'
    | 'secondary'
    | 'ghost'
    | 'link';
  disabled?: (row: T) => boolean;
  hidden?: (row: T) => boolean;
}

/**
 * Pagination configuration
 */
export interface PaginationConfig {
  page: number;
  limit: number;
  total: number;
  hasMore?: boolean;
}

/**
 * Sort configuration
 */
export interface SortConfig {
  key: string;
  direction: 'asc' | 'desc';
}

/**
 * Filter configuration
 */
export interface FilterConfig {
  search?: string;
  [key: string]: unknown;
}

/**
 * DataTable configuration interface
 */
export interface DataTableConfig<T = Record<string, unknown>> {
  columns: DataTableColumn<T>[];
  actions?: DataTableAction<T>[];
  searchable?: boolean;
  sortable?: boolean;
  pagination?: boolean;
  selectable?: boolean;
  loading?: boolean;
  emptyMessage?: string;
  className?: string;
}

/**
 * DataTable props interface
 */
export interface DataTableProps<T = Record<string, unknown>> {
  data: T[];
  columns: DataTableColumn<T>[];
  actions?: DataTableAction<T>[];
  searchable?: boolean;
  sortable?: boolean;
  selectable?: boolean;
  loading?: boolean;
  emptyMessage?: string;
  className?: string;
  pagination?: PaginationConfig;
  onPageChange?: (page: number) => void;
  onLimitChange?: (limit: number) => void;
  onSort?: (sort: SortConfig) => void;
  onFilter?: (filters: FilterConfig) => void;
  onSelectionChange?: (selectedRows: T[]) => void;
  selectedRows?: T[];
}
