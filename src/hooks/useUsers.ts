import { useState, useEffect } from 'react';
import { UserService } from '@/services/userService';
import type { User, UserListResponse, UserFilters } from '@/types/user';

interface UseUsersReturn {
  users: User[];
  loading: boolean;
  error: string | null;
  meta: UserListResponse['meta'] | null;
  filters: UserFilters;
  setFilters: (filters: UserFilters) => void;
  refetch: () => Promise<void>;
}

export const useUsers = (initialFilters: UserFilters = {}): UseUsersReturn => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [meta, setMeta] = useState<UserListResponse['meta'] | null>(null);
  const [filters, setFilters] = useState<UserFilters>({
    page: 1,
    limit: 10,
    ...initialFilters
  });

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await UserService.getUsers(filters);
      setUsers(response.data);
      setMeta(response.meta);
    } catch (err) {
      console.error('Error fetching users:', err);
      setError(err instanceof Error ? err.message : 'Error al cargar usuarios');
      setUsers([]);
      setMeta(null);
    } finally {
      setLoading(false);
    }
  };

  const updateFilters = (newFilters: UserFilters) => {
    setFilters(prev => ({
      ...prev,
      ...newFilters,
      // Resetear a página 1 cuando cambian los filtros (excepto page)
      page: newFilters.page !== undefined ? newFilters.page : 1
    }));
  };

  useEffect(() => {
    fetchUsers();
  }, [filters]);

  return {
    users,
    loading,
    error,
    meta,
    filters,
    setFilters: updateFilters,
    refetch: fetchUsers
  };
};