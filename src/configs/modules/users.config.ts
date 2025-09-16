import { ModuleConfig } from '@/types/config';
import { DataTableColumn } from '@/types/data-table';
import React from 'react';

// User data type
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user' | 'moderator';
  status: 'active' | 'inactive' | 'pending';
  createdAt: string;
  lastLogin?: string;
}

// Users module configuration
export const usersConfig: ModuleConfig<User> = {
  name: 'users',
  title: 'Users Management',
  description: 'Manage system users, roles, and permissions',

  // API endpoints
  endpoints: {
    list: '/api/users',
    create: '/api/users',
    update: '/api/users',
    delete: '/api/users',
    single: '/api/users',
  },

  // DataTable columns configuration
  columns: [
    {
      key: 'name',
      label: 'Name',
      sortable: true,
      searchable: true,
    },
    {
      key: 'email',
      label: 'Email',
      sortable: true,
      searchable: true,
    },
    {
      key: 'role',
      label: 'Role',
      sortable: true,
      render: (value: unknown) => {
        return React.createElement(
          'span',
          { className: 'capitalize' },
          String(value)
        );
      },
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (value: unknown) => {
        return React.createElement(
          'span',
          { className: 'capitalize' },
          String(value)
        );
      },
    },
    {
      key: 'createdAt',
      label: 'Created At',
      sortable: true,
      render: (value: unknown) => {
        const date = new Date(value as string);
        return date.toLocaleDateString();
      },
    },
  ] as DataTableColumn<User>[],

  // DataTable actions
  actions: [
    {
      label: 'Edit',
      variant: 'outline' as const,
      onClick: (row: User) => {
        console.log('Edit user:', row);
      },
    },
    {
      label: 'Delete',
      variant: 'destructive' as const,
      onClick: (row: User) => {
        console.log('Delete user:', row);
      },
    },
  ],

  // Form fields configuration
  formFields: [
    {
      key: 'name',
      label: 'Full Name',
      type: 'text',
      required: true,
      placeholder: 'Enter full name',
      validation: {
        min: 2,
        max: 50,
        message: 'Name must be between 2 and 50 characters',
      },
    },
    {
      key: 'email',
      label: 'Email Address',
      type: 'email',
      required: true,
      placeholder: 'Enter email address',
      description: 'This will be used for login and notifications',
    },
    {
      key: 'role',
      label: 'Role',
      type: 'select',
      required: true,
      options: [
        { label: 'User', value: 'user' },
        { label: 'Moderator', value: 'moderator' },
        { label: 'Admin', value: 'admin' },
      ],
      defaultValue: 'user',
    },
    {
      key: 'status',
      label: 'Status',
      type: 'select',
      required: true,
      options: [
        { label: 'Active', value: 'active' },
        { label: 'Inactive', value: 'inactive' },
        { label: 'Pending', value: 'pending' },
      ],
      defaultValue: 'pending',
    },
    {
      key: 'password',
      label: 'Password',
      type: 'password',
      required: true,
      placeholder: 'Enter password',
      validation: {
        min: 8,
        pattern:
          '^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]+$',
        message:
          'Password must contain at least 8 characters with uppercase, lowercase, number and special character',
      },
    },
  ],

  // Page configuration
  pageConfig: {
    title: 'Users Management',
    description: 'Manage system users, their roles, and access permissions',
    breadcrumbs: [
      { label: 'Dashboard', href: '/dashboard' },
      { label: 'Users' },
    ],
    actions: {
      create: true,
      export: true,
      import: false,
      refresh: true,
    },
  },

  // Toolbar configuration
  toolbarConfig: {
    search: true,
    filters: true,
    export: true,
    bulkActions: [
      {
        label: 'Activate Selected',
        action: 'activate',
        variant: 'default',
      },
      {
        label: 'Deactivate Selected',
        action: 'deactivate',
        variant: 'secondary',
      },
      {
        label: 'Delete Selected',
        action: 'delete',
        variant: 'destructive',
      },
    ],
  },

  // Permissions
  permissions: {
    create: true,
    read: true,
    update: true,
    delete: true,
    export: true,
  },

  // Default values for new records
  defaultValues: {
    role: 'user',
    status: 'pending',
  },

  // Lifecycle hooks
  hooks: {
    beforeCreate: data => {
      // Hash password, validate email uniqueness, etc.
      return {
        ...data,
        createdAt: new Date().toISOString(),
      };
    },
    afterCreate: data => {
      console.log('User created:', data);
      // Send welcome email, create user profile, etc.
    },
    beforeUpdate: data => {
      return {
        ...data,
        updatedAt: new Date().toISOString(),
      };
    },
    afterUpdate: data => {
      console.log('User updated:', data);
      // Log audit trail, send notifications, etc.
    },
    beforeDelete: _id => {
      // Check if user has dependencies, confirm deletion, etc.
      return confirm('Are you sure you want to delete this user?');
    },
    afterDelete: id => {
      console.log('User deleted:', id);
      // Clean up related data, send notifications, etc.
    },
  },
};
