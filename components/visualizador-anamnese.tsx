"use client"

import { useState, useEffect } from "react"
import { useClinica } from "@/lib/store"
import { AnamneseHeader } from "@/components/anamnese-header"
import { AnamneseResponsaveis } from "@/components/anamnese-responsaveis"
import { obterResponsaveisPaciente } from "@/app/actions/responsaveis"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

export function VisualizadorAnamnese({
  anamneseId,
  open,
  onOpenChange,
}: {
  anamneseId: string
  open: boolean
  onOpenChange: (v: boolean) => void
}) {
  const { anamnesses } = useClinica()
  const [responsaveis, setResponsaveis] = useState<any[]>([])
  const anamnese = anamnesses.find((a) => a.id === anamneseId)

  useEffect(() => {
    if (anamnese && open) {
      const carregarResponsaveis = async () => {
        try {
          const dados = await obterResponsaveisPaciente(anamnese.pacienteId)
          setResponsaveis(dados)
        } catch (err) {
          console.error('Erro ao carregar responsáveis:', err)
        }
      }
      carregarResponsaveis()
    }
  }, [anamnese, open])

  if (!anamnese) return null

  const renderField = (label: string, value: any) => {
    if (!value) return null
    if (typeof value === "boolean") {
      return (
        <div className="text-sm">
          <span className="font-semibold">{label}:</span> {value ? "Sim" : "Não"}
        </div>
      )
    }
    return (
      <div className="text-sm">
        <span className="font-semibold">{label}:</span> {String(value)}
      </div>
    )
  }

  const renderSection = (title: string, data: any) => {
    if (!data) return null
    const fields = Object.entries(data).filter(([, v]) => v)
    if (fields.length === 0) return null

    return (
      <div className="space-y-2">
        <h4 className="font-semibold text-accent">{title}</h4>
        {fields.map(([key, value]) =>
          renderField(key.replace(/([A-Z])/g, " $1").trim(), value)
        )}
      </div>
    )
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85vh] max-w-4xl overflow-y-auto print:max-w-full print:h-auto">
        <DialogHeader className="print:hidden">
          <DialogTitle>Visualizar Anamnese</DialogTitle>
          <DialogDescription>
            Anamnese de {anamnese.pacienteNome} - Preenchida em{" "}
            {new Date(anamnese.dataPreenchimento).toLocaleDateString("pt-BR")}
          </DialogDescription>
        </DialogHeader>

        {/* Header com Logo e Dados da Clínica - Visível na Impressão */}
        <AnamneseHeader
          clinicaInfo={{
            nomeClinica: 'Clínica Thamiris Escobar',
            logoUrl: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-8rscBw0D4MwsEywAY6j5lXQ0OYi9m8.jpeg',
            responsavel: 'Thamiris Escobar',
            telefone: '53 98417-7407',
            whatsapp: '53 98417-7407',
            instagram: '@thamirisescobar',
            especialidades: 'Psicopedagogia Clínica, ABA, Neuropsicopedagogia, Neuromodulação, Desenvolvimento Cognitivo'
          }}
          pacienteNome={anamnese.pacienteNome}
          dataPreenchimento={anamnese.dataPreenchimento}
        />

        <div className="space-y-6 text-sm">
          {responsaveis.length > 0 && (
            <>
              <AnamneseResponsaveis 
                responsaveis={responsaveis} 
                pacienteNome={anamnese.pacienteNome} 
              />
              <hr />
            </>
          )}

          {anamnese.queixaPrincipal && (
            <div>
              <h3 className="mb-2 text-lg font-bold text-foreground">Queixa Principal</h3>
              <p className="text-muted-foreground">{anamnese.queixaPrincipal}</p>
              {anamnese.tempoQueixa && <p className="text-xs">Tempo: {anamnese.tempoQueixa}</p>}
            </div>
          )}

          <hr />

          {renderSection("Gestação e Parto", {
            Gestação: anamnese.gestacao,
            Parto: anamnese.parto,
            "Complicações": anamnese.complicacoesGestacao,
            "Peso ao nascer": anamnese.parto_peso_nascimento,
            "Prematuro": anamnese.parto_temp_prematuro,
          })}

          <hr />

          {renderSection("Desenvolvimento Motor", anamnese.desenvolvimentoMotor)}

          <hr />

          {renderSection("Linguagem", anamnese.linguagem)}

          <hr />

          {renderSection("Sono", anamnese.sono)}

          <hr />

          {renderSection("Alimentação", anamnese.alimentacao)}

          <hr />

          {renderSection("Escolarização", anamnese.escolarizacao)}

          <hr />

          {renderSection("Comportamento", anamnese.comportamento)}

          <hr />

          {renderSection("Atenção e Aprendizagem", anamnese.atencaoAprendizagem)}

          <hr />

          {renderSection("Histórico Médico", anamnese.historicoMedico)}

          <hr />

          {anamnese.diagnosticosLaudos && (
            <div>
              <h4 className="font-semibold text-accent">Diagnósticos e Laudos</h4>
              <p className="mt-1 text-muted-foreground">{anamnese.diagnosticosLaudos}</p>
            </div>
          )}

          <hr />

          {anamnese.objetivosFamilia && (
            <div>
              <h4 className="font-semibold text-accent">Objetivos da Família</h4>
              <p className="mt-1 text-muted-foreground">{anamnese.objetivosFamilia}</p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
