import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/core/auth';

export const ProfilePage = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Perfil</h1>
        <p className="text-muted-foreground">
          Gestiona tu información personal
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Información Personal</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium">Nombre completo</label>
              <p className="text-sm text-muted-foreground">
                {user?.name} {user?.surname}
              </p>
            </div>
            <div>
              <label className="text-sm font-medium">Email</label>
              <p className="text-sm text-muted-foreground">{user?.email}</p>
            </div>
            <div>
              <label className="text-sm font-medium">Rol</label>
              <p className="text-sm text-muted-foreground capitalize">{user?.role}</p>
            </div>
            <div>
              <label className="text-sm font-medium">Estado</label>
              <p className="text-sm text-muted-foreground">
                {user?.isActive ? 'Activo' : 'Inactivo'}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};