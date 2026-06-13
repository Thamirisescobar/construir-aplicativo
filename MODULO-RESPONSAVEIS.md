# Módulo de Responsáveis - Documentação Completa

## Visão Geral

O módulo de Responsáveis permite gerenciar múltiplos responsáveis por paciente, com suporte completo a dados pessoais, contato e vinculação flexível.

## Funcionalidades

### 1. Gerenciamento de Responsáveis
- Criar novos responsáveis com todos os dados pessoais
- Editar informações existentes
- Deletar responsáveis
- Vincular múltiplos responsáveis a um paciente
- Marcar responsável como principal

### 2. Campos de Dados

Cada responsável possui os seguintes campos:

| Campo | Tipo | Obrigatório | Descrição |
|-------|------|-------------|-----------|
| Nome | Text | ✅ Sim | Nome completo do responsável |
| CPF | Text | ❌ Não | CPF com ou sem mascara |
| RG | Text | ❌ Não | RG do responsável |
| Data de Nascimento | Date | ❌ Não | Data no formato YYYY-MM-DD |
| Telefone | Phone | ❌ Não | Telefone para contato |
| WhatsApp | Phone | ❌ Não | WhatsApp para contato |
| E-mail | Email | ❌ Não | E-mail do responsável |
| Endereço | Text | ❌ Não | Endereço completo |
| Grau de Parentesco | Select | ✅ Sim | Relação com o paciente |

### 3. Graus de Parentesco Disponíveis
- Pai
- Mãe
- Avó
- Avô
- Tio(a)
- Irmão(ã)
- Padrasto/Madrasta
- Outro

## Arquitetura do Banco de Dados

### Tabela: `responsaveis`
```sql
CREATE TABLE responsaveis (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,           -- Usuário da clínica
  nome TEXT NOT NULL,             -- Nome completo
  cpf TEXT,                       -- CPF
  rg TEXT,                        -- RG
  dataNascimento TEXT,            -- Data de nascimento
  telefone TEXT,                  -- Telefone
  whatsapp TEXT,                  -- WhatsApp
  email TEXT,                     -- E-mail
  endereco TEXT,                  -- Endereço
  grauParentesco TEXT NOT NULL,   -- Relação com paciente
  createdAt TIMESTAMP,
  updatedAt TIMESTAMP
)
```

### Tabela: `paciente_responsavel` (Junção)
```sql
CREATE TABLE paciente_responsavel (
  id TEXT PRIMARY KEY,
  pacienteId TEXT NOT NULL,       -- ID do paciente
  responsavelId TEXT NOT NULL,    -- ID do responsável
  principal BOOLEAN DEFAULT false, -- É responsável principal?
  createdAt TIMESTAMP,
  UNIQUE(pacienteId, responsavelId)
)
```

## Componentes

### 1. `FormResponsavel` (`responsavel-form.tsx`)
Formulário para adicionar ou editar responsáveis.

**Props:**
- `pacienteId: string` - ID do paciente
- `onVincular: (id: string, principal: boolean) => Promise<void>` - Callback ao vincular
- `onCancel: () => void` - Callback ao cancelar

**Funcionalidades:**
- Validação de campos obrigatórios
- Seleção de grau de parentesco
- Máscara de CPF/RG (opcional)

### 2. `CardResponsavel`
Card para exibir responsável com opções.

**Props:**
- `responsavel: any` - Dados do responsável
- `principal: boolean` - Se é principal
- `onRemove: () => void` - Remover responsável
- `onSetPrincipal: () => void` - Marcar como principal

**Features:**
- Estrela dourada para responsável principal
- Todos os dados visíveis
- Botão para marcar como principal
- Botão para remover

### 3. `ResponsaveisPaciente` (`responsaveis-paciente.tsx`)
Gerenciador completo de responsáveis de um paciente.

**Props:**
- `pacienteId: string` - ID do paciente

**Funcionalidades:**
- Lista todos os responsáveis
- Adiciona novos responsáveis via dialog
- Remove responsáveis
- Marca responsável como principal
- Carregamento automático ao expandir

### 4. `CardResponsavelSimples`
Card simplificado para exibição em fichas.

**Props:**
- `responsavel: any` - Dados do responsável
- `principal: boolean` - Se é principal

### 5. `AnamneseResponsaveis` (`anamnese-responsaveis.tsx`)
Seção de responsáveis para anamnesses.

**Props:**
- `responsaveis: any[]` - Lista de responsáveis
- `pacienteNome: string` - Nome do paciente

**Features:**
- Destaque para responsável principal
- Todos os dados visíveis
- Formatação otimizada para PDF
- Listagem de outros responsáveis

### 6. `PacienteDetalhes` (`paciente-detalhes.tsx`)
Card expandível com detalhes completos do paciente.

**Sections:**
- Dados pessoais do paciente
- Responsável(eis) principal
- Formulário para adicionar responsáveis

## Server Actions

### `createResponsavel(data)`
Cria um novo responsável na clínica do usuário logado.

```typescript
const responsavelId = await createResponsavel({
  nome: "João Silva",
  grauParentesco: "Pai",
  cpf: "123.456.789-00",
  telefone: "(11) 3000-0000",
  whatsapp: "(11) 99999-9999",
  email: "joao@email.com",
  dataNascimento: "1980-01-15",
  endereco: "Rua das Flores, 123, São Paulo, SP"
})
```

### `updateResponsavel(id, data)`
Atualiza dados de um responsável existente.

```typescript
await updateResponsavel(responsavelId, {
  telefone: "(11) 3000-1111"
})
```

### `deleteResponsavel(id)`
Deleta um responsável da clínica.

```typescript
await deleteResponsavel(responsavelId)
```

### `vincularResponsavelPaciente(pacienteId, responsavelId, principal)`
Vincula um responsável a um paciente.

```typescript
await vincularResponsavelPaciente(pacienteId, responsavelId, true)
// Se principal=true, remove outro principal automaticamente
```

### `desvincularResponsavelPaciente(pacienteId, responsavelId)`
Remove vínculo entre responsável e paciente.

```typescript
await desvincularResponsavelPaciente(pacienteId, responsavelId)
```

### `obterResponsaveisPaciente(pacienteId)`
Retorna todos os responsáveis de um paciente.

```typescript
const responsaveis = await obterResponsaveisPaciente(pacienteId)
// Retorna: [{ responsavel: {...}, principal: true/false }, ...]
```

### `obterResponsaveisClinica()`
Retorna todos os responsáveis da clínica do usuário logado.

```typescript
const responsaveis = await obterResponsaveisClinica()
```

## Integração na Ficha do Paciente

O módulo está integrado em `PacienteDetalhes`:

1. Card expandível mostra responsável principal
2. Ao expandir, exibe todos os responsáveis
3. Permite adicionar novos responsáveis
4. Permite marcar como principal
5. Permite remover responsáveis

## Integração na Anamnese

Responsáveis aparecem na visualização de anamnese:

1. Header próprio com Logo da Clínica
2. Responsável principal destacado em box rosa
3. Telefone/WhatsApp clicáveis
4. CPF e RG visíveis
5. Lista de outros responsáveis
6. Otimizado para impressão em PDF

## Fluxo de Uso

### 1. Adicionar Responsável a um Paciente

```
Pacientes → Expandir Paciente → Adicionar Responsável
→ Preencher Formulário → Vincular
```

### 2. Marcar como Principal

```
Responsável Card → Botão "Marcar como Principal"
→ Confirmar
```

### 3. Remover Responsável

```
Responsável Card → Botão X → Confirmar
```

### 4. Visualizar em Anamnese

```
Anamnesses → Visualizar → Seção "Responsáveis"
→ Dados completos do responsável principal
```

## Validações

- Nome: Obrigatório, mínimo 3 caracteres
- Grau de Parentesco: Obrigatório
- CPF: Formato validado (opcional)
- E-mail: Formato validado (opcional)
- Telefone: Formato brasileiro (opcional)

## Segurança

- ✅ Isolamento por userId
- ✅ Cascade delete (ao deletar paciente, responsáveis vinculados são removidos)
- ✅ Cascade delete (ao deletar responsável, vínculos são removidos)
- ✅ Relação muitos-para-muitos segura
- ✅ Autenticação obrigatória em todas as operações

## Performance

- Índices em:
  - `responsaveis.userId`
  - `paciente_responsavel.pacienteId`
  - `paciente_responsavel.responsavelId`
- Queries otimizadas com JOIN
- Carregamento lazy de responsáveis

## Estados da UI

### Empty State
- "Nenhum responsável cadastrado"
- Botão para adicionar

### Responsável Principal
- Destaque em box rosa
- Estrela dourada
- Todos os dados visíveis

### Outros Responsáveis
- Card simples
- Opção para marcar como principal

## Customização

### Adicionar Novo Grau de Parentesco

Editar em `FormResponsavel`:
```tsx
<SelectItem value="Primo(a)">Primo(a)</SelectItem>
```

### Alterar Cores

Editar em componentes:
```tsx
className="bg-yellow-100" // Card de principal
className="border-l-4 border-primary" // Destaque em anamnese
```

## Limitações e Considerações

- Máximo recomendado: 5 responsáveis por paciente
- Apenas 1 responsável principal por paciente
- Dados são isolados por usuário (clínica)
- Não há limite de responsáveis no sistema

## Próximas Versões

- [ ] Importação de responsáveis via CSV
- [ ] Edição em lote
- [ ] Histórico de alterações
- [ ] Notificações por WhatsApp
- [ ] Assinatura de documentos por responsável

---

**Versão:** 1.0  
**Última atualização:** Junho 2026  
**Status:** ✅ Completo e Funcional
