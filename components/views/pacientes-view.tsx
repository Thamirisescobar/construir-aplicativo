'use client'

import { useEffect, useState } from 'react'
import { getPacientes } from '@/app/actions/clinica'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Search } from 'lucide-react'
import { TecnicaBadge } from '@/components/tecnica-badge'
import { StatusBadge } from '@/components/status-badge'
import { iniciais } from '@/lib/helpers'

export function PacientesView({
  onVerSessoes,
}: {
  onVerSessoes?: (pacienteId: string) => void
}) {
  const [loading, setLoading] = useState(true)
  const [pacientes, setPacientes] = useState<any[]>([])
  const [busca, setBusca] = useState('')

  useEffect(() => {
    async function carregarPacientes() {
      try {
        const dados = await getPacientes()
        setPacientes(dados)
      } catch (error) {
        console.error('[v0] Erro ao carregar pacientes:', error)
      } finally {
        setLoading(false)
      }
    }
    carregarPacientes()
  }, [])

  const filtrados = pacientes.filter((p) =>
    p.nome.toLowerCase().includes(busca.toLowerCase()) ||
    (p.diagnostico || '').toLowerCase().includes(busca.toLowerCase())
  )

  if (loading) {
    return <div className="text-center py-8">Carregando pacientes...</div>
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar por nome ou diagnóstico"
            className="pl-9"
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtrados.map((p) => (
          <Card
            key={p.id}
            className="cursor-pointer transition hover:border-primary/40 hover:shadow-md"
          >
            <CardHeader className="flex-row items-start gap-3 space-y-0">
              <Avatar className="size-11">
                <AvatarFallback className="bg-primary/15 font-semibold text-primary">
                  {iniciais(p.nome)}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <CardTitle className="truncate text-base">{p.nome}</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              <div className="flex flex-wrap gap-1.5">
                {JSON.parse(p.tecnicas || '[]').map((t: string) => (
                  <TecnicaBadge key={t} tecnica={t} />
                ))}
              </div>
              <div className="flex items-center justify-between">
                <StatusBadge status={p.status} />
              </div>
            </CardContent>
          </Card>
        ))}
        {filtrados.length === 0 && (
          <p className="col-span-full py-10 text-center text-sm text-muted-foreground">
            Nenhum paciente encontrado.
          </p>
        )}
      </div>
    </div>
  )
}

