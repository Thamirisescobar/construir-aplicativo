'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { TecnicaBadge } from '@/components/tecnica-badge'
import { StatusBadge } from '@/components/status-badge'
import { ResponsaveisPaciente, CardResponsavelSimples } from '@/components/responsaveis-paciente'
import { iniciais } from '@/lib/helpers'
import { obterResponsaveisPaciente } from '@/app/actions/responsaveis'

interface PacienteDetalhesProps {
  paciente: any
}

export function PacienteDetalhes({ paciente }: PacienteDetalhesProps) {
  const [expandido, setExpandido] = useState(false)
  const [responsaveis, setResponsaveis] = useState<any[]>([])
  const [carregandoResponsaveis, setCarregandoResponsaveis] = useState(false)

  const carregarResponsaveis = async () => {
    if (!expandido) {
      setCarregandoResponsaveis(true)
      try {
        const dados = await obterResponsaveisPaciente(paciente.id)
        setResponsaveis(dados)
      } catch (err) {
        console.error('Erro ao carregar responsáveis:', err)
      } finally {
        setCarregandoResponsaveis(false)
      }
    }
  }

  const handleToggle = async () => {
    setExpandido(!expandido)
    if (!expandido) {
      await carregarResponsaveis()
    }
  }

  const calcularIdade = (dataNasc: string) => {
    if (!dataNasc) return '-'
    const hoje = new Date()
    const nasc = new Date(dataNasc)
    let idade = hoje.getFullYear() - nasc.getFullYear()
    const mes = hoje.getMonth() - nasc.getMonth()
    if (mes < 0 || (mes === 0 && hoje.getDate() < nasc.getDate())) {
      idade--
    }
    return idade
  }

  const responsavelPrincipal = responsaveis.find((r) => r.principal)

  return (
    <Card className="overflow-hidden">
      <CardHeader className="flex-row items-start justify-between space-y-0 gap-4">
        <div className="flex items-start gap-4 flex-1">
          <Avatar className="size-12">
            <AvatarFallback className="bg-primary/15 font-semibold text-primary">
              {iniciais(paciente.nome)}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <CardTitle className="text-lg">{paciente.nome}</CardTitle>
            <p className="text-sm text-muted-foreground">
              {calcularIdade(paciente.dataNascimento)} anos
              {paciente.diagnostico && ` • ${paciente.diagnostico}`}
            </p>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {JSON.parse(paciente.tecnicas || '[]').map((t: string) => (
                <TecnicaBadge key={t} tecnica={t} />
              ))}
            </div>
          </div>
          <StatusBadge status={paciente.status} />
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleToggle}
          className="ml-auto"
        >
          {expandido ? (
            <ChevronUp className="size-4" />
          ) : (
            <ChevronDown className="size-4" />
          )}
        </Button>
      </CardHeader>

      {expandido && (
        <CardContent className="pt-0 border-t space-y-6">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">Data de Nascimento</p>
              <p className="font-medium">{paciente.dataNascimento}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Telefone</p>
              <p className="font-medium">{paciente.telefone || '-'}</p>
            </div>
            <div>
              <p className="text-muted-foreground">E-mail</p>
              <p className="font-medium break-all">{paciente.email || '-'}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Queixa Principal</p>
              <p className="font-medium">{paciente.queixaPrincipal || '-'}</p>
            </div>
          </div>

          {paciente.observacoes && (
            <div>
              <p className="text-sm text-muted-foreground mb-1">Observações</p>
              <p className="text-sm bg-secondary/30 p-3 rounded">
                {paciente.observacoes}
              </p>
            </div>
          )}

          <div>
            <h4 className="font-semibold mb-3">Responsável(eis)</h4>
            {carregandoResponsaveis ? (
              <p className="text-sm text-muted-foreground">Carregando...</p>
            ) : responsavelPrincipal ? (
              <div className="space-y-2">
                <CardResponsavelSimples
                  responsavel={responsavelPrincipal.responsavel}
                  principal={true}
                />
                {responsaveis.length > 1 && (
                  <div className="text-xs text-muted-foreground mt-2">
                    +{responsaveis.length - 1} responsável(eis)
                  </div>
                )}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground italic">
                Nenhum responsável cadastrado
              </p>
            )}
          </div>

          <ResponsaveisPaciente pacienteId={paciente.id} />
        </CardContent>
      )}
    </Card>
  )
}
