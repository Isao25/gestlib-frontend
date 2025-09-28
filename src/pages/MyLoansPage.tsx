import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const MyLoansPage = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Tus Préstamos</h1>
        <p className="text-muted-foreground">
          Revisa el estado de tus préstamos actuales e historial
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Préstamos Activos</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              No tienes préstamos activos
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};