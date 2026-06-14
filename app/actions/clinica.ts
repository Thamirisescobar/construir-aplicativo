'use server'

import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { pacientes, sessoes, agendamentos, anamnesses, evolucoes } from '@/lib/db/schema'
import { and, eq, desc } from 'drizzle-orm'
import { headers } from 'next/headers'
import { revalidatePath } from 'next/cache'

// ============================================================================
// HELPER: Get authenticated user ID
// ============================================================================

async function getUserId() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) throw new Error('Unauthorized')
  return session.user.id
}

// ============================================================================
// PACIENTES
// ============================================================================

export async function getPacientes() {
  const userId = await getUserId()
  return db
    .select()
    .from(pacientes)
    .where(eq(pacientes.userId, userId))
    .orderBy(desc(pacientes.createdAt))
}

export async function getPacienteById(pacienteId: string) {
  const userId = await getUserId()
  const result = await db
    .select()
    .from(pacientes)
    .where(and(eq(pacientes.id, pacienteId), eq(pacientes.userId, userId)))
  return result[0] || null
}

export async function createPaciente(data: {
  nome: string
  dataNascimento: string
  telefone?: string
  email?: string
  diagnostico?: string
  queixaPrincipal: string
  tecnicas: string[]
  dataInicio: string
  observacoes?: string
}) {
  const userId = await getUserId()
  const id = `p_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`
  
  await db.insert(pacientes).values({
    id,
    userId,
    nome: data.nome,
    dataNascimento: data.dataNascimento,
    telefone: data.telefone || '',
    email: data.email || '',
    diagnostico: data.diagnostico || '',
    queixaPrincipal: data.queixaPrincipal,
    tecnicas: JSON.stringify(data.tecnicas),
    dataInicio: data.dataInicio,
    observacoes: data.observacoes || '',
  })
  revalidatePath('/')
  return id
}

export async function updatePaciente(
  pacienteId: string,
  data: Partial<{
    nome: string
    diagnostico: string
    queixaPrincipal: string
    status: string
    observacoes: string
  }>
) {
  const userId = await getUserId()
  await db
    .update(pacientes)
    .set(data)
    .where(and(eq(pacientes.id, pacienteId), eq(pacientes.userId, userId)))
  revalidatePath('/')
}

export async function deletePaciente(pacienteId: string) {
  const userId = await getUserId()
  await db
    .delete(pacientes)
    .where(and(eq(pacientes.id, pacienteId), eq(pacientes.userId, userId)))
  revalidatePath('/')
}

// ============================================================================
// SESSÕES
// ============================================================================

export async function getSessoes(pacienteId?: string) {
  const userId = await getUserId()
  let query = db
    .select()
    .from(sessoes)
    .where(eq(sessoes.userId, userId))

  if (pacienteId) {
    query = query.where(eq(sessoes.pacienteId, pacienteId))
  }

  return query.orderBy(desc(sessoes.createdAt))
}

export async function createSessao(data: {
  pacienteId: string
  data: string
  tecnica: string
  numeroSessao: number
  duracaoMin: number
  intensidade?: string
  area?: string
  parametros: string
  escalaNome: string
  escalaValor: number
  observacoes?: string
}) {
  const userId = await getUserId()
  const id = `s_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`

  await db.insert(sessoes).values({
    id,
    userId,
    pacienteId: data.pacienteId,
    data: data.data,
    tecnica: data.tecnica,
    numeroSessao: data.numeroSessao,
    duracaoMin: data.duracaoMin,
    intensidade: data.intensidade || '',
    area: data.area || '',
    parametros: data.parametros,
    escalaNome: data.escalaNome,
    escalaValor: data.escalaValor,
    observacoes: data.observacoes || '',
  })
  revalidatePath('/')
  return id
}

export async function deleteSessao(sessaoId: string) {
  const userId = await getUserId()
  await db
    .delete(sessoes)
    .where(and(eq(sessoes.id, sessaoId), eq(sessoes.userId, userId)))
  revalidatePath('/')
}

// ============================================================================
// AGENDAMENTOS
// ============================================================================

export async function getAgendamentos() {
  const userId = await getUserId()
  return db
    .select()
    .from(agendamentos)
    .where(eq(agendamentos.userId, userId))
    .orderBy(agendamentos.data)
}

export async function createAgendamento(data: {
  pacienteId: string
  data: string
  hora: string
  tecnica: string
}) {
  const userId = await getUserId()
  const id = `a_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`

  await db.insert(agendamentos).values({
    id,
    userId,
    pacienteId: data.pacienteId,
    data: data.data,
    hora: data.hora,
    tecnica: data.tecnica,
    status: 'agendado',
  })
  revalidatePath('/')
  return id
}

export async function updateAgendamento(
  agendamentoId: string,
  status: string
) {
  const userId = await getUserId()
  await db
    .update(agendamentos)
    .set({ status })
    .where(and(eq(agendamentos.id, agendamentoId), eq(agendamentos.userId, userId)))
  revalidatePath('/')
}

export async function deleteAgendamento(agendamentoId: string) {
  const userId = await getUserId()
  await db
    .delete(agendamentos)
    .where(and(eq(agendamentos.id, agendamentoId), eq(agendamentos.userId, userId)))
  revalidatePath('/')
}

// ============================================================================
// ANAMNESSES
// ============================================================================

export async function getAnamnesePorPaciente(pacienteId: string) {
  const userId = await getUserId()
  const result = await db
    .select()
    .from(anamnesses)
    .where(and(
      eq(anamnesses.pacienteId, pacienteId),
      eq(anamnesses.userId, userId)
    ))
  return result[0] || null
}

export async function createAnamnese(data: any) {
  const userId = await getUserId()
  const id = `an_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`

  await db.insert(anamnesses).values({
    id,
    userId,
    pacienteId: data.pacienteId,
    dataPreenchimento: new Date().toISOString().split('T')[0],
    concluidoPelos: data.concluidoPelos || 'clinico',
    queixaPrincipal: data.queixaPrincipal,
    tempoQueixa: data.tempoQueixa || '',
    gestacao: data.gestacao || '',
    parto: data.parto || '',
    complicacoesGestacao: data.complicacoesGestacao || '',
    partoTempoPrematuro: data.partoTempoPrematuro || false,
    partoPesoNascimento: data.partoPesoNascimento || '',
    desenvolvimentoMotor: data.desenvolvimentoMotor ? JSON.stringify(data.desenvolvimentoMotor) : '',
    linguagem: data.linguagem ? JSON.stringify(data.linguagem) : '',
    sono: data.sono ? JSON.stringify(data.sono) : '',
    alimentacao: data.alimentacao ? JSON.stringify(data.alimentacao) : '',
    escolarizacao: data.escolarizacao ? JSON.stringify(data.escolarizacao) : '',
    comportamento: data.comportamento ? JSON.stringify(data.comportamento) : '',
    atencaoAprendizagem: data.atencaoAprendizagem ? JSON.stringify(data.atencaoAprendizagem) : '',
    historicoMedico: data.historicoMedico ? JSON.stringify(data.historicoMedico) : '',
    diagnosticosLaudos: data.diagnosticosLaudos || '',
    objetivosFamilia: data.objetivosFamilia || '',
    consentimentoProcessamento: data.consentimentoProcessamento || false,
  })
  revalidatePath('/')
  return id
}

// ============================================================================
// EVOLUÇÕES
// ============================================================================

export async function getEvolucoesPaciente(pacienteId: string) {
  const userId = await getUserId()
  return db
    .select()
    .from(evolucoes)
    .where(and(
      eq(evolucoes.pacienteId, pacienteId),
      eq(evolucoes.userId, userId)
    ))
    .orderBy(evolucoes.data)
}

export async function createEvolucao(data: {
  pacienteId: string
  sessaoId: string
  data: string
  escala: string
  valor: number
  observacoes?: string
}) {
  const userId = await getUserId()
  const id = `ev_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`

  await db.insert(evolucoes).values({
    id,
    userId,
    pacienteId: data.pacienteId,
    sessaoId: data.sessaoId,
    data: data.data,
    escala: data.escala,
    valor: data.valor,
    observacoes: data.observacoes || '',
  })
  revalidatePath('/')
  return id
}

export async function getEvolucoes() {
  const userId = await getUserId()
  return db
    .select()
    .from(evolucoes)
    .where(eq(evolucoes.userId, userId))
    .orderBy(desc(evolucoes.data))
    .limit(100)
}
