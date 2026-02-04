import type { ReactNode } from 'react';
import AppSidebar from '@/components/app/sidebar';
import AppHeader from '@/components/app/header';
import { SidebarProvider, Sidebar, SidebarInset } from '@/components/ui/sidebar';

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider>
      <div className="min-h-screen w-full">
        <Sidebar>
          <AppSidebar />
        </Sidebar>
        <SidebarInset>
          <AppHeader />
          <main className="p-4 lg:p-6 bg-background/95">
            {children}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
