import React from 'react';
import { BookOpen, Search, Filter, Calendar, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { DataTable, DataTablePagination } from '@/components/ui/data-table';
import type { Column } from '@/components/ui/data-table';
import { useLoans } from '@/hooks/useLoans';
import type { Loan } from '@/types/loan';

export const AdminLoansPage = () => {
  const { loans, loading, error, pagination, filters, setFilters } = useLoans();
  const [search, setSearch] = React.useState('');

  // Función para calcular si un préstamo está vencido
  const isOverdue = (loan: Loan): boolean => {
    if (loan.status === 'returned') return false;
    return new Date(loan.dueDate) < new Date();
  };

  // Función para obtener el estado visual del préstamo
  const getLoanStatus = (loan: Loan) => {
    if (loan.status === 'returned') {
      return { variant: 'default' as const, text: 'Devuelto', color: 'text-green-600' };
    }
    if (isOverdue(loan)) {
      return { variant: 'destructive' as const, text: 'Vencido', color: 'text-red-600' };
    }
    return { variant: 'secondary' as const, text: 'Activo', color: 'text-blue-600' };
  };

  // Función para calcular días restantes o días de retraso
  const getDaysInfo = (loan: Loan) => {
    if (loan.status === 'returned') {
      const returnDate = new Date(loan.returnDate!);
      const dueDate = new Date(loan.dueDate);
      const diffDays = Math.ceil((returnDate.getTime() - dueDate.getTime()) / (1000 * 60 * 60 * 24));
      
      if (diffDays > 0) {
        return { text: `${diffDays} días tarde`, color: 'text-red-600' };
      } else if (diffDays === 0) {
        return { text: 'A tiempo', color: 'text-green-600' };
      } else {
        return { text: `${Math.abs(diffDays)} días antes`, color: 'text-green-600' };
      }
    }

    const today = new Date();
    const dueDate = new Date(loan.dueDate);
    const diffDays = Math.ceil((dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

    if (diffDays < 0) {
      return { text: `${Math.abs(diffDays)} días de retraso`, color: 'text-red-600' };
    } else if (diffDays === 0) {
      return { text: 'Vence hoy', color: 'text-amber-600' };
    } else if (diffDays <= 3) {
      return { text: `${diffDays} días restantes`, color: 'text-amber-600' };
    } else {
      return { text: `${diffDays} días restantes`, color: 'text-green-600' };
    }
  };

  // Definir las columnas de la tabla
  const columns: Column<Loan>[] = [
    {
      key: 'user',
      header: 'Usuario',
      sortable: false,
      render: (_, loan) => (
        <div>
          <div className="font-medium">{loan.user.name} {loan.user.surname}</div>
          <div className="text-sm text-muted-foreground">{loan.user.email}</div>
        </div>
      )
    },
    {
      key: 'book',
      header: 'Libro',
      sortable: false,
      render: (_, loan) => (
        <div>
          <div className="font-medium">{loan.book.title}</div>
          <div className="text-sm text-muted-foreground">{loan.book.author}</div>
        </div>
      )
    },
    {
      key: 'loanDate',
      header: 'Fecha de Préstamo',
      sortable: true,
      render: (loanDate) => (
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm">
            {new Date(loanDate).toLocaleDateString('es-ES', {
              day: '2-digit',
              month: '2-digit',
              year: 'numeric'
            })}
          </span>
        </div>
      )
    },
    {
      key: 'dueDate',
      header: 'Fecha de Vencimiento',
      sortable: true,
      render: (_, loan) => {
        const daysInfo = getDaysInfo(loan);
        return (
          <div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">
                {new Date(loan.dueDate).toLocaleDateString('es-ES', {
                  day: '2-digit',
                  month: '2-digit',
                  year: 'numeric'
                })}
              </span>
            </div>
            <div className={`text-xs ${daysInfo.color} font-medium`}>
              {daysInfo.text}
            </div>
          </div>
        );
      }
    },
    {
      key: 'status',
      header: 'Estado',
      sortable: true,
      render: (_, loan) => {
        const status = getLoanStatus(loan);
        return (
          <Badge variant={status.variant}>
            {status.text}
          </Badge>
        );
      }
    },
    {
      key: 'returnDate',
      header: 'Fecha de Devolución',
      sortable: true,
      render: (returnDate) => (
        returnDate ? (
          <span className="text-sm text-green-600">
            {new Date(returnDate).toLocaleDateString('es-ES', {
              day: '2-digit',
              month: '2-digit',
              year: 'numeric'
            })}
          </span>
        ) : (
          <span className="text-sm text-muted-foreground">-</span>
        )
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
          <BookOpen className="h-8 w-8 text-primary" />
          Gestión de Préstamos
        </h1>
        <p className="text-muted-foreground mt-2">
          Administrar préstamos y devoluciones del sistema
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
                placeholder="Buscar por usuario, libro o autor..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
            <Button type="submit">Buscar</Button>
          </form>
        </CardContent>
      </Card>

      {/* Loans Table */}
      <Card>
        <CardContent className="p-0">
          {error ? (
            <div className="p-4">
              <div className="text-center text-red-600 bg-red-50 p-4 rounded-lg">
                <p className="font-medium">Error al cargar préstamos</p>
                <p className="text-sm">{error}</p>
              </div>
            </div>
          ) : (
            <>
              <DataTable
                data={loans}
                columns={columns}
                loading={loading}
                emptyMessage="No se encontraron préstamos"
                onRowClick={(loan) => console.log('Loan clicked:', loan)}
              />
              
              {pagination && (
                <div className="border-t p-4">
                  <DataTablePagination
                    currentPage={pagination.page}
                    totalPages={pagination.totalPages}
                    hasNextPage={pagination.hasNextPage}
                    hasPreviousPage={pagination.hasPreviousPage}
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