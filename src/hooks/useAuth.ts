'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { User, UserInput, AuthResponse } from '@/types/auth';
import { getDefaultRoute } from '@/lib/utils';

/**
 * Custom hook for authentication management
 * Handles user state, login/logout operations, and route navigation
 */
export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  /**
   * Initialize authentication state from localStorage
   */
  useEffect(() => {
    const initAuth = () => {
      try {
        const token = localStorage.getItem('token');
        const userData = localStorage.getItem('user');

        if (token && userData) {
          const parsedUser = JSON.parse(userData) as User;
          setUser(parsedUser);
        }
      } catch (error) {
        console.error('Error initializing auth:', error);
        // Clear invalid data
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      } finally {
        setLoading(false);
      }
    };

    initAuth();
  }, []);

  /**
   * Login function that authenticates user and stores credentials
   * @param credentials - User login credentials
   */
  const login = async (credentials: UserInput): Promise<void> => {
    try {
      setLoading(true);

      // TODO: Replace with actual GraphQL mutation
      // This is a mock implementation - replace with your actual login mutation
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(credentials),
      });

      if (!response.ok) {
        throw new Error('Login failed');
      }

      const authResponse: AuthResponse = await response.json();

      // Store authentication data
      localStorage.setItem('token', authResponse.token);
      localStorage.setItem('user', JSON.stringify(authResponse.user));

      setUser(authResponse.user);

      // Navigate to default route based on user role
      const defaultRoute = getDefaultRoute(authResponse.user);
      router.push(defaultRoute);
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Logout function that clears authentication state and redirects to login
   */
  const logout = (): void => {
    try {
      // Clear authentication data
      localStorage.removeItem('token');
      localStorage.removeItem('user');

      setUser(null);

      // Navigate to login page
      router.push('/login');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  /**
   * Check if user is authenticated
   */
  const isAuthenticated = !!user;

  return {
    user,
    loading,
    login,
    logout,
    isAuthenticated,
  };
}
