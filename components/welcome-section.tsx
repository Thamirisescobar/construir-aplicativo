'use client'

import { useEffect, useState } from 'react'
import { 
  Plus, 
  FileText, 
  BookOpen, 
  Brain, 
  Calendar,
  Users,
  AlertCircle,
  TrendingUp
} from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { 
  getPacientes, 
  getAgendamentos, 
  getEvolucoes 
} from '@/app/actions/clinica'

interface WelcomeSectionProps {
  onNavigate?: (view: string) => void
}

export function WelcomeSection({ onNavigate }: WelcomeSectionProps) {
  const [userName, setUserName] = useState('Thamiris Escobar')
  const [stats, setStats] = useState({
    totalPacientes: 0,
    agendamentosHoje: 0,
    evolucosRecentes: 0,
    pacientesReavaliacao: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function carregarDados() {
      try {
        const [pacientes, agendamentos, evolucoes] = await Promise.all([
          getPacientes(),
          getAgendamentos(),
          getEvolucoes(),
        ])

        const hoje = new Date().toISOString().split('T')[0]
        const agendamentosHoje = agendamentos.filter(a => a.data === hoje).length
        const pacientesComReavaliacao = pacientes.filter(
          (p: any) => p.status === 'reavaliação pendente'
        ).length

        setStats({
          totalPacientes: pacientes.length,
          agendamentosHoje,
          evolucosRecentes: evolucoes.slice(0, 5).length,
          pacientesReavaliacao: pacientesComReavaliacao,
        })
      } catch (error) {
        console.error('[v0] Erro ao carregar dados de boas-vindas:', error)
      } finally {
        setLoading(false)
      }
    }

    carregarDados()
  }, [])

  const quickLinks = [
    {
      icon: Plus,
      label: 'Novo Paciente',
      action: 'pacientes',
      color: '#E4A9AB', // Rosa suave
    },
    {
      icon: FileText,
      label: 'Nova Avaliação',
      action: 'pacientes',
      color: '#A4C2D5', // Azul suave
    },
    {
      icon: BookOpen,
      label: 'Nova Anamnese',
      action: 'anamnese',
      color: '#D4AF7A', // Dourado delicado
    },
    {
      icon: Brain,
      label: 'Nova Sessão',
      action: 'sessoes',
      color: '#E4A9AB', // Rosa suave
    },
    {
      icon: Calendar,
      label: 'Agenda do Dia',
      action: 'agenda',
      color: '#A4C2D5', // Azul suave
    },
  ]

  const statCards = [
    {
      icon: Users,
      label: 'Pacientes Ativos',
      value: stats.totalPacientes,
      color: '#A4C2D5',
    },
    {
      icon: Calendar,
      label: 'Agendamentos Hoje',
      value: stats.agendamentosHoje,
      color: '#E4A9AB',
    },
    {
      icon: TrendingUp,
      label: 'Últimas Evoluções',
      value: stats.evolucosRecentes,
      color: '#D4AF7A',
    },
    {
      icon: AlertCircle,
      label: 'Reavaliações Pendentes',
      value: stats.pacientesReavaliacao,
      color: '#E4A9AB',
    },
  ]

  return (
    <div className="space-y-8 pb-8">
      {/* Saudação Personalizada */}
      <div className="space-y-2">
        <h1 className="text-4xl font-bold text-gray-900">
          Bem-vinda, {userName || 'Thamiris Escobar'}
        </h1>
        <p className="text-lg text-gray-600">
          Psicopedagogia Clínica • ABA • Neuromodulação
        </p>
      </div>

      {/* Atalhos Rápidos */}
      <div>
        <h2 className="text-sm font-semibold text-gray-600 mb-4 uppercase tracking-wide">
          Atalhos Rápidos
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {quickLinks.map((link) => {
            const Icon = link.icon
            return (
              <button
                key={link.label}
                onClick={() => onNavigate?.(link.action)}
                className="group relative overflow-hidden rounded-lg border border-gray-200 bg-white p-4 transition-all hover:border-gray-300 hover:shadow-md"
              >
                <div className="flex flex-col items-center gap-2">
                  <div
                    className="rounded-lg p-2 transition-all group-hover:scale-110"
                    style={{
                      backgroundColor: `color-mix(in oklch, ${link.color} 15%, transparent)`,
                    }}
                  >
                    <Icon
                      className="size-5"
                      style={{ color: link.color }}
                    />
                  </div>
                  <span className="text-center text-xs font-medium text-gray-700">
                    {link.label}
                  </span>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Estatísticas */}
      <div>
        <h2 className="text-sm font-semibold text-gray-600 mb-4 uppercase tracking-wide">
          Sua Clínica Hoje
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards.map((stat) => {
            const Icon = stat.icon
            return (
              <Card key={stat.label} className="border-gray-200">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-sm text-gray-600 font-medium">
                        {stat.label}
                      </p>
                      <p className="text-3xl font-bold mt-2 text-gray-900">
                        {stat.value}
                      </p>
                    </div>
                    <div
                      className="rounded-lg p-3"
                      style={{
                        backgroundColor: `color-mix(in oklch, ${stat.color} 15%, transparent)`,
                      }}
                    >
                      <Icon
                        className="size-6"
                        style={{ color: stat.color }}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>

      {/* Mensagem Motivacional */}
      <div className="bg-gradient-to-r from-pink-50 to-blue-50 rounded-lg border border-gray-200 p-6">
        <p className="text-center text-gray-700 italic leading-relaxed">
          "Cada criança aprende de uma forma única. Nosso papel é descobrir o 
          melhor caminho para seu desenvolvimento."
        </p>
      </div>
    </div>
  )
}
