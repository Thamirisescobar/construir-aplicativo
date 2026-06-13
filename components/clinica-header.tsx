'use client'

import { MapPin, Phone, MessageCircle, AtSign, Mail, FileText } from 'lucide-react'
import Image from 'next/image'

export interface ClinicaHeaderProps {
  clinicaInfo?: {
    nomeClinica?: string
    nomeProfissional?: string
    cpf_cnpj?: string
    email?: string
    logoUrl?: string
    endereco?: string
    telefone?: string
    whatsapp?: string
    instagram?: string
  }
  showLogo?: boolean
  compact?: boolean
}

export function ClinicaHeader({ 
  clinicaInfo, 
  showLogo = true,
  compact = false 
}: ClinicaHeaderProps) {
  const nomeClinica = clinicaInfo?.nomeClinica || 'Clínica Thamiris Escobar'
  // Usar logo customizado do upload, ou fallback para logo oficial
  const logoUrl = clinicaInfo?.logoUrl || 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-8rscBw0D4MwsEywAY6j5lXQ0OYi9m8.jpeg'

  if (compact) {
    return (
      <div className="flex items-center gap-2 py-2 px-4 border-b border-border">
        {showLogo && (
          <div className="relative w-11 h-11 flex-shrink-0">
            <Image
              src={logoUrl}
              alt={nomeClinica}
              width={45}
              height={45}
              quality={95}
              className="rounded"
            />
          </div>
        )}
        <div className="flex-1">
          <h3 className="text-sm font-bold text-foreground">{nomeClinica}</h3>
          <p className="text-xs text-muted-foreground">Psicopedagogia Clínica</p>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full border-b border-border bg-card">
      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Logo e Nome */}
        <div className="flex flex-col items-center justify-center mb-8 gap-4">
          {showLogo && (
            <div className="relative w-32 h-32 flex-shrink-0">
              <Image
                src={logoUrl}
                alt={nomeClinica}
                width={112}
                height={112}
                quality={95}
                className="rounded-lg shadow-md"
              />
            </div>
          )}
          <div className="flex flex-col text-center">
            <h1 className="text-3xl font-bold text-foreground font-serif">
              {nomeClinica}
            </h1>
            {clinicaInfo?.nomeProfissional && (
              <p className="text-base text-primary font-medium mt-1">
                {clinicaInfo.nomeProfissional}
              </p>
            )}
            <p className="text-sm text-muted-foreground mt-1">
              Psicopedagogia Clínica • ABA • Neuropsicopedagogia
            </p>
            {clinicaInfo?.cpf_cnpj && (
              <p className="text-xs text-muted-foreground mt-2 flex items-center justify-center gap-1">
                <FileText className="w-3 h-3" />
                {clinicaInfo.cpf_cnpj}
              </p>
            )}
          </div>
        </div>

        {/* Contato e Endereço */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 pt-6 border-t border-border">
          {clinicaInfo?.endereco && (
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
              <div className="text-sm text-foreground">
                {clinicaInfo.endereco}
              </div>
            </div>
          )}
          {clinicaInfo?.telefone && (
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-primary flex-shrink-0" />
              <a href={`tel:${clinicaInfo.telefone}`} className="text-sm text-foreground hover:text-primary transition-colors">
                {clinicaInfo.telefone}
              </a>
            </div>
          )}
          {clinicaInfo?.whatsapp && (
            <div className="flex items-center gap-2">
              <MessageCircle className="w-4 h-4 text-primary flex-shrink-0" />
              <a href={`https://wa.me/${clinicaInfo.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="text-sm text-foreground hover:text-primary transition-colors">
                {clinicaInfo.whatsapp}
              </a>
            </div>
          )}
          {clinicaInfo?.email && (
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-primary flex-shrink-0" />
              <a href={`mailto:${clinicaInfo.email}`} className="text-sm text-foreground hover:text-primary transition-colors">
                {clinicaInfo.email}
              </a>
            </div>
          )}
          {clinicaInfo?.instagram && (
            <div className="flex items-center gap-2">
              <AtSign className="w-4 h-4 text-primary flex-shrink-0" />
              <a href={`https://instagram.com/${clinicaInfo.instagram.replace('@', '')}`} target="_blank" rel="noopener noreferrer" className="text-sm text-foreground hover:text-primary transition-colors">
                {clinicaInfo.instagram}
              </a>
            </div>
          )}
      </div>
    </div>
  )
}
