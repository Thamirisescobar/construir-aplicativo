"use client"

import { useState, useMemo } from "react"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ReferenceLine,
} from "recharts"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"
import { useClinica } from "@/lib/store"
import { formatarData } from "@/lib/helpers"
import { TecnicaBadge } from "@/components/tecnica-badge"

export function EvolucaoView() {
  const { pacientes, sessoes } = useClinica()
  const [pacienteId, setPacienteId] = useState(pacientes[0]?.id ?? "")

  const paciente = pacientes.find((p) => p.id === pacienteId)

  const dados = useMemo(() => {
    return sessoes
      .filter((s) => s.pacienteId === pacienteId)
      .sort((a, b) => a.data.localeCompare(b.data))
      .map((s) => ({
        nome: `${s.numeroSessao}ª`,
        data: formatarData(s.data),
        valor: s.escalaValor,
        tecnica: s.tecnica,
        escala: s.escalaNome,
      }))
  }, [sessoes, pacienteId])

  const primeiro = dados[0]?.valor
  const ultimo = dados[dados.length - 1]?.valor
  const variacao =
    primeiro != null && ultimo != null ? ultimo - primeiro : 0
  const media =
    dados.length > 0
      ? Math.round(dados.reduce((a, d) => a + d.valor, 0) / dados.length)
      : 0

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Select value={pacienteId} onValueChange={(v) => setPacienteId(v ?? "")}>
          <SelectTrigger className="w-full sm:w-64">
            <SelectValue placeholder="Selecione um paciente">
              {(value: string) =>
                pacientes.find((p) => p.id === value)?.nome ?? "Selecione um paciente"
              }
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
        {paciente && (
          <div className="flex flex-wrap gap-1.5">
            {paciente.tecnicas.map((t) => (
              <TecnicaBadge key={t} tecnica={t} />
            ))}
          </div>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="p-5">
            <p className="text-sm text-muted-foreground">Pontuação atual</p>
            <p className="text-2xl font-bold">{ultimo ?? "—"}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <p className="text-sm text-muted-foreground">Média geral</p>
            <p className="text-2xl font-bold">{media}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-5">
            <div
              className={`flex size-10 items-center justify-center rounded-xl ${
                variacao > 0
                  ? "bg-primary/15 text-primary"
                  : variacao < 0
                    ? "bg-destructive/15 text-destructive"
                    : "bg-muted text-muted-foreground"
              }`}
            >
              {variacao > 0 ? (
                <TrendingUp className="size-5" />
              ) : variacao < 0 ? (
                <TrendingDown className="size-5" />
              ) : (
                <Minus className="size-5" />
              )}
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Evolução total</p>
              <p className="text-2xl font-bold">
                {variacao > 0 ? "+" : ""}
                {variacao}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Curva de evolução clínica</CardTitle>
          <CardDescription>
            Pontuação por sessão (valores maiores indicam melhora)
          </CardDescription>
        </CardHeader>
        <CardContent>
          {dados.length > 0 ? (
            <ResponsiveContainer width="100%" height={320}>
              <LineChart
                data={dados}
                margin={{ top: 10, right: 16, left: -16, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="var(--border)"
                  vertical={false}
                />
                <XAxis
                  dataKey="nome"
                  tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  domain={[0, 100]}
                  tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                  tickLine={false}
                  axisLine={false}
                />
                <ReferenceLine
                  y={media}
                  stroke="var(--color-accent)"
                  strokeDasharray="4 4"
                  label={{
                    value: "média",
                    fill: "var(--color-accent)",
                    fontSize: 11,
                    position: "right",
                  }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--popover)",
                    border: "1px solid var(--border)",
                    borderRadius: "0.75rem",
                    color: "var(--popover-foreground)",
                  }}
                  formatter={(v, _n, item) => [
                    `${v}/100`,
                    (item?.payload as { escala?: string })?.escala ?? "Avaliação",
                  ]}
                  labelFormatter={(label, payload) =>
                    `${label} · ${payload?.[0]?.payload?.data ?? ""}`
                  }
                />
                <Line
                  type="monotone"
                  dataKey="valor"
                  stroke="var(--primary)"
                  strokeWidth={3}
                  dot={{ r: 5, fill: "var(--primary)" }}
                  activeDot={{ r: 7 }}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <p className="py-12 text-center text-sm text-muted-foreground">
              Sem sessões registradas para este paciente.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
