export interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string;
  genre: string;
  description: string;
  publishedDate: string;
  totalCopies: number;
  availableCopies: number;
  status: 'available' | 'unavailable';
  createdAt: string;
  updatedAt: string;
}

export interface BookListResponse {
  data: Book[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
}

export interface BookFilters {
  page?: number;
  limit?: number;
  search?: string;
  available?: boolean;
  author?: string;
  category?: string;
}