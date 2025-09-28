// Configuración del menú lateral
import { 
  Book, 
  User, 
  BookOpen, 
  ShoppingCart, 
  Settings, 
  Users, 
  BookCopy 
} from 'lucide-react';

export interface MenuItem {
  id: string;
  label: string;
  icon: keyof typeof iconMap;
  path: string;
  permissions: string[];
}

export const iconMap = {
  book: Book,
  user: User,
  'book-open': BookOpen,
  'shopping-cart': ShoppingCart,
  settings: Settings,
  users: Users,
  'book-copy': BookCopy,
} as const;

export const menuItems: MenuItem[] = [
  // Items para usuarios normales
  {
    id: "books",
    label: "Libros",
    icon: "book",
    path: "/books",
    permissions: ["user"]
  },
  {
    id: "profile",
    label: "Perfil",
    icon: "user",
    path: "/profile",
    permissions: ["user"]
  },
  {
    id: "my-loans",
    label: "Tus Préstamos",
    icon: "book-open",
    path: "/my-loans",
    permissions: ["user"]
  },
  {
    id: "cart",
    label: "Canasta",
    icon: "shopping-cart",
    path: "/cart",
    permissions: ["user"]
  },
  
  // Items para administradores
  {
    id: "admin-panel",
    label: "Panel Admin",
    icon: "settings",
    path: "/admin",
    permissions: ["admin"]
  },
  {
    id: "admin-books",
    label: "Libros",
    icon: "book-copy",
    path: "/admin/books",
    permissions: ["admin"]
  },
  {
    id: "admin-users",
    label: "Usuarios", 
    icon: "users",
    path: "/admin/users",
    permissions: ["admin"]
  },
  {
    id: "admin-loans",
    label: "Préstamos",
    icon: "book-open",
    path: "/admin/loans",
    permissions: ["admin"]
  }
];

export const getMenuItemsForRole = (userRole: string): MenuItem[] => {
  return menuItems.filter(item => 
    item.permissions.includes(userRole)
  );
};