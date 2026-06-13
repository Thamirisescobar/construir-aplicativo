'use client'

import { useState } from 'react'
import { Phone, MessageCircle, AtSign, MapPin, Users, Lightbulb } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { LogoUpload } from '@/components/logo-upload'
import Image from 'next/image'

interface ConfiguracoesViewProps {
  clinicaInfo: any
}

export function ConfiguracoesView({ clinicaInfo }: ConfiguracoesViewProps) {
  const [formData, setFormData] = useState({
    nomeClinica: clinicaInfo?.nomeClinica || 'Clínica Thamiris Escobar',
    responsavel: clinicaInfo?.responsavel || 'Thamiris Escobar',
    telefone: clinicaInfo?.telefone || '53 98417-7407',
    whatsapp: clinicaInfo?.whatsapp || '53 98417-7407',
    instagram: clinicaInfo?.instagram || '@thamirisescobar',
    endereco: clinicaInfo?.endereco || '',
    especialidades: clinicaInfo?.especialidades || 'Psicopedagogia Clínica, ABA, Neuropsicopedagogia, Neuromodulação',
  })

  const [saved, setSaved] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSave = async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/clinica/update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })
      if (response.ok) {
        setSaved(true)
        setTimeout(() => setSaved(false), 3000)
      }
    } catch (error) {
      console.error('Erro ao salvar:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground font-serif">
          Configurações
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Gerencie os dados da sua clínica
        </p>
      </div>

      {saved && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-sm text-green-800">
          ✓ Salvo com sucesso
        </div>
      )}

      {/* Logo da Clínica */}
      <Card className="border-primary/20">
        <CardHeader>
          <CardTitle className="text-lg">Logo da Clínica</CardTitle>
          <CardDescription>Faça upload da logo da sua clínica</CardDescription>
        </CardHeader>
        <CardContent>
          <LogoUpload
            currentLogoUrl={clinicaInfo?.logoUrl}
            onLogoUpdated={(url) => {
              if (url) {
                setFormData(prev => ({ ...prev }))
                setSaved(true)
                setTimeout(() => setSaved(false), 3000)
              }
            }}
          />
        </CardContent>
      </Card>

      {/* Informações Básicas */}
      <Card className="border-primary/20">
        <CardHeader>
          <CardTitle className="text-lg">Informações Básicas</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="nomeClinica" className="text-sm font-medium">
                Nome da Clínica
              </Label>
              <Input
                id="nomeClinica"
                name="nomeClinica"
                value={formData.nomeClinica}
                onChange={handleInputChange}
                placeholder="Ex: Clínica Thamiris Escobar"
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="responsavel" className="flex items-center gap-2 text-sm font-medium">
                <Users className="size-4" />
                Responsável
              </Label>
              <Input
                id="responsavel"
                name="responsavel"
                value={formData.responsavel}
                onChange={handleInputChange}
                placeholder="Ex: Thamiris Escobar"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="endereco" className="flex items-center gap-2 text-sm font-medium">
              <MapPin className="size-4" />
              Endereço
            </Label>
            <Textarea
              id="endereco"
              name="endereco"
              value={formData.endereco}
              onChange={handleInputChange}
              placeholder="Rua, número, bairro, cidade, estado..."
              rows={3}
            />
          </div>
        </CardContent>
      </Card>

      {/* Contato */}
      <Card className="border-primary/20">
        <CardHeader>
          <CardTitle className="text-lg">Contato</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="telefone" className="flex items-center gap-2 text-sm font-medium">
                <Phone className="size-4" />
                Telefone
              </Label>
              <Input
                id="telefone"
                name="telefone"
                value={formData.telefone}
                onChange={handleInputChange}
                placeholder="(11) 3456-7890"
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="whatsapp" className="flex items-center gap-2 text-sm font-medium">
                <MessageCircle className="size-4" />
                WhatsApp
              </Label>
              <Input
                id="whatsapp"
                name="whatsapp"
                value={formData.whatsapp}
                onChange={handleInputChange}
                placeholder="(11) 98765-4321"
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="instagram" className="flex items-center gap-2 text-sm font-medium">
                <AtSign className="size-4" />
                Instagram
              </Label>
              <Input
                id="instagram"
                name="instagram"
                value={formData.instagram}
                onChange={handleInputChange}
                placeholder="@suaclinica"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Especialidades */}
      <Card className="border-primary/20">
        <CardHeader>
          <CardTitle className="text-lg">Especialidades</CardTitle>
          <CardDescription>Serviços oferecidos pela sua clínica</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="especialidades" className="flex items-center gap-2 text-sm font-medium">
              <Lightbulb className="size-4" />
              Especialidades (separadas por vírgula)
            </Label>
            <Textarea
              id="especialidades"
              name="especialidades"
              value={formData.especialidades}
              onChange={handleInputChange}
              placeholder="Psicopedagogia Clínica, ABA, Neuropsicopedagogia, Neuromodulação"
              rows={3}
            />
          </div>
        </CardContent>
      </Card>

      {/* Botão de Salvar */}
      <div className="flex gap-3 pt-4">
        <Button
          onClick={handleSave}
          disabled={loading}
          className="bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          {loading ? 'Salvando...' : 'Salvar Alterações'}
        </Button>
      </div>
    </div>
  )
}
