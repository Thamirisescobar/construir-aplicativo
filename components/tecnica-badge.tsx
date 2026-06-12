import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { CORES_TECNICA } from "@/lib/helpers"
import type { TecnicaNeuromodulacao } from "@/lib/types"

export function TecnicaBadge({
  tecnica,
  className,
}: {
  tecnica: TecnicaNeuromodulacao
  className?: string
}) {
  return (
    <Badge
      variant="outline"
      className={cn("gap-1.5 border-transparent font-medium", className)}
      style={{
        backgroundColor: `color-mix(in oklch, ${CORES_TECNICA[tecnica]} 18%, transparent)`,
        color: `color-mix(in oklch, ${CORES_TECNICA[tecnica]} 70%, black)`,
      }}
    >
      <span
        aria-hidden
        className="size-2 rounded-full"
        style={{ backgroundColor: CORES_TECNICA[tecnica] }}
      />
      {tecnica}
    </Badge>
  )
}
