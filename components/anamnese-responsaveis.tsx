'use client'

import { CardResponsavelSimples } from '@/components/responsaveis-paciente'

interface AnamneseResponsaveisProps {
  responsaveis: any[]
  pacienteNome: string
}

export function AnamneseResponsaveis({
  responsaveis,
  pacienteNome,
}: AnamneseResponsaveisProps) {
  const responsavelPrincipal = responsaveis.find((r) => r.principal)?.responsavel
  const outrosResponsaveis = responsaveis.filter((r) => !r.principal).map((r) => r.responsavel)

  return (
    <div className="space-y-3 print:space-y-2">
      <div className="border-b-2 border-primary pb-2">
        <h3 className="font-bold text-lg print:text-base">Responsáveis</h3>
      </div>

      {responsavelPrincipal ? (
        <div className="space-y-3">
          <div className="p-3 border-l-4 border-primary bg-primary/5 print:bg-white print:border-l-0">
            <p className="font-semibold text-sm">
              {responsavelPrincipal.nome}
              <span className="ml-2 text-xs font-normal text-muted-foreground">
                ({responsavelPrincipal.grauParentesco}) - Principal
              </span>
            </p>

            {responsavelPrincipal.email && (
              <p className="text-xs text-muted-foreground mt-1">
                E-mail: {responsavelPrincipal.email}
              </p>
            )}

            {responsavelPrincipal.whatsapp && (
              <p className="text-xs text-muted-foreground">
                WhatsApp: {responsavelPrincipal.whatsapp}
              </p>
            )}

            {responsavelPrincipal.telefone && (
              <p className="text-xs text-muted-foreground">
                Telefone: {responsavelPrincipal.telefone}
              </p>
            )}

            {responsavelPrincipal.cpf && (
              <p className="text-xs text-muted-foreground">CPF: {responsavelPrincipal.cpf}</p>
            )}

            {responsavelPrincipal.rg && (
              <p className="text-xs text-muted-foreground">RG: {responsavelPrincipal.rg}</p>
            )}

            {responsavelPrincipal.dataNascimento && (
              <p className="text-xs text-muted-foreground">
                Data de Nascimento: {responsavelPrincipal.dataNascimento}
              </p>
            )}

            {responsavelPrincipal.endereco && (
              <p className="text-xs text-muted-foreground mt-1">
                Endereço: {responsavelPrincipal.endereco}
              </p>
            )}
          </div>

          {outrosResponsaveis.length > 0 && (
            <div className="space-y-2">
              <p className="text-xs font-semibold text-muted-foreground uppercase">
                Outros Responsáveis
              </p>
              {outrosResponsaveis.map((r, idx) => (
                <div key={idx} className="p-2 border rounded bg-secondary/10 text-xs">
                  <p className="font-semibold">
                    {r.nome} <span className="font-normal text-muted-foreground">({r.grauParentesco})</span>
                  </p>
                  {r.whatsapp && (
                    <p className="text-muted-foreground">WhatsApp: {r.whatsapp}</p>
                  )}
                  {r.telefone && (
                    <p className="text-muted-foreground">Telefone: {r.telefone}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <p className="text-xs italic text-muted-foreground">
          Nenhum responsável cadastrado para {pacienteNome}
        </p>
      )}
    </div>
  )
}
