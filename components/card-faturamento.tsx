'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { pagarFaturamento, deletarFaturamento } from '@/app/actions/faturamento'
import { useToast } from '@/hooks/use-toast'
import {
  Calendar,
  DollarSign,
  Check,
  Trash2,
  CreditCard,
  AlertCircle,
} from 'lucide-react'
import { formatCurrency, formatDate } from '@/lib/utils'

interface CardFaturamentoProps {
  faturamento: {
    id: string
    pacienteId: string
    servico: string
    valor: string
    dataVencimento: Date
    status: string
    formaPagamento?: string
    observacoes?: string
  }
  pacienteNome?: string
  onStatusChange?: () => void
}

export function CardFaturamento({
  faturamento,
  pacienteNome,
  onStatusChange,
}: CardFaturamentoProps) {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [showDelete, setShowDelete] = useState(false)

  const isPago = faturamento.status === 'pago'
  const isVencido = new Date(faturamento.dataVencimento) < new Date() && !isPago

  const handlePagar = async () => {
    setLoading(true)
    try {
      await pagarFaturamento(faturamento.id, {
        formaPagamento: faturamento.formaPagamento || 'PIX',
      })

      toast({
        title: 'Sucesso',
        description: 'Faturamento marcado como pago',
      })

      onStatusChange?.()
    } catch (error) {
      toast({
        title: 'Erro',
        description: 'Erro ao marcar como pago',
        variant: 'destructive',
      })
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    setLoading(true)
    try {
      await deletarFaturamento(faturamento.id)

      toast({
        title: 'Sucesso',
        description: 'Faturamento deletado',
      })

      onStatusChange?.()
    } catch (error) {
      toast({
        title: 'Erro',
        description: 'Erro ao deletar',
        variant: 'destructive',
      })
    } finally {
      setLoading(false)
      setShowDelete(false)
    }
  }

  return (
    <>
      <Card className={`p-4 ${isPago ? 'bg-green-50 dark:bg-green-950' : isVencido ? 'bg-red-50 dark:bg-red-950' : ''}`}>
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <h4 className="font-semibold">{faturamento.servico}</h4>
              <Badge variant={isPago ? 'default' : isVencido ? 'destructive' : 'secondary'}>
                {isPago ? 'Pago' : isVencido ? 'Vencido' : 'Pendente'}
              </Badge>
              {isVencido && !isPago && (
                <AlertCircle className="w-4 h-4 text-destructive" />
              )}
            </div>

            {pacienteNome && (
              <p className="text-sm text-muted-foreground mb-2">
                Paciente: {pacienteNome}
              </p>
            )}

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-primary" />
                <span className="font-semibold">
                  {formatCurrency(parseFloat(faturamento.valor))}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-muted-foreground" />
                <span>{formatDate(new Date(faturamento.dataVencimento))}</span>
              </div>

              {faturamento.formaPagamento && (
                <div className="flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-muted-foreground" />
                  <span>{faturamento.formaPagamento}</span>
                </div>
              )}
            </div>

            {faturamento.observacoes && (
              <p className="text-xs text-muted-foreground mt-3 p-2 bg-muted rounded">
                {faturamento.observacoes}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            {!isPago && (
              <Button
                size="sm"
                onClick={handlePagar}
                disabled={loading}
                className="bg-green-600 hover:bg-green-700"
              >
                <Check className="w-4 h-4 mr-1" />
                Marcar Pago
              </Button>
            )}

            <Button
              size="sm"
              variant="destructive"
              onClick={() => setShowDelete(true)}
              disabled={loading}
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </Card>

      <AlertDialog open={showDelete} onOpenChange={setShowDelete}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Deletar Faturamento?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta ação não pode ser desfeita. O faturamento será removido
              permanentemente.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="bg-muted p-3 rounded text-sm">
            <p>
              <strong>{faturamento.servico}</strong> - {formatCurrency(parseFloat(faturamento.valor))}
            </p>
          </div>
          <div className="flex gap-2 justify-end">
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              disabled={loading}
              className="bg-destructive hover:bg-destructive/90"
            >
              Deletar
            </AlertDialogAction>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
