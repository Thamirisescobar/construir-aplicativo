'use server'

import { db } from '@/lib/db'
import { responsaveis, pacienteResponsavel } from '@/lib/db/schema'
import { eq, and } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'
import { authClient } from '@/lib/auth-client'

export async function createResponsavel(data: {
  nome: string
  cpf?: string
  rg?: string
  dataNascimento?: string
  telefone?: string
  whatsapp?: string
  email?: string
  endereco?: string
  grauParentesco: string
}) {
  const session = await authClient.getSession()
  if (!session) throw new Error('Not authenticated')

  const id = `resp_${Date.now()}`
  await db.insert(responsaveis).values({
    id,
    userId: session.user.id,
    ...data,
  })

  revalidatePath('/')
  return id
}

export async function updateResponsavel(
  id: string,
  data: Partial<typeof data>
) {
  const session = await authClient.getSession()
  if (!session) throw new Error('Not authenticated')

  await db
    .update(responsaveis)
    .set({ ...data, updatedAt: new Date() })
    .where(and(eq(responsaveis.id, id), eq(responsaveis.userId, session.user.id)))

  revalidatePath('/')
}

export async function deleteResponsavel(id: string) {
  const session = await authClient.getSession()
  if (!session) throw new Error('Not authenticated')

  await db
    .delete(responsaveis)
    .where(and(eq(responsaveis.id, id), eq(responsaveis.userId, session.user.id)))

  revalidatePath('/')
}

export async function vincularResponsavelPaciente(
  pacienteId: string,
  responsavelId: string,
  principal: boolean = false
) {
  const id = `pr_${Date.now()}`
  
  // Se marcando como principal, remover outro principal
  if (principal) {
    await db
      .update(pacienteResponsavel)
      .set({ principal: false })
      .where(eq(pacienteResponsavel.pacienteId, pacienteId))
  }

  await db.insert(pacienteResponsavel).values({
    id,
    pacienteId,
    responsavelId,
    principal,
  })

  revalidatePath('/')
}

export async function desvincularResponsavelPaciente(
  pacienteId: string,
  responsavelId: string
) {
  await db
    .delete(pacienteResponsavel)
    .where(
      and(
        eq(pacienteResponsavel.pacienteId, pacienteId),
        eq(pacienteResponsavel.responsavelId, responsavelId)
      )
    )

  revalidatePath('/')
}

export async function obterResponsaveisPaciente(pacienteId: string) {
  const result = await db
    .select({
      responsavel: responsaveis,
      principal: pacienteResponsavel.principal,
    })
    .from(pacienteResponsavel)
    .innerJoin(
      responsaveis,
      eq(pacienteResponsavel.responsavelId, responsaveis.id)
    )
    .where(eq(pacienteResponsavel.pacienteId, pacienteId))

  return result
}

export async function obterResponsaveisClinica() {
  const session = await authClient.getSession()
  if (!session) throw new Error('Not authenticated')

  return await db
    .select()
    .from(responsaveis)
    .where(eq(responsaveis.userId, session.user.id))
}
