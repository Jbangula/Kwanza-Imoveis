import { AlertTriangle, ShieldAlert } from "lucide-react";

import { cn } from "@/lib/utils";

type SafetyNoticeVariant = "banner" | "inline" | "compact";

/**
 * Aviso anti-burla reutilizável.
 */
export function SafetyNotice({
  variant = "inline",
  className,
}: {
  variant?: SafetyNoticeVariant;
  className?: string;
}) {
  if (variant === "banner") {
    return (
      <aside
        role="note"
        aria-label="Como evitar burlas"
        className={cn(
          "rounded-xl border border-warning-foreground/20 bg-warning px-4 py-3 text-warning-foreground",
          className,
        )}
      >
        <div className="flex gap-3">
          <ShieldAlert className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
          <div className="min-w-0 space-y-1">
            <p className="text-sm font-bold">Cuidado com burlas</p>
            <p className="text-sm leading-relaxed">
              Nunca envie sinais, adiantamentos ou dados bancários antes de visitar o imóvel e
              confirmar a documentação. Desconfie de preços muito abaixo do mercado e de quem
              pressiona para pagar à distância. Em caso de dúvida, denuncie o anúncio.
            </p>
          </div>
        </div>
      </aside>
    );
  }

  if (variant === "compact") {
    return (
      <p role="note" className={cn("flex items-start gap-1.5 text-xs text-muted-foreground", className)}>
        <AlertTriangle className="mt-0.5 size-3.5 shrink-0 text-warning-foreground" aria-hidden="true" />
        <span>Nunca pague sinais antes de visitar e confirmar a documentação.</span>
      </p>
    );
  }

  return (
    <p role="note" className={cn("border-t border-border pt-3 text-xs leading-relaxed text-muted-foreground", className)}>
      <span className="font-semibold text-foreground">Evite burlas:</span> visite sempre o imóvel,
      confirme a documentação e nunca pague sinais ou adiantamentos à distância. Denuncie anúncios
      suspeitos.
    </p>
  );
}
