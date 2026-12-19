import { useNavigate } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { toast } from "sonner";

import { updateDemoState, useDemoState } from "@/lib/demo/store";
import { cn } from "@/lib/utils";

export function FavoriteButton({ listingId, title, className }: { listingId: string; title: string; className?: string }) {
  const { favorites, session } = useDemoState();
  const navigate = useNavigate();
  const active = favorites.includes(listingId);

  function toggle() {
    if (!session) {
      toast("Entre na sua conta para guardar favoritos.", {
        action: { label: "Entrar", onClick: () => void navigate({ to: "/entrar" }) },
      });
      return;
    }
    updateDemoState((prev) => ({
      ...prev,
      favorites: active ? prev.favorites.filter((id) => id !== listingId) : [...prev.favorites, listingId],
    }));
    toast(active ? "Removido dos favoritos" : "Guardado nos favoritos");
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={active}
      aria-label={active ? `Remover “${title}” dos favoritos` : `Guardar “${title}” nos favoritos`}
      className={cn(
        "flex size-10 items-center justify-center rounded-full bg-card/95 text-foreground shadow-sm transition-colors hover:bg-card",
        className,
      )}
    >
      <Heart className={cn("size-5", active && "fill-destructive text-destructive")} aria-hidden="true" />
    </button>
  );
}
