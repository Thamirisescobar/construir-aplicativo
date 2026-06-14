'use client'

import Image from 'next/image'

interface AnamneseHeaderProps {
  clinicaInfo?: {
    nomeClinica?: string
    nomeProfissional?: string
    cpf_cnpj?: string
    email?: string
    logoUrl?: string
    responsavel?: string
    telefone?: string
    whatsapp?: string
    instagram?: string
    endereco?: string
    especialidades?: string
  }
  pacienteNome: string
  dataPreenchimento: string
}

export function AnamneseHeader({
  clinicaInfo,
  pacienteNome,
  dataPreenchimento,
}: AnamneseHeaderProps) {
  const nomeClinica = clinicaInfo?.nomeClinica || 'Clínica Thamiris Escobar'
  const logoUrl = clinicaInfo?.logoUrl || 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-8rscBw0D4MwsEywAY6j5lXQ0OYi9m8.jpeg'
  const nomeProfissional = clinicaInfo?.nomeProfissional || 'Thamiris Escobar'
  const cpf_cnpj = clinicaInfo?.cpf_cnpj || ''
  const email = clinicaInfo?.email || ''
  const responsavel = clinicaInfo?.responsavel || 'Thamiris Escobar'
  const telefone = clinicaInfo?.telefone || '53 98417-7407'
  const whatsapp = clinicaInfo?.whatsapp || '53 98417-7407'
  const instagram = clinicaInfo?.instagram || '@thamirisescobar'
  const especialidades = clinicaInfo?.especialidades || 'Psicopedagogia Clínica, ABA, Neuropsicopedagogia, Neuromodulação'

  const dataFormatada = new Date(dataPreenchimento).toLocaleDateString('pt-BR')

  return (
    <div className="print:p-8 space-y-6 border-b-2 border-primary pb-6 mb-6">
      {/* Logo e Informações da Clínica */}
      <div className="flex flex-col items-center justify-center gap-4">
        {/* Logo */}
        <div className="flex-shrink-0">
          <div className="relative w-40 h-40">
            <Image
              src={logoUrl}
              alt={nomeClinica}
              width={134}
              height={134}
              quality={95}
              className="rounded-lg shadow-md object-contain"
            />
          </div>
        </div>

        {/* Informações Clínica */}
        <div className="text-center">
          <h1 className="text-2xl font-bold font-serif text-foreground mb-1">
            {nomeClinica}
          </h1>
          <p className="text-sm font-semibold text-primary mb-1">
            {nomeProfissional}
          </p>
          <p className="text-xs text-muted-foreground leading-relaxed mb-3">
            {especialidades}
          </p>

          {/* Dados Profissionais e Contato */}
          <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground mb-3">
            {cpf_cnpj && (
              <div>
                <span className="font-semibold">CPF/CNPJ:</span> {cpf_cnpj}
              </div>
            )}
            {email && (
              <div>
                <span className="font-semibold">Email:</span> {email}
              </div>
            )}
            {telefone && (
              <div>
                <span className="font-semibold">Tel:</span> {telefone}
              </div>
            )}
            {whatsapp && (
              <div>
                <span className="font-semibold">WhatsApp:</span> {whatsapp}
              </div>
            )}
            {instagram && (
              <div>
                <span className="font-semibold">Instagram:</span> {instagram}
              </div>
            )}
            {clinicaInfo?.endereco && (
              <div className="col-span-2">
                <span className="font-semibold">Endereço:</span> {clinicaInfo.endereco}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Informações do Paciente */}
      <div className="bg-accent/10 p-4 rounded-lg border border-accent/20">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-muted-foreground">Paciente</p>
            <p className="font-semibold text-foreground">{pacienteNome}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Data de Preenchimento</p>
            <p className="font-semibold text-foreground">{dataFormatada}</p>
          </div>
        </div>
      </div>

      {/* Separador */}
      <div className="text-center text-xs text-muted-foreground italic">
        Anamnese Psicopedagógica
      </div>
    </div>
  )
}
