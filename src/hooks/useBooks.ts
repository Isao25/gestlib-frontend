import { useState, useEffect } from 'react';
import { BookService } from '@/services/bookService';
import type { Book, BookListResponse, BookFilters } from '@/types/book';

interface UseBooksReturn {
  books: Book[];
  loading: boolean;
  error: string | null;
  pagination: BookListResponse['pagination'] | null;
  filters: BookFilters;
  setFilters: (filters: BookFilters) => void;
  refetch: () => Promise<void>;
}

export const useBooks = (initialFilters: BookFilters = {}): UseBooksReturn => {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState<BookListResponse['pagination'] | null>(null);
  const [filters, setFilters] = useState<BookFilters>({
    page: 1,
    limit: 10,
    ...initialFilters
  });

  const fetchBooks = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await BookService.getBooks(filters);
      setBooks(response.data);
      setPagination(response.pagination);
    } catch (err) {
      console.error('Error fetching books:', err);
      setError(err instanceof Error ? err.message : 'Error al cargar libros');
      setBooks([]);
      setPagination(null);
    } finally {
      setLoading(false);
    }
  };

  const updateFilters = (newFilters: BookFilters) => {
    setFilters(prev => ({
      ...prev,
      ...newFilters,
      // Resetear a página 1 cuando cambian los filtros (excepto page)
      page: newFilters.page !== undefined ? newFilters.page : 1
    }));
  };

  useEffect(() => {
    fetchBooks();
  }, [filters]);

  return {
    books,
    loading,
    error,
    pagination,
    filters,
    setFilters: updateFilters,
    refetch: fetchBooks
  };
};