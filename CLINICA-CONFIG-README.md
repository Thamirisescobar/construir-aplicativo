# Módulo de Configurações da Clínica Thamiris Escobar

## Visão Geral

O módulo de Configurações permite que a Clínica Thamiris Escobar centralize todos os seus dados corporativos, logo e informações de contato em um único lugar, com exibição automática em toda a plataforma.

## Dados Configuráveis

### Informações Básicas
- **Nome da Clínica**: "Clínica Thamiris Escobar" (editável)
- **Responsável**: "Thamiris Escobar" (editável)
- **Endereço**: Campo para localização completa (editável)

### Contato
- **Telefone**: "53 98417-7407" (editável)
- **WhatsApp**: "53 98417-7407" (editável)
- **Instagram**: "@thamirisescobar" (editável)

### Especialidades
- Psicopedagogia Clínica
- ABA (Análise do Comportamento Aplicada)
- Neuropsicopedagogia
- Neuromodulação (ETCC/tDCS, Neurofeedback, Biofeedback, HRV, Fotobiomodulação, tVNS)
- Desenvolvimento Cognitivo

### Logo
- Upload de logo da clínica (JPEG, PNG, WebP, SVG - máx. 5MB)
- Armazenado em Vercel Blob
- Exibido em login, sidebar e PDFs

## Acessando o Módulo

1. **Faça login** na plataforma com suas credenciais
2. **Clique em "Configurações"** no menu lateral esquerdo (ícone de engrenagem)
3. **Edite os dados** nos campos correspondentes
4. **Clique em "Salvar Alterações"** para persistir as mudanças

## Onde os Dados Aparecem

### Login (Sign-In/Sign-Up)
- Logo 64x64px no topo centralizado
- Nome da clínica
- Subtítulo "Psicopedagogia Clínica"

### Menu Lateral (Sidebar)
- Logo 48x48px no topo esquerdo
- Nome da clínica em branco
- Subtítulo em rosa suave

### Dashboard
- Título: "Clínica Thamiris Escobar"
- Subtítulo com especialidades

### Anamnese (Online)
- Header profissional com logo
- Todos os contatos e localização
- Informações do paciente

### Relatório de Evolução (PDF)
- Logo 80x80px no topo
- Header profissional com todos os dados
- Pronto para impressão

## Estrutura do Banco de Dados

Tabela: `clinica_info`

| Campo | Tipo | Padrão |
|-------|------|--------|
| id | TEXT | (primária) |
| userId | TEXT | (UNIQUE, isolamento por usuário) |
| nomeClinica | TEXT | "Clínica Thamiris Escobar" |
| responsavel | TEXT | "Thamiris Escobar" |
| telefone | TEXT | "53 98417-7407" |
| whatsapp | TEXT | "53 98417-7407" |
| instagram | TEXT | "@thamirisescobar" |
| endereco | TEXT | (vazio por padrão) |
| especialidades | TEXT | "Psicopedagogia Clínica, ABA..." |
| logoUrl | TEXT | (URL do Blob, se uploadado) |
| createdAt | TIMESTAMP | NOW() |
| updatedAt | TIMESTAMP | NOW() |

## APIs

### GET /api/clinica/get
Obtém as informações da clínica logada.

**Resposta:**
```json
{
  "id": "cli_123...",
  "userId": "user_456...",
  "nomeClinica": "Clínica Thamiris Escobar",
  "responsavel": "Thamiris Escobar",
  "telefone": "53 98417-7407",
  "whatsapp": "53 98417-7407",
  "instagram": "@thamirisescobar",
  "endereco": "...",
  "especialidades": "...",
  "logoUrl": "https://blob.vercel.app/..."
}
```

### POST /api/clinica/update
Atualiza as informações da clínica.

**Payload:**
```json
{
  "nomeClinica": "...",
  "responsavel": "...",
  "telefone": "...",
  "whatsapp": "...",
  "instagram": "...",
  "endereco": "...",
  "especialidades": "..."
}
```

### POST /api/upload-logo
Faz upload da logo (multipart/form-data).

### DELETE /api/delete-logo
Remove a logo da clínica.

## Componentes Reutilizáveis

### ClinicaHeader
Exibe o header da clínica com logo, nome, especialidades e contatos.

```tsx
import { ClinicaHeader } from '@/components/clinica-header'

<ClinicaHeader 
  clinicaInfo={clinicaInfo}
  showLogo={true}
  compact={false}
/>
```

### AnamneseHeader
Header especializado para anamnesses com formatação otimizada para PDF.

```tsx
import { AnamneseHeader } from '@/components/anamnese-header'

<AnamneseHeader 
  clinicaInfo={clinicaInfo}
  pacienteNome="João Silva"
  dataPreenchimento="2025-06-13"
/>
```

### RelatorioEvolucao
Relatório completo de evolução com branding da clínica.

```tsx
import { RelatorioEvolucao } from '@/components/relatorio-evolucao'

<RelatorioEvolucao 
  pacienteNome="João Silva"
  pacienteId="pac_123"
  evolucoes={dados}
  clinicaInfo={clinicaInfo}
/>
```

## Segurança

- Isolamento total por usuário (userId único na tabela)
- Autenticação via Better Auth
- Dados apenas acessíveis ao usuário proprietário
- Logo armazenada seguramente em Vercel Blob

## Personalização

Para customizar as especialidades padrão, edite em:
- `/vercel/share/v0-project/lib/db/schema.ts` (valor default)
- `/vercel/share/v0-project/components/views/configuracoes-view.tsx` (valor inicial do form)

## Suporte

Para modificar dados da clínica:
1. Vá para Configurações
2. Edite os campos desejados
3. Clique "Salvar Alterações"

Mudanças são sincronizadas com o banco de dados Neon e aparecem imediatamente em toda a plataforma.
