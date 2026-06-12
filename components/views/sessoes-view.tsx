"use client"

import { useState, useMemo } from "react"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Plus, Trash2 } from "lucide-react"
import { useClinica } from "@/lib/store"
import { formatarData } from "@/lib/helpers"
import { TecnicaBadge } from "@/components/tecnica-badge"
import { SessaoForm } from "@/components/sessao-form"
import { Badge } from "@/components/ui/badge"
import { toast } from "sonner"

export function SessoesView({
  filtroPacienteInicial,
}: {
  filtroPacienteInicial?: string
}) {
  const { pacientes, sessoes, removeSessao } = useClinica()
  const [filtro, setFiltro] = useState(filtroPacienteInicial ?? "todos")
  const [formOpen, setFormOpen] = useState(false)

  const lista = useMemo(() => {
    return sessoes
      .filter((s) => filtro === "todos" || s.pacienteId === filtro)
      .sort((a, b) => b.data.localeCompare(a.data))
  }, [sessoes, filtro])

  function nomePaciente(id: string) {
    return pacientes.find((p) => p.id === id)?.nome ?? "—"
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Select value={filtro} onValueChange={(v) => setFiltro(v ?? "todos")}>
          <SelectTrigger className="w-full sm:w-64">
            <SelectValue>
              {(value: string) =>
                value === "todos"
                  ? "Todos os pacientes"
                  : pacientes.find((p) => p.id === value)?.nome ?? "Todos os pacientes"
              }
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="todos">Todos os pacientes</SelectItem>
            {pacientes.map((p) => (
              <SelectItem key={p.id} value={p.id}>
                {p.nome}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button onClick={() => setFormOpen(true)} className="gap-2">
          <Plus className="size-4" />
          Registrar sessão
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            Histórico de sessões
            <span className="ml-2 text-sm font-normal text-muted-foreground">
              ({lista.length})
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent className="px-0 sm:px-6">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Data</TableHead>
                  {filtro === "todos" && <TableHead>Paciente</TableHead>}
                  <TableHead>Nº</TableHead>
                  <TableHead>Técnica</TableHead>
                  <TableHead>Parâmetros</TableHead>
                  <TableHead>Avaliação</TableHead>
                  <TableHead className="w-10" />
                </TableRow>
              </TableHeader>
              <TableBody>
                {lista.map((s) => (
                  <TableRow key={s.id}>
                    <TableCell className="whitespace-nowrap">
                      {formatarData(s.data)}
                    </TableCell>
                    {filtro === "todos" && (
                      <TableCell className="font-medium">
                        {nomePaciente(s.pacienteId)}
                      </TableCell>
                    )}
                    <TableCell>{s.numeroSessao}ª</TableCell>
                    <TableCell>
                      <TecnicaBadge tecnica={s.tecnica} />
                    </TableCell>
                    <TableCell className="max-w-[220px]">
                      <div className="flex flex-col gap-0.5 text-xs text-muted-foreground">
                        <span>
                          {[s.intensidade, s.area].filter(Boolean).join(" · ") ||
                            "—"}
                        </span>
                        {s.parametros && (
                          <span className="truncate">{s.parametros}</span>
                        )}
                        <span>{s.duracaoMin} min</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col gap-1">
                        <Badge
                          variant="outline"
                          className="w-fit border-transparent bg-primary/15 text-primary"
                        >
                          {s.escalaValor}/100
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {s.escalaNome}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="size-8 text-muted-foreground hover:text-destructive"
                        onClick={() => {
                          removeSessao(s.id)
                          toast.success("Sessão removida.")
                        }}
                      >
                        <Trash2 className="size-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
                {lista.length === 0 && (
                  <TableRow>
                    <TableCell
                      colSpan={filtro === "todos" ? 7 : 6}
                      className="py-10 text-center text-sm text-muted-foreground"
                    >
                      Nenhuma sessão registrada.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <SessaoForm
        open={formOpen}
        onOpenChange={setFormOpen}
        pacienteIdInicial={filtro !== "todos" ? filtro : undefined}
      />
    </div>
  )
}
