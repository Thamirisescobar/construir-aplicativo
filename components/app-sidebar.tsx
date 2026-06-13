"use client"

import {
  LayoutDashboard,
  Users,
  Activity,
  CalendarDays,
  TrendingUp,
  Brain,
  FileText,
  Settings,
  DollarSign,
} from "lucide-react"
import Image from "next/image"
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
} from "@/components/ui/sidebar"

export type View = "dashboard" | "pacientes" | "sessoes" | "agenda" | "evolucao" | "anamnese" | "financeiro" | "configuracoes"

const ITENS: { view: View; label: string; icon: typeof LayoutDashboard }[] = [
  { view: "dashboard", label: "Painel", icon: LayoutDashboard },
  { view: "pacientes", label: "Pacientes", icon: Users },
  { view: "sessoes", label: "Sessões", icon: Activity },
  { view: "agenda", label: "Agenda", icon: CalendarDays },
  { view: "evolucao", label: "Evolução", icon: TrendingUp },
  { view: "anamnese", label: "Anamnese", icon: FileText },
  { view: "financeiro", label: "Financeiro", icon: DollarSign },
  { view: "configuracoes", label: "Configurações", icon: Settings },
]

export function AppSidebar({
  view,
  onChange,
}: {
  view: View
  onChange: (v: View) => void
}) {
  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex flex-col items-center justify-center px-3 py-4 border-b border-sidebar-border gap-3">
          <div className="flex size-20 items-center justify-center flex-shrink-0 rounded-lg shadow-lg">
            <Image 
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-8rscBw0D4MwsEywAY6j5lXQ0OYi9m8.jpeg"
              alt="Clínica Thamiris Escobar"
              width={68}
              height={68}
              quality={95}
              className="rounded-lg"
            />
          </div>
          <div className="flex flex-col text-center">
            <span className="text-sm font-bold leading-tight text-sidebar-foreground font-serif">
              Clínica Thamiris Escobar
            </span>
            <span className="text-xs text-muted-foreground">Psicopedagogia Clínica</span>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup className="pt-4">
          <SidebarGroupLabel className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">
            Navegação
          </SidebarGroupLabel>
          <SidebarGroupContent className="mt-3">
            <SidebarMenu className="gap-2">
              {ITENS.map((item) => (
                <SidebarMenuItem key={item.view}>
                  <SidebarMenuButton
                    isActive={view === item.view}
                    onClick={() => onChange(item.view)}
                    className="rounded-md transition-all data-[active=true]:bg-primary data-[active=true]:text-primary-foreground data-[active=true]:font-semibold hover:bg-sidebar-accent/50"
                  >
                    <item.icon className="size-4" />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter />
    </Sidebar>
  )
}
