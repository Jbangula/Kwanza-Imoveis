import { Flag } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Field } from "@/components/common/Field";
import { SafetyNotice } from "@/components/common/SafetyNotice";
import { NativeSelect } from "@/components/common/NativeSelect";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { REPORT_REASONS } from "@/lib/domain/categories";
import { updateDemoState } from "@/lib/demo/store";

export function ReportDialog({ listingId, listingTitle }: { listingId: string; listingTitle: string }) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("");
  const [details, setDetails] = useState("");
  const [error, setError] = useState<string | undefined>();

  function submit(event: FormEvent) {
    event.preventDefault();
    if (!reason) {
      setError("Escolha o motivo da denúncia.");
      return;
    }
    updateDemoState((prev) => ({
      ...prev,
      reports: [
        {
          id: crypto.randomUUID(),
          listingId,
          listingTitle,
          reason,
          details: details.trim().slice(0, 1000),
          status: "aberta",
          createdAt: new Date().toISOString(),
        },
        ...prev.reports,
      ],
    }));
    toast.success("Denúncia registada. A moderação vai analisar o anúncio.");
    setOpen(false);
    setReason("");
    setDetails("");
    setError(undefined);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button type="button" variant="ghost" size="sm" className="text-muted-foreground">
          <Flag aria-hidden="true" /> Denunciar anúncio
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Denunciar anúncio</DialogTitle>
          <DialogDescription>
            Diga-nos o que está errado em “{listingTitle}”. A sua denúncia ajuda a proteger outros
            utilizadores.
          </DialogDescription>
        </DialogHeader>
        <SafetyNotice variant="compact" className="mb-1" />
        <form onSubmit={submit} className="space-y-4" noValidate>
          <Field id="denuncia-motivo" label="Motivo" required error={error}>
            <NativeSelect
              id="denuncia-motivo"
              value={reason}
              onChange={(e) => {
                setReason(e.target.value);
                setError(undefined);
              }}
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? "denuncia-motivo-erro" : undefined}
            >
              <option value="">Escolha um motivo</option>
              {REPORT_REASONS.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </NativeSelect>
          </Field>
          <Field id="denuncia-detalhes" label="Detalhes (opcional)">
            <Textarea
              id="denuncia-detalhes"
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              maxLength={1000}
              rows={4}
              placeholder="Ex.: pediu sinal por transferência antes da visita, preço muito abaixo do mercado…"
            />
          </Field>
          <DialogFooter>
            <Button type="submit">Enviar denúncia</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
