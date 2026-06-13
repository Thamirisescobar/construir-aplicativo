import { pgTable, text, timestamp, boolean, integer, decimal } from 'drizzle-orm/pg-core'

// --- Better Auth required tables -------------------------------------------
// Column names are camelCase to match Better Auth's defaults. Do not rename.

export const user = pgTable('user', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull().unique(),
  emailVerified: boolean('emailVerified').notNull().default(false),
  image: text('image'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const session = pgTable('session', {
  id: text('id').primaryKey(),
  expiresAt: timestamp('expiresAt').notNull(),
  token: text('token').notNull().unique(),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
  ipAddress: text('ipAddress'),
  userAgent: text('userAgent'),
  userId: text('userId')
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
})

export const account = pgTable('account', {
  id: text('id').primaryKey(),
  accountId: text('accountId').notNull(),
  providerId: text('providerId').notNull(),
  userId: text('userId')
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
  accessToken: text('accessToken'),
  refreshToken: text('refreshToken'),
  idToken: text('idToken'),
  accessTokenExpiresAt: timestamp('accessTokenExpiresAt'),
  refreshTokenExpiresAt: timestamp('refreshTokenExpiresAt'),
  scope: text('scope'),
  password: text('password'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const verification = pgTable('verification', {
  id: text('id').primaryKey(),
  identifier: text('identifier').notNull(),
  value: text('value').notNull(),
  expiresAt: timestamp('expiresAt').notNull(),
  createdAt: timestamp('createdAt').defaultNow(),
  updatedAt: timestamp('updatedAt').defaultNow(),
})

// --- Tabelas da Clínica Thamiris Escobar --------------------------------

export const pacientes = pgTable('pacientes', {
  id: text('id').primaryKey(),
  userId: text('userId').notNull(),
  nome: text('nome').notNull(),
  dataNascimento: text('dataNascimento').notNull(),
  telefone: text('telefone'),
  email: text('email'),
  diagnostico: text('diagnostico'),
  queixaPrincipal: text('queixaPrincipal'),
  tecnicas: text('tecnicas').notNull(),
  status: text('status').notNull().default('ativo'),
  dataInicio: text('dataInicio').notNull(),
  observacoes: text('observacoes'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const clinicaInfo = pgTable('clinica_info', {
  id: text('id').primaryKey(),
  userId: text('userId').notNull().unique(),
  nomeClinica: text('nomeClinica').notNull().default('Clínica Thamiris Escobar'),
  nomeProfissional: text('nomeProfissional').default('Thamiris Escobar'),
  responsavel: text('responsavel').default('Thamiris Escobar'),
  cpf_cnpj: text('cpf_cnpj'),
  email: text('email'),
  logoUrl: text('logoUrl'),
  telefone: text('telefone').default('53 98417-7407'),
  whatsapp: text('whatsapp').default('53 98417-7407'),
  instagram: text('instagram').default('@thamirisescobar'),
  endereco: text('endereco'),
  especialidades: text('especialidades').default('Psicopedagogia Clínica, ABA, Neuropsicopedagogia, Neuromodulação, Desenvolvimento Cognitivo'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const sessoes = pgTable('sessoes', {
  id: text('id').primaryKey(),
  userId: text('userId').notNull(),
  pacienteId: text('pacienteId').notNull(),
  data: text('data').notNull(),
  tecnica: text('tecnica').notNull(),
  numeroSessao: integer('numeroSessao').notNull(),
  duracaoMin: integer('duracaoMin').notNull(),
  intensidade: text('intensidade'),
  area: text('area'),
  parametros: text('parametros').notNull(),
  escalaNome: text('escalaNome').notNull(),
  escalaValor: integer('escalaValor').notNull(),
  observacoes: text('observacoes'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const agendamentos = pgTable('agendamentos', {
  id: text('id').primaryKey(),
  userId: text('userId').notNull(),
  pacienteId: text('pacienteId').notNull(),
  data: text('data').notNull(),
  hora: text('hora').notNull(),
  tecnica: text('tecnica').notNull(),
  status: text('status').notNull().default('agendado'),
  recorrencia: text('recorrencia'), // 'semanal' ou null
  diasSemana: text('diasSemana'), // JSON array: ["segunda", "terca", "quarta", "quinta", "sexta", "sabado", "domingo"]
  semanas: integer('semanas'), // 4, 8, 12 semanas
  agendamentoOriginalId: text('agendamentoOriginalId'), // FK para agendamento pai se for recorrente
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const responsaveis = pgTable('responsaveis', {
  id: text('id').primaryKey(),
  userId: text('userId').notNull(),
  nome: text('nome').notNull(),
  cpf: text('cpf'),
  rg: text('rg'),
  dataNascimento: text('dataNascimento'),
  telefone: text('telefone'),
  whatsapp: text('whatsapp'),
  email: text('email'),
  endereco: text('endereco'),
  grauParentesco: text('grauParentesco').notNull(),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const pacienteResponsavel = pgTable('paciente_responsavel', {
  id: text('id').primaryKey(),
  pacienteId: text('pacienteId').notNull(),
  responsavelId: text('responsavelId').notNull(),
  principal: boolean('principal').default(false),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
})

export const anamnesses = pgTable('anamnesses', {
  id: text('id').primaryKey(),
  userId: text('userId').notNull(),
  pacienteId: text('pacienteId').notNull(),
  dataPreenchimento: text('dataPreenchimento').notNull(),
  concluidoPelos: text('concluidoPelos'),
  queixaPrincipal: text('queixaPrincipal').notNull(),
  tempoQueixa: text('tempoQueixa'),
  gestacao: text('gestacao'),
  parto: text('parto'),
  complicacoesGestacao: text('complicacoesGestacao'),
  partoTempoPrematuro: boolean('partoTempoPrematuro').default(false),
  partoPesoNascimento: text('partoPesoNascimento'),
  desenvolvimentoMotor: text('desenvolvimentoMotor'), // JSON
  linguagem: text('linguagem'), // JSON
  sono: text('sono'), // JSON
  alimentacao: text('alimentacao'), // JSON
  escolarizacao: text('escolarizacao'), // JSON
  comportamento: text('comportamento'), // JSON
  atencaoAprendizagem: text('atencaoAprendizagem'), // JSON
  historicoMedico: text('historicoMedico'), // JSON
  diagnosticosLaudos: text('diagnosticosLaudos'),
  objetivosFamilia: text('objetivosFamilia'),
  consentimentoProcessamento: boolean('consentimentoProcessamento').default(false),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const evolucoes = pgTable('evolucoes', {
  id: text('id').primaryKey(),
  userId: text('userId').notNull(),
  pacienteId: text('pacienteId').notNull(),
  sessaoId: text('sessaoId').notNull(),
  data: text('data').notNull(),
  escala: text('escala').notNull(),
  valor: integer('valor').notNull(),
  observacoes: text('observacoes'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const faturamentos = pgTable('faturamentos', {
  id: text('id').primaryKey(),
  userId: text('userId').notNull(),
  pacienteId: text('pacienteId').notNull(),
  servico: text('servico').notNull(),
  valor: decimal('valor', { precision: 10, scale: 2 }).notNull(),
  dataCriacao: timestamp('dataCriacao').notNull().defaultNow(),
  dataVencimento: timestamp('dataVencimento').notNull(),
  status: text('status').notNull().default('pendente'),
  formaPagamento: text('formaPagamento'),
  dataPagamento: timestamp('dataPagamento'),
  observacoes: text('observacoes'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const pagamentos = pgTable('pagamentos', {
  id: text('id').primaryKey(),
  faturamentoId: text('faturamentoId').notNull(),
  userId: text('userId').notNull(),
  valor: decimal('valor', { precision: 10, scale: 2 }).notNull(),
  dataPagamento: timestamp('dataPagamento').notNull().defaultNow(),
  formaPagamento: text('formaPagamento').notNull(),
  referencia: text('referencia'),
  observacoes: text('observacoes'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
})

// Add your app tables below. Always include a plain `userId` column so queries
// can be scoped per user — the security model depends on this column existing,
// not on a foreign key. Do NOT add a foreign key constraint
// (`.references(() => user.id, ...)`) unless the user explicitly asks for
// foreign keys or referential integrity; FK constraints make iterating on the
// schema harder.
//
// Example:
//
// import { serial } from "drizzle-orm/pg-core"
//
// export const todos = pgTable("todos", {
//   id: serial("id").primaryKey(),
//   userId: text("userId").notNull(),
//   title: text("title").notNull(),
//   completed: boolean("completed").notNull().default(false),
//   createdAt: timestamp("createdAt").notNull().defaultNow(),
// })
//
// If the user asks for foreign keys, add the reference back in:
//   userId: text("userId")
//     .notNull()
//     .references(() => user.id, { onDelete: "cascade" }),
