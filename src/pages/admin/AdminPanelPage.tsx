import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const AdminPanelPage = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Panel de Administración</h1>
        <p className="text-muted-foreground">
          Centro de control y estadísticas del sistema
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Estadísticas Generales</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Contenido próximamente...
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};