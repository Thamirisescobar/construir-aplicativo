"use client"

import { useMemo } from "react"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { Users, Activity, CalendarClock, TrendingUp } from "lucide-react"
import { useClinica } from "@/lib/store"
import { TECNICAS } from "@/lib/types"
import { CORES_TECNICA, formatarData, iniciais } from "@/lib/helpers"
import { TecnicaBadge } from "@/components/tecnica-badge"
import { StatusBadge } from "@/components/status-badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

function MetricCard({
  titulo,
  valor,
  sub,
  icon: Icon,
  cor,
}: {
  titulo: string
  valor: string | number
  sub: string
  icon: typeof Users
  cor: string
}) {
  return (
    <Card>
      <CardContent className="flex items-center gap-4 p-5">
        <div
          className="flex size-12 shrink-0 items-center justify-center rounded-2xl"
          style={{
            backgroundColor: `color-mix(in oklch, ${cor} 18%, transparent)`,
            color: cor,
          }}
        >
          <Icon className="size-6" />
        </div>
        <div className="min-w-0">
          <p className="text-sm text-muted-foreground">{titulo}</p>
          <p className="text-2xl font-bold text-foreground">{valor}</p>
          <p className="truncate text-xs text-muted-foreground">{sub}</p>
        </div>
      </CardContent>
    </Card>
  )
}

export function DashboardView() {
  const { pacientes, sessoes, agendamentos } = useClinica()

  const ativos = pacientes.filter((p) => p.status === "ativo").length
  const hoje = new Date().toISOString().slice(0, 10)
  const proximos = agendamentos
    .filter((a) => a.data >= hoje && a.status !== "cancelado")
    .sort((a, b) => (a.data + a.hora).localeCompare(b.data + b.hora))

  const sessoesPorTecnica = useMemo(
    () =>
      TECNICAS.map((t) => ({
        tecnica: t,
        nome: t.length > 10 ? t.slice(0, 9) + "…" : t,
        total: sessoes.filter((s) => s.tecnica === t).length,
      })).filter((x) => x.total > 0),
    [sessoes],
  )

  const statusData = useMemo(() => {
    const grupos = [
      { nome: "Ativo", chave: "ativo", cor: "var(--chart-1)" },
      { nome: "Pausado", chave: "pausado", cor: "var(--chart-2)" },
      { nome: "Concluído", chave: "concluido", cor: "var(--chart-4)" },
    ]
    return grupos
      .map((g) => ({
        ...g,
        valor: pacientes.filter((p) => p.status === g.chave).length,
      }))
      .filter((g) => g.valor > 0)
  }, [pacientes])

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          titulo="Pacientes ativos"
          valor={ativos}
          sub={`${pacientes.length} no total`}
          icon={Users}
          cor="var(--chart-1)"
        />
        <MetricCard
          titulo="Sessões realizadas"
          valor={sessoes.length}
          sub="todas as técnicas"
          icon={Activity}
          cor="var(--chart-3)"
        />
        <MetricCard
          titulo="Agendamentos"
          valor={proximos.length}
          sub="próximas sessões"
          icon={CalendarClock}
          cor="var(--color-accent)"
        />
        <MetricCard
          titulo="Técnicas em uso"
          valor={sessoesPorTecnica.length}
          sub="modalidades aplicadas"
          icon={TrendingUp}
          cor="var(--chart-4)"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Sessões por técnica</CardTitle>
            <CardDescription>
              Distribuição das sessões realizadas por modalidade
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={sessoesPorTecnica}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis
                  dataKey="nome"
                  tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  allowDecimals={false}
                  tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  cursor={{ fill: "var(--muted)" }}
                  contentStyle={{
                    backgroundColor: "var(--popover)",
                    border: "1px solid var(--border)",
                    borderRadius: "0.75rem",
                    color: "var(--popover-foreground)",
                  }}
                />
                <Bar dataKey="total" radius={[8, 8, 0, 0]} name="Sessões">
                  {sessoesPorTecnica.map((entry) => (
                    <Cell
                      key={entry.tecnica}
                      fill={CORES_TECNICA[entry.tecnica]}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Status dos pacientes</CardTitle>
            <CardDescription>Distribuição atual</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={statusData}
                  dataKey="valor"
                  nameKey="nome"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={3}
                >
                  {statusData.map((entry) => (
                    <Cell key={entry.chave} fill={entry.cor} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--popover)",
                    border: "1px solid var(--border)",
                    borderRadius: "0.75rem",
                    color: "var(--popover-foreground)",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-2 flex flex-wrap justify-center gap-3">
              {statusData.map((s) => (
                <div key={s.chave} className="flex items-center gap-1.5 text-xs">
                  <span
                    className="size-2.5 rounded-full"
                    style={{ backgroundColor: s.cor }}
                  />
                  <span className="text-muted-foreground">
                    {s.nome} ({s.valor})
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Próximas sessões</CardTitle>
          <CardDescription>Agendamentos a partir de hoje</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          {proximos.length === 0 && (
            <p className="py-6 text-center text-sm text-muted-foreground">
              Nenhuma sessão agendada.
            </p>
          )}
          {proximos.slice(0, 5).map((a) => {
            const p = pacientes.find((x) => x.id === a.pacienteId)
            return (
              <div
                key={a.id}
                className="flex items-center gap-3 rounded-xl border border-border bg-card p-3"
              >
                <Avatar className="size-9">
                  <AvatarFallback className="bg-primary/15 text-xs font-semibold text-primary">
                    {iniciais(p?.nome ?? "?")}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{p?.nome}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatarData(a.data)} às {a.hora}
                  </p>
                </div>
                <TecnicaBadge tecnica={a.tecnica} />
                <StatusBadge status={a.status} tipo="agendamento" />
              </div>
            )
          })}
        </CardContent>
      </Card>
    </div>
  )
}
