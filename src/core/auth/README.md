# Sistema de Autenticación - Gestlib Frontend

## Arquitectura

Este sistema de autenticación sigue los principios de **Arquitectura Limpia** y utiliza el **Patrón Factory** junto con **Zustand** para el manejo de estado.

### Estructura

```
src/core/auth/
├── domain/
│   ├── types.ts           # Interfaces y tipos del dominio
│   └── repositories.ts    # Contratos de los repositorios
├── infrastructure/
│   ├── factory.ts         # Factory Pattern para crear instancias
│   ├── auth.repository.ts # Implementación de AuthRepository (API)
│   ├── token.repository.ts # Implementación de TokenRepository (localStorage)
│   └── user.repository.ts # Implementación de UserRepository (localStorage)
├── application/
│   ├── login.usecase.ts   # Caso de uso para login
│   ├── logout.usecase.ts  # Caso de uso para logout
│   ├── getCurrentSession.usecase.ts # Caso de uso para obtener sesión
│   └── auth.store.ts      # Store de Zustand
└── index.ts               # Barrel exports
```

## Características

### 🏗️ Factory Pattern
- **Singleton pattern** para repositorios
- Fácil intercambio de implementaciones
- Configuración centralizada

### 📦 Zustand Store
- Estado global de autenticación
- Persistencia automática en localStorage
- Acciones tipadas

### 🔐 Seguridad
- Token JWT en localStorage con key `gestlib-key`
- Interceptores HTTP automáticos
- Manejo de expiración de tokens
- Logout automático en errores 401

### 📡 API Integration
- Base URL configurada desde `.env`
- Timeout de 10 segundos
- Manejo de errores centralizado

## Uso

### Hook Principal

```tsx
import { useAuth } from '@/core/auth';

const MyComponent = () => {
  const { 
    user, 
    isAuthenticated, 
    isLoading, 
    error,
    login, 
    logout, 
    loadSession,
    clearError 
  } = useAuth();

  // Tu lógica aquí
};
```

### Login

```tsx
const handleLogin = async () => {
  const result = await login({
    email: 'admin@biblioteca.com',
    password: 'password123'
  });
  
  if (result.success) {
    // Login exitoso
  } else {
    // Manejar error
    console.error(result.error);
  }
};
```

### Logout

```tsx
const handleLogout = async () => {
  await logout();
  // Usuario deslogueado automáticamente
};
```

### Cargar Sesión

```tsx
useEffect(() => {
  loadSession(); // Carga la sesión desde localStorage
}, [loadSession]);
```

## Respuesta del Servidor

El sistema espera esta estructura de respuesta del endpoint `/auth/login`:

```json
{
  "user": {
    "id": "f894e8a6-9903-4a0a-8327-d8dffec2a528",
    "name": "Admin",
    "surname": "Sistema", 
    "email": "admin@biblioteca.com",
    "role": "admin",
    "isActive": true
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

## Configuración

### Variables de Entorno

```env
VITE_API_BASE_URL=http://localhost:3000/api/v1
```

### LocalStorage

- **Key**: `gestlib-key`
- **Estructura**:
```json
{
  "user": { /* Datos del usuario */ },
  "token": "jwt_token_here"
}
```

## Endpoints Esperados

- `POST /auth/login` - Login
- `POST /auth/logout` - Logout  
- `GET /auth/me` - Obtener usuario actual
- `POST /auth/refresh` - Renovar token

## Extensibilidad

Para agregar nuevas funcionalidades:

1. **Nuevo Repository**: Crear implementación en `infrastructure/`
2. **Nuevo Use Case**: Crear en `application/`
3. **Actualizar Factory**: Agregar al `factory.ts`
4. **Actualizar Store**: Agregar acciones en `auth.store.ts`

## Testing

El Factory Pattern facilita el testing permitiendo inyectar mocks:

```tsx
// En tests
AuthRepositoryFactory.reset();
// Inyectar mocks según necesidad
```