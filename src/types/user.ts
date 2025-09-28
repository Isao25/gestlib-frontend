export interface User {
  id: string;
  createdAt: string;
  updatedAt: string;
  name: string;
  surname: string;
  email: string;
  phone: string;
  role: 'admin' | 'librarian' | 'user';
  isActive: boolean;
}

export interface UserListResponse {
  data: User[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
}

export interface UserFilters {
  page?: number;
  limit?: number;
  search?: string;
  role?: string;
  isActive?: boolean;
}