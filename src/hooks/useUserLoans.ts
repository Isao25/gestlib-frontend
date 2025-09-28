import { useState, useEffect } from 'react';
import { LoanService } from '@/services/loanService';
import type { Loan, LoanListResponse, LoanFilters } from '@/types/loan';

interface UseUserLoansReturn {
  loans: Loan[];
  loading: boolean;
  error: string | null;
  pagination: LoanListResponse['meta'] | null;
  filters: Omit<LoanFilters, 'userId'>;
  setFilters: (filters: Omit<LoanFilters, 'userId'>) => void;
  refetch: () => Promise<void>;
}

export const useUserLoans = (userId: string, initialFilters: Omit<LoanFilters, 'userId'> = {}): UseUserLoansReturn => {
  const [loans, setLoans] = useState<Loan[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState<LoanListResponse['meta'] | null>(null);
  const [filters, setFilters] = useState<Omit<LoanFilters, 'userId'>>({
    page: 1,
    limit: 10,
    ...initialFilters
  });

  const fetchUserLoans = async () => {
    if (!userId) return;
    
    try {
      setLoading(true);
      setError(null);
      
      const response = await LoanService.getLoansByUserId(userId, filters);
      setLoans(response.data);
      setPagination(response.meta);
    } catch (err) {
      console.error('Error fetching user loans:', err);
      setError(err instanceof Error ? err.message : 'Error al cargar tus préstamos');
      setLoans([]);
      setPagination(null);
    } finally {
      setLoading(false);
    }
  };

  const updateFilters = (newFilters: Omit<LoanFilters, 'userId'>) => {
    setFilters(prev => ({
      ...prev,
      ...newFilters,
      // Resetear a página 1 cuando cambian los filtros (excepto page)
      page: newFilters.page !== undefined ? newFilters.page : 1
    }));
  };

  useEffect(() => {
    fetchUserLoans();
  }, [userId, filters]);

  return {
    loans,
    loading,
    error,
    pagination,
    filters,
    setFilters: updateFilters,
    refetch: fetchUserLoans
  };
};