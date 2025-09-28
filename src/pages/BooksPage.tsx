import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const BooksPage = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Libros</h1>
        <p className="text-muted-foreground">
          Explora y busca libros en nuestro catálogo
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Catálogo de Libros</CardTitle>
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