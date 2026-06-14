'use server'

import { db } from '@/lib/db'
import { faturamentos, pagamentos } from '@/lib/db/schema'
import { eq, and, gte, lte, desc } from 'drizzle-orm'
import { auth } from '@/lib/auth'
import { nanoid } from 'nanoid'

// Criar faturamento
export async function createFaturamento(data: {
  pacienteId: string
  servico: string
  valor: number
  dataVencimento: Date
  formaPagamento?: string
  observacoes?: string
}) {
  const session = await auth.api.getSession()
  if (!session?.user?.id) throw new Error('Não autenticado')

  const faturamento = await db.insert(faturamentos).values({
    id: `fat_${nanoid()}`,
    userId: session.user.id,
    pacienteId: data.pacienteId,
    servico: data.servico,
    valor: data.valor.toString(),
    dataVencimento: data.dataVencimento,
    formaPagamento: data.formaPagamento,
    observacoes: data.observacoes,
    status: 'pendente',
  }).returning()

  return faturamento[0]
}

// Atualizar status para pago
export async function pagarFaturamento(faturamentoId: string, data: {
  formaPagamento: string
  dataPagamento?: Date
  referencia?: string
  observacoes?: string
}) {
  const session = await auth.api.getSession()
  if (!session?.user?.id) throw new Error('Não autenticado')

  // Atualizar faturamento
  await db
    .update(faturamentos)
    .set({
      status: 'pago',
      dataPagamento: data.dataPagamento || new Date(),
      formaPagamento: data.formaPagamento,
      updatedAt: new Date(),
    })
    .where(
      and(
        eq(faturamentos.id, faturamentoId),
        eq(faturamentos.userId, session.user.id)
      )
    )

  // Registrar pagamento
  const pagamento = await db
    .insert(pagamentos)
    .values({
      id: `pag_${nanoid()}`,
      faturamentoId,
      userId: session.user.id,
      valor: (await db.select().from(faturamentos).where(eq(faturamentos.id, faturamentoId)))[0]?.valor,
      dataPagamento: data.dataPagamento || new Date(),
      formaPagamento: data.formaPagamento,
      referencia: data.referencia,
      observacoes: data.observacoes,
    })
    .returning()

  return pagamento[0]
}

// Obter faturamentos
export async function obterFaturamentos(filtros?: {
  status?: string
  mes?: number
  ano?: number
}) {
  const session = await auth.api.getSession()
  if (!session?.user?.id) throw new Error('Não autenticado')

  let query = db
    .select()
    .from(faturamentos)
    .where(eq(faturamentos.userId, session.user.id))

  if (filtros?.status) {
    query = query.where(eq(faturamentos.status, filtros.status))
  }

  const resultado = await query.orderBy(desc(faturamentos.dataVencimento))

  // Filtrar por mês/ano se necessário
  if (filtros?.mes && filtros?.ano) {
    return resultado.filter((f) => {
      const data = new Date(f.dataVencimento)
      return data.getMonth() === filtros.mes! - 1 && data.getFullYear() === filtros.ano!
    })
  }

  return resultado
}

// Obter dashboard financeiro
export async function obterDashboardFinanceiro() {
  const session = await auth.api.getSession()
  if (!session?.user?.id) throw new Error('Não autenticado')

  const fats = await db
    .select()
    .from(faturamentos)
    .where(eq(faturamentos.userId, session.user.id))

  const agora = new Date()
  const mesAtual = agora.getMonth()
  const anoAtual = agora.getFullYear()
  const primeiroMes = new Date(anoAtual, 0, 1)
  const ultimoDia = new Date(anoAtual, 11, 31)

  // Receita do mês
  const receitaMes = fats
    .filter((f) => {
      const data = new Date(f.dataVencimento)
      return (
        f.status === 'pago' &&
        data.getMonth() === mesAtual &&
        data.getFullYear() === anoAtual
      )
    })
    .reduce((sum, f) => sum + parseFloat(f.valor), 0)

  // Receita anual
  const receitaAnual = fats
    .filter((f) => {
      const data = new Date(f.dataVencimento)
      return f.status === 'pago' && data.getFullYear() === anoAtual
    })
    .reduce((sum, f) => sum + parseFloat(f.valor), 0)

  // Pacientes ativos (com faturamentos)
  const pacientesUnicos = new Set(fats.map((f) => f.pacienteId)).size

  // Inadimplência
  const totalInadimplente = fats
    .filter((f) => f.status === 'pendente')
    .reduce((sum, f) => sum + parseFloat(f.valor), 0)

  return {
    receitaMes: parseFloat(receitaMes.toFixed(2)),
    receitaAnual: parseFloat(receitaAnual.toFixed(2)),
    pacientesAtivos: pacientesUnicos,
    inadimplencia: parseFloat(totalInadimplente.toFixed(2)),
    totalFaturamentos: fats.length,
    pagos: fats.filter((f) => f.status === 'pago').length,
    pendentes: fats.filter((f) => f.status === 'pendente').length,
  }
}

// Deletar faturamento
export async function deletarFaturamento(faturamentoId: string) {
  const session = await auth.api.getSession()
  if (!session?.user?.id) throw new Error('Não autenticado')

  await db
    .delete(faturamentos)
    .where(
      and(
        eq(faturamentos.id, faturamentoId),
        eq(faturamentos.userId, session.user.id)
      )
    )
}

// Atualizar faturamento
export async function atualizarFaturamento(
  faturamentoId: string,
  data: {
    servico?: string
    valor?: number
    dataVencimento?: Date
    observacoes?: string
  }
) {
  const session = await auth.api.getSession()
  if (!session?.user?.id) throw new Error('Não autenticado')

  const updated = await db
    .update(faturamentos)
    .set({
      servico: data.servico,
      valor: data.valor?.toString(),
      dataVencimento: data.dataVencimento,
      observacoes: data.observacoes,
      updatedAt: new Date(),
    })
    .where(
      and(
        eq(faturamentos.id, faturamentoId),
        eq(faturamentos.userId, session.user.id)
      )
    )
    .returning()

  return updated[0]
}
