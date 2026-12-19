import { STATUS_LABELS } from "@/lib/domain/rules";
import type { ListingStatus } from "@/lib/domain/types";

const STYLES: Record<ListingStatus, string> = {
  rascunho: "bg-muted text-muted-foreground",
  pendente: "bg-warning text-warning-foreground",
  aprovado: "bg-success/12 text-success",
  rejeitado: "bg-destructive/10 text-destructive",
  oculto: "bg-muted text-muted-foreground",
};

export function StatusBadge({ status }: { status: ListingStatus }) {
  return (
    <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-semibold ${STYLES[status]}`}>
      {STATUS_LABELS[status]}
    </span>
  );
}
