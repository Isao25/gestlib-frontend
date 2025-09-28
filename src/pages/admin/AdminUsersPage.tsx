import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const AdminUsersPage = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Gestión de Usuarios</h1>
        <p className="text-muted-foreground">
          Administrar usuarios del sistema bibliotecario
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Usuarios</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Gestión de usuarios próximamente...
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};