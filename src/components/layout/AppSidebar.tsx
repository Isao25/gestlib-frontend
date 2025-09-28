import { Link, useLocation } from 'react-router-dom';
import { LogOut } from 'lucide-react';
import { useAuth } from '@/core/auth';
import { getMenuItemsForRole, iconMap, type MenuItem } from '@/config/menu';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';

export const AppSidebar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  
  const menuItemsForRole = user ? getMenuItemsForRole(user.role) : [];
  
  const handleLogout = async () => {
    await logout();
  };

  const renderMenuItem = (item: MenuItem) => {
    const Icon = iconMap[item.icon];
    const isActive = location.pathname === item.path;
    
    return (
      <SidebarMenuItem key={item.id}>
        <SidebarMenuButton 
          asChild 
          isActive={isActive}
          className={`
            group relative px-3 py-3 rounded-xl transition-all duration-200 hover:scale-[1.02] border-none
            ${isActive 
              ? 'bg-slate-100 text-slate-900 shadow-sm' 
              : 'hover:bg-slate-50 text-slate-700 hover:text-slate-900'
            }
          `}
        >
          <Link to={item.path} className="flex items-center space-x-3 w-full">
            <div className={`
              w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200
              ${isActive 
                ? 'bg-slate-200 text-slate-700' 
                : 'bg-slate-100 text-slate-500 group-hover:bg-slate-200 group-hover:text-slate-600'
              }
            `}>
              <Icon className="h-4 w-4" />
            </div>
            <span className="font-medium text-sm">{item.label}</span>
            
            {/* Indicador de activo */}
            {isActive && (
              <div className="absolute right-3 w-1.5 h-1.5 bg-slate-600 rounded-full"></div>
            )}
          </Link>
        </SidebarMenuButton>
      </SidebarMenuItem>
    );
  };

  // Separar items por categoría
  const userItems = menuItemsForRole.filter(item => 
    !item.id.startsWith('admin-')
  );
  
  const adminItems = menuItemsForRole.filter(item => 
    item.id.startsWith('admin-')
  );

  return (
    <Sidebar className="border-r border-slate-200/60 bg-white/95 backdrop-blur-sm">
      {/* Header minimalista */}
      <SidebarHeader className="border-b border-slate-100 bg-gradient-to-b from-slate-50 to-white px-6 py-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
            <span className="text-white font-bold text-lg">G</span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-800 tracking-tight">Gestlib</h1>
            <p className="text-xs text-slate-500 font-medium">Biblioteca Digital</p>
          </div>
        </div>
      </SidebarHeader>
      
      {/* Contenido del menú */}
      <SidebarContent className="bg-white px-4 py-6">
        {/* Menú principal */}
        {userItems.length > 0 && (
          <SidebarGroup className="mb-8">
            <SidebarGroupLabel className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 px-2">
              Principal
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu className="space-y-1">
                {userItems.map(renderMenuItem)}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}

        {/* Menú de administración */}
        {adminItems.length > 0 && (
          <SidebarGroup>
            <SidebarGroupLabel className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 px-2">
              Administración
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu className="space-y-1">
                {adminItems.map(renderMenuItem)}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}
      </SidebarContent>

      {/* Footer elegante */}
      <SidebarFooter className="border-t border-slate-100 bg-gradient-to-b from-white to-slate-50/50 px-4 py-4">
        {/* Información del usuario */}
        <div className="flex items-center space-x-3 p-3 mb-3 bg-white rounded-xl border border-slate-100 shadow-sm">
          <div className="w-8 h-8 bg-gradient-to-br from-slate-100 to-slate-200 rounded-lg flex items-center justify-center">
            <span className="text-slate-600 font-semibold text-sm">
              {user?.name?.charAt(0)}{user?.surname?.charAt(0)}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-slate-700 truncate">
              {user?.name} {user?.surname}
            </p>
            <p className="text-xs text-slate-500 truncate">{user?.email}</p>
            <div className="flex items-center mt-1">
              <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
              <span className="text-xs text-slate-500 capitalize font-medium">{user?.role}</span>
            </div>
          </div>
        </div>
        
        {/* Botón de logout elegante */}
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={handleLogout}
          className="w-full justify-start text-slate-600 hover:text-red-600 hover:bg-red-50/80 rounded-xl transition-all duration-200 group"
        >
          <LogOut className="h-4 w-4 mr-3 group-hover:scale-105 transition-transform" />
          <span className="font-medium">Cerrar Sesión</span>
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
};