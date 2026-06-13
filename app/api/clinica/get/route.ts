import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { clinicaInfo } from '@/lib/db/schema'
import { eq } from 'drizzle-orm'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(req: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: req.headers })
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const userId = session.user.id
    const result = await db
      .select()
      .from(clinicaInfo)
      .where(eq(clinicaInfo.userId, userId))

    if (!result.length) {
      // Criar registro padrão se não existir
      const id = `cli_${Date.now()}`
      await db.insert(clinicaInfo).values({
        id,
        userId,
        nomeClinica: 'Clínica Thamiris Escobar',
        responsavel: 'Thamiris Escobar',
        telefone: '53 98417-7407',
        whatsapp: '53 98417-7407',
        instagram: '@thamirisescobar',
        especialidades: 'Psicopedagogia Clínica, ABA, Neuropsicopedagogia, Neuromodulação',
      })

      return NextResponse.json({
        id,
        userId,
        nomeClinica: 'Clínica Thamiris Escobar',
        responsavel: 'Thamiris Escobar',
        telefone: '53 98417-7407',
        whatsapp: '53 98417-7407',
        instagram: '@thamirisescobar',
        endereco: null,
        especialidades: 'Psicopedagogia Clínica, ABA, Neuropsicopedagogia, Neuromodulação',
        logoUrl: null,
      })
    }

    return NextResponse.json(result[0])
  } catch (error) {
    console.error('Error fetching clinica info:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
