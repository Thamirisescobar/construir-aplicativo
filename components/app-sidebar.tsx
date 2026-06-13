"use client"

import {
  LayoutDashboard,
  Users,
  Activity,
  CalendarDays,
  TrendingUp,
  Brain,
  FileText,
} from "lucide-react"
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

export type View = "dashboard" | "pacientes" | "sessoes" | "agenda" | "evolucao" | "anamnese"

const ITENS: { view: View; label: string; icon: typeof LayoutDashboard }[] = [
  { view: "dashboard", label: "Painel", icon: LayoutDashboard },
  { view: "pacientes", label: "Pacientes", icon: Users },
  { view: "sessoes", label: "Sessões", icon: Activity },
  { view: "agenda", label: "Agenda", icon: CalendarDays },
  { view: "evolucao", label: "Evolução", icon: TrendingUp },
  { view: "anamnese", label: "Anamnese", icon: FileText },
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
        <div className="flex items-center gap-2.5 px-2 py-3">
          <div className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Brain className="size-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold leading-tight text-sidebar-foreground">
              NeuroMod
            </span>
            <span className="text-xs text-muted-foreground">Gestão clínica</span>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navegação</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {ITENS.map((item) => (
                <SidebarMenuItem key={item.view}>
                  <SidebarMenuButton
                    isActive={view === item.view}
                    onClick={() => onChange(item.view)}
                    className="data-[active=true]:bg-sidebar-accent data-[active=true]:text-sidebar-accent-foreground data-[active=true]:font-semibold"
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
      <SidebarFooter>
        <div className="rounded-xl bg-sidebar-accent/60 p-3 text-xs text-sidebar-accent-foreground">
          <p className="font-semibold">Dados locais</p>
          <p className="mt-1 text-muted-foreground">
            As informações ficam salvas neste navegador.
          </p>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
