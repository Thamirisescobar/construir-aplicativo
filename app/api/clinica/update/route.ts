import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { clinicaInfo } from '@/lib/db/schema'
import { eq } from 'drizzle-orm'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: req.headers })
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const data = await req.json()
    const userId = session.user.id

    // Verificar se já existe registro
    const existing = await db
      .select()
      .from(clinicaInfo)
      .where(eq(clinicaInfo.userId, userId))

    if (existing.length === 0) {
      // Criar novo registro
      await db.insert(clinicaInfo).values({
        id: `cli_${Date.now()}`,
        userId,
        nomeClinica: data.nomeClinica,
        nomeProfissional: data.nomeProfissional,
        responsavel: data.responsavel,
        cpf_cnpj: data.cpf_cnpj,
        email: data.email,
        telefone: data.telefone,
        whatsapp: data.whatsapp,
        instagram: data.instagram,
        endereco: data.endereco,
        especialidades: data.especialidades,
      })
    } else {
      // Atualizar existente
      await db
        .update(clinicaInfo)
        .set({
          nomeClinica: data.nomeClinica,
          nomeProfissional: data.nomeProfissional,
          responsavel: data.responsavel,
          cpf_cnpj: data.cpf_cnpj,
          email: data.email,
          telefone: data.telefone,
          whatsapp: data.whatsapp,
          instagram: data.instagram,
          endereco: data.endereco,
          especialidades: data.especialidades,
          updatedAt: new Date(),
        })
        .where(eq(clinicaInfo.userId, userId))
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error updating clinica info:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
