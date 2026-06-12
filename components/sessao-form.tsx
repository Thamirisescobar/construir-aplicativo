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
import { TECNICAS, type TecnicaNeuromodulacao } from "@/lib/types"
import { useClinica } from "@/lib/store"
import { toast } from "sonner"

export function SessaoForm({
  open,
  onOpenChange,
  pacienteIdInicial,
}: {
  open: boolean
  onOpenChange: (o: boolean) => void
  pacienteIdInicial?: string
}) {
  const { pacientes, sessoes, addSessao } = useClinica()
  const [pacienteId, setPacienteId] = useState("")
  const [data, setData] = useState(new Date().toISOString().slice(0, 10))
  const [tecnica, setTecnica] = useState<TecnicaNeuromodulacao>("ETCC/tDCS")
  const [duracaoMin, setDuracaoMin] = useState("20")
  const [intensidade, setIntensidade] = useState("")
  const [area, setArea] = useState("")
  const [parametros, setParametros] = useState("")
  const [escalaNome, setEscalaNome] = useState("")
  const [escalaValor, setEscalaValor] = useState("50")
  const [observacoes, setObservacoes] = useState("")

  useEffect(() => {
    if (open) {
      setPacienteId(pacienteIdInicial ?? pacientes[0]?.id ?? "")
      setData(new Date().toISOString().slice(0, 10))
      setTecnica("ETCC/tDCS")
      setDuracaoMin("20")
      setIntensidade("")
      setArea("")
      setParametros("")
      setEscalaNome("")
      setEscalaValor("50")
      setObservacoes("")
    }
  }, [open, pacienteIdInicial, pacientes])

  function salvar() {
    if (!pacienteId) {
      toast.error("Selecione um paciente.")
      return
    }
    const numeroSessao =
      sessoes.filter((s) => s.pacienteId === pacienteId).length + 1
    addSessao({
      pacienteId,
      data,
      tecnica,
      numeroSessao,
      duracaoMin: Number(duracaoMin) || 0,
      intensidade: intensidade || undefined,
      area: area || undefined,
      parametros,
      escalaNome: escalaNome || "Avaliação clínica",
      escalaValor: Number(escalaValor) || 0,
      observacoes,
    })
    toast.success("Sessão registrada.")
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Registrar sessão</DialogTitle>
          <DialogDescription>
            Registre os parâmetros e a evolução da sessão.
          </DialogDescription>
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

          <div className="grid grid-cols-3 gap-4">
            <div className="grid gap-2">
              <Label>Duração (min)</Label>
              <Input
                type="number"
                value={duracaoMin}
                onChange={(e) => setDuracaoMin(e.target.value)}
              />
            </div>
            <div className="grid gap-2">
              <Label>Intensidade</Label>
              <Input
                value={intensidade}
                onChange={(e) => setIntensidade(e.target.value)}
                placeholder="Ex.: 2 mA"
              />
            </div>
            <div className="grid gap-2">
              <Label>Área / Montagem</Label>
              <Input
                value={area}
                onChange={(e) => setArea(e.target.value)}
                placeholder="Ex.: DLPFC"
              />
            </div>
          </div>

          <div className="grid gap-2">
            <Label>Parâmetros adicionais</Label>
            <Input
              value={parametros}
              onChange={(e) => setParametros(e.target.value)}
              placeholder="Ex.: Anodo F3 / Catodo F4, 25 Hz..."
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label>Escala de avaliação</Label>
              <Input
                value={escalaNome}
                onChange={(e) => setEscalaNome(e.target.value)}
                placeholder="Ex.: Hamilton, Beck..."
              />
            </div>
            <div className="grid gap-2">
              <Label>Pontuação (0–100)</Label>
              <Input
                type="number"
                min={0}
                max={100}
                value={escalaValor}
                onChange={(e) => setEscalaValor(e.target.value)}
              />
            </div>
          </div>
          <p className="-mt-2 text-xs text-muted-foreground">
            Use uma pontuação em que valores maiores indicam melhora clínica.
          </p>

          <div className="grid gap-2">
            <Label>Observações</Label>
            <Textarea
              value={observacoes}
              onChange={(e) => setObservacoes(e.target.value)}
              rows={2}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancelar
          </Button>
          <Button onClick={salvar}>Registrar</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
