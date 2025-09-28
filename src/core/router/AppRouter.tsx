import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import { useAuth } from '@/core/auth';
import { ProtectedRoute, PublicRoute } from './ProtectedRoute';
import { MainLayout } from '@/components/layout';
import { Login } from '@/features/auth/ui/Login';
import {
  BooksPage,
  ProfilePage,
  MyLoansPage,
  CartPage,
  AdminPanelPage,
  AdminBooksPage,
  AdminUsersPage,
  AdminLoansPage,
  NotFound
} from '@/pages';

export const AppRouter = () => {
  const { loadSession } = useAuth();

  useEffect(() => {
    // Cargar sesión al iniciar la aplicación
    loadSession();
  }, [loadSession]);

  return (
    <BrowserRouter>
      <Routes>
        {/* Rutas públicas */}
        <Route 
          path="/login" 
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          } 
        />

        {/* Rutas protegidas con layout */}
        <Route 
          path="/" 
          element={
            <ProtectedRoute>
              <MainLayout />
            </ProtectedRoute>
          }
        >
          {/* Rutas principales */}
          <Route index element={<Navigate to="/books" replace />} />
          <Route path="books" element={<BooksPage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="my-loans" element={<MyLoansPage />} />
          <Route path="cart" element={<CartPage />} />
          
          {/* Rutas de administración */}
          <Route path="admin" element={<AdminPanelPage />} />
          <Route path="admin/books" element={<AdminBooksPage />} />
          <Route path="admin/users" element={<AdminUsersPage />} />
          <Route path="admin/loans" element={<AdminLoansPage />} />
        </Route>

        {/* Ruta 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};
