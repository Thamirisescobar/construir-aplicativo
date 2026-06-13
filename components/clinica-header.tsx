'use client'

import { MapPin, Phone, MessageCircle, AtSign } from 'lucide-react'
import Image from 'next/image'

export interface ClinicaHeaderProps {
  clinicaInfo?: {
    nomeClinica?: string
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
          <div className="relative w-8 h-8 flex-shrink-0">
            <Image
              src={logoUrl}
              alt={nomeClinica}
              width={32}
              height={32}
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
        <div className="flex items-start gap-4 mb-6">
          {showLogo && (
            <div className="relative w-20 h-20 flex-shrink-0">
              <Image
                src={logoUrl}
                alt={nomeClinica}
                width={80}
                height={80}
                className="rounded-lg shadow-sm"
              />
            </div>
          )}
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-foreground font-serif">
              {nomeClinica}
            </h1>
            <p className="text-base text-primary font-medium mt-1">
              Psicopedagogia Clínica
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              ABA • Neuromodulação • Desenvolvimento Cognitivo
            </p>
          </div>
        </div>

        {/* Contato e Endereço */}
        {(clinicaInfo?.endereco || clinicaInfo?.telefone || clinicaInfo?.whatsapp || clinicaInfo?.instagram) && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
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
            {clinicaInfo?.instagram && (
              <div className="flex items-center gap-2">
                <AtSign className="w-4 h-4 text-primary flex-shrink-0" />
                <a href={`https://instagram.com/${clinicaInfo.instagram.replace('@', '')}`} target="_blank" rel="noopener noreferrer" className="text-sm text-foreground hover:text-primary transition-colors">
                  {clinicaInfo.instagram}
                </a>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
