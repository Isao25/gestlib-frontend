import { authHttpClient } from '@/core/http';
import type { Book, BookListResponse, BookFilters } from '@/types/book';

export class BookService {
  // Endpoint base para libros
  static readonly BOOKS_ENDPOINT = '/books';

  static async getBooks(filters: BookFilters = {}): Promise<BookListResponse> {
    const params = new URLSearchParams();
    
    if (filters.page) params.append('page', filters.page.toString());
    if (filters.limit) params.append('limit', filters.limit.toString());
    if (filters.search) params.append('search', filters.search);
    if (filters.available !== undefined) params.append('available', filters.available.toString());
    if (filters.author) params.append('author', filters.author);
    if (filters.category) params.append('category', filters.category);

    const response = await authHttpClient.get<BookListResponse>(
      `${this.BOOKS_ENDPOINT}?${params.toString()}`
    );
    return response.data;
  }

  static async getBookById(id: string): Promise<Book> {
    const response = await authHttpClient.get<Book>(`${this.BOOKS_ENDPOINT}/${id}`);
    return response.data;
  }

  static async createBook(bookData: Omit<Book, 'id' | 'createdAt' | 'updatedAt'>): Promise<Book> {
    const response = await authHttpClient.post<Book>(this.BOOKS_ENDPOINT, bookData);
    return response.data;
  }

  static async updateBook(id: string, bookData: Partial<Book>): Promise<Book> {
    const response = await authHttpClient.put<Book>(`${this.BOOKS_ENDPOINT}/${id}`, bookData);
    return response.data;
  }

  static async deleteBook(id: string): Promise<void> {
    await authHttpClient.delete(`${this.BOOKS_ENDPOINT}/${id}`);
  }
}