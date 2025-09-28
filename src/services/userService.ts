import { authHttpClient } from '@/core/http';
import type { User, UserListResponse, UserFilters } from '@/types/user';

export class UserService {
  // Endpoint base para usuarios
  static readonly USERS_ENDPOINT = '/users';

  static async getUsers(filters: UserFilters = {}): Promise<UserListResponse> {
    const params = new URLSearchParams();
    
    if (filters.page) params.append('page', filters.page.toString());
    if (filters.limit) params.append('limit', filters.limit.toString());
    if (filters.search) params.append('search', filters.search);
    if (filters.role) params.append('role', filters.role);
    if (filters.isActive !== undefined) params.append('isActive', filters.isActive.toString());

    const response = await authHttpClient.get<UserListResponse>(
      `${this.USERS_ENDPOINT}?${params.toString()}`
    );
    return response.data;
  }

  static async getUserById(id: string): Promise<User> {
    const response = await authHttpClient.get<User>(`${this.USERS_ENDPOINT}/${id}`);
    return response.data;
  }

  static async createUser(userData: Omit<User, 'id' | 'createdAt' | 'updatedAt'>): Promise<User> {
    const response = await authHttpClient.post<User>(this.USERS_ENDPOINT, userData);
    return response.data;
  }

  static async updateUser(id: string, userData: Partial<User>): Promise<User> {
    const response = await authHttpClient.put<User>(`${this.USERS_ENDPOINT}/${id}`, userData);
    return response.data;
  }

  static async deleteUser(id: string): Promise<void> {
    await authHttpClient.delete(`${this.USERS_ENDPOINT}/${id}`);
  }
}