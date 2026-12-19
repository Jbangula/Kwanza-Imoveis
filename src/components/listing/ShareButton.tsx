import { Share2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";

export function ShareButton({ title }: { title: string }) {
  async function share() {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title, text: `${title} — Kwanza Imóveis`, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      toast.success("Ligação copiada. Já pode colar e partilhar.");
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      toast.error("Não foi possível partilhar. Copie o endereço da página.");
    }
  }

  return (
    <Button type="button" variant="outline" size="sm" onClick={share}>
      <Share2 aria-hidden="true" /> Partilhar
    </Button>
  );
}
