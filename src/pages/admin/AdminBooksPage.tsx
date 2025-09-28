import React from 'react';
import { Book, Search, Filter } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { DataTable, DataTablePagination } from '@/components/ui/data-table';
import type { Column } from '@/components/ui/data-table';
import { useBooks } from '@/hooks/useBooks';
import type { Book as BookType } from '@/types/book';

export const AdminBooksPage = () => {
  const { books, loading, error, pagination, filters, setFilters } = useBooks();
  const [search, setSearch] = React.useState('');

  // Definir las columnas de la tabla
  const columns: Column<BookType>[] = [
    {
      key: 'title',
      header: 'Título',
      sortable: true,
      render: (title, book) => (
        <div>
          <div className="font-medium">{title}</div>
          <div className="text-sm text-muted-foreground">{book.isbn}</div>
        </div>
      )
    },
    {
      key: 'author',
      header: 'Autor',
      sortable: true,
      className: 'text-sm'
    },
    {
      key: 'genre',
      header: 'Género',
      sortable: true,
      render: (genre) => (
        <Badge variant="outline" className="text-xs">
          {genre}
        </Badge>
      )
    },
    {
      key: 'availableCopies',
      header: 'Disponibles',
      sortable: true,
      render: (availableCopies, book) => (
        <div className="text-center">
          <div className="font-medium">{availableCopies}</div>
          <div className="text-xs text-muted-foreground">de {book.totalCopies}</div>
        </div>
      )
    },
    {
      key: 'status',
      header: 'Estado',
      sortable: true,
      render: (_, book) => (
        <Badge variant={book.availableCopies > 0 ? 'default' : 'destructive'}>
          {book.availableCopies > 0 ? 'Disponible' : 'No disponible'}
        </Badge>
      )
    },
    {
      key: 'publishedDate',
      header: 'Publicación',
      sortable: true,
      render: (publishedDate) => (
        <span className="text-sm text-muted-foreground">
          {new Date(publishedDate).toLocaleDateString('es-ES', {
            year: 'numeric',
            month: 'short'
          })}
        </span>
      )
    }
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setFilters({ ...filters, search, page: 1 });
  };

  const handlePageChange = (page: number) => {
    setFilters({ ...filters, page });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <Book className="h-8 w-8 text-primary" />
          Gestión de Libros
        </h1>
        <p className="text-muted-foreground mt-2">
          Administrar el catálogo de libros del sistema
        </p>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Filtros y Búsqueda
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSearch} className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar por título, autor o ISBN..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
            <Button type="submit">Buscar</Button>
          </form>
        </CardContent>
      </Card>

      {/* Books Table */}
      <Card>
        <CardHeader>
          <CardTitle>Catálogo de Libros</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {error ? (
            <div className="p-4">
              <div className="text-center text-red-600 bg-red-50 p-4 rounded-lg">
                <p className="font-medium">Error al cargar libros</p>
                <p className="text-sm">{error}</p>
              </div>
            </div>
          ) : (
            <>
              <DataTable
                data={books}
                columns={columns}
                loading={loading}
                emptyMessage="No se encontraron libros"
                onRowClick={(book) => console.log('Book clicked:', book)}
              />
              
              {pagination && pagination.totalPages > 1 && (
                <div className="border-t p-4">
                  <DataTablePagination
                    currentPage={pagination.page}
                    totalPages={pagination.totalPages}
                    hasNextPage={pagination.hasNext}
                    hasPreviousPage={pagination.hasPrev}
                    onPageChange={handlePageChange}
                  />
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
};