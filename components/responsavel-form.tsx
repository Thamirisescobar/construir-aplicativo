'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card } from '@/components/ui/card'
import { X, Plus, Edit2, Trash2, Star } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { createResponsavel, updateResponsavel, deleteResponsavel } from '@/app/actions/responsaveis'

interface ResponsavelFormProps {
  pacienteId: string
  onVincular: (responsavelId: string, principal: boolean) => Promise<void>
  onCancel: () => void
}

export function FormResponsavel({ pacienteId, onVincular, onCancel }: ResponsavelFormProps) {
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    nome: '',
    cpf: '',
    rg: '',
    dataNascimento: '',
    telefone: '',
    whatsapp: '',
    email: '',
    endereco: '',
    grauParentesco: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSelectChange = (value: string) => {
    setFormData(prev => ({ ...prev, grauParentesco: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.nome || !formData.grauParentesco) return

    try {
      setLoading(true)
      const responsavelId = await createResponsavel({
        nome: formData.nome,
        cpf: formData.cpf || undefined,
        rg: formData.rg || undefined,
        dataNascimento: formData.dataNascimento || undefined,
        telefone: formData.telefone || undefined,
        whatsapp: formData.whatsapp || undefined,
        email: formData.email || undefined,
        endereco: formData.endereco || undefined,
        grauParentesco: formData.grauParentesco,
      })

      await onVincular(responsavelId, false)
    } catch (err) {
      console.error('Erro ao criar responsável:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="col-span-1 sm:col-span-2">
          <Label htmlFor="nome">Nome *</Label>
          <Input
            id="nome"
            name="nome"
            value={formData.nome}
            onChange={handleChange}
            placeholder="Nome completo"
            required
          />
        </div>

        <div>
          <Label htmlFor="grauParentesco">Grau de Parentesco *</Label>
          <Select value={formData.grauParentesco} onValueChange={handleSelectChange}>
            <SelectTrigger id="grauParentesco">
              <SelectValue placeholder="Selecione" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Pai">Pai</SelectItem>
              <SelectItem value="Mãe">Mãe</SelectItem>
              <SelectItem value="Avó">Avó</SelectItem>
              <SelectItem value="Avô">Avô</SelectItem>
              <SelectItem value="Tio(a)">Tio(a)</SelectItem>
              <SelectItem value="Irmão(ã)">Irmão(ã)</SelectItem>
              <SelectItem value="Padrasto/Madrasta">Padrasto/Madrasta</SelectItem>
              <SelectItem value="Outro">Outro</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="dataNascimento">Data de Nascimento</Label>
          <Input
            id="dataNascimento"
            name="dataNascimento"
            type="date"
            value={formData.dataNascimento}
            onChange={handleChange}
          />
        </div>

        <div>
          <Label htmlFor="cpf">CPF</Label>
          <Input
            id="cpf"
            name="cpf"
            value={formData.cpf}
            onChange={handleChange}
            placeholder="000.000.000-00"
          />
        </div>

        <div>
          <Label htmlFor="rg">RG</Label>
          <Input
            id="rg"
            name="rg"
            value={formData.rg}
            onChange={handleChange}
            placeholder="00.000.000-0"
          />
        </div>

        <div>
          <Label htmlFor="telefone">Telefone</Label>
          <Input
            id="telefone"
            name="telefone"
            value={formData.telefone}
            onChange={handleChange}
            placeholder="(00) 0000-0000"
          />
        </div>

        <div>
          <Label htmlFor="whatsapp">WhatsApp</Label>
          <Input
            id="whatsapp"
            name="whatsapp"
            value={formData.whatsapp}
            onChange={handleChange}
            placeholder="(00) 99999-9999"
          />
        </div>

        <div>
          <Label htmlFor="email">E-mail</Label>
          <Input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="email@example.com"
          />
        </div>

        <div className="col-span-1 sm:col-span-2">
          <Label htmlFor="endereco">Endereço</Label>
          <Input
            id="endereco"
            name="endereco"
            value={formData.endereco}
            onChange={handleChange}
            placeholder="Rua, número, complemento, cidade, estado"
          />
        </div>
      </div>

      <div className="flex gap-2 pt-4">
        <Button type="submit" disabled={loading} className="flex-1">
          {loading ? 'Salvando...' : 'Adicionar Responsável'}
        </Button>
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancelar
        </Button>
      </div>
    </form>
  )
}

export function CardResponsavel({
  responsavel,
  principal,
  onRemove,
  onSetPrincipal,
}: {
  responsavel: any
  principal: boolean
  onRemove: () => void
  onSetPrincipal: () => void
}) {
  return (
    <Card className="p-4 relative">
      {principal && (
        <div className="absolute top-3 right-3 bg-yellow-100 rounded-full p-1">
          <Star className="size-4 text-yellow-600 fill-yellow-600" />
        </div>
      )}

      <div className="space-y-2">
        <div className="flex items-start justify-between pr-8">
          <div>
            <h4 className="font-semibold text-foreground">{responsavel.nome}</h4>
            <p className="text-sm text-muted-foreground">{responsavel.grauParentesco}</p>
          </div>
        </div>

        {responsavel.dataNascimento && (
          <p className="text-sm">
            <span className="text-muted-foreground">Nascimento:</span> {responsavel.dataNascimento}
          </p>
        )}

        {responsavel.cpf && (
          <p className="text-sm">
            <span className="text-muted-foreground">CPF:</span> {responsavel.cpf}
          </p>
        )}

        {responsavel.email && (
          <p className="text-sm break-all">
            <span className="text-muted-foreground">E-mail:</span> {responsavel.email}
          </p>
        )}

        {(responsavel.telefone || responsavel.whatsapp) && (
          <div className="text-sm space-y-1">
            {responsavel.telefone && (
              <p>
                <span className="text-muted-foreground">Tel:</span> {responsavel.telefone}
              </p>
            )}
            {responsavel.whatsapp && (
              <p>
                <span className="text-muted-foreground">WhatsApp:</span> {responsavel.whatsapp}
              </p>
            )}
          </div>
        )}

        {responsavel.endereco && (
          <p className="text-sm text-muted-foreground line-clamp-2">{responsavel.endereco}</p>
        )}

        {!principal && (
          <Button
            size="sm"
            variant="outline"
            onClick={onSetPrincipal}
            className="w-full mt-2"
          >
            <Star className="size-4 mr-1" /> Marcar como Principal
          </Button>
        )}
      </div>

      <Button
        size="sm"
        variant="ghost"
        onClick={onRemove}
        className="absolute top-3 right-3 text-red-600 hover:text-red-700 hover:bg-red-50"
      >
        <X className="size-4" />
      </Button>
    </Card>
  )
}
