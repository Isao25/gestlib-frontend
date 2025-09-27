import type { AuthResponse, LoginCredentials, User } from './types';

export interface AuthRepository {
  login(credentials: LoginCredentials): Promise<AuthResponse>;
  logout(): Promise<void>;
  getCurrentUser(): Promise<User | null>;
  refreshToken(): Promise<string>;
}

export interface TokenRepository {
  getToken(): string | null;
  setToken(token: string): void;
  removeToken(): void;
}

export interface UserRepository {
  getUser(): User | null;
  setUser(user: User): void;
  removeUser(): void;
}