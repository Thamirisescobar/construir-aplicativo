"use client"

import { useState } from "react"
import { useClinica } from "@/lib/store"
import type { AnamnesePsicopedagogica } from "@/lib/types"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { toast } from "sonner"

export function AnamneseForm({
  pacienteId,
  pacienteNome,
  open,
  onOpenChange,
  anamneseExistente,
}: {
  pacienteId: string
  pacienteNome: string
  open: boolean
  onOpenChange: (v: boolean) => void
  anamneseExistente?: AnamnesePsicopedagogica
}) {
  const { addAnamnese, updateAnamnese } = useClinica()

  const [formData, setFormData] = useState<Omit<AnamnesePsicopedagogica, "id">>(
    anamneseExistente || {
      pacienteId,
      dataPreenchimento: new Date().toISOString().split("T")[0],
      concluidoPelos: "clinico",
      pacienteNome,
      responsaveis: [],
      queixaPrincipal: "",
      gestacao: "normal",
      parto: "normal",
      desenvolvimentoMotor: {
        controleCapaca: "",
        rolar: "",
        sentar: "",
        engatinhar: "",
        andar: "",
        coordenacao: "",
        observacoes: "",
      },
      linguagem: {
        primeirasPalavras: "",
        frase: "",
        compreensao: "",
        dificuldades: "",
        observacoes: "",
      },
      sono: {
        duracao: "",
        qualidade: "",
        dificuldades: "",
        observacoes: "",
      },
      alimentacao: {
        amamentacao: "",
        introducaoAlimentos: "",
        dificuldades: "",
        preferencias: "",
        observacoes: "",
      },
      escolarizacao: {
        idadeInicio: "",
        instituicoes: "",
        adaptacao: "",
        dificuldades: "",
        notas: "",
        observacoes: "",
      },
      comportamento: {
        temperamento: "",
        relacionamentoPares: "",
        limites: "",
        ansiedade: "",
        agressividade: "",
        observacoes: "",
      },
      atencaoAprendizagem: {
        concentracao: "",
        memoria: "",
        aprendizagem: "",
        dificuldades: "",
        observacoes: "",
      },
      historicoMedico: {
        doencasFrequentes: "",
        alergias: "",
        medicamentos: "",
        cirurgias: "",
        internacoes: "",
        observacoes: "",
      },
      diagnosticosLaudos: "",
      objetivosFamilia: "",
      consentimentoProcessamento: false,
    }
  )

  const handleInputChange = (path: string, value: any) => {
    const keys = path.split(".")
    setFormData((prev) => {
      const updated = JSON.parse(JSON.stringify(prev))
      let current = updated
      for (let i = 0; i < keys.length - 1; i++) {
        current = current[keys[i]]
      }
      current[keys[keys.length - 1]] = value
      return updated
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.queixaPrincipal.trim()) {
      toast.error("Preencha ao menos a queixa principal")
      return
    }

    if (anamneseExistente) {
      updateAnamnese(anamneseExistente.id, formData)
      toast.success("Anamnese atualizada com sucesso!")
    } else {
      addAnamnese(formData)
      toast.success("Anamnese cadastrada com sucesso!")
    }

    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85vh] max-w-3xl overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Anamnese Psicopedagógica</DialogTitle>
          <DialogDescription>
            Preenchimento de formulário de anamnese para {pacienteNome}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Queixa Principal */}
          <section>
            <h3 className="text-lg font-semibold text-accent">Queixa Principal</h3>
            <div className="mt-3 space-y-3">
              <div>
                <Label htmlFor="queixa">Queixa principal *</Label>
                <Textarea
                  id="queixa"
                  value={formData.queixaPrincipal}
                  onChange={(e) => handleInputChange("queixaPrincipal", e.target.value)}
                  className="mt-1"
                  rows={3}
                  placeholder="Descreva a queixa principal..."
                />
              </div>
              <div>
                <Label htmlFor="tempoQueixa">Tempo de queixa</Label>
                <Input
                  id="tempoQueixa"
                  value={formData.tempoQueixa || ""}
                  onChange={(e) => handleInputChange("tempoQueixa", e.target.value)}
                  className="mt-1"
                  placeholder="Ex: 6 meses, 1 ano..."
                />
              </div>
            </div>
          </section>

          <Separator />

          {/* Gestação e Parto */}
          <section>
            <h3 className="text-lg font-semibold text-accent">Gestação e Parto</h3>
            <div className="mt-3 space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label htmlFor="gestacao">Gestação</Label>
                  <select
                    id="gestacao"
                    value={formData.gestacao}
                    onChange={(e) => handleInputChange("gestacao", e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2"
                  >
                    <option value="normal">Normal</option>
                    <option value="complicacoes">Com complicações</option>
                    <option value="outros">Outros</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="parto">Parto</Label>
                  <select
                    id="parto"
                    value={formData.parto}
                    onChange={(e) => handleInputChange("parto", e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2"
                  >
                    <option value="normal">Normal</option>
                    <option value="forceps">Fórceps</option>
                    <option value="cesariana">Cesárea</option>
                    <option value="outros">Outros</option>
                  </select>
                </div>
              </div>
              <div>
                <Label htmlFor="complicacoes">Complicações na gestação</Label>
                <Textarea
                  id="complicacoes"
                  value={formData.complicacoesGestacao || ""}
                  onChange={(e) => handleInputChange("complicacoesGestacao", e.target.value)}
                  className="mt-1"
                  rows={2}
                  placeholder="Descreva complicações, se houver..."
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label htmlFor="peso">Peso ao nascer</Label>
                  <Input
                    id="peso"
                    value={formData.parto_peso_nascimento || ""}
                    onChange={(e) => handleInputChange("parto_peso_nascimento", e.target.value)}
                    className="mt-1"
                    placeholder="Ex: 3.200 kg"
                  />
                </div>
                <div className="flex items-end">
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={formData.parto_temp_prematuro || false}
                      onChange={(e) => handleInputChange("parto_temp_prematuro", e.target.checked)}
                      className="rounded"
                    />
                    <span className="text-sm">Prematuro</span>
                  </label>
                </div>
              </div>
            </div>
          </section>

          <Separator />

          {/* Desenvolvimento Motor */}
          <section>
            <h3 className="text-lg font-semibold text-accent">Desenvolvimento Motor</h3>
            <div className="mt-3 space-y-3">
              {[
                { key: "controleCapaca", label: "Controle de cabeça" },
                { key: "rolar", label: "Rolar" },
                { key: "sentar", label: "Sentar" },
                { key: "engatinhar", label: "Engatinhar" },
                { key: "andar", label: "Andar" },
                { key: "coordenacao", label: "Coordenação motora" },
              ].map((field) => (
                <Input
                  key={field.key}
                  value={formData.desenvolvimentoMotor[field.key as keyof typeof formData.desenvolvimentoMotor]}
                  onChange={(e) =>
                    handleInputChange(`desenvolvimentoMotor.${field.key}`, e.target.value)
                  }
                  placeholder={field.label}
                />
              ))}
              <Textarea
                value={formData.desenvolvimentoMotor.observacoes}
                onChange={(e) => handleInputChange("desenvolvimentoMotor.observacoes", e.target.value)}
                placeholder="Observações sobre desenvolvimento motor"
                rows={2}
              />
            </div>
          </section>

          <Separator />

          {/* Linguagem */}
          <section>
            <h3 className="text-lg font-semibold text-accent">Linguagem</h3>
            <div className="mt-3 space-y-3">
              <Input
                value={formData.linguagem.primeirasPalavras}
                onChange={(e) => handleInputChange("linguagem.primeirasPalavras", e.target.value)}
                placeholder="Primeiras palavras"
              />
              <Input
                value={formData.linguagem.frase}
                onChange={(e) => handleInputChange("linguagem.frase", e.target.value)}
                placeholder="Primeira frase"
              />
              <Textarea
                value={formData.linguagem.compreensao}
                onChange={(e) => handleInputChange("linguagem.compreensao", e.target.value)}
                placeholder="Compreensão auditiva"
                rows={2}
              />
              <Textarea
                value={formData.linguagem.dificuldades}
                onChange={(e) => handleInputChange("linguagem.dificuldades", e.target.value)}
                placeholder="Dificuldades linguísticas"
                rows={2}
              />
              <Textarea
                value={formData.linguagem.observacoes}
                onChange={(e) => handleInputChange("linguagem.observacoes", e.target.value)}
                placeholder="Observações"
                rows={2}
              />
            </div>
          </section>

          <Separator />

          {/* Sono */}
          <section>
            <h3 className="text-lg font-semibold text-accent">Sono</h3>
            <div className="mt-3 space-y-3">
              <Input
                value={formData.sono.duracao}
                onChange={(e) => handleInputChange("sono.duracao", e.target.value)}
                placeholder="Duração do sono (ex: 8-10 horas)"
              />
              <Textarea
                value={formData.sono.qualidade}
                onChange={(e) => handleInputChange("sono.qualidade", e.target.value)}
                placeholder="Qualidade do sono"
                rows={2}
              />
              <Textarea
                value={formData.sono.dificuldades}
                onChange={(e) => handleInputChange("sono.dificuldades", e.target.value)}
                placeholder="Dificuldades com sono"
                rows={2}
              />
              <Textarea
                value={formData.sono.observacoes}
                onChange={(e) => handleInputChange("sono.observacoes", e.target.value)}
                placeholder="Observações"
                rows={2}
              />
            </div>
          </section>

          <Separator />

          {/* Alimentação */}
          <section>
            <h3 className="text-lg font-semibold text-accent">Alimentação</h3>
            <div className="mt-3 space-y-3">
              <Textarea
                value={formData.alimentacao.amamentacao}
                onChange={(e) => handleInputChange("alimentacao.amamentacao", e.target.value)}
                placeholder="Aleitamento materno"
                rows={2}
              />
              <Textarea
                value={formData.alimentacao.introducaoAlimentos}
                onChange={(e) => handleInputChange("alimentacao.introducaoAlimentos", e.target.value)}
                placeholder="Introdução de alimentos"
                rows={2}
              />
              <Textarea
                value={formData.alimentacao.dificuldades}
                onChange={(e) => handleInputChange("alimentacao.dificuldades", e.target.value)}
                placeholder="Dificuldades alimentares"
                rows={2}
              />
              <Textarea
                value={formData.alimentacao.preferencias}
                onChange={(e) => handleInputChange("alimentacao.preferencias", e.target.value)}
                placeholder="Preferências e restrições"
                rows={2}
              />
              <Textarea
                value={formData.alimentacao.observacoes}
                onChange={(e) => handleInputChange("alimentacao.observacoes", e.target.value)}
                placeholder="Observações"
                rows={2}
              />
            </div>
          </section>

          <Separator />

          {/* Escolarização */}
          <section>
            <h3 className="text-lg font-semibold text-accent">Escolarização</h3>
            <div className="mt-3 space-y-3">
              <Input
                value={formData.escolarizacao.idadeInicio}
                onChange={(e) => handleInputChange("escolarizacao.idadeInicio", e.target.value)}
                placeholder="Idade de início"
              />
              <Textarea
                value={formData.escolarizacao.instituicoes}
                onChange={(e) => handleInputChange("escolarizacao.instituicoes", e.target.value)}
                placeholder="Instituições frequentadas"
                rows={2}
              />
              <Textarea
                value={formData.escolarizacao.adaptacao}
                onChange={(e) => handleInputChange("escolarizacao.adaptacao", e.target.value)}
                placeholder="Adaptação escolar"
                rows={2}
              />
              <Textarea
                value={formData.escolarizacao.dificuldades}
                onChange={(e) => handleInputChange("escolarizacao.dificuldades", e.target.value)}
                placeholder="Dificuldades escolares"
                rows={2}
              />
              <Textarea
                value={formData.escolarizacao.notas}
                onChange={(e) => handleInputChange("escolarizacao.notas", e.target.value)}
                placeholder="Notas/desempenho"
                rows={2}
              />
              <Textarea
                value={formData.escolarizacao.observacoes}
                onChange={(e) => handleInputChange("escolarizacao.observacoes", e.target.value)}
                placeholder="Observações"
                rows={2}
              />
            </div>
          </section>

          <Separator />

          {/* Comportamento */}
          <section>
            <h3 className="text-lg font-semibold text-accent">Comportamento</h3>
            <div className="mt-3 space-y-3">
              <Textarea
                value={formData.comportamento.temperamento}
                onChange={(e) => handleInputChange("comportamento.temperamento", e.target.value)}
                placeholder="Temperamento"
                rows={2}
              />
              <Textarea
                value={formData.comportamento.relacionamentoPares}
                onChange={(e) => handleInputChange("comportamento.relacionamentoPares", e.target.value)}
                placeholder="Relacionamento com pares"
                rows={2}
              />
              <Textarea
                value={formData.comportamento.limites}
                onChange={(e) => handleInputChange("comportamento.limites", e.target.value)}
                placeholder="Aceitação de limites"
                rows={2}
              />
              <Textarea
                value={formData.comportamento.ansiedade}
                onChange={(e) => handleInputChange("comportamento.ansiedade", e.target.value)}
                placeholder="Ansiedade/medos"
                rows={2}
              />
              <Textarea
                value={formData.comportamento.agressividade}
                onChange={(e) => handleInputChange("comportamento.agressividade", e.target.value)}
                placeholder="Agressividade"
                rows={2}
              />
              <Textarea
                value={formData.comportamento.observacoes}
                onChange={(e) => handleInputChange("comportamento.observacoes", e.target.value)}
                placeholder="Observações"
                rows={2}
              />
            </div>
          </section>

          <Separator />

          {/* Atenção e Aprendizagem */}
          <section>
            <h3 className="text-lg font-semibold text-accent">Atenção e Aprendizagem</h3>
            <div className="mt-3 space-y-3">
              <Textarea
                value={formData.atencaoAprendizagem.concentracao}
                onChange={(e) => handleInputChange("atencaoAprendizagem.concentracao", e.target.value)}
                placeholder="Concentração"
                rows={2}
              />
              <Textarea
                value={formData.atencaoAprendizagem.memoria}
                onChange={(e) => handleInputChange("atencaoAprendizagem.memoria", e.target.value)}
                placeholder="Memória"
                rows={2}
              />
              <Textarea
                value={formData.atencaoAprendizagem.aprendizagem}
                onChange={(e) => handleInputChange("atencaoAprendizagem.aprendizagem", e.target.value)}
                placeholder="Facilidade de aprendizagem"
                rows={2}
              />
              <Textarea
                value={formData.atencaoAprendizagem.dificuldades}
                onChange={(e) => handleInputChange("atencaoAprendizagem.dificuldades", e.target.value)}
                placeholder="Dificuldades específicas"
                rows={2}
              />
              <Textarea
                value={formData.atencaoAprendizagem.observacoes}
                onChange={(e) => handleInputChange("atencaoAprendizagem.observacoes", e.target.value)}
                placeholder="Observações"
                rows={2}
              />
            </div>
          </section>

          <Separator />

          {/* Histórico Médico */}
          <section>
            <h3 className="text-lg font-semibold text-accent">Histórico Médico</h3>
            <div className="mt-3 space-y-3">
              <Textarea
                value={formData.historicoMedico.doencasFrequentes}
                onChange={(e) => handleInputChange("historicoMedico.doencasFrequentes", e.target.value)}
                placeholder="Doenças frequentes"
                rows={2}
              />
              <Input
                value={formData.historicoMedico.alergias}
                onChange={(e) => handleInputChange("historicoMedico.alergias", e.target.value)}
                placeholder="Alergias"
              />
              <Textarea
                value={formData.historicoMedico.medicamentos}
                onChange={(e) => handleInputChange("historicoMedico.medicamentos", e.target.value)}
                placeholder="Medicamentos em uso"
                rows={2}
              />
              <Textarea
                value={formData.historicoMedico.cirurgias}
                onChange={(e) => handleInputChange("historicoMedico.cirurgias", e.target.value)}
                placeholder="Cirurgias realizadas"
                rows={2}
              />
              <Textarea
                value={formData.historicoMedico.internacoes}
                onChange={(e) => handleInputChange("historicoMedico.internacoes", e.target.value)}
                placeholder="Internações"
                rows={2}
              />
              <Textarea
                value={formData.historicoMedico.observacoes}
                onChange={(e) => handleInputChange("historicoMedico.observacoes", e.target.value)}
                placeholder="Observações"
                rows={2}
              />
            </div>
          </section>

          <Separator />

          {/* Diagnósticos e Laudos */}
          <section>
            <h3 className="text-lg font-semibold text-accent">Diagnósticos e Laudos</h3>
            <div className="mt-3">
              <Textarea
                value={formData.diagnosticosLaudos}
                onChange={(e) => handleInputChange("diagnosticosLaudos", e.target.value)}
                placeholder="Diagnósticos prévios e laudos de profissionais..."
                rows={4}
              />
            </div>
          </section>

          <Separator />

          {/* Objetivos da Família */}
          <section>
            <h3 className="text-lg font-semibold text-accent">Objetivos da Família</h3>
            <div className="mt-3">
              <Textarea
                value={formData.objetivosFamilia}
                onChange={(e) => handleInputChange("objetivosFamilia", e.target.value)}
                placeholder="Quais são os objetivos e expectativas da família com o tratamento?"
                rows={4}
              />
            </div>
          </section>

          <Separator />

          {/* Consentimento */}
          <section>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={formData.consentimentoProcessamento}
                onChange={(e) => handleInputChange("consentimentoProcessamento", e.target.checked)}
                className="rounded"
              />
              <span className="text-sm">
                Consentimento para processamento de dados pessoais
              </span>
            </label>
          </section>

          <div className="flex gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="flex-1"
            >
              Cancelar
            </Button>
            <Button type="submit" className="flex-1 bg-primary">
              {anamneseExistente ? "Atualizar" : "Salvar"} Anamnese
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
