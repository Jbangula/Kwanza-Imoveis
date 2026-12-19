import { Info } from "lucide-react";
import type { ReactNode } from "react";

/** Aviso usado onde uma funcionalidade ainda depende do backend ou de um fornecedor externo. */
export function DemoNotice({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div role="note" className="flex gap-3 rounded-lg border border-highlight/50 bg-warning p-3 text-sm text-warning-foreground">
      <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      <div className="min-w-0">
        <p className="font-semibold">{title}</p>
        <div className="mt-0.5">{children}</div>
      </div>
    </div>
  );
}
