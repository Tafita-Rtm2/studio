import type { ReactNode } from 'react';
import AppSidebar from '@/components/app/sidebar';
import AppHeader from '@/components/app/header';
import { SidebarProvider, Sidebar, SidebarInset, SidebarTrigger } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { MessageSquare } from 'lucide-react';
import { AskInsightChat } from '@/components/app/ai/ask-insight-chat';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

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
        <Dialog>
          <DialogTrigger asChild>
            <Button
              className="fixed bottom-6 right-6 h-16 w-16 rounded-full shadow-lg z-50"
              size="icon"
            >
              <MessageSquare size={28} />
              <span className="sr-only">Ask Insight</span>
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px] md:max-w-xl max-h-[80vh] flex flex-col">
            <DialogHeader>
              <DialogTitle>Ask Insight</DialogTitle>
            </DialogHeader>
            <AskInsightChat />
          </DialogContent>
        </Dialog>
      </div>
    </SidebarProvider>
  );
}
