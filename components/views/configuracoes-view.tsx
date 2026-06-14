'use client'

import { useState } from 'react'
import { Phone, MessageCircle, AtSign, MapPin, Users, Lightbulb, Mail, Briefcase } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { LogoUpload } from '@/components/logo-upload'

interface ConfiguracoesViewProps {
  clinicaInfo: any
}

export function ConfiguracoesView({ clinicaInfo }: ConfiguracoesViewProps) {
  const [formData, setFormData] = useState({
    nomeClinica: clinicaInfo?.nomeClinica || 'Clínica Thamiris Escobar',
    nomeProfissional: clinicaInfo?.nomeProfissional || 'Thamiris Escobar',
    responsavel: clinicaInfo?.responsavel || 'Thamiris Escobar',
    cpf_cnpj: clinicaInfo?.cpf_cnpj || '',
    email: clinicaInfo?.email || '',
    telefone: clinicaInfo?.telefone || '53 98417-7407',
    whatsapp: clinicaInfo?.whatsapp || '53 98417-7407',
    instagram: clinicaInfo?.instagram || '@thamirisescobar',
    endereco: clinicaInfo?.endereco || '',
    especialidades: clinicaInfo?.especialidades || 'Psicopedagogia Clínica, ABA, Neuropsicopedagogia, Neuromodulação, Desenvolvimento Cognitivo',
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
          Configurações da Clínica
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Gerencie os dados que aparecem em relatórios, anamnesses, evoluções e impressões
        </p>
      </div>

      {saved && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-sm text-green-800 flex items-center gap-2">
          <span className="text-lg">✓</span>
          <span>Configurações salvas com sucesso</span>
        </div>
      )}

      {/* Logo da Clínica */}
      <Card className="border-primary/20">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-8rscBw0D4MwsEywAY6j5lXQ0OYi9m8.jpeg" alt="logo" className="w-5 h-5 rounded" />
            Logo da Clínica
          </CardTitle>
          <CardDescription>Faça upload da logo que aparecerá em relatórios e documentos</CardDescription>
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

      {/* Informações da Clínica */}
      <Card className="border-primary/20">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Briefcase className="size-4" />
            Informações da Clínica
          </CardTitle>
          <CardDescription>Dados básicos que aparecem em todos os documentos</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="nomeClinica" className="text-sm font-semibold">
                Nome da Clínica *
              </Label>
              <Input
                id="nomeClinica"
                name="nomeClinica"
                value={formData.nomeClinica}
                onChange={handleInputChange}
                placeholder="Ex: Clínica Thamiris Escobar"
                className="font-medium"
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="nomeProfissional" className="flex items-center gap-2 text-sm font-semibold">
                <Users className="size-4" />
                Nome do Profissional *
              </Label>
              <Input
                id="nomeProfissional"
                name="nomeProfissional"
                value={formData.nomeProfissional}
                onChange={handleInputChange}
                placeholder="Ex: Thamiris Escobar"
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="cpf_cnpj" className="text-sm font-semibold">
                CPF / CNPJ
              </Label>
              <Input
                id="cpf_cnpj"
                name="cpf_cnpj"
                value={formData.cpf_cnpj}
                onChange={handleInputChange}
                placeholder="000.000.000-00 ou 00.000.000/0000-00"
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="responsavel" className="text-sm font-semibold">
                Responsável pela Clínica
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
            <Label htmlFor="endereco" className="flex items-center gap-2 text-sm font-semibold">
              <MapPin className="size-4" />
              Endereço Completo
            </Label>
            <Textarea
              id="endereco"
              name="endereco"
              value={formData.endereco}
              onChange={handleInputChange}
              placeholder="Rua, número, bairro, cidade, estado, CEP..."
              rows={3}
            />
          </div>
        </CardContent>
      </Card>

      {/* Contato */}
      <Card className="border-primary/20">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Phone className="size-4" />
            Contato
          </CardTitle>
          <CardDescription>Dados de contato para pacientes e responsáveis</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="telefone" className="flex items-center gap-2 text-sm font-semibold">
                <Phone className="size-4" />
                Telefone
              </Label>
              <Input
                id="telefone"
                name="telefone"
                value={formData.telefone}
                onChange={handleInputChange}
                placeholder="(53) 3456-7890"
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="whatsapp" className="flex items-center gap-2 text-sm font-semibold">
                <MessageCircle className="size-4" />
                WhatsApp
              </Label>
              <Input
                id="whatsapp"
                name="whatsapp"
                value={formData.whatsapp}
                onChange={handleInputChange}
                placeholder="(53) 98765-4321"
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="email" className="flex items-center gap-2 text-sm font-semibold">
                <Mail className="size-4" />
                E-mail
              </Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="contato@clinica.com.br"
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="instagram" className="flex items-center gap-2 text-sm font-semibold">
                <AtSign className="size-4" />
                Instagram
              </Label>
              <Input
                id="instagram"
                name="instagram"
                value={formData.instagram}
                onChange={handleInputChange}
                placeholder="@thamirisescobar"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Especialidades */}
      <Card className="border-primary/20">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Lightbulb className="size-4" />
            Especialidades
          </CardTitle>
          <CardDescription>Descrição das especialidades e serviços oferecidos</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="especialidades" className="text-sm font-semibold">
              Lista de Especialidades
            </Label>
            <Textarea
              id="especialidades"
              name="especialidades"
              value={formData.especialidades}
              onChange={handleInputChange}
              placeholder="Separe as especialidades por vírgula ou em linhas separadas"
              rows={4}
            />
            <p className="text-xs text-muted-foreground mt-2">
              Dica: Use quebras de linha ou vírgulas para separar as especialidades. Estas informações aparecem em relatórios e na tela inicial.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Botão Salvar */}
      <div className="flex gap-3 justify-end pt-4">
        <Button
          onClick={handleSave}
          disabled={loading}
          size="lg"
          className="bg-primary hover:bg-primary/90"
        >
          {loading ? 'Salvando...' : 'Salvar Configurações'}
        </Button>
      </div>

      {/* Info - Aparecem em */}
      <Card className="border-yellow-200 bg-yellow-50">
        <CardHeader>
          <CardTitle className="text-sm text-yellow-900 flex items-center gap-2">
            ℹ️ Onde estas informações aparecem
          </CardTitle>
        </CardHeader>
        <CardContent className="text-xs text-yellow-800 space-y-2">
          <p>• <strong>Logo:</strong> Cabeçalho de relatórios, anamnesses, evoluções e PDFs</p>
          <p>• <strong>Nome da Clínica:</strong> Todos os documentos, cabeçalhos, rodapés</p>
          <p>• <strong>Nome Profissional:</strong> Assinatura em documentos, relatórios</p>
          <p>• <strong>CPF/CNPJ:</strong> Cabeçalho legal e conformidade em PDFs</p>
          <p>• <strong>Endereço:</strong> Contato em anamnesses, evoluções e documentos</p>
          <p>• <strong>Telefone/WhatsApp/E-mail:</strong> Seção de contato em todos os documentos</p>
          <p>• <strong>Instagram:</strong> Redes sociais em anamnesses e relatórios</p>
          <p>• <strong>Especialidades:</strong> Dashboard inicial, cabeçalhos de página</p>
        </CardContent>
      </Card>
    </div>
  )
}
