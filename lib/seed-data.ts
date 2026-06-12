import type { Paciente, Sessao, Agendamento } from "./types"

export const PACIENTES_SEED: Paciente[] = [
  {
    id: "p1",
    nome: "Mariana Costa",
    dataNascimento: "1988-04-12",
    telefone: "(11) 98765-4321",
    email: "mariana.costa@email.com",
    diagnostico: "Depressão maior (TDM)",
    queixaPrincipal: "Humor deprimido, anedonia e insônia há 8 meses",
    tecnicas: ["ETCC/tDCS", "HRV"],
    status: "ativo",
    dataInicio: "2025-09-15",
    observacoes: "Boa adesão ao protocolo. Resposta positiva desde a 5ª sessão.",
  },
  {
    id: "p2",
    nome: "Rafael Oliveira",
    dataNascimento: "1995-11-30",
    telefone: "(11) 99812-3344",
    email: "rafael.oliveira@email.com",
    diagnostico: "TDAH adulto",
    queixaPrincipal: "Desatenção, impulsividade e dificuldade de foco no trabalho",
    tecnicas: ["Neurofeedback", "Biofeedback"],
    status: "ativo",
    dataInicio: "2025-10-02",
    observacoes: "Treino de SMR em andamento. Melhora gradual da atenção sustentada.",
  },
  {
    id: "p3",
    nome: "Beatriz Almeida",
    dataNascimento: "1979-02-08",
    telefone: "(11) 97654-1122",
    email: "beatriz.almeida@email.com",
    diagnostico: "Transtorno de ansiedade generalizada",
    queixaPrincipal: "Ansiedade excessiva, tensão muscular e palpitações",
    tecnicas: ["HRV", "tVNS", "Biofeedback"],
    status: "ativo",
    dataInicio: "2025-08-20",
    observacoes: "Trabalhando coerência cardíaca. Reduziu episódios de crise.",
  },
  {
    id: "p4",
    nome: "Carlos Mendes",
    dataNascimento: "1965-07-22",
    telefone: "(11) 96543-7788",
    email: "carlos.mendes@email.com",
    diagnostico: "Dor crônica (fibromialgia)",
    queixaPrincipal: "Dor difusa, fadiga e distúrbio do sono",
    tecnicas: ["Fotobiomodulação", "ETCC/tDCS"],
    status: "pausado",
    dataInicio: "2025-07-10",
    observacoes: "Pausa por viagem. Retorno previsto para o próximo mês.",
  },
  {
    id: "p5",
    nome: "Juliana Ferreira",
    dataNascimento: "2001-12-03",
    telefone: "(11) 98123-9900",
    email: "juliana.ferreira@email.com",
    diagnostico: "Enxaqueca crônica",
    queixaPrincipal: "Crises frequentes de enxaqueca com aura",
    tecnicas: ["Fotobiomodulação", "tVNS"],
    status: "concluido",
    dataInicio: "2025-05-05",
    observacoes: "Protocolo concluído com redução de 70% na frequência das crises.",
  },
]

function diasAtras(n: number): string {
  const d = new Date()
  d.setDate(d.getDate() - n)
  return d.toISOString().slice(0, 10)
}

function diasFrente(n: number): string {
  const d = new Date()
  d.setDate(d.getDate() + n)
  return d.toISOString().slice(0, 10)
}

export const SESSOES_SEED: Sessao[] = [
  // Mariana - evolução crescente
  { id: "s1", pacienteId: "p1", data: diasAtras(40), tecnica: "ETCC/tDCS", numeroSessao: 1, duracaoMin: 20, intensidade: "2 mA", area: "DLPFC esquerdo", parametros: "Anodo F3 / Catodo F4", escalaNome: "Hamilton (invertida)", escalaValor: 32, observacoes: "Linha de base. Tolerou bem." },
  { id: "s2", pacienteId: "p1", data: diasAtras(33), tecnica: "ETCC/tDCS", numeroSessao: 2, duracaoMin: 20, intensidade: "2 mA", area: "DLPFC esquerdo", parametros: "Anodo F3 / Catodo F4", escalaNome: "Hamilton (invertida)", escalaValor: 38, observacoes: "Relata leve melhora no sono." },
  { id: "s3", pacienteId: "p1", data: diasAtras(26), tecnica: "ETCC/tDCS", numeroSessao: 3, duracaoMin: 20, intensidade: "2 mA", area: "DLPFC esquerdo", parametros: "Anodo F3 / Catodo F4", escalaNome: "Hamilton (invertida)", escalaValor: 45, observacoes: "Mais disposição ao longo do dia." },
  { id: "s4", pacienteId: "p1", data: diasAtras(19), tecnica: "HRV", numeroSessao: 4, duracaoMin: 25, parametros: "Respiração 6 rpm, coerência", escalaNome: "Hamilton (invertida)", escalaValor: 54, observacoes: "Boa coerência cardíaca." },
  { id: "s5", pacienteId: "p1", data: diasAtras(12), tecnica: "ETCC/tDCS", numeroSessao: 5, duracaoMin: 20, intensidade: "2 mA", area: "DLPFC esquerdo", parametros: "Anodo F3 / Catodo F4", escalaNome: "Hamilton (invertida)", escalaValor: 63, observacoes: "Humor visivelmente melhor." },
  { id: "s6", pacienteId: "p1", data: diasAtras(5), tecnica: "HRV", numeroSessao: 6, duracaoMin: 25, parametros: "Respiração 6 rpm, coerência", escalaNome: "Hamilton (invertida)", escalaValor: 71, observacoes: "Retomou atividades sociais." },

  // Rafael - Neurofeedback
  { id: "s7", pacienteId: "p2", data: diasAtras(28), tecnica: "Neurofeedback", numeroSessao: 1, duracaoMin: 30, area: "Cz", parametros: "Treino SMR 12-15 Hz", escalaNome: "Índice de atenção", escalaValor: 40, observacoes: "Linha de base." },
  { id: "s8", pacienteId: "p2", data: diasAtras(21), tecnica: "Neurofeedback", numeroSessao: 2, duracaoMin: 30, area: "Cz", parametros: "Treino SMR 12-15 Hz", escalaNome: "Índice de atenção", escalaValor: 47, observacoes: "Maior tempo de foco." },
  { id: "s9", pacienteId: "p2", data: diasAtras(14), tecnica: "Biofeedback", numeroSessao: 3, duracaoMin: 25, parametros: "EMG / GSR", escalaNome: "Índice de atenção", escalaValor: 52, observacoes: "Reduziu tensão." },
  { id: "s10", pacienteId: "p2", data: diasAtras(7), tecnica: "Neurofeedback", numeroSessao: 4, duracaoMin: 30, area: "Cz", parametros: "Treino SMR 12-15 Hz", escalaNome: "Índice de atenção", escalaValor: 61, observacoes: "Bom desempenho nas tarefas." },

  // Beatriz - ansiedade
  { id: "s11", pacienteId: "p3", data: diasAtras(45), tecnica: "HRV", numeroSessao: 1, duracaoMin: 25, parametros: "Coerência cardíaca", escalaNome: "Beck Ansiedade (invertida)", escalaValor: 30, observacoes: "Linha de base elevada." },
  { id: "s12", pacienteId: "p3", data: diasAtras(35), tecnica: "tVNS", numeroSessao: 2, duracaoMin: 30, intensidade: "0.5 mA", area: "Ramo auricular do vago", parametros: "25 Hz, 250 µs", escalaNome: "Beck Ansiedade (invertida)", escalaValor: 41, observacoes: "Relaxamento durante a sessão." },
  { id: "s13", pacienteId: "p3", data: diasAtras(25), tecnica: "Biofeedback", numeroSessao: 3, duracaoMin: 25, parametros: "Temperatura / GSR", escalaNome: "Beck Ansiedade (invertida)", escalaValor: 50, observacoes: "Aprendeu autorregulação." },
  { id: "s14", pacienteId: "p3", data: diasAtras(15), tecnica: "HRV", numeroSessao: 4, duracaoMin: 25, parametros: "Coerência cardíaca", escalaNome: "Beck Ansiedade (invertida)", escalaValor: 58, observacoes: "Menos episódios de crise." },
  { id: "s15", pacienteId: "p3", data: diasAtras(4), tecnica: "tVNS", numeroSessao: 5, duracaoMin: 30, intensidade: "0.5 mA", area: "Ramo auricular do vago", parametros: "25 Hz, 250 µs", escalaNome: "Beck Ansiedade (invertida)", escalaValor: 66, observacoes: "Boa evolução geral." },

  // Carlos - dor
  { id: "s16", pacienteId: "p4", data: diasAtras(60), tecnica: "Fotobiomodulação", numeroSessao: 1, duracaoMin: 15, area: "Pontos dolorosos", parametros: "810 nm, 100 mW", escalaNome: "EVA dor (invertida)", escalaValor: 25, observacoes: "Linha de base, dor intensa." },
  { id: "s17", pacienteId: "p4", data: diasAtras(50), tecnica: "ETCC/tDCS", numeroSessao: 2, duracaoMin: 20, intensidade: "2 mA", area: "M1", parametros: "Anodo C3", escalaNome: "EVA dor (invertida)", escalaValor: 35, observacoes: "Leve alívio." },
  { id: "s18", pacienteId: "p4", data: diasAtras(40), tecnica: "Fotobiomodulação", numeroSessao: 3, duracaoMin: 15, area: "Pontos dolorosos", parametros: "810 nm, 100 mW", escalaNome: "EVA dor (invertida)", escalaValor: 44, observacoes: "Melhora do sono." },

  // Juliana - concluído
  { id: "s19", pacienteId: "p5", data: diasAtras(90), tecnica: "Fotobiomodulação", numeroSessao: 1, duracaoMin: 15, area: "Região temporal", parametros: "810 nm", escalaNome: "Frequência crises (invertida)", escalaValor: 30, observacoes: "Linha de base." },
  { id: "s20", pacienteId: "p5", data: diasAtras(70), tecnica: "tVNS", numeroSessao: 2, duracaoMin: 30, intensidade: "0.5 mA", area: "Auricular", parametros: "25 Hz", escalaNome: "Frequência crises (invertida)", escalaValor: 52, observacoes: "Redução de crises." },
  { id: "s21", pacienteId: "p5", data: diasAtras(45), tecnica: "Fotobiomodulação", numeroSessao: 3, duracaoMin: 15, area: "Região temporal", parametros: "810 nm", escalaNome: "Frequência crises (invertida)", escalaValor: 72, observacoes: "Poucas crises no mês." },
  { id: "s22", pacienteId: "p5", data: diasAtras(20), tecnica: "tVNS", numeroSessao: 4, duracaoMin: 30, intensidade: "0.5 mA", area: "Auricular", parametros: "25 Hz", escalaNome: "Frequência crises (invertida)", escalaValor: 88, observacoes: "Alta com excelente resposta." },
]

export const AGENDAMENTOS_SEED: Agendamento[] = [
  { id: "a1", pacienteId: "p1", data: diasFrente(1), hora: "09:00", tecnica: "ETCC/tDCS", status: "confirmado" },
  { id: "a2", pacienteId: "p2", data: diasFrente(1), hora: "10:30", tecnica: "Neurofeedback", status: "agendado" },
  { id: "a3", pacienteId: "p3", data: diasFrente(2), hora: "14:00", tecnica: "HRV", status: "confirmado" },
  { id: "a4", pacienteId: "p1", data: diasFrente(3), hora: "09:00", tecnica: "HRV", status: "agendado" },
  { id: "a5", pacienteId: "p2", data: diasFrente(4), hora: "11:00", tecnica: "Biofeedback", status: "agendado" },
  { id: "a6", pacienteId: "p3", data: diasFrente(5), hora: "15:30", tecnica: "tVNS", status: "agendado" },
  { id: "a7", pacienteId: "p4", data: diasFrente(7), hora: "16:00", tecnica: "Fotobiomodulação", status: "agendado" },
  { id: "a8", pacienteId: "p1", data: diasAtras(2), hora: "09:00", tecnica: "ETCC/tDCS", status: "concluido" },
]
