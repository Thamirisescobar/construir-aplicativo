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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { TECNICAS, type TecnicaNeuromodulacao } from "@/lib/types"
import { useClinica } from "@/lib/store"
import { toast } from "sonner"

export function AgendamentoForm({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (o: boolean) => void
}) {
  const { pacientes, addAgendamento } = useClinica()
  const [pacienteId, setPacienteId] = useState("")
  const [data, setData] = useState(new Date().toISOString().slice(0, 10))
  const [hora, setHora] = useState("09:00")
  const [tecnica, setTecnica] = useState<TecnicaNeuromodulacao>("ETCC/tDCS")

  useEffect(() => {
    if (open) {
      setPacienteId(pacientes[0]?.id ?? "")
      setData(new Date().toISOString().slice(0, 10))
      setHora("09:00")
      setTecnica("ETCC/tDCS")
    }
  }, [open, pacientes])

  function salvar() {
    if (!pacienteId) {
      toast.error("Selecione um paciente.")
      return
    }
    addAgendamento({ pacienteId, data, hora, tecnica, status: "agendado" })
    toast.success("Agendamento criado.")
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Novo agendamento</DialogTitle>
          <DialogDescription>Agende uma sessão para o paciente.</DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 py-2">
          <div className="grid gap-2">
            <Label>Paciente</Label>
            <Select value={pacienteId} onValueChange={(v) => setPacienteId(v ?? "")}>
              <SelectTrigger>
                <SelectValue placeholder="Selecione">
                  {(value: string) =>
                    pacientes.find((p) => p.id === value)?.nome ?? "Selecione"
                  }
                </SelectValue>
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

          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label>Data</Label>
              <Input
                type="date"
                value={data}
                onChange={(e) => setData(e.target.value)}
              />
            </div>
            <div className="grid gap-2">
              <Label>Hora</Label>
              <Input
                type="time"
                value={hora}
                onChange={(e) => setHora(e.target.value)}
              />
            </div>
          </div>

          <div className="grid gap-2">
            <Label>Técnica</Label>
            <Select
              value={tecnica}
              onValueChange={(v) => setTecnica(v as TecnicaNeuromodulacao)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {TECNICAS.map((t) => (
                  <SelectItem key={t} value={t}>
                    {t}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancelar
          </Button>
          <Button onClick={salvar}>Agendar</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
