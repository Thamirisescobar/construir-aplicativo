"use client"

import { useState, useEffect } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { TECNICAS, type Paciente, type StatusPaciente } from "@/lib/types"
import { TecnicaBadge } from "@/components/tecnica-badge"
import { useClinica } from "@/lib/store"
import { toast } from "sonner"

const VAZIO: Omit<Paciente, "id"> = {
  nome: "",
  dataNascimento: "",
  telefone: "",
  email: "",
  diagnostico: "",
  queixaPrincipal: "",
  tecnicas: [],
  status: "ativo",
  dataInicio: new Date().toISOString().slice(0, 10),
  observacoes: "",
}

export function PacienteForm({
  open,
  onOpenChange,
  paciente,
}: {
  open: boolean
  onOpenChange: (o: boolean) => void
  paciente?: Paciente
}) {
  const { addPaciente, updatePaciente } = useClinica()
  const [form, setForm] = useState<Omit<Paciente, "id">>(VAZIO)

  useEffect(() => {
    if (open) {
      if (paciente) {
        const { id, ...resto } = paciente
        setForm(resto)
      } else {
        setForm(VAZIO)
      }
    }
  }, [open, paciente])

  function toggleTecnica(t: (typeof TECNICAS)[number]) {
    setForm((f) => ({
      ...f,
      tecnicas: f.tecnicas.includes(t)
        ? f.tecnicas.filter((x) => x !== t)
        : [...f.tecnicas, t],
    }))
  }

  function salvar() {
    if (!form.nome.trim()) {
      toast.error("Informe o nome do paciente.")
      return
    }
    if (paciente) {
      updatePaciente(paciente.id, form)
      toast.success("Paciente atualizado.")
    } else {
      addPaciente(form)
      toast.success("Paciente cadastrado.")
    }
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {paciente ? "Editar paciente" : "Novo paciente"}
          </DialogTitle>
          <DialogDescription>
            Preencha os dados clínicos do paciente.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 py-2">
          <div className="grid gap-2">
            <Label htmlFor="nome">Nome completo</Label>
            <Input
              id="nome"
              value={form.nome}
              onChange={(e) => setForm({ ...form, nome: e.target.value })}
              placeholder="Ex.: Maria da Silva"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="nasc">Data de nascimento</Label>
              <Input
                id="nasc"
                type="date"
                value={form.dataNascimento}
                onChange={(e) =>
                  setForm({ ...form, dataNascimento: e.target.value })
                }
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="inicio">Início do tratamento</Label>
              <Input
                id="inicio"
                type="date"
                value={form.dataInicio}
                onChange={(e) =>
                  setForm({ ...form, dataInicio: e.target.value })
                }
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="tel">Telefone</Label>
              <Input
                id="tel"
                value={form.telefone}
                onChange={(e) => setForm({ ...form, telefone: e.target.value })}
                placeholder="(00) 00000-0000"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">E-mail</Label>
              <Input
                id="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="email@exemplo.com"
              />
            </div>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="diag">Diagnóstico</Label>
            <Input
              id="diag"
              value={form.diagnostico}
              onChange={(e) =>
                setForm({ ...form, diagnostico: e.target.value })
              }
              placeholder="Ex.: Depressão maior"
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="queixa">Queixa principal</Label>
            <Textarea
              id="queixa"
              value={form.queixaPrincipal}
              onChange={(e) =>
                setForm({ ...form, queixaPrincipal: e.target.value })
              }
              placeholder="Descreva a queixa principal"
              rows={2}
            />
          </div>

          <div className="grid gap-2">
            <Label>Técnicas indicadas</Label>
            <div className="flex flex-wrap gap-2">
              {TECNICAS.map((t) => {
                const ativo = form.tecnicas.includes(t)
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => toggleTecnica(t)}
                    className={`rounded-full transition ${
                      ativo ? "ring-2 ring-primary ring-offset-1" : "opacity-60"
                    }`}
                  >
                    <TecnicaBadge tecnica={t} />
                  </button>
                )
              })}
            </div>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="status">Status</Label>
            <Select
              value={form.status}
              onValueChange={(v) =>
                setForm({ ...form, status: v as StatusPaciente })
              }
            >
              <SelectTrigger id="status">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ativo">Ativo</SelectItem>
                <SelectItem value="pausado">Pausado</SelectItem>
                <SelectItem value="concluido">Concluído</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="obs">Observações</Label>
            <Textarea
              id="obs"
              value={form.observacoes}
              onChange={(e) =>
                setForm({ ...form, observacoes: e.target.value })
              }
              rows={2}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancelar
          </Button>
          <Button onClick={salvar}>Salvar</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
