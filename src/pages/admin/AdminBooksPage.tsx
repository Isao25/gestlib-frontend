import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const AdminBooksPage = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Gestión de Libros</h1>
        <p className="text-muted-foreground">
          Administrar el catálogo de libros del sistema
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Catálogo</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Gestión de libros próximamente...
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};