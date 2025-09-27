import { useEffect } from 'react';
import { useAuth } from './core/auth';
import { Button } from '@/components/ui/button';

export const App = () => {
  const { user, isAuthenticated, isLoading, error, login, logout, loadSession, clearError } = useAuth();

  useEffect(() => {
    // Cargar sesión al iniciar la app
    loadSession();
  }, [loadSession]);

  const handleLogin = async () => {
    const result = await login({
      email: 'admin@biblioteca.com',
      password: 'Admin123!'
    });
    
    if (!result.success) {
      console.error('Error en login:', result.error);
    }
  };

  const handleLogout = async () => {
    await logout();
  };

  if (isLoading) {
    return <div className="flex items-center justify-center min-h-screen">Cargando...</div>;
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">Sistema de Gestión Bibliotecaria</h1>
      
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          <div className="flex justify-between items-center">
            <span>{error}</span>
            <Button variant="ghost" size="sm" onClick={clearError}>×</Button>
          </div>
        </div>
      )}

      {isAuthenticated ? (
        <div className="space-y-4">
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
            <h2 className="font-semibold">Bienvenido, {user?.name} {user?.surname}!</h2>
            <p>Email: {user?.email}</p>
            <p>Rol: {user?.role}</p>
            <p>ID: {user?.id}</p>
          </div>
          
          <Button onClick={handleLogout} variant="destructive">
            Cerrar Sesión
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          <p>No has iniciado sesión</p>
          <Button onClick={handleLogin}>
            Iniciar Sesión (Demo)
          </Button>
        </div>
      )}
    </div>
  );
}
