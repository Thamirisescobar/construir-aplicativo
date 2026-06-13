'use server'

import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { headers } from 'next/headers'
import { ClinicaApp } from '@/components/clinica-app'

export default async function Page() {
  const session = await auth.api.getSession({ headers: await headers() })
  
  // Se o usuário não está autenticado, redireciona para login
  if (!session?.user) {
    redirect('/sign-in')
  }

  // Se está autenticado, mostra o app da clínica
  return <ClinicaApp />
}
