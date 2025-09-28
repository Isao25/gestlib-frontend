import type { User } from './user';
import type { Book } from './book';

export interface Loan {
  id: string;
  createdAt: string;
  updatedAt: string;
  loanDate: string;
  dueDate: string;
  returnDate: string | null;
  status: 'active' | 'returned' | 'overdue';
  notes: string | null;
  userId: string;
  bookId: string;
  user: User;
  book: Book;
}

export interface LoanListResponse {
  data: Loan[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
}

export interface LoanFilters {
  page?: number;
  limit?: number;
  search?: string;
  status?: 'active' | 'returned' | 'overdue';
  userId?: string;
  bookId?: string;
}