import React from 'react';
import { Users, Search, Plus, Filter } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { DataTable, DataTablePagination } from '@/components/ui/data-table';
import type { Column } from '@/components/ui/data-table';
import { useUsers } from '@/hooks/useUsers';
import type { User } from '@/types/user';

export const AdminUsersPage = () => {
  const { users, loading, error, meta, filters, setFilters } = useUsers();
  const [search, setSearch] = React.useState('');

  // Definir las columnas de la tabla
  const columns: Column<User>[] = [
    {
      key: 'name',
      header: 'Nombre',
      sortable: true,
      render: (_, user) => (
        <div className="font-medium">
          {user.name} {user.surname}
        </div>
      )
    },
    {
      key: 'email',
      header: 'Email',
      sortable: true,
      className: 'font-mono text-sm'
    },
    {
      key: 'phone',
      header: 'Teléfono',
      sortable: true,
      className: 'text-sm'
    },
    {
      key: 'role',
      header: 'Rol',
      sortable: true,
      render: (role) => (
        <Badge 
          variant={
            role === 'admin' ? 'destructive' : 
            role === 'librarian' ? 'default' : 
            'secondary'
          }
        >
          {role === 'admin' ? 'Administrador' : 
           role === 'librarian' ? 'Bibliotecario' : 
           'Usuario'}
        </Badge>
      )
    },
    {
      key: 'isActive',
      header: 'Estado',
      sortable: true,
      render: (isActive) => (
        <Badge variant={isActive ? 'default' : 'outline'}>
          {isActive ? 'Activo' : 'Inactivo'}
        </Badge>
      )
    },
    {
      key: 'createdAt',
      header: 'Fecha de Registro',
      sortable: true,
      render: (createdAt) => (
        <span className="text-sm text-muted-foreground">
          {new Date(createdAt).toLocaleDateString('es-ES', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Users className="h-8 w-8 text-primary" />
            Gestión de Usuarios
          </h1>
          <p className="text-muted-foreground mt-2">
            Administrar usuarios del sistema bibliotecario
          </p>
        </div>
        <Button className="flex items-center gap-2">
          <Plus className="h-4 w-4" />
          Nuevo Usuario
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Usuarios</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{meta?.total || 0}</div>
            <p className="text-xs text-muted-foreground">
              usuarios registrados
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Administradores</CardTitle>
            <Badge variant="destructive" className="h-4 w-fit text-xs">Admin</Badge>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {users.filter(u => u.role === 'admin').length}
            </div>
            <p className="text-xs text-muted-foreground">
              con permisos de admin
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Bibliotecarios</CardTitle>
            <Badge variant="default" className="h-4 w-fit text-xs">Lib</Badge>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {users.filter(u => u.role === 'librarian').length}
            </div>
            <p className="text-xs text-muted-foreground">
              bibliotecarios activos
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Usuarios Activos</CardTitle>
            <Badge variant="default" className="h-4 w-fit text-xs">✓</Badge>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {users.filter(u => u.isActive).length}
            </div>
            <p className="text-xs text-muted-foreground">
              usuarios habilitados
            </p>
          </CardContent>
        </Card>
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
                placeholder="Buscar por nombre, email o teléfono..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
            <Button type="submit">Buscar</Button>
          </form>
        </CardContent>
      </Card>

      {/* Users Table */}
      <Card>
        <CardHeader>
          <CardTitle>Lista de Usuarios</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {error ? (
            <div className="p-4">
              <div className="text-center text-red-600 bg-red-50 p-4 rounded-lg">
                <p className="font-medium">Error al cargar usuarios</p>
                <p className="text-sm">{error}</p>
              </div>
            </div>
          ) : (
            <>
              <DataTable
                data={users}
                columns={columns}
                loading={loading}
                emptyMessage="No se encontraron usuarios"
                onRowClick={(user) => console.log('User clicked:', user)}
              />
              
              {meta && meta.totalPages > 1 && (
                <div className="border-t p-4">
                  <DataTablePagination
                    currentPage={meta.page}
                    totalPages={meta.totalPages}
                    hasNextPage={meta.hasNextPage}
                    hasPreviousPage={meta.hasPreviousPage}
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