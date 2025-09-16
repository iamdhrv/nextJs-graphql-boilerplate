import { DataTableColumn, DataTableAction } from './data-table';

/**
 * Form field types for configuration
 */
export type FormFieldType =
  | 'text'
  | 'email'
  | 'password'
  | 'number'
  | 'textarea'
  | 'select'
  | 'checkbox'
  | 'date'
  | 'file';

/**
 * Form field configuration
 */
export interface FormFieldConfig {
  key: string;
  label: string;
  type: FormFieldType;
  required?: boolean;
  placeholder?: string;
  options?: { label: string; value: string | number }[];
  validation?: {
    min?: number;
    max?: number;
    pattern?: string;
    message?: string;
  };
  disabled?: boolean;
  hidden?: boolean;
  defaultValue?: unknown;
  description?: string;
}

/**
 * Page configuration for modules
 */
export interface PageConfig {
  title: string;
  description?: string;
  breadcrumbs?: { label: string; href?: string }[];
  actions?: {
    create?: boolean;
    export?: boolean;
    import?: boolean;
    refresh?: boolean;
  };
}

/**
 * Toolbar configuration
 */
export interface ToolbarConfig {
  search?: boolean;
  filters?: boolean;
  export?: boolean;
  bulkActions?: {
    label: string;
    action: string;
    variant?: 'default' | 'destructive' | 'outline' | 'secondary';
  }[];
}

/**
 * Module configuration interface
 */
export interface ModuleConfig<T = Record<string, unknown>> {
  // Basic module info
  name: string;
  title: string;
  description?: string;

  // API configuration
  endpoints: {
    list: string;
    create: string;
    update: string;
    delete: string;
    single?: string;
  };

  // Data table configuration
  columns: DataTableColumn<T>[];
  actions?: DataTableAction<T>[];

  // Form configuration
  formFields: FormFieldConfig[];

  // Page configuration
  pageConfig: PageConfig;

  // Toolbar configuration
  toolbarConfig?: ToolbarConfig;

  // Permissions
  permissions?: {
    create?: boolean;
    read?: boolean;
    update?: boolean;
    delete?: boolean;
    export?: boolean;
  };

  // Validation schema (Zod schema as string or object)
  validationSchema?: unknown;

  // Default values for forms
  defaultValues?: Partial<T>;

  // Custom hooks or functions
  hooks?: {
    beforeCreate?: (data: T) => T;
    afterCreate?: (data: T) => void;
    beforeUpdate?: (data: T) => T;
    afterUpdate?: (data: T) => void;
    beforeDelete?: (id: string) => boolean;
    afterDelete?: (id: string) => void;
  };
}

/**
 * Data response interface for API calls
 */
export interface DataResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  hasMore?: boolean;
}

/**
 * API response interface
 */
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: string[];
}
