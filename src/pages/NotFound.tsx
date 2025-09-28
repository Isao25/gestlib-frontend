import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export const NotFound = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="text-center">
        <h1 className="text-9xl font-bold text-gray-300">404</h1>
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">
          Página no encontrada
        </h2>
        <p className="text-gray-600 mb-8 max-w-md">
          Lo sentimos, la página que estás buscando no existe o ha sido movida.
        </p>
        <div className="space-x-4">
          <Button asChild>
            <Link to="/dashboard">
              Ir al Dashboard
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/login">
              Iniciar Sesión
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};