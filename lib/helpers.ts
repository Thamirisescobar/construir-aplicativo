import type { TecnicaNeuromodulacao } from "./types"

export function formatarData(iso: string): string {
  if (!iso) return "—"
  const [ano, mes, dia] = iso.slice(0, 10).split("-")
  return `${dia}/${mes}/${ano}`
}

export function calcularIdade(dataNascimento: string): number {
  const nasc = new Date(dataNascimento)
  const hoje = new Date()
  let idade = hoje.getFullYear() - nasc.getFullYear()
  const m = hoje.getMonth() - nasc.getMonth()
  if (m < 0 || (m === 0 && hoje.getDate() < nasc.getDate())) idade--
  return idade
}

export function iniciais(nome: string): string {
  return nome
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase()
}

// cor (token de chart) associada a cada técnica para consistência visual
export const CORES_TECNICA: Record<TecnicaNeuromodulacao, string> = {
  "ETCC/tDCS": "var(--chart-1)",
  Neurofeedback: "var(--chart-3)",
  Biofeedback: "var(--chart-4)",
  HRV: "var(--chart-2)",
  Fotobiomodulação: "var(--chart-5)",
  tVNS: "var(--color-accent)",
}

export const STATUS_PACIENTE_LABEL: Record<string, string> = {
  ativo: "Ativo",
  concluido: "Concluído",
  pausado: "Pausado",
}

export const STATUS_AGENDAMENTO_LABEL: Record<string, string> = {
  agendado: "Agendado",
  confirmado: "Confirmado",
  concluido: "Concluído",
  cancelado: "Cancelado",
}
