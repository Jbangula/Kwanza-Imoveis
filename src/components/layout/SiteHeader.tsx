import { Link } from "@tanstack/react-router";
import { Plus, ShieldCheck, User } from "lucide-react";

import { Logo } from "@/components/common/Logo";
import { Button } from "@/components/ui/button";
import { useSession } from "@/hooks/use-session";
import { isDemoMode } from "@/lib/backend";
import { canModerate } from "@/lib/domain/rules";

export function SiteHeader() {
  const { session } = useSession();
  const navLink = "rounded-md px-3 py-2 text-sm font-medium text-foreground/80 hover:bg-accent hover:text-accent-foreground";

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm">
      {isDemoMode ? (
        <p className="bg-highlight px-4 py-1 text-center text-xs font-medium text-highlight-foreground">
          Modo de demonstração — os anúncios, contactos e preços apresentados são exemplos fictícios.
        </p>
      ) : null}
      <div className="container-page flex h-14 items-center justify-between gap-3">
        <Link to="/" aria-label="Kwanza Imóveis — página inicial">
          <Logo />
        </Link>
        <nav aria-label="Principal" className="hidden items-center md:flex">
          <Link to="/anuncios" search={{ operacao: "venda" }} className={navLink}>
            Comprar
          </Link>
          <Link to="/anuncios" search={{ operacao: "arrendamento" }} className={navLink}>
            Arrendar
          </Link>
          <Link to="/anuncios" search={{ operacao: "temporada" }} className={navLink}>
            Temporada
          </Link>
          <Link to="/anuncios" search={{ categoria: "terrenos" }} className={navLink}>
            Terrenos
          </Link>
          <Link to="/planos" className={navLink}>
            Planos
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          {canModerate(session?.role) ? (
            <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
              <Link to="/admin">
                <ShieldCheck aria-hidden="true" /> Administração
              </Link>
            </Button>
          ) : null}
          <Button asChild variant="outline" size="sm">
            {session ? (
              <Link to="/conta">
                <User aria-hidden="true" /> Conta
              </Link>
            ) : (
              <Link to="/entrar">
                <User aria-hidden="true" /> Entrar
              </Link>
            )}
          </Button>
          <Button asChild size="sm" className="hidden md:inline-flex">
            <Link to="/anunciar">
              <Plus aria-hidden="true" /> Anunciar
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
