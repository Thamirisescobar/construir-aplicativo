"use client"

import { useState, useMemo } from "react"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Plus, Clock, MoreVertical, Check, X, CheckCheck } from "lucide-react"
import { useClinica } from "@/lib/store"
import { formatarData, iniciais } from "@/lib/helpers"
import { TecnicaBadge } from "@/components/tecnica-badge"
import { StatusBadge } from "@/components/status-badge"
import { AgendamentoForm } from "@/components/agendamento-form"
import type { StatusAgendamento } from "@/lib/types"
import { toast } from "sonner"

export function AgendaView() {
  const { pacientes, agendamentos, updateAgendamento, removeAgendamento } =
    useClinica()
  const [formOpen, setFormOpen] = useState(false)

  const grupos = useMemo(() => {
    const ordenados = [...agendamentos].sort((a, b) =>
      (a.data + a.hora).localeCompare(b.data + b.hora),
    )
    const mapa = new Map<string, typeof ordenados>()
    for (const a of ordenados) {
      const arr = mapa.get(a.data) ?? []
      arr.push(a)
      mapa.set(a.data, arr)
    }
    return Array.from(mapa.entries())
  }, [agendamentos])

  const hoje = new Date().toISOString().slice(0, 10)

  function mudarStatus(id: string, status: StatusAgendamento) {
    updateAgendamento(id, { status })
    toast.success("Status atualizado.")
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {agendamentos.length} agendamentos
        </p>
        <Button onClick={() => setFormOpen(true)} className="gap-2">
          <Plus className="size-4" />
          Novo agendamento
        </Button>
      </div>

      {grupos.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center text-sm text-muted-foreground">
            Nenhum agendamento. Crie o primeiro!
          </CardContent>
        </Card>
      )}

      <div className="flex flex-col gap-5">
        {grupos.map(([data, itens]) => (
          <Card key={data}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                {formatarData(data)}
                {data === hoje && (
                  <span className="rounded-full bg-accent/15 px-2 py-0.5 text-xs font-medium text-accent">
                    Hoje
                  </span>
                )}
              </CardTitle>
              <CardDescription>{itens.length} sessão(ões)</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              {itens.map((a) => {
                const p = pacientes.find((x) => x.id === a.pacienteId)
                return (
                  <div
                    key={a.id}
                    className="flex items-center gap-3 rounded-xl border border-border p-3"
                  >
                    <div className="flex w-16 shrink-0 flex-col items-center justify-center rounded-lg bg-secondary py-1.5">
                      <Clock className="size-3.5 text-muted-foreground" />
                      <span className="text-sm font-semibold text-secondary-foreground">
                        {a.hora}
                      </span>
                    </div>
                    <Avatar className="size-9">
                      <AvatarFallback className="bg-primary/15 text-xs font-semibold text-primary">
                        {iniciais(p?.nome ?? "?")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{p?.nome}</p>
                      <div className="mt-1">
                        <TecnicaBadge tecnica={a.tecnica} />
                      </div>
                    </div>
                    <StatusBadge status={a.status} tipo="agendamento" />
                    <DropdownMenu>
                      <DropdownMenuTrigger
                        render={
                          <Button variant="ghost" size="icon" className="size-8">
                            <MoreVertical className="size-4" />
                          </Button>
                        }
                      />
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem
                          onClick={() => mudarStatus(a.id, "confirmado")}
                        >
                          <Check className="size-4" />
                          Confirmar
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => mudarStatus(a.id, "concluido")}
                        >
                          <CheckCheck className="size-4" />
                          Marcar como concluído
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => mudarStatus(a.id, "cancelado")}
                        >
                          <X className="size-4" />
                          Cancelar
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          variant="destructive"
                          onClick={() => {
                            removeAgendamento(a.id)
                            toast.success("Agendamento removido.")
                          }}
                        >
                          Excluir
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                )
              })}
            </CardContent>
          </Card>
        ))}
      </div>

      <AgendamentoForm open={formOpen} onOpenChange={setFormOpen} />
    </div>
  )
}
