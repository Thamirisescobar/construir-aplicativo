export type TecnicaNeuromodulacao =
  | "ETCC/tDCS"
  | "Neurofeedback"
  | "Biofeedback"
  | "HRV"
  | "Fotobiomodulação"
  | "tVNS"

export const TECNICAS: TecnicaNeuromodulacao[] = [
  "ETCC/tDCS",
  "Neurofeedback",
  "Biofeedback",
  "HRV",
  "Fotobiomodulação",
  "tVNS",
]

export type StatusPaciente = "ativo" | "concluido" | "pausado"

export interface Paciente {
  id: string
  nome: string
  dataNascimento: string
  telefone: string
  email: string
  diagnostico: string
  queixaPrincipal: string
  tecnicas: TecnicaNeuromodulacao[]
  status: StatusPaciente
  dataInicio: string
  observacoes: string
}

export interface Sessao {
  id: string
  pacienteId: string
  data: string
  tecnica: TecnicaNeuromodulacao
  numeroSessao: number
  duracaoMin: number
  // parâmetros gerais (alguns são específicos da técnica)
  intensidade?: string
  area?: string
  parametros: string
  // pontuação clínica de evolução 0-100 (maior = melhor)
  escalaNome: string
  escalaValor: number
  observacoes: string
}

export type StatusAgendamento = "agendado" | "confirmado" | "concluido" | "cancelado"

export interface Agendamento {
  id: string
  pacienteId: string
  data: string
  hora: string
  tecnica: TecnicaNeuromodulacao
  status: StatusAgendamento
}
