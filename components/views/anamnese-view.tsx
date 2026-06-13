"use client"

import { useState } from "react"
import { useClinica } from "@/lib/store"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { AnamneseForm } from "@/components/anamnese-form"
import { VisualizadorAnamnese } from "@/components/visualizador-anamnese"
import { Plus, Search, MoreVertical, Eye, Pencil, Link, Trash2 } from "lucide-react"
import { toast } from "sonner"

export function AnamneseView() {
  const { pacientes, anamnesses, removeAnamnese } = useClinica()
  const [busca, setBusca] = useState("")
  const [anamneseFormOpen, setAnamneseFormOpen] = useState(false)
  const [anamneseVisualizarOpen, setAnamneseVisualizarOpen] = useState(false)
  const [selectedPaciente, setSelectedPaciente] = useState<string | null>(null)
  const [selectedAnamnese, setSelectedAnamnese] = useState<string | null>(null)

  const handleNovaAnamnese = (pacienteId: string) => {
    setSelectedPaciente(pacienteId)
    setSelectedAnamnese(null)
    setAnamneseFormOpen(true)
  }

  const handleEditarAnamnese = (pacienteId: string, anamneseId: string) => {
    setSelectedPaciente(pacienteId)
    setSelectedAnamnese(anamneseId)
    setAnamneseFormOpen(true)
  }

  const handleVisualizarAnamnese = (anamneseId: string) => {
    setSelectedAnamnese(anamneseId)
    setAnamneseVisualizarOpen(true)
  }

  const handleGerarLink = (anamneseId: string) => {
    const anamnese = anamnesses.find((a) => a.id === anamneseId)
    if (!anamnese) return

    const linkBase = `${window.location.origin}/preenchimento-anamnese`
    const linkComToken = `${linkBase}?token=${anamneseId}`

    navigator.clipboard.writeText(linkComToken)
    toast.success("Link copiado para a área de transferência!")
  }

  const handleRemoverAnamnese = (anamneseId: string) => {
    if (confirm("Tem certeza que deseja remover esta anamnese?")) {
      removeAnamnese(anamneseId)
      toast.success("Anamnese removida com sucesso!")
    }
  }

  const pacientesFiltrados = pacientes.filter((p) =>
    p.nome.toLowerCase().includes(busca.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Anamnese Psicopedagógica</h1>
        <p className="mt-2 text-muted-foreground">
          Gerencie as anamenses online dos pacientes
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Pacientes</CardTitle>
          <CardDescription>Selecione um paciente para criar ou editar anamnese</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Search className="size-4 text-muted-foreground" />
            <Input
              placeholder="Buscar paciente..."
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              className="flex-1"
            />
          </div>

          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Paciente</TableHead>
                  <TableHead>Anamnese</TableHead>
                  <TableHead>Data</TableHead>
                  <TableHead>Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pacientesFiltrados.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center text-muted-foreground">
                      Nenhum paciente encontrado
                    </TableCell>
                  </TableRow>
                ) : (
                  pacientesFiltrados.map((paciente) => {
                    const anamnese = (anamnesses || []).find((a) => a.pacienteId === paciente.id)
                    return (
                      <TableRow key={paciente.id}>
                        <TableCell className="font-medium">{paciente.nome}</TableCell>
                        <TableCell>
                          {anamnese ? (
                            <Badge variant="outline" className="bg-accent/20">
                              Preenchida
                            </Badge>
                          ) : (
                            <Badge variant="secondary">Não preenchida</Badge>
                          )}
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {anamnese
                            ? new Date(anamnese.dataPreenchimento).toLocaleDateString("pt-BR")
                            : "-"}
                        </TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger
                              render={
                                <Button variant="ghost" size="icon" className="size-8">
                                  <MoreVertical className="size-4" />
                                </Button>
                              }
                            />
                            <DropdownMenuContent align="end">
                              {!anamnese ? (
                                <>
                                  <button
                                    onClick={() => handleNovaAnamnese(paciente.id)}
                                    className="flex w-full items-center gap-2 px-2 py-1.5 text-sm hover:bg-accent/20"
                                  >
                                    <Plus className="size-4" />
                                    Nova Anamnese
                                  </button>
                                </>
                              ) : (
                                <>
                                  <button
                                    onClick={() => handleVisualizarAnamnese(anamnese.id)}
                                    className="flex w-full items-center gap-2 px-2 py-1.5 text-sm hover:bg-accent/20"
                                  >
                                    <Eye className="size-4" />
                                    Visualizar
                                  </button>
                                  <button
                                    onClick={() => handleEditarAnamnese(paciente.id, anamnese.id)}
                                    className="flex w-full items-center gap-2 px-2 py-1.5 text-sm hover:bg-accent/20"
                                  >
                                    <Pencil className="size-4" />
                                    Editar
                                  </button>
                                  <button
                                    onClick={() => handleGerarLink(anamnese.id)}
                                    className="flex w-full items-center gap-2 px-2 py-1.5 text-sm hover:bg-accent/20"
                                  >
                                    <Link className="size-4" />
                                    Gerar Link para Pais
                                  </button>
                                  <button
                                    onClick={() => handleRemoverAnamnese(anamnese.id)}
                                    className="flex w-full items-center gap-2 px-2 py-1.5 text-sm text-destructive hover:bg-destructive/10"
                                  >
                                    <Trash2 className="size-4" />
                                    Remover
                                  </button>
                                </>
                              )}
                            </DropdownMenuContent>
                          </DropdownMenu>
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

      {selectedPaciente && (
        <AnamneseForm
          pacienteId={selectedPaciente}
          pacienteNome={pacientes.find((p) => p.id === selectedPaciente)?.nome || ""}
          open={anamneseFormOpen}
          onOpenChange={setAnamneseFormOpen}
          anamneseExistente={
            selectedAnamnese
              ? anamnesses.find((a) => a.id === selectedAnamnese)
              : undefined
          }
        />
      )}

      {selectedAnamnese && (
        <VisualizadorAnamnese
          anamneseId={selectedAnamnese}
          open={anamneseVisualizarOpen}
          onOpenChange={setAnamneseVisualizarOpen}
        />
      )}
    </div>
  )
}
