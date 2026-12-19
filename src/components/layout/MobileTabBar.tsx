import { Link } from "@tanstack/react-router";
import { Heart, Home, PlusCircle, Search, User } from "lucide-react";

const item =
  "flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-muted-foreground data-[status=active]:text-primary";

/** Navegação inferior para telemóveis, ao alcance do polegar. */
export function MobileTabBar() {
  return (
    <nav
      aria-label="Navegação rápida"
      className="fixed inset-x-0 bottom-0 z-40 flex border-t border-border bg-card pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <Link to="/" className={item} activeOptions={{ exact: true }}>
        <Home className="size-5" aria-hidden="true" /> Início
      </Link>
      <Link to="/anuncios" className={item}>
        <Search className="size-5" aria-hidden="true" /> Pesquisar
      </Link>
      <Link to="/anunciar" className={`${item} text-primary`}>
        <PlusCircle className="size-6" aria-hidden="true" /> Anunciar
      </Link>
      <Link to="/conta/favoritos" className={item}>
        <Heart className="size-5" aria-hidden="true" /> Favoritos
      </Link>
      <Link to="/conta" className={item} activeOptions={{ exact: true }}>
        <User className="size-5" aria-hidden="true" /> Conta
      </Link>
    </nav>
  );
}
