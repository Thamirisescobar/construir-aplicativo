'use server'

import { db } from '@/lib/db'
import { agendamentos } from '@/lib/db/schema'
import { eq, and } from 'drizzle-orm'
import { auth } from '@/lib/auth'
import { nanoid } from 'nanoid'

interface CriarAgendamentoRecorrenteParams {
  pacienteId: string
  data: string // YYYY-MM-DD
  hora: string // HH:mm
  tecnica: string
  diasSemana: string[] // ["segunda", "terca", "quarta", "quinta", "sexta", "sabado", "domingo"]
  semanas: number // 4, 8, 12
}

const diasSemanaMap: Record<string, number> = {
  domingo: 0,
  segunda: 1,
  terca: 2,
  quarta: 3,
  quinta: 4,
  sexta: 5,
  sabado: 6,
}

const diasSemanaMapInverse: Record<number, string> = {
  0: 'domingo',
  1: 'segunda',
  2: 'terca',
  3: 'quarta',
  4: 'quinta',
  5: 'sexta',
  6: 'sabado',
}

export async function criarAgendamentoRecorrente(
  params: CriarAgendamentoRecorrenteParams
) {
  const session = await auth.api.getSession()
  if (!session?.user?.id) {
    throw new Error('Não autenticado')
  }

  const userId = session.user.id

  try {
    // Criar agendamento original
    const agendamentoOriginalId = `age_${nanoid()}`
    
    const dataInicial = new Date(params.data)
    const agendamentos_criar = []

    // Gerar agendamentos para cada semana
    for (let semana = 0; semana < params.semanas; semana++) {
      for (const diaSemana of params.diasSemana) {
        const diaNumerado = diasSemanaMap[diaSemana]
        
        // Calcular data para este dia da semana nesta semana
        const dataSessao = new Date(dataInicial)
        dataSessao.setDate(dataSessao.getDate() + semana * 7)
        
        const diaAtual = dataSessao.getDay()
        const diferenca = diaNumerado - diaAtual
        
        const dataFinal = new Date(dataSessao)
        dataFinal.setDate(dataFinal.getDate() + diferenca)
        
        const dataFormatada = dataFinal.toISOString().split('T')[0]

        agendamentos_criar.push({
          id: `age_${nanoid()}`,
          userId,
          pacienteId: params.pacienteId,
          data: dataFormatada,
          hora: params.hora,
          tecnica: params.tecnica,
          status: 'agendado',
          recorrencia: 'semanal',
          diasSemana: JSON.stringify(params.diasSemana),
          semanas: params.semanas,
          agendamentoOriginalId,
          createdAt: new Date(),
          updatedAt: new Date(),
        })
      }
    }

    // Inserir todos os agendamentos
    for (const agendamento of agendamentos_criar) {
      await db.insert(agendamentos).values(agendamento)
    }

    return {
      sucesso: true,
      mensagem: `${agendamentos_criar.length} agendamentos criados com sucesso!`,
      quantidade: agendamentos_criar.length,
      agendamentoOriginalId,
    }
  } catch (erro) {
    console.error('[v0] Erro ao criar agendamentos recorrentes:', erro)
    throw new Error('Erro ao criar agendamentos recorrentes')
  }
}

export async function deletarSerieRecorrente(agendamentoOriginalId: string) {
  const session = await auth.api.getSession()
  if (!session?.user?.id) {
    throw new Error('Não autenticado')
  }

  try {
    // Deletar todos os agendamentos da série
    await db
      .delete(agendamentos)
      .where(
        and(
          eq(agendamentos.agendamentoOriginalId, agendamentoOriginalId),
          eq(agendamentos.userId, session.user.id)
        )
      )

    return {
      sucesso: true,
      mensagem: 'Série de agendamentos deletada com sucesso!',
    }
  } catch (erro) {
    console.error('[v0] Erro ao deletar série:', erro)
    throw new Error('Erro ao deletar série')
  }
}

export async function obterAgendamentosRecorrentes(pacienteId: string) {
  const session = await auth.api.getSession()
  if (!session?.user?.id) {
    throw new Error('Não autenticado')
  }

  try {
    const agendamentosData = await db
      .select()
      .from(agendamentos)
      .where(
        and(
          eq(agendamentos.userId, session.user.id),
          eq(agendamentos.pacienteId, pacienteId),
          eq(agendamentos.recorrencia, 'semanal')
        )
      )

    return agendamentosData
  } catch (erro) {
    console.error('[v0] Erro ao obter agendamentos recorrentes:', erro)
    throw new Error('Erro ao obter agendamentos')
  }
}
