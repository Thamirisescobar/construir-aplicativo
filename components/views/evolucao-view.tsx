'use client'

import { useEffect, useState } from 'react'
import { getPacientes, getEvolucoesPaciente } from '@/app/actions/clinica'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

export function EvolucaoView() {
  const [loading, setLoading] = useState(true)
  const [pacientes, setPacientes] = useState<any[]>([])
  const [pacienteId, setPacienteId] = useState('')
  const [evolucoes, setEvolucoes] = useState<any[]>([])

  useEffect(() => {
    async function carregarPacientes() {
      try {
        const dados = await getPacientes()
        setPacientes(dados)
        if (dados.length > 0) {
          setPacienteId(dados[0].id)
        }
      } catch (error) {
        console.error('[v0] Erro ao carregar pacientes:', error)
      } finally {
        setLoading(false)
      }
    }
    carregarPacientes()
  }, [])

  useEffect(() => {
    if (!pacienteId) return
    async function carregarEvolucoes() {
      try {
        const dados = await getEvolucoesPaciente(pacienteId)
        setEvolucoes(dados)
      } catch (error) {
        console.error('[v0] Erro ao carregar evoluções:', error)
      }
    }
    carregarEvolucoes()
  }, [pacienteId])

  if (loading) {
    return <div className="text-center py-8">Carregando evoluções...</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex gap-3">
        <Select value={pacienteId} onValueChange={(v) => setPacienteId(v ?? '')}>
          <SelectTrigger className="w-full sm:w-64">
            <SelectValue placeholder="Selecione um paciente">
              {pacientes.find((p) => p.id === pacienteId)?.nome ||
                'Selecione um paciente'}
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            {pacientes.map((p) => (
              <SelectItem key={p.id} value={p.id}>
                {p.nome}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Evolução Clínica</CardTitle>
        </CardHeader>
        <CardContent>
          {evolucoes.length > 0 ? (
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={evolucoes}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="data" />
                <YAxis domain={[0, 100]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--card)',
                    border: '1px solid var(--border)',
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="valor"
                  stroke="oklch(0.68 0.13 195)"
                  name="Pontuação"
                  connectNulls
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              Nenhuma evolução registrada
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
