import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const CartPage = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Canasta</h1>
        <p className="text-muted-foreground">
          Libros seleccionados para préstamo
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Libros en Canasta</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Tu canasta está vacía
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};