import { Navigate } from 'react-router-dom';
import { useAuth } from '@/core/auth';
import { LoadingSpinner } from '@/components/common';
import type { ReactNode } from 'react';

interface ProtectedRouteProps {
  children: ReactNode;
}

export const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const { isAuthenticated, isLoading, isInitialized } = useAuth();

  // Mientras no se haya inicializado o esté cargando, mostrar spinner
  if (!isInitialized || isLoading) {
    return <LoadingSpinner text="Verificando autenticación..." />;
  }

  // Solo después de inicializar, verificar si está autenticado
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

interface PublicRouteProps {
  children: ReactNode;
}

export const PublicRoute = ({ children }: PublicRouteProps) => {
  const { isAuthenticated, isLoading, isInitialized } = useAuth();

  // Mientras no se haya inicializado o esté cargando, mostrar spinner
  if (!isInitialized || isLoading) {
    return <LoadingSpinner text="Cargando aplicación..." />;
  }

  // Solo después de inicializar, verificar si está autenticado
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
};