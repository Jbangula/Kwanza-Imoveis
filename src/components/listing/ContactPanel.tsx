import { Link } from "@tanstack/react-router";
import { MessageCircle, MessageSquareText, Phone } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Field } from "@/components/common/Field";
import { SafetyNotice } from "@/components/common/SafetyNotice";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { useSession } from "@/hooks/use-session";
import { phoneDigits } from "@/lib/domain/format";
import type { Listing } from "@/lib/domain/types";
import { updateDemoState } from "@/lib/demo/store";
import { cn } from "@/lib/utils";

export function whatsappUrl(listing: Listing): string {
  const text = `Olá! Vi o anúncio “${listing.title}” no Kwanza Imóveis e gostaria de mais informações.`;
  return `https://wa.me/${phoneDigits(listing.seller.whatsapp)}?text=${encodeURIComponent(text)}`;
}

function MessageDialog({ listing, compact }: { listing: Listing; compact?: boolean }) {
  const { session } = useSession();
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [error, setError] = useState<string | undefined>();

  function submit(event: FormEvent) {
    event.preventDefault();
    const message = text.trim();
    if (message.length < 10) {
      setError("Escreva uma mensagem com pelo menos 10 caracteres.");
      return;
    }
    const entry = { id: crypto.randomUUID(), from: "eu" as const, text: message.slice(0, 1000), at: new Date().toISOString() };
    updateDemoState((prev) => {
      const existing = prev.threads.find((t) => t.listingId === listing.id);
      const threads = existing
        ? prev.threads.map((t) => (t.listingId === listing.id ? { ...t, messages: [...t.messages, entry] } : t))
        : [
            { id: crypto.randomUUID(), listingId: listing.id, listingTitle: listing.title, sellerName: listing.seller.name, messages: [entry] },
            ...prev.threads,
          ];
      return { ...prev, threads };
    });
    toast.success("Mensagem guardada em “Mensagens”.");
    setText("");
    setError(undefined);
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button type="button" variant="outline" className={cn("h-11", compact ? "flex-1 px-2" : "w-full")}>
          <MessageSquareText aria-hidden="true" /> Mensagem
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Enviar mensagem ao anunciante</DialogTitle>
          <DialogDescription>Sobre “{listing.title}”.</DialogDescription>
        </DialogHeader>
        {session ? (
          <form onSubmit={submit} className="space-y-4" noValidate>
            <Field id="mensagem-texto" label="A sua mensagem" required error={error}>
              <Textarea
                id="mensagem-texto"
                rows={5}
                maxLength={1000}
                value={text}
                onChange={(e) => {
                  setText(e.target.value);
                  setError(undefined);
                }}
                placeholder="Olá, este anúncio ainda está disponível? Gostaria de marcar uma visita."
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? "mensagem-texto-erro" : undefined}
              />
            </Field>
            <SafetyNotice variant="compact" />
            <DialogFooter>
              <Button type="submit">Enviar mensagem</Button>
            </DialogFooter>
          </form>
        ) : (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Entre na sua conta para enviar mensagens e acompanhar as respostas.
            </p>
            <Button asChild className="w-full">
              <Link to="/entrar">Entrar ou criar conta</Link>
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

/** Contactos do anúncio: WhatsApp, chamada e mensagem interna. */
export function ContactPanel({ listing, compact }: { listing: Listing; compact?: boolean }) {
  if (compact) {
    return (
      <div className="flex gap-2">
        <Button asChild className="h-11 flex-1 bg-whatsapp px-2 text-whatsapp-foreground hover:bg-whatsapp/90">
          <a href={whatsappUrl(listing)} target="_blank" rel="noopener noreferrer">
            <MessageCircle aria-hidden="true" /> WhatsApp
          </a>
        </Button>
        <Button asChild className="h-11 flex-1 px-2">
          <a href={`tel:+${phoneDigits(listing.seller.phone)}`}>
            <Phone aria-hidden="true" /> Ligar
          </a>
        </Button>
        <MessageDialog listing={listing} compact />
      </div>
    );
  }

  return (
    <div className="grid gap-2">
      <Button asChild className="h-11 bg-whatsapp text-whatsapp-foreground hover:bg-whatsapp/90">
        <a href={whatsappUrl(listing)} target="_blank" rel="noopener noreferrer">
          <MessageCircle aria-hidden="true" /> WhatsApp
        </a>
      </Button>
      <Button asChild className="h-11">
        <a href={`tel:+${phoneDigits(listing.seller.phone)}`}>
          <Phone aria-hidden="true" /> Ligar
        </a>
      </Button>
      <MessageDialog listing={listing} />
      <SafetyNotice variant="compact" className="mt-1" />
    </div>
  );
}
