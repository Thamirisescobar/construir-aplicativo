'use client'

import { useEffect, useState } from 'react'
import { getAgendamentos, getPacientes } from '@/app/actions/clinica'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { FormAgendamentoRecorrente } from '@/components/form-agendamento-recorrente'
import { Plus } from 'lucide-react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

export function AgendaView() {
  const [loading, setLoading] = useState(true)
  const [agendamentos, setAgendamentos] = useState<any[]>([])
  const [pacientes, setPacientes] = useState<any[]>([])
  const [filtroRecorrencia, setFiltroRecorrencia] = useState<'todos' | 'recorrentes' | 'unicos'>('todos')
  const [pacienteSelecionado, setPacienteSelecionado] = useState<string>('')
  const [modalAberto, setModalAberto] = useState(false)

  useEffect(() => {
    async function carregarDados() {
      try {
        const [agendamentosData, pacientesData] = await Promise.all([
          getAgendamentos(),
          getPacientes(),
        ])
        setAgendamentos(agendamentosData)
        setPacientes(pacientesData)
      } catch (error) {
        console.error('[v0] Erro ao carregar dados:', error)
      } finally {
        setLoading(false)
      }
    }
    carregarDados()
  }, [])

  const agendamentosFiltrados = agendamentos.filter((a) => {
    if (filtroRecorrencia === 'recorrentes' && !a.recorrencia) return false
    if (filtroRecorrencia === 'unicos' && a.recorrencia) return false
    return true
  })

  if (loading) {
    return <div className="text-center py-8">Carregando agenda...</div>
  }

  return (
    <div className="space-y-6">
      {/* Cabeçalho com Botão */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Agenda</h2>
        <Dialog open={modalAberto} onOpenChange={setModalAberto}>
          <DialogTrigger asChild>
            <Button className="bg-pink-500 hover:bg-pink-600 flex gap-2">
              <Plus className="w-4 h-4" />
              Novo Agendamento Recorrente
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Criar Agendamento Recorrente</DialogTitle>
            </DialogHeader>
            {!pacienteSelecionado ? (
              <div className="space-y-4">
                <p className="text-sm text-gray-600">Selecione um paciente para continuar:</p>
                <Select value={pacienteSelecionado} onValueChange={setPacienteSelecionado}>
                  <SelectTrigger>
                    <SelectValue placeholder="Escolha um paciente..." />
                  </SelectTrigger>
                  <SelectContent>
                    {pacientes.map((p) => (
                      <SelectItem key={p.id} value={p.id}>
                        {p.nome}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            ) : (
              <FormAgendamentoRecorrente
                pacienteId={pacienteSelecionado}
                pacienteNome={pacientes.find((p) => p.id === pacienteSelecionado)?.nome || ''}
                onSucesso={() => {
                  setAgendamentos((prev) => [...prev])
                  setPacienteSelecionado('')
                }}
                onFechar={() => {
                  setModalAberto(false)
                  setPacienteSelecionado('')
                }}
              />
            )}
          </DialogContent>
        </Dialog>
      </div>

      {/* Filtros */}
      <div className="flex gap-2">
        <Button
          variant={filtroRecorrencia === 'todos' ? 'default' : 'outline'}
          onClick={() => setFiltroRecorrencia('todos')}
          size="sm"
        >
          Todos
        </Button>
        <Button
          variant={filtroRecorrencia === 'recorrentes' ? 'default' : 'outline'}
          onClick={() => setFiltroRecorrencia('recorrentes')}
          size="sm"
        >
          Recorrentes
        </Button>
        <Button
          variant={filtroRecorrencia === 'unicos' ? 'default' : 'outline'}
          onClick={() => setFiltroRecorrencia('unicos')}
          size="sm"
        >
          Únicos
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Agendamentos ({agendamentosFiltrados.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Data</TableHead>
                  <TableHead>Hora</TableHead>
                  <TableHead>Técnica</TableHead>
                  <TableHead>Recorrência</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {agendamentosFiltrados.map((a) => (
                  <TableRow key={a.id}>
                    <TableCell>{a.data}</TableCell>
                    <TableCell>{a.hora}</TableCell>
                    <TableCell>{a.tecnica}</TableCell>
                    <TableCell>
                      {a.recorrencia ? (
                        <Badge className="bg-blue-100 text-blue-800">
                          {a.semanas} sem - {JSON.parse(a.diasSemana || '[]').length}x/sem
                        </Badge>
                      ) : (
                        <Badge variant="outline">Único</Badge>
                      )}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          a.status === 'concluido' ? 'secondary' : 'default'
                        }
                      >
                        {a.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
                {agendamentosFiltrados.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={5} className="py-10 text-center text-sm text-muted-foreground">
                      Nenhum agendamento encontrado.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
