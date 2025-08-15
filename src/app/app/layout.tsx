
'use client';

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarInset,
} from '@/components/ui/sidebar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Flame, LogOut, MessageCircle, User, CalendarCheck } from 'lucide-react';
import Link from 'next/link';
import { AuthProvider } from '@/components/auth-provider';
import { LogoutButton } from '@/components/logout-button';
import { useIsMobile } from '@/hooks/use-mobile';
import { BottomNavigation } from '@/components/bottom-navigation';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const isMobile = useIsMobile();

  return (
    <AuthProvider>
      {isMobile ? (
        <div className="h-screen flex flex-col">
          <main className="flex-1 overflow-y-auto pb-16">{children}</main>
          <BottomNavigation />
        </div>
      ) : (
        <SidebarProvider>
          <Sidebar>
            <SidebarHeader>
              <div className="flex items-center gap-2">
                <Flame className="h-6 w-6 text-primary" />
                <h1 className="text-lg font-semibold font-headline">Só Do Job</h1>
              </div>
            </SidebarHeader>
            <SidebarContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild>
                    <Link href="/app">
                      <Flame />
                      <span>Descobrir</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild>
                    <Link href="/app/messages">
                      <MessageCircle />
                      <span>Mensagens</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild>
                    <Link href="/app/appointments">
                      <CalendarCheck />
                      <span>Agendamentos</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild>
                    <Link href="/app/profile">
                      <User />
                      <span>Meu Perfil</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarContent>
            <SidebarFooter>
              <div className="flex items-center gap-3 p-2 rounded-md bg-secondary">
                <Avatar className="h-9 w-9">
                  <AvatarImage src="https://placehold.co/100x100.png" alt="User avatar" data-ai-hint="profile person" />
                  <AvatarFallback>M</AvatarFallback>
                </Avatar>
                <Link href="/app/profile" className="flex-1">
                  <p className="text-sm font-semibold">Meu Perfil</p>
                  <p className="text-xs text-muted-foreground">Ver & Editar</p>
                </Link>
                <LogoutButton />
              </div>
            </SidebarFooter>
          </Sidebar>
          <SidebarInset>{children}</SidebarInset>
        </SidebarProvider>
      )}
    </AuthProvider>
  );
}

    