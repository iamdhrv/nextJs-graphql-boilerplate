import { ModuleConfig } from '@/types/config';
import { DataTableColumn } from '@/types/data-table';
import React from 'react';

// Post data type
export interface Post {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  status: 'draft' | 'published' | 'archived';
  category: string;
  tags: string[];
  authorId: string;
  authorName: string;
  publishedAt?: string;
  createdAt: string;
  updatedAt: string;
  viewCount: number;
  featured: boolean;
}

// Posts module configuration
export const postsConfig: ModuleConfig<Post> = {
  name: 'posts',
  title: 'Posts Management',
  description: 'Manage blog posts, articles, and content',

  // API endpoints
  endpoints: {
    list: '/api/posts',
    create: '/api/posts',
    update: '/api/posts',
    delete: '/api/posts',
    single: '/api/posts',
  },

  // DataTable columns configuration
  columns: [
    {
      key: 'title',
      label: 'Title',
      sortable: true,
      searchable: true,
      render: (value: unknown, row: Post) => {
        return React.createElement('div', { className: 'max-w-xs' }, [
          React.createElement(
            'div',
            {
              key: 'title',
              className: 'font-medium truncate',
            },
            String(value)
          ),
          React.createElement(
            'div',
            {
              key: 'excerpt',
              className: 'text-sm text-gray-500 truncate',
            },
            row.excerpt
          ),
        ]);
      },
    },
    {
      key: 'authorName',
      label: 'Author',
      sortable: true,
      searchable: true,
    },
    {
      key: 'category',
      label: 'Category',
      sortable: true,
      render: (value: unknown) => {
        return React.createElement(
          'span',
          {
            className:
              'px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs',
          },
          String(value)
        );
      },
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (value: unknown) => {
        const statusColors = {
          draft: 'bg-gray-100 text-gray-800',
          published: 'bg-green-100 text-green-800',
          archived: 'bg-red-100 text-red-800',
        };
        const colorClass =
          statusColors[value as keyof typeof statusColors] ||
          'bg-gray-100 text-gray-800';

        return React.createElement(
          'span',
          {
            className: `px-2 py-1 rounded-full text-xs capitalize ${colorClass}`,
          },
          String(value)
        );
      },
    },
    {
      key: 'viewCount',
      label: 'Views',
      sortable: true,
      align: 'right',
      render: (value: unknown) => {
        return (value as number).toLocaleString();
      },
    },
    {
      key: 'publishedAt',
      label: 'Published',
      sortable: true,
      render: (value: unknown) => {
        if (!value) return 'Not published';
        const date = new Date(value as string);
        return date.toLocaleDateString();
      },
    },
  ] as DataTableColumn<Post>[],

  // DataTable actions
  actions: [
    {
      label: 'Edit',
      variant: 'outline' as const,
      onClick: (row: Post) => {
        console.log('Edit post:', row);
      },
    },
    {
      label: 'Delete',
      variant: 'destructive' as const,
      onClick: (row: Post) => {
        console.log('Delete post:', row);
      },
    },
  ],

  // Form fields configuration
  formFields: [
    {
      key: 'title',
      label: 'Title',
      type: 'text',
      required: true,
      placeholder: 'Enter post title',
      validation: {
        min: 5,
        max: 200,
        message: 'Title must be between 5 and 200 characters',
      },
    },
    {
      key: 'excerpt',
      label: 'Excerpt',
      type: 'textarea',
      required: true,
      placeholder: 'Brief description of the post',
      description: 'This will be shown in post previews and search results',
      validation: {
        max: 300,
        message: 'Excerpt must not exceed 300 characters',
      },
    },
    {
      key: 'content',
      label: 'Content',
      type: 'textarea',
      required: true,
      placeholder: 'Write your post content here...',
      validation: {
        min: 50,
        message: 'Content must be at least 50 characters long',
      },
    },
    {
      key: 'category',
      label: 'Category',
      type: 'select',
      required: true,
      options: [
        { label: 'Technology', value: 'technology' },
        { label: 'Business', value: 'business' },
        { label: 'Lifestyle', value: 'lifestyle' },
        { label: 'Education', value: 'education' },
        { label: 'Health', value: 'health' },
      ],
    },
    {
      key: 'tags',
      label: 'Tags',
      type: 'text',
      placeholder: 'Enter tags separated by commas',
      description: 'Use commas to separate multiple tags',
    },
    {
      key: 'status',
      label: 'Status',
      type: 'select',
      required: true,
      options: [
        { label: 'Draft', value: 'draft' },
        { label: 'Published', value: 'published' },
        { label: 'Archived', value: 'archived' },
      ],
      defaultValue: 'draft',
    },
    {
      key: 'featured',
      label: 'Featured Post',
      type: 'checkbox',
      description: 'Mark this post as featured to highlight it on the homepage',
    },
    {
      key: 'publishedAt',
      label: 'Publish Date',
      type: 'date',
      description:
        'Leave empty to publish immediately when status is set to published',
    },
  ],

  // Page configuration
  pageConfig: {
    title: 'Posts Management',
    description: 'Create, edit, and manage your blog posts and articles',
    breadcrumbs: [
      { label: 'Dashboard', href: '/dashboard' },
      { label: 'Posts' },
    ],
    actions: {
      create: true,
      export: true,
      import: true,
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
        label: 'Publish Selected',
        action: 'publish',
        variant: 'default',
      },
      {
        label: 'Archive Selected',
        action: 'archive',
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
    status: 'draft',
    featured: false,
    viewCount: 0,
    tags: [],
  },

  // Lifecycle hooks
  hooks: {
    beforeCreate: data => {
      // Process tags, generate slug, etc.
      const processedData = {
        ...data,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        viewCount: 0,
      };

      // Convert tags string to array
      if (typeof data.tags === 'string') {
        processedData.tags = data.tags
          .split(',')
          .map((tag: string) => tag.trim())
          .filter(Boolean);
      }

      return processedData;
    },
    afterCreate: data => {
      console.log('Post created:', data);
      // Send notifications, update search index, etc.
    },
    beforeUpdate: data => {
      const processedData = {
        ...data,
        updatedAt: new Date().toISOString(),
      };

      // Convert tags string to array if needed
      if (typeof data.tags === 'string') {
        processedData.tags = data.tags
          .split(',')
          .map((tag: string) => tag.trim())
          .filter(Boolean);
      }

      // Set publishedAt if status is being changed to published
      if (data.status === 'published' && !data.publishedAt) {
        processedData.publishedAt = new Date().toISOString();
      }

      return processedData;
    },
    afterUpdate: data => {
      console.log('Post updated:', data);
      // Update search index, clear cache, send notifications, etc.
    },
    beforeDelete: _id => {
      // Check if post has comments, confirm deletion, etc.
      return confirm(
        'Are you sure you want to delete this post? This action cannot be undone.'
      );
    },
    afterDelete: id => {
      console.log('Post deleted:', id);
      // Clean up related data, update search index, etc.
    },
  },
};
