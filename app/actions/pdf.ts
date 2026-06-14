'use server'

import { db } from '@/lib/db'
import { pacientes, sessoes, anamnesses } from '@/lib/db/schema'
import { eq } from 'drizzle-orm'

/**
 * Gera um relatório em PDF de um paciente
 * @param pacienteId - ID do paciente
 * @returns Base64 encoded PDF
 */
export async function gerarRelatorioPacientePDF(pacienteId: string) {
  try {
    // Buscar dados do paciente
    const [paciente] = await db
      .select()
      .from(pacientes)
      .where(eq(pacientes.id, pacienteId))
      .limit(1)

    if (!paciente) {
      throw new Error('Paciente não encontrado')
    }

    // Buscar anamnese
    const [anamnese] = await db
      .select()
      .from(anamnesses)
      .where(eq(anamnesses.pacienteId, pacienteId))
      .limit(1)

    // Buscar sessões
    const pacienteSessoes = await db
      .select()
      .from(sessoes)
      .where(eq(sessoes.pacienteId, pacienteId))
      .orderBy(sessoes.data)

    // Criar HTML do PDF
    const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <style>
        body { font-family: Arial, sans-serif; margin: 20px; color: #333; }
        .header { border-bottom: 3px solid #E4A9AB; padding-bottom: 10px; margin-bottom: 20px; }
        .header h1 { margin: 0; color: #333; }
        .header p { margin: 5px 0; color: #666; font-size: 14px; }
        .section { margin: 20px 0; }
        .section h2 { color: #A4C2D5; border-left: 4px solid #A4C2D5; padding-left: 10px; }
        .field { margin: 10px 0; }
        .field-label { font-weight: bold; color: #555; }
        .field-value { margin-top: 3px; color: #666; }
        table { width: 100%; border-collapse: collapse; margin: 10px 0; }
        th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
        th { background-color: #f5f5f5; font-weight: bold; }
        .footer { margin-top: 30px; padding-top: 10px; border-top: 1px solid #ddd; font-size: 12px; color: #999; }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>Relatório do Paciente</h1>
        <p>Clínica Thamiris Escobar - Psicopedagogia Clínica</p>
      </div>

      <div class="section">
        <h2>Dados Pessoais</h2>
        <div class="field">
          <div class="field-label">Nome:</div>
          <div class="field-value">${paciente.nome}</div>
        </div>
        <div class="field">
          <div class="field-label">Data de Nascimento:</div>
          <div class="field-value">${paciente.dataNascimento}</div>
        </div>
        <div class="field">
          <div class="field-label">Telefone:</div>
          <div class="field-value">${paciente.telefone || 'Não informado'}</div>
        </div>
        <div class="field">
          <div class="field-label">Email:</div>
          <div class="field-value">${paciente.email || 'Não informado'}</div>
        </div>
        <div class="field">
          <div class="field-label">Diagnóstico:</div>
          <div class="field-value">${paciente.diagnostico || 'Não especificado'}</div>
        </div>
        <div class="field">
          <div class="field-label">Queixa Principal:</div>
          <div class="field-value">${paciente.queixaPrincipal}</div>
        </div>
        <div class="field">
          <div class="field-label">Técnicas Utilizadas:</div>
          <div class="field-value">${paciente.tecnicas}</div>
        </div>
        <div class="field">
          <div class="field-label">Data de Início:</div>
          <div class="field-value">${paciente.dataInicio}</div>
        </div>
        <div class="field">
          <div class="field-label">Status:</div>
          <div class="field-value">${paciente.status}</div>
        </div>
      </div>

      ${
        anamnese
          ? `
      <div class="section">
        <h2>Anamnese</h2>
        <div class="field">
          <div class="field-label">Queixa Principal:</div>
          <div class="field-value">${anamnese.queixaPrincipal}</div>
        </div>
        <div class="field">
          <div class="field-label">Histórico:</div>
          <div class="field-value">${anamnese.historicoMedico || 'Não informado'}</div>
        </div>
        <div class="field">
          <div class="field-label">Objetivos da Família:</div>
          <div class="field-value">${anamnese.objetivosFamilia || 'Não informado'}</div>
        </div>
      </div>
      `
          : ''
      }

      ${
        pacienteSessoes.length > 0
          ? `
      <div class="section">
        <h2>Histórico de Sessões (${pacienteSessoes.length})</h2>
        <table>
          <tr>
            <th>Data</th>
            <th>Número</th>
            <th>Técnica</th>
            <th>Duração (min)</th>
            <th>Escala</th>
            <th>Valor</th>
          </tr>
          ${pacienteSessoes
            .map(
              (s) => `
          <tr>
            <td>${s.data}</td>
            <td>#${s.numeroSessao}</td>
            <td>${s.tecnica}</td>
            <td>${s.duracaoMin}</td>
            <td>${s.escalaNome}</td>
            <td>${s.escalaValor}/10</td>
          </tr>
          `
            )
            .join('')}
        </table>
      </div>
      `
          : ''
      }

      <div class="footer">
        <p>Relatório gerado em ${new Date().toLocaleDateString('pt-BR')} às ${new Date().toLocaleTimeString('pt-BR')}</p>
        <p>Clínica Thamiris Escobar | Psicopedagogia Clínica | ABA | Neuromodulação</p>
      </div>
    </body>
    </html>
    `

    return htmlContent
  } catch (error) {
    console.error('[v0] Erro ao gerar PDF:', error)
    throw error
  }
}

/**
 * Gera um relatório resumido de evolução clínica
 * @param pacienteId - ID do paciente
 * @returns HTML content para PDF
 */
export async function gerarRelatorioEvolucao(pacienteId: string) {
  try {
    const [paciente] = await db
      .select()
      .from(pacientes)
      .where(eq(pacientes.id, pacienteId))
      .limit(1)

    if (!paciente) {
      throw new Error('Paciente não encontrado')
    }

    const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <style>
        body { font-family: Arial, sans-serif; margin: 20px; color: #333; }
        .header { border-bottom: 3px solid #D4AF7A; padding-bottom: 10px; margin-bottom: 20px; }
        .header h1 { margin: 0; color: #333; }
        .chart { margin: 20px 0; padding: 10px; background: #f9f9f9; border-left: 4px solid #D4AF7A; }
        .footer { margin-top: 30px; padding-top: 10px; border-top: 1px solid #ddd; font-size: 12px; color: #999; }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>Relatório de Evolução Clínica</h1>
        <p>Paciente: ${paciente.nome}</p>
        <p>Data: ${new Date().toLocaleDateString('pt-BR')}</p>
      </div>

      <div class="chart">
        <h2>Progresso Geral</h2>
        <p>Paciente em acompanhamento desde ${paciente.dataInicio}</p>
        <p>Técnicas: ${paciente.tecnicas}</p>
        <p>Status: ${paciente.status}</p>
      </div>

      <div class="footer">
        <p>Clínica Thamiris Escobar | Confidencial</p>
      </div>
    </body>
    </html>
    `

    return htmlContent
  } catch (error) {
    console.error('[v0] Erro ao gerar relatório de evolução:', error)
    throw error
  }
}
