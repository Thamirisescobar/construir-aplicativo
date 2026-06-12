import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import {
  STATUS_PACIENTE_LABEL,
  STATUS_AGENDAMENTO_LABEL,
} from "@/lib/helpers"

const ESTILOS: Record<string, string> = {
  ativo: "bg-primary/15 text-primary",
  concluido: "bg-chart-4/15 text-chart-4",
  pausado: "bg-accent/15 text-accent",
  agendado: "bg-muted text-muted-foreground",
  confirmado: "bg-primary/15 text-primary",
  cancelado: "bg-destructive/15 text-destructive",
}

export function StatusBadge({
  status,
  tipo = "paciente",
}: {
  status: string
  tipo?: "paciente" | "agendamento"
}) {
  const label =
    tipo === "paciente"
      ? STATUS_PACIENTE_LABEL[status]
      : STATUS_AGENDAMENTO_LABEL[status]
  return (
    <Badge
      variant="outline"
      className={cn("border-transparent font-medium", ESTILOS[status])}
    >
      {label ?? status}
    </Badge>
  )
}
