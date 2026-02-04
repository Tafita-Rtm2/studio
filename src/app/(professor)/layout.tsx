'use client';
import { useState, type ReactNode } from 'react';
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import AppHeader from '@/components/app/header';
import { SidebarProvider, Sidebar, SidebarInset } from '@/components/ui/sidebar';
import AppSidebar from '@/components/app/sidebar';


const PROF_CODE = "prof GSI madagascar";

export default function ProfessorLayout({ children }: { children: ReactNode }) {
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [code, setCode] = useState('');
  const { toast } = useToast();

  const handleCodeCheck = () => {
    if (code === PROF_CODE) {
      setIsAuthorized(true);
      toast({ title: "Accès autorisé", description: "Bienvenue sur le portail des professeurs." });
    } else {
      toast({ variant: "destructive", title: "Accès refusé", description: "Le code que vous avez entré est incorrect." });
    }
  };
  
  if (!isAuthorized) {
    return (
       <AlertDialog open={!isAuthorized}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Accès Professeur Requis</AlertDialogTitle>
            <AlertDialogDescription>
              Veuillez entrer le code d'accès pour accéder au portail des professeurs.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="space-y-2">
            <Label htmlFor="access-code">Code d'accès</Label>
            <Input 
                id="access-code"
                type="password"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Entrez le code professeur"
            />
          </div>
          <AlertDialogFooter>
             <Button type="submit" onClick={handleCodeCheck}>Soumettre</Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    )
  }

  // Once authorized, show the normal app layout for the professor section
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
