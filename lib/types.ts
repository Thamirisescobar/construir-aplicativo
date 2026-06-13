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

// Anamnese Psicopedagógica
export interface AnamneseResponsavel {
  nome: string
  parentesco: string
  dataNascimento?: string
  profissao?: string
  telefone?: string
}

export interface AnamnesePsicopedagogica {
  id: string
  pacienteId: string
  dataPreenchimento: string
  concluidoPelos: string // "pais", "responsavel", "clinico", etc

  // Dados do paciente (repetidos por completude)
  pacienteNome?: string
  pacienteIdade?: number
  pacienteDataNascimento?: string

  // Dados dos responsáveis
  responsaveis: AnamneseResponsavel[]

  // Queixa principal
  queixaPrincipal: string
  tempoQueixa?: string

  // Gestação e parto
  gestacao: string // "normal", "complicacoes", etc
  parto: string // "normal", "forceps", "cesariana", etc
  complicacoesGestacao?: string
  parto_temp_prematuro?: boolean
  parto_peso_nascimento?: string

  // Desenvolvimento motor
  desenvolvimentoMotor: {
    controleCapaca: string
    rolar: string
    sentar: string
    engatinhar: string
    andar: string
    coordenacao: string
    observacoes: string
  }

  // Linguagem
  linguagem: {
    primeirasPalavras: string
    frase: string
    compreensao: string
    dificuldades: string
    observacoes: string
  }

  // Sono
  sono: {
    duracao: string
    qualidade: string
    dificuldades: string
    observacoes: string
  }

  // Alimentação
  alimentacao: {
    amamentacao: string
    introducaoAlimentos: string
    dificuldades: string
    preferencias: string
    observacoes: string
  }

  // Escolarização
  escolarizacao: {
    idadeInicio: string
    instituicoes: string
    adaptacao: string
    dificuldades: string
    notas: string
    observacoes: string
  }

  // Comportamento
  comportamento: {
    temperamento: string
    relacionamentoPares: string
    limites: string
    ansiedade: string
    agressividade: string
    observacoes: string
  }

  // Atenção e aprendizagem
  atencaoAprendizagem: {
    concentracao: string
    memoria: string
    aprendizagem: string
    dificuldades: string
    observacoes: string
  }

  // Histórico médico
  historicoMedico: {
    doencasFrequentes: string
    alergias: string
    medicamentos: string
    cirurgias: string
    internacoes: string
    observacoes: string
  }

  // Diagnósticos e laudos
  diagnosticosLaudos: string

  // Objetivos da família
  objetivosFamilia: string

  // Dados adicionais
  dataProximoContato?: string
  consentimentoProcessamento: boolean
  linkGerado?: string
  linkGeradoEm?: string
}

