'use client'

import Image from 'next/image'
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

interface RelatorioEvolucaoProps {
  pacienteNome: string
  pacienteId: string
  evolucoes: Array<{
    data: string
    escala: string
    valor: number
  }>
  clinicaInfo?: {
    nomeClinica?: string
    logoUrl?: string
    responsavel?: string
    telefone?: string
    whatsapp?: string
    instagram?: string
    endereco?: string
  }
}

export function RelatorioEvolucao({
  pacienteNome,
  evolucoes,
  clinicaInfo,
}: RelatorioEvolucaoProps) {
  const nomeClinica = clinicaInfo?.nomeClinica || 'Clínica Thamiris Escobar'
  const logoUrl = clinicaInfo?.logoUrl || 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-8rscBw0D4MwsEywAY6j5lXQ0OYi9m8.jpeg'
  const responsavel = clinicaInfo?.responsavel || 'Thamiris Escobar'
  const telefone = clinicaInfo?.telefone || '53 98417-7407'
  const whatsapp = clinicaInfo?.whatsapp || '53 98417-7407'
  const instagram = clinicaInfo?.instagram || '@thamirisescobar'

  const dataHoje = new Date().toLocaleDateString('pt-BR')

  // Agrupar evoluções por escala
  const evolucoesAgrupadas = evolucoes.reduce((acc, ev) => {
    const escala = ev.escala || 'Geral'
    if (!acc[escala]) {
      acc[escala] = []
    }
    acc[escala].push({
      data: new Date(ev.data).toLocaleDateString('pt-BR'),
      valor: ev.valor,
    })
    return acc
  }, {} as Record<string, any[]>)

  return (
    <div className="print:p-8 space-y-8 bg-white">
      {/* Header com Logo */}
      <div className="flex gap-6 items-start border-b-2 border-primary pb-6">
        <div className="flex-shrink-0">
          <div className="relative w-20 h-20">
            <Image
              src={logoUrl}
              alt={nomeClinica}
              width={80}
              height={80}
              className="rounded-lg shadow-sm object-contain"
            />
          </div>
        </div>

        <div className="flex-1">
          <h1 className="text-2xl font-bold font-serif text-foreground">
            {nomeClinica}
          </h1>
          <p className="text-sm font-semibold text-primary mb-2">
            Psicopedagogia Clínica
          </p>
          <p className="text-xs text-muted-foreground mb-3">
            ABA • Neuropsicopedagogia • Neuromodulação • Desenvolvimento Cognitivo
          </p>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div>
              <span className="font-semibold">Responsável:</span> {responsavel}
            </div>
            <div>
              <span className="font-semibold">Tel:</span> {telefone}
            </div>
            <div>
              <span className="font-semibold">WhatsApp:</span> {whatsapp}
            </div>
            <div>
              <span className="font-semibold">Instagram:</span> {instagram}
            </div>
          </div>
        </div>
      </div>

      {/* Título do Relatório */}
      <div className="space-y-2">
        <h2 className="text-xl font-bold font-serif">
          Relatório de Evolução Clínica
        </h2>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-muted-foreground">Paciente</p>
            <p className="font-semibold">{pacienteNome}</p>
          </div>
          <div>
            <p className="text-muted-foreground">Data do Relatório</p>
            <p className="font-semibold">{dataHoje}</p>
          </div>
        </div>
      </div>

      {/* Conteúdo do Relatório */}
      {Object.entries(evolucoesAgrupadas).map(([escala, dados]) => (
        <div key={escala} className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground border-b pb-2">
            Escala: {escala}
          </h3>

          {dados.length > 0 && (
            <div className="bg-gray-50 p-4 rounded-lg print:bg-white">
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={dados} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis
                    dataKey="data"
                    tick={{ fontSize: 12 }}
                  />
                  <YAxis
                    tick={{ fontSize: 12 }}
                  />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#fff', border: '1px solid #ccc' }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="valor"
                    name={`Valor (${escala})`}
                    stroke="#e4a9ab"
                    strokeWidth={2}
                    dot={{ fill: '#e4a9ab', r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}

          {/* Tabela de Dados */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead className="bg-accent/10">
                <tr>
                  <th className="border p-2 text-left font-semibold">Data</th>
                  <th className="border p-2 text-left font-semibold">Valor</th>
                </tr>
              </thead>
              <tbody>
                {dados.map((d, i) => (
                  <tr key={i} className="hover:bg-gray-50">
                    <td className="border p-2">{d.data}</td>
                    <td className="border p-2 font-semibold">{d.valor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}

      {/* Footer */}
      <div className="border-t pt-6 mt-8 text-xs text-muted-foreground text-center">
        <p>Este relatório foi gerado automaticamente pelo sistema de gestão da {nomeClinica}</p>
        <p className="mt-2">
          Data de geração: {dataHoje} | Confidencial
        </p>
      </div>
    </div>
  )
}
