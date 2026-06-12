"use client"

import { useState } from "react"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Plus,
  Search,
  MoreVertical,
  Pencil,
  Trash2,
  Phone,
  Mail,
  Activity,
} from "lucide-react"
import { useClinica } from "@/lib/store"
import type { Paciente } from "@/lib/types"
import {
  calcularIdade,
  formatarData,
  iniciais,
} from "@/lib/helpers"
import { TecnicaBadge } from "@/components/tecnica-badge"
import { StatusBadge } from "@/components/status-badge"
import { PacienteForm } from "@/components/paciente-form"
import { Separator } from "@/components/ui/separator"
import { toast } from "sonner"

export function PacientesView({
  onVerSessoes,
}: {
  onVerSessoes: (pacienteId: string) => void
}) {
  const { pacientes, sessoes, removePaciente } = useClinica()
  const [busca, setBusca] = useState("")
  const [formOpen, setFormOpen] = useState(false)
  const [editando, setEditando] = useState<Paciente | undefined>()
  const [detalhe, setDetalhe] = useState<Paciente | undefined>()

  const filtrados = pacientes.filter(
    (p) =>
      p.nome.toLowerCase().includes(busca.toLowerCase()) ||
      p.diagnostico.toLowerCase().includes(busca.toLowerCase()),
  )

  function novoPaciente() {
    setEditando(undefined)
    setFormOpen(true)
  }

  function editar(p: Paciente) {
    setEditando(p)
    setFormOpen(true)
    setDetalhe(undefined)
  }

  function excluir(p: Paciente) {
    removePaciente(p.id)
    setDetalhe(undefined)
    toast.success("Paciente removido.")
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
        <Button onClick={novoPaciente} className="gap-2">
          <Plus className="size-4" />
          Novo paciente
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtrados.map((p) => {
          const totalSessoes = sessoes.filter(
            (s) => s.pacienteId === p.id,
          ).length
          return (
            <Card
              key={p.id}
              className="cursor-pointer transition hover:border-primary/40 hover:shadow-md"
              onClick={() => setDetalhe(p)}
            >
              <CardHeader className="flex-row items-start gap-3 space-y-0">
                <Avatar className="size-11">
                  <AvatarFallback className="bg-primary/15 font-semibold text-primary">
                    {iniciais(p.nome)}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <CardTitle className="truncate text-base">{p.nome}</CardTitle>
                  <CardDescription className="truncate">
                    {p.diagnostico}
                  </CardDescription>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger
                    asChild
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Button variant="ghost" size="icon" className="size-8">
                      <MoreVertical className="size-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    align="end"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <DropdownMenuItem onClick={() => editar(p)}>
                      <Pencil className="size-4" />
                      Editar
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      variant="destructive"
                      onClick={() => excluir(p)}
                    >
                      <Trash2 className="size-4" />
                      Excluir
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {p.tecnicas.map((t) => (
                    <TecnicaBadge key={t} tecnica={t} />
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <StatusBadge status={p.status} />
                  <span className="text-xs text-muted-foreground">
                    {totalSessoes} sessões
                  </span>
                </div>
              </CardContent>
            </Card>
          )
        })}
        {filtrados.length === 0 && (
          <p className="col-span-full py-10 text-center text-sm text-muted-foreground">
            Nenhum paciente encontrado.
          </p>
        )}
      </div>

      <PacienteForm
        open={formOpen}
        onOpenChange={setFormOpen}
        paciente={editando}
      />

      <Sheet
        open={!!detalhe}
        onOpenChange={(o) => !o && setDetalhe(undefined)}
      >
        <SheetContent className="overflow-y-auto sm:max-w-md">
          {detalhe && (
            <>
              <SheetHeader>
                <div className="flex items-center gap-3">
                  <Avatar className="size-12">
                    <AvatarFallback className="bg-primary/15 font-semibold text-primary">
                      {iniciais(detalhe.nome)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <SheetTitle>{detalhe.nome}</SheetTitle>
                    <SheetDescription>
                      {calcularIdade(detalhe.dataNascimento)} anos
                    </SheetDescription>
                  </div>
                </div>
              </SheetHeader>

              <div className="flex flex-col gap-5 px-4 pb-4">
                <div className="flex flex-wrap items-center gap-2">
                  <StatusBadge status={detalhe.status} />
                  {detalhe.tecnicas.map((t) => (
                    <TecnicaBadge key={t} tecnica={t} />
                  ))}
                </div>

                <Separator />

                <div className="grid gap-3 text-sm">
                  <Info label="Diagnóstico" valor={detalhe.diagnostico} />
                  <Info
                    label="Queixa principal"
                    valor={detalhe.queixaPrincipal}
                  />
                  <Info
                    label="Início do tratamento"
                    valor={formatarData(detalhe.dataInicio)}
                  />
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Phone className="size-4" />
                    <span>{detalhe.telefone || "—"}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Mail className="size-4" />
                    <span className="truncate">{detalhe.email || "—"}</span>
                  </div>
                </div>

                {detalhe.observacoes && (
                  <>
                    <Separator />
                    <div>
                      <p className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                        Observações
                      </p>
                      <p className="text-sm">{detalhe.observacoes}</p>
                    </div>
                  </>
                )}

                <Separator />

                <div className="flex flex-col gap-2">
                  <Button
                    variant="outline"
                    className="gap-2"
                    onClick={() => {
                      onVerSessoes(detalhe.id)
                      setDetalhe(undefined)
                    }}
                  >
                    <Activity className="size-4" />
                    Ver sessões
                  </Button>
                  <Button
                    className="gap-2"
                    onClick={() => editar(detalhe)}
                  >
                    <Pencil className="size-4" />
                    Editar paciente
                  </Button>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  )
}

function Info({ label, valor }: { label: string; valor: string }) {
  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
      <p className="text-sm">{valor || "—"}</p>
    </div>
  )
}
