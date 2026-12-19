import { BadgeCheck, Clock, ShieldQuestion } from "lucide-react";

import type { VerificationStatus } from "@/lib/domain/types";

const CONFIG: Record<VerificationStatus, { label: string; className: string; Icon: typeof BadgeCheck }> = {
  verificado: { label: "Anunciante verificado", className: "bg-success/12 text-success", Icon: BadgeCheck },
  pendente: { label: "Verificação em curso", className: "bg-warning text-warning-foreground", Icon: Clock },
  nao_verificado: { label: "Não verificado", className: "bg-muted text-muted-foreground", Icon: ShieldQuestion },
};

export function SellerBadge({ status, compact }: { status: VerificationStatus; compact?: boolean }) {
  const { label, className, Icon } = CONFIG[status];
  if (compact && status !== "verificado") return null;
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${className}`}>
      <Icon className="size-3.5" aria-hidden="true" />
      {compact ? "Verificado" : label}
    </span>
  );
}
