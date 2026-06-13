# NeuroMod - Guia de Setup da Clínica

## Status do Banco de Dados

O NeuroMod foi configurado com um banco de dados **vazio e pronto para uso em produção**.

### Banco de Dados Limpo
- ✅ Nenhum paciente de demonstração
- ✅ Nenhuma sessão de exemplo
- ✅ Nenhum agendamento pré-carregado
- ✅ Nenhuma anamnese de teste

### Tabelas Disponíveis
O banco contém as seguintes tabelas clínicas, todas vazias e prontas para receber dados reais:

1. **pacientes** - Cadastro de pacientes
2. **sessoes** - Registro de sessões realizadas
3. **agendamentos** - Agenda de próximas sessões
4. **anamnesses** - Anamnesses psicopedagógicas
5. **evolucoes** - Acompanhamento de evolução clínica
6. **responsaveis** - Responsáveis/pais de pacientes
7. **user** (Better Auth) - Usuários do sistema
8. **session** (Better Auth) - Sessões autenticadas
9. **account** (Better Auth) - Contas vinculadas

## Como Começar

### 1. Primeira Conta
Ao acessar http://localhost:3000/sign-up, crie sua primeira conta com:
- Email
- Senha (mínimo 8 caracteres)
- Nome (opcional)

### 2. Dashboard Vazio
Após o login, você verá um dashboard vazio com:
- 0 Pacientes Ativos
- 0 Sessões Realizadas
- 0 Agendamentos
- 0 Técnicas em Uso

### 3. Adicionar Primeiro Paciente
Clique em **Pacientes** → **Novo Paciente** para começar a adicionar dados reais de seus pacientes.

## Segurança

### Isolamento de Dados por Usuário
Cada usuário/clínico possui acesso exclusivo aos seus próprios dados:
- `getPacientes()` retorna apenas pacientes do usuário logado
- `getSessoes()` retorna apenas sessões do usuário logado
- Todas as queries filtram por `userId` automaticamente

### Banco de Dados
- Armazenado em Neon PostgreSQL
- Autenticação via Better Auth
- Hash de senha com segurança enterprise
- Sessões seguras com cookies HttpOnly

## Desenvolvimento

### Sem Dados Mock
O código foi limpo de todos os dados de demonstração:
- ❌ Removido `lib/seed-data.ts` (dados demo)
- ✅ Todas as views carregam dados apenas do banco Neon
- ✅ Nenhuma API cria dados de teste automaticamente

### Persistência Real
- Dashboard carrega dados reais do banco via Server Actions
- Cada view (Pacientes, Sessões, Agenda, etc.) é conectada ao Neon
- Dados persistem entre sessões e dispositivos

## Problemas Comuns

### "Nenhum paciente encontrado"
Isso é normal! Significa que o banco está vazio. Adicione seu primeiro paciente em **Pacientes → Novo Paciente**.

### Dados não aparecem após adicionar
Verifique:
1. O formulário foi enviado com sucesso (sem erro)?
2. Você está logado com a conta correta?
3. Recarregue a página (as views usam Server Actions e podem precisar de refresh)

### Múltiplos usuários
Cada usuário vê apenas seus próprios dados. Crie contas separadas para cada clínico.

## Ambiente

### Banco de Dados
- **Provedor**: Neon PostgreSQL
- **Variável de Ambiente**: `DATABASE_URL`
- **Status**: Conectado e ativo

### Autenticação
- **Provedor**: Better Auth
- **Variável de Ambiente**: `BETTER_AUTH_SECRET`
- **Status**: Configurado e funcionando

## Próximas Etapas

1. Crie sua conta no NeuroMod
2. Adicione seus pacientes reais
3. Registre as sessões realizadas
4. Acompanhe a evolução clínica
5. Gerencie sua agenda de atendimentos
