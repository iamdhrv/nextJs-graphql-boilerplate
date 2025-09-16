import { configManager } from '@/lib/config-manager';
import { usersConfig } from './modules/users.config';
import { postsConfig } from './modules/posts.config';

// Register all module configurations
configManager.registerModule('users', usersConfig);
configManager.registerModule('posts', postsConfig);

// Export configurations for direct use
export { usersConfig } from './modules/users.config';
export { postsConfig } from './modules/posts.config';

// Export the configured manager
export { configManager };

// Export all available modules list
export const availableModules = [
  {
    id: 'users',
    name: 'Users',
    description: 'Manage system users, roles, and permissions',
    icon: 'Users',
    path: '/users',
  },
  {
    id: 'posts',
    name: 'Posts',
    description: 'Create, edit, and manage blog posts and articles',
    icon: 'FileText',
    path: '/posts',
  },
];
