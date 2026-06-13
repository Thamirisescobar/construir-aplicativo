'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { criarAgendamentoRecorrente } from '@/app/actions/agendamentos'
import { AlertCircle, CheckCircle2 } from 'lucide-react'

interface FormAgendamentoRecorrenteProps {
  pacienteId: string
  pacienteNome: string
  onSucesso?: () => void
  onFechar?: () => void
}

const DIAS_SEMANA = [
  { valor: 'segunda', label: 'Segunda-feira' },
  { valor: 'terca', label: 'Terça-feira' },
  { valor: 'quarta', label: 'Quarta-feira' },
  { valor: 'quinta', label: 'Quinta-feira' },
  { valor: 'sexta', label: 'Sexta-feira' },
  { valor: 'sabado', label: 'Sábado' },
  { valor: 'domingo', label: 'Domingo' },
]

export function FormAgendamentoRecorrente({
  pacienteId,
  pacienteNome,
  onSucesso,
  onFechar,
}: FormAgendamentoRecorrenteProps) {
  const [data, setData] = useState('')
  const [hora, setHora] = useState('')
  const [tecnica, setTecnica] = useState('')
  const [diasSelecionados, setDiasSelecionados] = useState<string[]>(['segunda', 'terca', 'quarta', 'quinta', 'sexta'])
  const [semanas, setSemanas] = useState<number | ''>('')
  const [loading, setLoading] = useState(false)
  const [mensagem, setMensagem] = useState<{ tipo: 'sucesso' | 'erro'; texto: string } | null>(null)

  const toggleDia = (dia: string) => {
    setDiasSelecionados((prev) =>
      prev.includes(dia) ? prev.filter((d) => d !== dia) : [...prev, dia]
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setMensagem(null)

    if (!data || !hora || !tecnica || diasSelecionados.length === 0 || !semanas) {
      setMensagem({ tipo: 'erro', texto: 'Preencha todos os campos obrigatórios' })
      return
    }

    setLoading(true)

    try {
      const resultado = await criarAgendamentoRecorrente({
        pacienteId,
        data,
        hora,
        tecnica,
        diasSemana: diasSelecionados,
        semanas: Number(semanas),
      })

      setMensagem({ tipo: 'sucesso', texto: resultado.mensagem })
      setData('')
      setHora('')
      setTecnica('')
      setDiasSelecionados(['segunda', 'terca', 'quarta', 'quinta', 'sexta'])
      setSemanas('')

      setTimeout(() => {
        onSucesso?.()
        onFechar?.()
      }, 1500)
    } catch (erro: any) {
      setMensagem({ tipo: 'erro', texto: erro.message || 'Erro ao criar agendamentos' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Novo Agendamento Recorrente</CardTitle>
        <CardDescription>Crie agendamentos que se repetem semanalmente</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Paciente */}
          <div className="p-3 bg-pink-50 border border-pink-200 rounded-lg">
            <p className="text-sm text-pink-900">
              <strong>Paciente:</strong> {pacienteNome}
            </p>
          </div>

          {/* Data e Hora */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="data">Data Inicial *</Label>
              <Input
                id="data"
                type="date"
                value={data}
                onChange={(e) => setData(e.target.value)}
                required
              />
              <p className="text-xs text-gray-500">Data de início da recorrência</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="hora">Horário *</Label>
              <Input
                id="hora"
                type="time"
                value={hora}
                onChange={(e) => setHora(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Técnica */}
          <div className="space-y-2">
            <Label htmlFor="tecnica">Técnica *</Label>
            <Select value={tecnica} onValueChange={setTecnica}>
              <SelectTrigger>
                <SelectValue placeholder="Selecione uma técnica" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ABA">ABA</SelectItem>
                <SelectItem value="PEP">PEP-3</SelectItem>
                <SelectItem value="TEACCH">TEACCH</SelectItem>
                <SelectItem value="FLOORTIME">Floortime</SelectItem>
                <SelectItem value="OUTRO">Outro</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Dias da Semana */}
          <div className="space-y-3">
            <Label>Dias da Semana *</Label>
            <div className="grid grid-cols-2 gap-3 p-3 bg-gray-50 rounded-lg">
              {DIAS_SEMANA.map((dia) => (
                <div key={dia.valor} className="flex items-center space-x-2">
                  <Checkbox
                    id={`dia-${dia.valor}`}
                    checked={diasSelecionados.includes(dia.valor)}
                    onCheckedChange={() => toggleDia(dia.valor)}
                  />
                  <Label htmlFor={`dia-${dia.valor}`} className="cursor-pointer text-sm font-normal">
                    {dia.label}
                  </Label>
                </div>
              ))}
            </div>
            <p className="text-xs text-gray-500">
              Selecionados: {diasSelecionados.length} dia(s)
            </p>
          </div>

          {/* Semanas de Recorrência */}
          <div className="space-y-2">
            <Label htmlFor="semanas">Repetir por Quantas Semanas? *</Label>
            <Select value={String(semanas)} onValueChange={(val) => setSemanas(Number(val))}>
              <SelectTrigger>
                <SelectValue placeholder="Selecione a duração" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="4">4 semanas</SelectItem>
                <SelectItem value="8">8 semanas</SelectItem>
                <SelectItem value="12">12 semanas</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-xs text-gray-500">
              {semanas && diasSelecionados.length > 0
                ? `Serão criados ${semanas * diasSelecionados.length} agendamentos`
                : 'Selecione os valores acima para ver o total'}
            </p>
          </div>

          {/* Mensagens */}
          {mensagem && (
            <div
              className={`p-3 rounded-lg flex items-start gap-2 ${
                mensagem.tipo === 'sucesso'
                  ? 'bg-green-50 border border-green-200'
                  : 'bg-red-50 border border-red-200'
              }`}
            >
              {mensagem.tipo === 'sucesso' ? (
                <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              )}
              <p
                className={`text-sm ${
                  mensagem.tipo === 'sucesso' ? 'text-green-800' : 'text-red-800'
                }`}
              >
                {mensagem.texto}
              </p>
            </div>
          )}

          {/* Botões */}
          <div className="flex gap-3 justify-end">
            <Button type="button" variant="outline" onClick={onFechar} disabled={loading}>
              Cancelar
            </Button>
            <Button
              type="submit"
              disabled={loading || !data || !hora || !tecnica || diasSelecionados.length === 0 || !semanas}
              className="bg-pink-500 hover:bg-pink-600"
            >
              {loading ? 'Criando agendamentos...' : `Criar ${semanas && diasSelecionados.length > 0 ? semanas * diasSelecionados.length : ''} Agendamentos`}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
