import { create } from 'zustand';
import type { AuthState, LoginCredentials } from '../domain/types';
import { AuthRepositoryFactory } from '../infrastructure/factory';
import { LoginUseCase } from '../application/login.usecase';
import { LogoutUseCase } from '../application/logout.usecase';
import { GetCurrentSessionUseCase } from '../application/getCurrentSession.usecase';

interface AuthActions {
  login: (credentials: LoginCredentials) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  loadSession: () => void;
  setLoading: (loading: boolean) => void;
  clearError: () => void;
}

type AuthStore = AuthState & AuthActions & {
  error: string | null;
  isInitialized: boolean;
};

export const useAuthStore = create<AuthStore>((set) => {
  // Crear instancias de repositorios usando el factory
  const authRepository = AuthRepositoryFactory.createAuthRepository();
  const tokenRepository = AuthRepositoryFactory.createTokenRepository();
  const userRepository = AuthRepositoryFactory.createUserRepository();

  // Crear casos de uso
  const loginUseCase = new LoginUseCase(authRepository, tokenRepository, userRepository);
  const logoutUseCase = new LogoutUseCase(authRepository, tokenRepository, userRepository);
  const getCurrentSessionUseCase = new GetCurrentSessionUseCase(tokenRepository, userRepository);

  return {
    // Estado inicial
    user: null,
    token: null,
    isAuthenticated: false,
    isLoading: true, // Iniciamos en loading hasta que se verifique la sesión
    isInitialized: false,
    error: null,

    // Acciones
    login: async (credentials: LoginCredentials) => {
      set({ isLoading: true, error: null });
      
      const result = await loginUseCase.execute(credentials);
      
      if (result.success && result.data) {
        set({
          user: result.data.user,
          token: result.data.token,
          isAuthenticated: true,
          isLoading: false,
          error: null,
        });
        return { success: true };
      } else {
        set({
          isLoading: false,
          error: result.error || 'Error desconocido',
        });
        return { success: false, error: result.error };
      }
    },

    logout: async () => {
      set({ isLoading: true });
      
      await logoutUseCase.execute();
      
      set({
        user: null,
        token: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,
      });
    },

    loadSession: () => {
      const session = getCurrentSessionUseCase.execute();
      
      set({
        user: session.user,
        token: session.token,
        isAuthenticated: session.isAuthenticated,
        isLoading: false,
        isInitialized: true,
      });
    },

    setLoading: (loading: boolean) => {
      set({ isLoading: loading });
    },

    clearError: () => {
      set({ error: null });
    },
  };
});

// Hook personalizado para acciones de autenticación
export const useAuth = () => {
  const store = useAuthStore();
  
  return {
    // Estado
    user: store.user,
    token: store.token,
    isAuthenticated: store.isAuthenticated,
    isLoading: store.isLoading,
    isInitialized: store.isInitialized,
    error: store.error,
    
    // Acciones
    login: store.login,
    logout: store.logout,
    loadSession: store.loadSession,
    clearError: store.clearError,
  };
};