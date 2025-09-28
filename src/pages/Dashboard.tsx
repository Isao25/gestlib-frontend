import { useAuth } from '@/core/auth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const Dashboard = () => {
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
  };

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <Button onClick={handleLogout} variant="outline">
          Cerrar Sesión
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Tarjeta de bienvenida */}
        <Card className="col-span-full">
          <CardHeader>
            <CardTitle>Bienvenido al Sistema de Gestión Bibliotecaria</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <p><strong>Usuario:</strong> {user?.name} {user?.surname}</p>
              <p><strong>Email:</strong> {user?.email}</p>
              <p><strong>Rol:</strong> {user?.role}</p>
              <p><strong>Estado:</strong> {user?.isActive ? 'Activo' : 'Inactivo'}</p>
              <p><strong>ID:</strong> {user?.id}</p>
            </div>
          </CardContent>
        </Card>

        {/* Tarjetas de funcionalidades */}
        <Card>
          <CardHeader>
            <CardTitle>Libros</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-4">Gestionar catálogo de libros</p>
            <Button className="w-full" disabled>
              Próximamente
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Usuarios</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-4">Gestionar usuarios del sistema</p>
            <Button className="w-full" disabled>
              Próximamente
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Préstamos</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-4">Gestionar préstamos de libros</p>
            <Button className="w-full" disabled>
              Próximamente
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};