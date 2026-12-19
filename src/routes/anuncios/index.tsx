import { createFileRoute, Link } from "@tanstack/react-router";
import { RouteError, RouteNotFound } from "@/components/common/RouteStates";
import { SafetyNotice } from "@/components/common/SafetyNotice";
import { ListingGrid, ListingGridSkeleton } from "@/components/listing/ListingGrid";
import { Button } from "@/components/ui/button";
import { useCatalog } from "@/hooks/use-catalog";
import { listingsQuery } from "@/lib/data/listings";
import { filterListings, parseListingSearch, sortListings } from "@/lib/domain/search";

export const Route = createFileRoute("/anuncios/")({
  validateSearch: (search: Record<string, unknown>) => parseListingSearch(search),
  loader: ({ context }) => context.queryClient.ensureQueryData(listingsQuery()),
  head: () => ({ meta: [{ title: "Anúncios — Kwanza Imóveis" }] }),
  component: AnunciosPage,
  pendingComponent: () => (
    <div className="container-page py-8">
      <ListingGridSkeleton />
    </div>
  ),
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
});

function AnunciosPage() {
  const search = Route.useSearch();
  const { published } = useCatalog();
  const results = sortListings(filterListings(published, search), search.ordenar);

  return (
    <div className="container-page py-8">
      <h1 className="text-2xl font-extrabold">Anúncios</h1>
      <p className="mt-1 text-sm text-muted-foreground">{results.length} resultado(s)</p>
      <div className="mt-4">
        <SafetyNotice variant="banner" />
      </div>
      <div className="mt-6">
        {results.length > 0 ? (
          <ListingGrid listings={results} />
        ) : (
          <div className="rounded-xl border border-dashed border-border bg-card p-10 text-center">
            <p className="text-sm text-muted-foreground">Nenhum anúncio encontrado.</p>
            <Button asChild className="mt-4">
              <Link to="/anunciar">Publicar anúncio</Link>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
