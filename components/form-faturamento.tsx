'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { createFaturamento } from '@/app/actions/faturamento'
import { useToast } from '@/hooks/use-toast'
import { Loader2, Save } from 'lucide-react'

const FORMAS_PAGAMENTO = [
  'Dinheiro',
  'PIX',
  'Débito',
  'Crédito',
  'Transferência',
]

interface FormFaturamentoProps {
  pacienteId: string
  pacienteNome: string
  onSuccess?: () => void
}

export function FormFaturamento({
  pacienteId,
  pacienteNome,
  onSuccess,
}: FormFaturamentoProps) {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    servico: '',
    valor: '',
    dataVencimento: '',
    formaPagamento: 'PIX',
    observacoes: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.servico || !formData.valor || !formData.dataVencimento) {
      toast({
        title: 'Erro',
        description: 'Preencha todos os campos obrigatórios',
        variant: 'destructive',
      })
      return
    }

    setLoading(true)
    try {
      await createFaturamento({
        pacienteId,
        servico: formData.servico,
        valor: parseFloat(formData.valor),
        dataVencimento: new Date(formData.dataVencimento),
        formaPagamento: formData.formaPagamento,
        observacoes: formData.observacoes,
      })

      toast({
        title: 'Sucesso',
        description: 'Faturamento criado com sucesso',
      })

      setFormData({
        servico: '',
        valor: '',
        dataVencimento: '',
        formaPagamento: 'PIX',
        observacoes: '',
      })

      onSuccess?.()
    } catch (error) {
      toast({
        title: 'Erro',
        description: 'Erro ao criar faturamento',
        variant: 'destructive',
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-6 bg-card rounded-lg border">
      <h3 className="text-lg font-semibold">Novo Faturamento</h3>
      
      <div className="space-y-2">
        <Label>Paciente</Label>
        <div className="p-3 bg-muted rounded text-sm">
          {pacienteNome}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="servico">
          Serviço <span className="text-destructive">*</span>
        </Label>
        <Input
          id="servico"
          placeholder="Ex: Sessão terapêutica, avaliação, etc"
          value={formData.servico}
          onChange={(e) =>
            setFormData({ ...formData, servico: e.target.value })
          }
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="valor">
            Valor <span className="text-destructive">*</span>
          </Label>
          <div className="flex items-center">
            <span className="text-muted-foreground mr-2">R$</span>
            <Input
              id="valor"
              type="number"
              step="0.01"
              placeholder="0.00"
              value={formData.valor}
              onChange={(e) =>
                setFormData({ ...formData, valor: e.target.value })
              }
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="dataVencimento">
            Data de Vencimento <span className="text-destructive">*</span>
          </Label>
          <Input
            id="dataVencimento"
            type="date"
            value={formData.dataVencimento}
            onChange={(e) =>
              setFormData({ ...formData, dataVencimento: e.target.value })
            }
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="formaPagamento">Forma de Pagamento</Label>
        <Select
          value={formData.formaPagamento}
          onValueChange={(value) =>
            setFormData({ ...formData, formaPagamento: value })
          }
        >
          <SelectTrigger id="formaPagamento">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {FORMAS_PAGAMENTO.map((forma) => (
              <SelectItem key={forma} value={forma}>
                {forma}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="observacoes">Observações</Label>
        <Textarea
          id="observacoes"
          placeholder="Notas adicionais sobre o faturamento"
          rows={3}
          value={formData.observacoes}
          onChange={(e) =>
            setFormData({ ...formData, observacoes: e.target.value })
          }
        />
      </div>

      <Button disabled={loading} className="w-full" type="submit">
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Criando...
          </>
        ) : (
          <>
            <Save className="w-4 h-4 mr-2" />
            Criar Faturamento
          </>
        )}
      </Button>
    </form>
  )
}
