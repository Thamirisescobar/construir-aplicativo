'use client'

import { useEffect, useState } from 'react'
import { getAgendamentos } from '@/app/actions/clinica'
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

export function AgendaView() {
  const [loading, setLoading] = useState(true)
  const [agendamentos, setAgendamentos] = useState<any[]>([])

  useEffect(() => {
    async function carregarAgendamentos() {
      try {
        const dados = await getAgendamentos()
        setAgendamentos(dados)
      } catch (error) {
        console.error('[v0] Erro ao carregar agendamentos:', error)
      } finally {
        setLoading(false)
      }
    }
    carregarAgendamentos()
  }, [])

  if (loading) {
    return <div className="text-center py-8">Carregando agenda...</div>
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Agendamentos ({agendamentos.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Data</TableHead>
                  <TableHead>Hora</TableHead>
                  <TableHead>Técnica</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {agendamentos.map((a) => (
                  <TableRow key={a.id}>
                    <TableCell>{a.data}</TableCell>
                    <TableCell>{a.hora}</TableCell>
                    <TableCell>{a.tecnica}</TableCell>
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
                {agendamentos.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={4} className="py-10 text-center text-sm text-muted-foreground">
                      Nenhum agendamento.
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
