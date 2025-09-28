import { authHttpClient } from '@/core/http';
import type { Loan, LoanListResponse, LoanFilters } from '@/types/loan';

export class LoanService {
  // Endpoint base para préstamos
  static readonly LOANS_ENDPOINT = '/loans';

  static async getLoans(filters: LoanFilters = {}): Promise<LoanListResponse> {
    const params = new URLSearchParams();
    
    if (filters.page) params.append('page', filters.page.toString());
    if (filters.limit) params.append('limit', filters.limit.toString());
    if (filters.search) params.append('search', filters.search);
    if (filters.status) params.append('status', filters.status);
    if (filters.userId) params.append('userId', filters.userId);
    if (filters.bookId) params.append('bookId', filters.bookId);

    const response = await authHttpClient.get<LoanListResponse>(
      `${this.LOANS_ENDPOINT}?${params.toString()}`
    );
    return response.data;
  }

  static async getLoanById(id: string): Promise<Loan> {
    const response = await authHttpClient.get<Loan>(`${this.LOANS_ENDPOINT}/${id}`);
    return response.data;
  }

  static async createLoan(loanData: { userId: string; bookId: string; dueDate: string; notes?: string }): Promise<Loan> {
    const response = await authHttpClient.post<Loan>(this.LOANS_ENDPOINT, loanData);
    return response.data;
  }

  static async updateLoan(id: string, loanData: Partial<Loan>): Promise<Loan> {
    const response = await authHttpClient.put<Loan>(`${this.LOANS_ENDPOINT}/${id}`, loanData);
    return response.data;
  }

  static async returnLoan(id: string, notes?: string): Promise<Loan> {
    const response = await authHttpClient.patch<Loan>(`${this.LOANS_ENDPOINT}/${id}/return`, { notes });
    return response.data;
  }

  static async deleteLoan(id: string): Promise<void> {
    await authHttpClient.delete(`${this.LOANS_ENDPOINT}/${id}`);
  }

  static async getLoansByUserId(userId: string, filters: Omit<LoanFilters, 'userId'> = {}): Promise<LoanListResponse> {
    const params = new URLSearchParams();
    
    if (filters.page) params.append('page', filters.page.toString());
    if (filters.limit) params.append('limit', filters.limit.toString());
    if (filters.search) params.append('search', filters.search);
    if (filters.status) params.append('status', filters.status);
    if (filters.bookId) params.append('bookId', filters.bookId);

    const response = await authHttpClient.get<LoanListResponse>(
      `${this.LOANS_ENDPOINT}/user/${userId}?${params.toString()}`
    );
    return response.data;
  }
}