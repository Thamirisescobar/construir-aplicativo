'use client'

import { useEffect, useState } from 'react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  obterDashboardFinanceiro,
  obterFaturamentos,
} from '@/app/actions/faturamento'
import { CardFaturamento } from '@/components/card-faturamento'
import { FormFaturamento } from '@/components/form-faturamento'
import { useClinica } from '@/lib/store'
import {
  TrendingUp,
  DollarSign,
  Users,
  AlertTriangle,
  Plus,
  Calendar,
} from 'lucide-react'
import { formatCurrency, formatDate } from '@/lib/utils'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'

interface DashboardFinanceiro {
  receitaMes: number
  receitaAnual: number
  pacientesAtivos: number
  inadimplencia: number
  totalFaturamentos: number
  pagos: number
  pendentes: number
}

export function DashboardFinanceiroView() {
  const { pacientes } = useClinica()
  const [dashboard, setDashboard] = useState<DashboardFinanceiro | null>(null)
  const [faturamentos, setFaturamentos] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [filtro, setFiltro] = useState<'todos' | 'pendentes' | 'pagos'>('todos')
  const [pacienteSelecionado, setPacienteSelecionado] = useState<string | null>(
    null
  )

  const carregarDados = async () => {
    try {
      const [dash, fats] = await Promise.all([
        obterDashboardFinanceiro(),
        obterFaturamentos(),
      ])

      setDashboard(dash)
      setFaturamentos(fats)
    } catch (error) {
      console.error('Erro ao carregar dados financeiros:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    carregarDados()
  }, [])

  const faturamentosFiltrados = faturamentos.filter((f) => {
    if (filtro === 'pendentes') return f.status === 'pendente'
    if (filtro === 'pagos') return f.status === 'pago'
    return true
  })

  const KPICard = ({
    icon: Icon,
    titulo,
    valor,
    subtitulo,
    cor,
  }: {
    icon: React.ReactNode
    titulo: string
    valor: string | number
    subtitulo?: string
    cor: string
  }) => (
    <Card
      className={`p-6 border-l-4 ${cor}`}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground mb-1">{titulo}</p>
          <p className="text-3xl font-bold">{valor}</p>
          {subtitulo && (
            <p className="text-xs text-muted-foreground mt-2">{subtitulo}</p>
          )}
        </div>
        <div className="text-primary opacity-20 text-4xl">{Icon}</div>
      </div>
    </Card>
  )

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <p className="text-muted-foreground">Carregando dados financeiros...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Financeiro</h1>
          <p className="text-muted-foreground mt-1">
            Gerencie faturamentos e acompanhe a saúde financeira
          </p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Novo Faturamento
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Criar Faturamento</DialogTitle>
              <DialogDescription>
                Registre um novo serviço a ser faturado
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium">Selecione um Paciente</label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-2 max-h-60 overflow-y-auto">
                  {pacientes.map((p) => (
                    <Button
                      key={p.id}
                      variant={
                        pacienteSelecionado === p.id ? 'default' : 'outline'
                      }
                      onClick={() => setPacienteSelecionado(p.id)}
                      className="justify-start"
                    >
                      {p.nome}
                    </Button>
                  ))}
                </div>
              </div>

              {pacienteSelecionado && (
                <FormFaturamento
                  pacienteId={pacienteSelecionado}
                  pacienteNome={
                    pacientes.find((p) => p.id === pacienteSelecionado)?.nome ||
                    ''
                  }
                  onSuccess={() => {
                    carregarDados()
                    setPacienteSelecionado(null)
                  }}
                />
              )}
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard
          icon={<DollarSign className="w-8 h-8" />}
          titulo="Receita do Mês"
          valor={formatCurrency(dashboard?.receitaMes || 0)}
          subtitulo={`${dashboard?.pagos || 0} faturamentos pagos`}
          cor="border-green-500"
        />

        <KPICard
          icon={<TrendingUp className="w-8 h-8" />}
          titulo="Receita Anual"
          valor={formatCurrency(dashboard?.receitaAnual || 0)}
          subtitulo={`${dashboard?.totalFaturamentos || 0} total de faturamentos`}
          cor="border-blue-500"
        />

        <KPICard
          icon={<Users className="w-8 h-8" />}
          titulo="Pacientes Ativos"
          valor={dashboard?.pacientesAtivos || 0}
          subtitulo="Com faturamentos registrados"
          cor="border-purple-500"
        />

        <KPICard
          icon={<AlertTriangle className="w-8 h-8" />}
          titulo="Inadimplência"
          valor={formatCurrency(dashboard?.inadimplencia || 0)}
          subtitulo={`${dashboard?.pendentes || 0} pendentes`}
          cor="border-red-500"
        />
      </div>

      {/* Faturamentos */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Calendar className="w-6 h-6 text-primary" />
            Faturamentos
          </h2>
          <Badge variant="outline">{faturamentosFiltrados.length}</Badge>
        </div>

        <Tabs defaultValue="todos" onValueChange={(v) => setFiltro(v as any)}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="todos">Todos</TabsTrigger>
            <TabsTrigger value="pendentes">
              Pendentes ({dashboard?.pendentes || 0})
            </TabsTrigger>
            <TabsTrigger value="pagos">
              Pagos ({dashboard?.pagos || 0})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="todos" className="space-y-3 mt-4">
            {faturamentosFiltrados.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                Nenhum faturamento encontrado
              </div>
            ) : (
              faturamentosFiltrados.map((f) => (
                <CardFaturamento
                  key={f.id}
                  faturamento={f}
                  pacienteNome={pacientes.find((p) => p.id === f.pacienteId)?.nome}
                  onStatusChange={carregarDados}
                />
              ))
            )}
          </TabsContent>

          <TabsContent value="pendentes" className="space-y-3 mt-4">
            {faturamentosFiltrados.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                Nenhum faturamento pendente
              </div>
            ) : (
              faturamentosFiltrados.map((f) => (
                <CardFaturamento
                  key={f.id}
                  faturamento={f}
                  pacienteNome={pacientes.find((p) => p.id === f.pacienteId)?.nome}
                  onStatusChange={carregarDados}
                />
              ))
            )}
          </TabsContent>

          <TabsContent value="pagos" className="space-y-3 mt-4">
            {faturamentosFiltrados.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                Nenhum faturamento pago
              </div>
            ) : (
              faturamentosFiltrados.map((f) => (
                <CardFaturamento
                  key={f.id}
                  faturamento={f}
                  pacienteNome={pacientes.find((p) => p.id === f.pacienteId)?.nome}
                  onStatusChange={carregarDados}
                />
              ))
            )}
          </TabsContent>
        </Tabs>
      </Card>
    </div>
  )
}
