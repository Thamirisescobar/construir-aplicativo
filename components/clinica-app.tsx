"use client"

import { useState, useEffect } from "react"
import {
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import { AppSidebar, type View } from "@/components/app-sidebar"
import { DashboardView } from "@/components/views/dashboard-view"
import { PacientesView } from "@/components/views/pacientes-view"
import { SessoesView } from "@/components/views/sessoes-view"
import { AgendaView } from "@/components/views/agenda-view"
import { EvolucaoView } from "@/components/views/evolucao-view"
import { AnamneseView } from "@/components/views/anamnese-view"
import { DashboardFinanceiroView } from "@/components/views/financeiro-view"
import { ConfiguracoesView } from "@/components/views/configuracoes-view"

const TITULOS: Record<View, { titulo: string; descricao: string }> = {
  dashboard: {
    titulo: "Painel",
    descricao: "Visão geral da sua prática clínica",
  },
  pacientes: {
    titulo: "Pacientes",
    descricao: "Gerencie as fichas dos seus pacientes",
  },
  sessoes: {
    titulo: "Sessões",
    descricao: "Registro de sessões e parâmetros aplicados",
  },
  agenda: { titulo: "Agenda", descricao: "Agendamentos e próximas sessões" },
  evolucao: {
    titulo: "Evolução",
    descricao: "Acompanhe a evolução clínica por paciente",
  },
  anamnese: {
    titulo: "Anamnese Psicopedagógica",
    descricao: "Gerencie anamenses online dos pacientes",
  },
  financeiro: {
    titulo: "Financeiro",
    descricao: "Gerencie faturamentos e acompanhe a saúde financeira",
  },
  configuracoes: {
    titulo: "Configurações",
    descricao: "Gerencie os dados da sua clínica",
  },
}

export function ClinicaApp() {
  const [view, setView] = useState<View>("dashboard")
  const [filtroSessoes, setFiltroSessoes] = useState<string | undefined>()
  const [clinicaInfo, setClinicaInfo] = useState<any>(null)
  const [loadingClinica, setLoadingClinica] = useState(true)

  useEffect(() => {
    const loadClinicaInfo = async () => {
      try {
        const response = await fetch('/api/clinica/get')
        if (response.ok) {
          const info = await response.json()
          setClinicaInfo(info)
        }
      } catch (err) {
        console.error('Error loading clinica info:', err)
      } finally {
        setLoadingClinica(false)
      }
    }
    loadClinicaInfo()
  }, [])

  function irParaSessoes(pacienteId: string) {
    setFiltroSessoes(pacienteId)
    setView("sessoes")
  }

  function trocarView(v: View) {
    if (v !== "sessoes") setFiltroSessoes(undefined)
    setView(v)
  }

  return (
    <SidebarProvider>
      <AppSidebar view={view} onChange={trocarView} />
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center gap-3 border-b border-border bg-background/80 px-4 backdrop-blur-sm sm:px-6">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="h-6" />
          <div className="flex-1">
            <h1 className="text-lg font-bold leading-tight">
              {TITULOS[view].titulo}
            </h1>
            <p className="text-xs text-muted-foreground">
              {TITULOS[view].descricao}
            </p>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6">
          {view === "dashboard" && <DashboardView onNavigate={trocarView} />}
          {view === "pacientes" && (
            <PacientesView onVerSessoes={irParaSessoes} />
          )}
          {view === "sessoes" && (
            <SessoesView filtroPacienteInicial={filtroSessoes} />
          )}
          {view === "agenda" && <AgendaView />}
          {view === "evolucao" && <EvolucaoView />}
          {view === "anamnese" && <AnamneseView />}
          {view === "financeiro" && <DashboardFinanceiroView />}
          {view === "configuracoes" && !loadingClinica && clinicaInfo && (
            <ConfiguracoesView clinicaInfo={clinicaInfo} />
          )}
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
