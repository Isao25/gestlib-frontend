import { Outlet } from 'react-router-dom';
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { AppSidebar } from './AppSidebar';

export const MainLayout = () => {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="flex flex-1 flex-col gap-4 p-4 bg-slate-50">
        <div className="bg-white min-h-[calc(100vh-theme(spacing.8))] flex flex-col shadow-xl shadow-slate-900/5 rounded-2xl border border-slate-200/50 overflow-hidden">
          {/* Header elegante */}
          <header className="flex h-16 shrink-0 items-center gap-4 px-6 border-b border-slate-100 bg-gradient-to-r from-white to-slate-50/50">
            <SidebarTrigger className="hover:bg-slate-100 rounded-xl p-2 transition-all duration-200 hover:scale-105" />
            <div className="flex-1">
              <h1 className="text-lg font-semibold text-slate-800 tracking-tight">Sistema Bibliotecario</h1>
            </div>
          </header>
          
          {/* Contenido principal */}
          <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
            <div className="flex-1 overflow-auto p-8 bg-gradient-to-br from-white via-slate-50/30 to-slate-100/20">
              <Outlet />
            </div>
          </div>
        </div>
      </main>
    </SidebarProvider>
  );
};