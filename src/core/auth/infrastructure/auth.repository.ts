import type { AuthRepository } from '../domain/repositories';
import type { AuthResponse, LoginCredentials, User } from '../domain/types';
import { apiClient } from '../../shared/api.service';

export class ApiAuthRepository implements AuthRepository {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    try {
      const response = await apiClient.post<AuthResponse>('/auth/login', credentials);
      return response.data;
    } catch (error: any) {
      if (error.response?.data?.message) {
        throw new Error(error.response.data.message);
      }
      throw new Error('Error en el login. Por favor, intenta nuevamente.');
    }
  }

  async logout(): Promise<void> {
    try {
      await apiClient.post('/auth/logout');
    } catch (error) {
      // Si hay error en logout del servidor, igual limpiamos local
      console.warn('Error en logout del servidor:', error);
    }
  }

  async getCurrentUser(): Promise<User | null> {
    try {
      const response = await apiClient.get<{ user: User }>('/auth/me');
      return response.data.user;
    } catch (error) {
      console.error('Error obteniendo usuario actual:', error);
      return null;
    }
  }

  async refreshToken(): Promise<string> {
    try {
      const response = await apiClient.post<{ token: string }>('/auth/refresh');
      return response.data.token;
    } catch (error) {
      throw new Error('Error renovando token');
    }
  }
}