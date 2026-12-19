import { MapPin } from "lucide-react";

/**
 * Espaço reservado para o mapa. O mapa é uma melhoria progressiva: só será carregado depois de
 * escolhido um fornecedor de mapas e de os anúncios terem coordenadas — ver docs/INTEGRACOES.md.
 */
export function MapPlaceholder({ location }: { location: string }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-dashed border-border bg-muted/60 p-4">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
        <MapPin className="size-5" aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <p className="text-sm font-semibold">{location}</p>
        <p className="text-xs text-muted-foreground">
          Mapa ainda não disponível. Peça a localização exacta ao anunciante.
        </p>
      </div>
    </div>
  );
}
