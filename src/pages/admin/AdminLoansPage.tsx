import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const AdminLoansPage = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Gestión de Préstamos</h1>
        <p className="text-muted-foreground">
          Administrar préstamos y devoluciones del sistema
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Préstamos</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Gestión de préstamos próximamente...
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};