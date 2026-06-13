'use client'

import { useEffect, useState } from 'react'
import { getSessoes } from '@/app/actions/clinica'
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
import { TecnicaBadge } from '@/components/tecnica-badge'

export function SessoesView({
  filtroPacienteInicial,
}: {
  filtroPacienteInicial?: string
}) {
  const [loading, setLoading] = useState(true)
  const [sessoes, setSessoes] = useState<any[]>([])

  useEffect(() => {
    async function carregarSessoes() {
      try {
        const dados = await getSessoes()
        setSessoes(dados.sort((a, b) => b.data.localeCompare(a.data)))
      } catch (error) {
        console.error('[v0] Erro ao carregar sessões:', error)
      } finally {
        setLoading(false)
      }
    }
    carregarSessoes()
  }, [])

  if (loading) {
    return <div className="text-center py-8">Carregando sessões...</div>
  }

  return (
    <div className="flex flex-col gap-5">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            Histórico de sessões
            <span className="ml-2 text-sm font-normal text-muted-foreground">
              ({sessoes.length})
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent className="px-0 sm:px-6">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Data</TableHead>
                  <TableHead>Nº</TableHead>
                  <TableHead>Técnica</TableHead>
                  <TableHead>Duração</TableHead>
                  <TableHead>Avaliação</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sessoes.map((s) => (
                  <TableRow key={s.id}>
                    <TableCell className="whitespace-nowrap">{s.data}</TableCell>
                    <TableCell>{s.numeroSessao}ª</TableCell>
                    <TableCell>
                      <TecnicaBadge tecnica={s.tecnica} />
                    </TableCell>
                    <TableCell>{s.duracaoMin} min</TableCell>
                    <TableCell>{s.escalaValor}/100</TableCell>
                  </TableRow>
                ))}
                {sessoes.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={5} className="py-10 text-center text-sm text-muted-foreground">
                      Nenhuma sessão registrada.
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
