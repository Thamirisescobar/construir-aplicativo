'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Plus, Trash2 } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { FormResponsavel, CardResponsavel } from '@/components/responsavel-form'
import {
  vincularResponsavelPaciente,
  desvincularResponsavelPaciente,
  obterResponsaveisPaciente,
} from '@/app/actions/responsaveis'

interface ResponsaveisPacienteProps {
  pacienteId: string
}

export function ResponsaveisPaciente({ pacienteId }: ResponsaveisPacienteProps) {
  const [responsaveis, setResponsaveis] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  useEffect(() => {
    const carregarResponsaveis = async () => {
      try {
        const dados = await obterResponsaveisPaciente(pacienteId)
        setResponsaveis(dados)
      } catch (err) {
        console.error('Erro ao carregar responsáveis:', err)
      } finally {
        setLoading(false)
      }
    }

    carregarResponsaveis()
  }, [pacienteId])

  const handleVincular = async (responsavelId: string, principal: boolean) => {
    try {
      await vincularResponsavelPaciente(pacienteId, responsavelId, principal)
      const dados = await obterResponsaveisPaciente(pacienteId)
      setResponsaveis(dados)
      setIsDialogOpen(false)
    } catch (err) {
      console.error('Erro ao vincular responsável:', err)
    }
  }

  const handleRemover = async (responsavelId: string) => {
    try {
      await desvincularResponsavelPaciente(pacienteId, responsavelId)
      const dados = await obterResponsaveisPaciente(pacienteId)
      setResponsaveis(dados)
    } catch (err) {
      console.error('Erro ao remover responsável:', err)
    }
  }

  const handleSetPrincipal = async (responsavelId: string) => {
    try {
      await vincularResponsavelPaciente(pacienteId, responsavelId, true)
      const dados = await obterResponsaveisPaciente(pacienteId)
      setResponsaveis(dados)
    } catch (err) {
      console.error('Erro ao marcar como principal:', err)
    }
  }

  if (loading) {
    return <div className="text-muted-foreground">Carregando responsáveis...</div>
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Responsáveis</h3>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button size="sm">
              <Plus className="size-4 mr-1" /> Adicionar
            </Button>
          </DialogTrigger>
          <DialogContent className="max-h-[85vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Adicionar Responsável</DialogTitle>
              <DialogDescription>
                Preencha os dados do novo responsável ou selecione um existente
              </DialogDescription>
            </DialogHeader>
            <FormResponsavel
              pacienteId={pacienteId}
              onVincular={handleVincular}
              onCancel={() => setIsDialogOpen(false)}
            />
          </DialogContent>
        </Dialog>
      </div>

      {responsaveis.length === 0 ? (
        <Card className="p-6 text-center">
          <p className="text-muted-foreground mb-4">Nenhum responsável cadastrado</p>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="size-4 mr-1" /> Adicionar Responsável
              </Button>
            </DialogTrigger>
            <DialogContent className="max-h-[85vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Adicionar Responsável</DialogTitle>
                <DialogDescription>
                  Preencha os dados do novo responsável
                </DialogDescription>
              </DialogHeader>
              <FormResponsavel
                pacienteId={pacienteId}
                onVincular={handleVincular}
                onCancel={() => setIsDialogOpen(false)}
              />
            </DialogContent>
          </Dialog>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {responsaveis.map((item) => (
            <CardResponsavel
              key={item.responsavel.id}
              responsavel={item.responsavel}
              principal={item.principal}
              onRemove={() => handleRemover(item.responsavel.id)}
              onSetPrincipal={() => handleSetPrincipal(item.responsavel.id)}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export function CardResponsavelSimples({ responsavel, principal }: any) {
  return (
    <div className="p-3 border rounded-lg bg-secondary/20">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="font-semibold text-sm">
            {responsavel.nome}
            {principal && <span className="ml-2 text-xs text-yellow-600">★ Principal</span>}
          </p>
          <p className="text-xs text-muted-foreground">{responsavel.grauParentesco}</p>
          {responsavel.whatsapp && (
            <p className="text-xs text-muted-foreground mt-1">
              <a href={`https://wa.me/55${responsavel.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                {responsavel.whatsapp}
              </a>
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
