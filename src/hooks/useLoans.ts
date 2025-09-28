import { useState, useEffect } from 'react';
import { LoanService } from '@/services/loanService';
import type { Loan, LoanListResponse, LoanFilters } from '@/types/loan';

interface UseLoansReturn {
  loans: Loan[];
  loading: boolean;
  error: string | null;
  pagination: LoanListResponse['pagination'] | null;
  filters: LoanFilters;
  setFilters: (filters: LoanFilters) => void;
  refetch: () => Promise<void>;
}

export const useLoans = (initialFilters: LoanFilters = {}): UseLoansReturn => {
  const [loans, setLoans] = useState<Loan[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState<LoanListResponse['pagination'] | null>(null);
  const [filters, setFilters] = useState<LoanFilters>({
    page: 1,
    limit: 5,
    ...initialFilters
  });

  const fetchLoans = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await LoanService.getLoans(filters);
      setLoans(response.data);
      setPagination(response.pagination);
    } catch (err) {
      console.error('Error fetching loans:', err);
      setError(err instanceof Error ? err.message : 'Error al cargar préstamos');
      setLoans([]);
      setPagination(null);
    } finally {
      setLoading(false);
    }
  };

  const updateFilters = (newFilters: LoanFilters) => {
    setFilters(prev => ({
      ...prev,
      ...newFilters,
      // Resetear a página 1 cuando cambian los filtros (excepto page)
      page: newFilters.page !== undefined ? newFilters.page : 1
    }));
  };

  useEffect(() => {
    fetchLoans();
  }, [filters]);

  return {
    loans,
    loading,
    error,
    pagination,
    filters,
    setFilters: updateFilters,
    refetch: fetchLoans
  };
};