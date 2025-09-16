import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { User } from '@/types/auth';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format error messages from GraphQL or network errors
 * @param error - Error object from GraphQL or network request
 * @returns Formatted error message string
 */
export function formatError(error: unknown): string {
  if (error && typeof error === 'object' && 'graphQLErrors' in error) {
    const graphQLError = error as { graphQLErrors: Array<{ message: string }> };
    if (graphQLError.graphQLErrors?.length > 0) {
      return graphQLError.graphQLErrors[0].message;
    }
  }

  if (error && typeof error === 'object' && 'networkError' in error) {
    const networkError = error as { networkError: { message?: string } };
    return networkError.networkError?.message || 'Network error occurred';
  }

  if (error && typeof error === 'object' && 'message' in error) {
    const errorWithMessage = error as { message: string };
    return errorWithMessage.message;
  }

  return 'An unexpected error occurred';
}

/**
 * Get default route based on user role
 * @param user - User object with role information
 * @returns Default route path for the user
 */
export function getDefaultRoute(user: User): string {
  switch (user.role) {
    case 'admin':
    case 'super-admin':
      return '/users';
    case 'user':
    default:
      return '/dashboard';
  }
}
