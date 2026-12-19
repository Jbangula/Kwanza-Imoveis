import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, Search, ShieldCheck } from "lucide-react";
import { useState, type FormEvent } from "react";

import { NativeSelect } from "@/components/common/NativeSelect";
import { RouteError, RouteNotFound } from "@/components/common/RouteStates";
import { SafetyNotice } from "@/components/common/SafetyNotice";
import { CategoryIcon } from "@/components/listing/CategoryIcon";
import { ListingGrid, ListingGridSkeleton } from "@/components/listing/ListingGrid";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCatalog } from "@/hooks/use-catalog";
import { listingsQuery } from "@/lib/data/listings";
import { PROVINCE_NAMES } from "@/lib/domain/angola";
import { CATEGORIES, CATEGORY_GROUPS, OPERATIONS } from "@/lib/domain/categories";
import { parseListingSearch, sortListings } from "@/lib/domain/search";

const TITLE = "Kwanza Imóveis — casas, terrenos e bens em Angola";
const DESCRIPTION =
  "Pesquise casas, apartamentos, terrenos e bens em todas as províncias de Angola. Preços em kwanzas, contacto por WhatsApp.";

export const Route = createFileRoute("/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(listingsQuery()),
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
  pendingComponent: () => (
    <div className="container-page py-8">
      <ListingGridSkeleton />
    </div>
  ),
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
});

function HeroSearch() {
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const [operacao, setOperacao] = useState("");
  const [provincia, setProvincia] = useState("");

  function submit(event: FormEvent) {
    event.preventDefault();
    void navigate({ to: "/anuncios", search: parseListingSearch({ q, operacao, provincia }) });
  }

  return (
    <form onSubmit={submit} role="search" aria-label="Pesquisar anúncios" className="rounded-2xl bg-card p-3 text-foreground shadow-sm sm:p-4">
      <div className="grid gap-2 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)_auto]">
        <div className="relative">
          <label htmlFor="hero-q" className="sr-only">O que procura?</label>
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <Input id="hero-q" value={q} onChange={(e) => setQ(e.target.value)} placeholder="O que procura? Ex.: T3 no Kilamba" maxLength={80} className="h-12 bg-card pl-9 text-base" />
        </div>
        <div>
          <label htmlFor="hero-operacao" className="sr-only">Operação</label>
          <NativeSelect id="hero-operacao" value={operacao} onChange={(e) => setOperacao(e.target.value)} className="h-12">
            <option value="">Comprar ou arrendar</option>
            {OPERATIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.verb}</option>
            ))}
          </NativeSelect>
        </div>
        <div>
          <label htmlFor="hero-provincia" className="sr-only">Província</label>
          <NativeSelect id="hero-provincia" value={provincia} onChange={(e) => setProvincia(e.target.value)} className="h-12">
            <option value="">Todo o país</option>
            {PROVINCE_NAMES.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </NativeSelect>
        </div>
        <Button type="submit" className="h-12 px-6 text-base">
          <Search aria-hidden="true" /> Pesquisar
        </Button>
      </div>
    </form>
  );
}

function Index() {
  const { published } = useCatalog();
  const featured = sortListings(published.filter((l) => l.featured), "recentes").slice(0, 8);
  const recent = sortListings(published, "recentes").slice(0, 8);

  return (
    <>
      <section className="bg-hero text-primary-foreground">
        <div className="container-page py-10 sm:py-14">
          <p className="text-sm font-semibold text-highlight">Marketplace imobiliário em Angola</p>
          <h1 className="mt-2 max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">
            Encontre a casa, o terreno ou o bem de que precisa
          </h1>
          <p className="mt-3 max-w-xl text-sm text-primary-foreground/90 sm:text-base">
            Anúncios em kwanzas, contacto directo e alertas de segurança em todas as páginas.
          </p>
          <div className="mt-6 max-w-4xl">
            <HeroSearch />
          </div>
          <div className="mt-5 flex flex-wrap gap-3 text-xs sm:text-sm">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-foreground/10 px-3 py-1">
              <ShieldCheck className="size-3.5" aria-hidden="true" /> Nunca pague sinais à distância
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-foreground/10 px-3 py-1">
              <BadgeCheck className="size-3.5" aria-hidden="true" /> Denuncie anúncios suspeitos
            </span>
          </div>
        </div>
      </section>

      <section className="container-page py-8">
        <SafetyNotice variant="banner" />
      </section>

      <section className="container-page pb-8">
        <h2 className="text-lg font-bold">Categorias</h2>
        <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
          {CATEGORIES.map((c) => (
            <li key={c.slug}>
              <Link
                to="/anuncios"
                search={{ categoria: c.slug }}
                className="flex flex-col items-center gap-2 rounded-xl border border-border bg-card p-3 text-center text-sm font-medium hover:border-primary/40 hover:bg-accent"
              >
                <CategoryIcon slug={c.slug} className="size-6 text-primary" />
                {c.plural}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {featured.length > 0 ? (
        <section className="container-page pb-10">
          <div className="mb-4 flex items-end justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold">Destaques</h2>
              <p className="text-sm text-muted-foreground">Anúncios em evidência</p>
            </div>
            <Button asChild variant="ghost" size="sm">
              <Link to="/anuncios" search={{ ordenar: "destaques" }}>
                Ver todos <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
          <ListingGrid listings={featured} columns={3} />
        </section>
      ) : null}

      <section className="container-page pb-12">
        <div className="mb-4 flex items-end justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold">Anúncios recentes</h2>
            <p className="text-sm text-muted-foreground">
              {published.length === 0
                ? "Ainda não há anúncios publicados. Seja o primeiro a anunciar."
                : "Os mais recentes na plataforma"}
            </p>
          </div>
          <Button asChild variant="ghost" size="sm">
            <Link to="/anuncios">
              Ver todos <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
        {recent.length > 0 ? (
          <ListingGrid listings={recent} />
        ) : (
          <div className="rounded-xl border border-dashed border-border bg-card p-10 text-center">
            <p className="text-sm text-muted-foreground">Nenhum anúncio disponível de momento.</p>
            <Button asChild className="mt-4">
              <Link to="/anunciar">Publicar anúncio</Link>
            </Button>
          </div>
        )}
      </section>

      <section className="border-t border-border bg-card">
        <div className="container-page grid gap-6 py-10 sm:grid-cols-3">
          {CATEGORY_GROUPS.map((g) => (
            <Link
              key={g.id}
              to="/anuncios"
              search={{ categoria: g.id }}
              className="rounded-xl border border-border p-5 hover:border-primary/40"
            >
              <h3 className="font-bold">{g.label}</h3>
              <p className="mt-1 text-sm text-muted-foreground">Explorar {g.label.toLowerCase()}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
