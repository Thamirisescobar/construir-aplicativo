'use client'

import { useEffect, useState } from 'react'
import { getPacientes, getSessoes } from '@/app/actions/clinica'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from 'recharts'
import { Users, Activity, CalendarClock, TrendingUp } from 'lucide-react'
import { CORES_TECNICA } from '@/lib/helpers'
import { WelcomeSection } from '@/components/welcome-section'

function MetricCard({
  titulo,
  valor,
  sub,
  icon: Icon,
  cor,
}: {
  titulo: string
  valor: string | number
  sub: string
  icon: typeof Users
  cor: string
}) {
  return (
    <Card>
      <CardContent className="flex items-center gap-4 p-5">
        <div
          className="flex size-12 shrink-0 items-center justify-center rounded-2xl"
          style={{
            backgroundColor: `color-mix(in oklch, ${cor} 18%, transparent)`,
          }}
        >
          <Icon className="size-6" style={{ color: cor }} />
        </div>
        <div className="flex-1">
          <p className="text-sm font-medium text-muted-foreground">{titulo}</p>
          <p className="text-2xl font-bold">{valor}</p>
          <p className="text-xs text-muted-foreground">{sub}</p>
        </div>
      </CardContent>
    </Card>
  )
}

export function DashboardView({ onNavigate }: { onNavigate?: (view: string) => void } = {}) {
  const [loading, setLoading] = useState(true)
  const [pacientes, setPacientes] = useState<any[]>([])
  const [sessoes, setSessoes] = useState<any[]>([])

  useEffect(() => {
    async function carregarDados() {
      try {
        const [pacs, sess] = await Promise.all([
          getPacientes(),
          getSessoes(),
        ])
        setPacientes(pacs)
        setSessoes(sess)
      } catch (error) {
        console.error('[v0] Erro ao carregar dados:', error)
      } finally {
        setLoading(false)
      }
    }
    carregarDados()
  }, [])

  if (loading) {
    return <div className="text-center py-8">Carregando dados...</div>
  }

  const pacientesAtivos = pacientes.filter((p) => p.status === 'ativo').length
  const totalSessoes = sessoes.length
  const tecnicasUsadas = new Set(sessoes.map((s) => s.tecnica)).size

  // Agrupar sessões por técnica
  const sessoesPorTecnica = sessoes.reduce(
    (acc, s) => {
      const existing = acc.find((x) => x.tecnica === s.tecnica)
      if (existing) existing.count++
      else acc.push({ tecnica: s.tecnica, count: 1 })
      return acc
    },
    [] as { tecnica: string; count: number }[]
  )

  // Status dos pacientes
  const statusPacientes = pacientes.reduce(
    (acc, p) => {
      const existing = acc.find((x) => x.status === p.status)
      if (existing) existing.count++
      else acc.push({ status: p.status, count: 1 })
      return acc
    },
    [] as { status: string; count: number }[]
  )

  return (
    <div className="space-y-6">
      {/* Seção de Boas-vindas */}
      <WelcomeSection onNavigate={onNavigate} />

      {/* Divisor */}
      <div className="border-t border-gray-200" />

      {/* Análise Detalhada */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-6">Análise Detalhada</h2>

        {/* Cards de Métricas */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-6">
        <MetricCard
          titulo="Pacientes Ativos"
          valor={pacientesAtivos}
          sub={`${pacientes.length} no total`}
          icon={Users}
          cor="oklch(0.68 0.13 195)"
        />
        <MetricCard
          titulo="Sessões Realizadas"
          valor={totalSessoes}
          sub="Até agora"
          icon={Activity}
          cor="oklch(0.72 0.16 45)"
        />
        <MetricCard
          titulo="Agendamentos"
          valor="—"
          sub="Próximos 7 dias"
          icon={CalendarClock}
          cor="oklch(0.7 0.15 290)"
        />
        <MetricCard
          titulo="Técnicas em Uso"
          valor={tecnicasUsadas}
          sub={`De ${6} disponíveis`}
          icon={TrendingUp}
          cor="oklch(0.72 0.15 145)"
        />
        </div>

        {/* Gráficos */}
        <div className="grid gap-6 lg:grid-cols-2">
        {/* Gráfico de Sessões por Técnica */}
        <Card>
          <CardHeader>
            <CardTitle>Sessões por Técnica</CardTitle>
            <CardDescription>
              Distribuição de sessões realizadas
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={sessoesPorTecnica}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis
                  dataKey="tecnica"
                  tick={{ fontSize: 12 }}
                  stroke="var(--muted-foreground)"
                />
                <YAxis tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--card)',
                    border: '1px solid var(--border)',
                  }}
                />
                <Bar dataKey="count" fill="oklch(0.68 0.13 195)" radius={4} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Gráfico de Status dos Pacientes */}
        <Card>
          <CardHeader>
            <CardTitle>Status dos Pacientes</CardTitle>
            <CardDescription>Distribuição por situação</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={statusPacientes}
                  dataKey="count"
                  nameKey="status"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label={(entry) => `${entry.status}: ${entry.count}`}
                >
                  <Cell fill="oklch(0.68 0.13 195)" />
                  <Cell fill="oklch(0.72 0.16 45)" />
                  <Cell fill="oklch(0.65 0.15 290)" />
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--card)',
                    border: '1px solid var(--border)',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
      </div>
    </div>
  )
}
