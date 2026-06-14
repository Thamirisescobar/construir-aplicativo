'use client'

import { useEffect, useState } from 'react'
import { getPacientes, getAnamnesePorPaciente } from '@/app/actions/clinica'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Search } from 'lucide-react'

export function AnamneseView() {
  const [loading, setLoading] = useState(true)
  const [pacientes, setPacientes] = useState<any[]>([])
  const [anamnesses, setAnamnesses] = useState<Map<string, any>>(new Map())
  const [busca, setBusca] = useState('')

  useEffect(() => {
    async function carregarDados() {
      try {
        const pacs = await getPacientes()
        setPacientes(pacs)

        // Carregar anamnesses para cada paciente
        const anamMap = new Map()
        for (const p of pacs) {
          const an = await getAnamnesePorPaciente(p.id)
          if (an) anamMap.set(p.id, an)
        }
        setAnamnesses(anamMap)
      } catch (error) {
        console.error('[v0] Erro ao carregar anamnesses:', error)
      } finally {
        setLoading(false)
      }
    }
    carregarDados()
  }, [])

  if (loading) {
    return <div className="text-center py-8">Carregando anamnesses...</div>
  }

  const pacientesFiltrados = pacientes.filter((p) =>
    p.nome.toLowerCase().includes(busca.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div className="flex gap-2">
        <Search className="size-4 text-muted-foreground mt-2" />
        <Input
          placeholder="Buscar paciente..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          className="flex-1"
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Anamnesses</CardTitle>
          <CardDescription>
            Status de preenchimento de anamnesses dos pacientes
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Paciente</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Data Preenchimento</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pacientesFiltrados.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={3} className="text-center text-muted-foreground">
                      Nenhum paciente encontrado
                    </TableCell>
                  </TableRow>
                ) : (
                  pacientesFiltrados.map((p) => {
                    const anamnese = anamnesses.get(p.id)
                    return (
                      <TableRow key={p.id}>
                        <TableCell className="font-medium">{p.nome}</TableCell>
                        <TableCell>
                          <Badge
                            variant={anamnese ? 'default' : 'secondary'}
                          >
                            {anamnese ? 'Preenchida' : 'Não preenchida'}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {anamnese?.dataPreenchimento || '—'}
                        </TableCell>
                      </TableRow>
                    )
                  })
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
