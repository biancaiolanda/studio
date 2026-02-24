import React from 'react';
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
  SidebarProvider,
  SidebarTrigger,
  SidebarInset
} from '@/components/ui/sidebar';
import { 
  LayoutDashboard, 
  Users, 
  GraduationCap, 
  Sparkles, 
  Settings, 
  ShieldCheck,
  HeartHandshake
} from 'lucide-react';
import Link from 'next/link';

export function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <Sidebar collapsible="icon" className="bg-sidebar border-r border-sidebar-border">
        <SidebarHeader className="p-4">
          <div className="flex items-center gap-3 px-2">
            <div className="bg-primary p-2 rounded-lg">
              <HeartHandshake className="text-white h-5 w-5" />
            </div>
            <span className="font-headline font-bold text-xl group-data-[collapsible=icon]:hidden">
              Inclusiva
            </span>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel className="px-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground/70">
              Menu Principal
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild tooltip="Dashboard">
                    <Link href="/">
                      <LayoutDashboard className="h-5 w-5" />
                      <span>Dashboard</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild tooltip="Turmas">
                    <Link href="/classes">
                      <GraduationCap className="h-5 w-5" />
                      <span>Minhas Turmas</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild tooltip="Gerador de Aula">
                    <Link href="/generator">
                      <Sparkles className="h-5 w-5 text-accent" />
                      <span className="font-medium text-accent-foreground">Gerador de Aula</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
          <SidebarGroup>
            <SidebarGroupLabel className="px-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground/70">
              Gestão
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild tooltip="Alunos">
                    <Link href="/students">
                      <Users className="h-5 w-5" />
                      <span>Base de Alunos</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter className="p-4 border-t border-sidebar-border">
          <div className="flex items-center gap-2 px-2 text-muted-foreground text-xs font-medium">
            <ShieldCheck className="h-4 w-4" />
            <span className="group-data-[collapsible=icon]:hidden">Dados Protegidos</span>
          </div>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-30 flex h-16 items-center border-b bg-background/80 backdrop-blur-md px-4 sm:px-6">
          <SidebarTrigger className="-ml-1" />
          <div className="ml-4 flex items-center gap-2">
             <div className="h-4 w-[1px] bg-border mx-2" />
             <h1 className="text-sm font-medium text-muted-foreground">Sistema de Apoio Pedagógico Inclusivo</h1>
          </div>
        </header>
        <main className="flex-1 overflow-auto bg-background p-6 sm:p-10">
          <div className="mx-auto max-w-5xl">
            {children}
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
