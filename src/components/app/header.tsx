'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Search, Bell } from 'lucide-react';
import { useAuth } from '@/context/auth-context';

export default function AppHeader() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  
  const getPageTitle = (path: string) => {
    if (!user) return 'GSI Insight';
    if (path.startsWith('/dashboard')) return `Bonjour, ${user.name.split(' ')[0]}!`;
    if (path.startsWith('/timetable')) return 'Emploi du temps';
    if (path.startsWith('/subjects')) return 'Mes matières';
    if (path.startsWith('/library')) return 'Bibliothèque GSI';
    if (path.startsWith('/services')) return 'Services administratifs';
    if (path.startsWith('/profile')) return 'Mon Profil';
    if (path.startsWith('/career-insight')) return 'Career Insight';
    if (path.startsWith('/my-program')) return 'Mon Programme';
    if (path.startsWith('/professor')) return 'Portail Professeur';

    return 'GSI Insight';
  };
  
  const pageTitle = getPageTitle(pathname);

  if (!user) return null;

  return (
    <header className="flex h-16 items-center justify-between border-b bg-card px-4 lg:px-6">
      <div className="flex items-center gap-4">
        <SidebarTrigger className="md:hidden" />
        <h1 className="text-xl font-semibold">{pageTitle}</h1>
      </div>
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="rounded-full">
          <Search className="h-5 w-5" />
          <span className="sr-only">Search</span>
        </Button>
        <Button variant="ghost" size="icon" className="rounded-full">
          <Bell className="h-5 w-5" />
          <span className="sr-only">Notifications</span>
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="rounded-full">
              <Avatar className="h-8 w-8">
                <AvatarImage src={user.avatarUrl} alt={user.name} />
                <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <Link href="/profile" passHref>
              <DropdownMenuItem>Profile</DropdownMenuItem>
            </Link>
            <DropdownMenuItem>Settings</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={logout}>Logout</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
