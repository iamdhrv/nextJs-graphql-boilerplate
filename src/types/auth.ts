/**
 * User input interface for authentication
 */
export interface UserInput {
  email: string;
  password: string;
}

/**
 * User interface representing authenticated user data
 */
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'super-admin' | 'user';
  createdAt: string;
  updatedAt: string;
}

/**
 * Authentication response interface
 */
export interface AuthResponse {
  token: string;
  user: User;
}

/**
 * Authentication context interface
 */
export interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (credentials: UserInput) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

/**
 * JWT payload interface
 */
export interface JWTPayload {
  sub: string;
  email: string;
  role: string;
  iat: number;
  exp: number;
}
