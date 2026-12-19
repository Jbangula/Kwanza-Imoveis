import { Link } from "@tanstack/react-router";

import { Logo } from "@/components/common/Logo";
import { isDemoMode } from "@/lib/backend";

export function SiteFooter() {
  const link = "text-sm text-muted-foreground hover:text-foreground hover:underline";
  return (
    <footer className="mt-16 border-t border-border bg-card pb-20 md:pb-0">
      <div className="container-page grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-3 max-w-xs text-sm text-muted-foreground">
            O marketplace angolano para comprar, vender e arrendar imóveis, terrenos e outros bens.
          </p>
        </div>
        <nav aria-label="Pesquisar" className="flex flex-col gap-2">
          <h2 className="text-sm font-bold">Pesquisar</h2>
          <Link to="/anuncios" search={{ operacao: "venda" }} className={link}>Comprar</Link>
          <Link to="/anuncios" search={{ operacao: "arrendamento" }} className={link}>Arrendar</Link>
          <Link to="/anuncios" search={{ operacao: "temporada" }} className={link}>Estadias curtas</Link>
          <Link to="/anuncios" search={{ categoria: "terrenos" }} className={link}>Terrenos</Link>
          <Link to="/anuncios" search={{ categoria: "bens" }} className={link}>Veículos e outros bens</Link>
        </nav>
        <nav aria-label="Anunciar" className="flex flex-col gap-2">
          <h2 className="text-sm font-bold">Anunciar</h2>
          <Link to="/anunciar" className={link}>Publicar anúncio</Link>
          <Link to="/planos" className={link}>Planos e destaques</Link>
          <Link to="/conta/agencia" className={link}>Agentes e imobiliárias</Link>
        </nav>
        <nav aria-label="Conta" className="flex flex-col gap-2">
          <h2 className="text-sm font-bold">Conta</h2>
          <Link to="/entrar" className={link}>Entrar ou criar conta</Link>
          <Link to="/conta/favoritos" className={link}>Favoritos</Link>
          <Link to="/conta/pesquisas" className={link}>Pesquisas guardadas</Link>
          <Link to="/conta/mensagens" className={link}>Mensagens</Link>
        </nav>
      </div>
      <div className="border-t border-border">
        <div className="container-page flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">
            © 2026 Kwanza Imóveis.{" "}
            {isDemoMode
              ? "Versão de demonstração: nenhum anúncio apresentado é real e não são processados pagamentos."
              : ""}
          </p>
          <p className="text-xs text-muted-foreground">
            Nunca pague sinais à distância. Denuncie anúncios suspeitos.
          </p>
        </div>
      </div>
    </footer>
  );
}
