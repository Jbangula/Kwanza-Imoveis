import { Skeleton } from "@/components/ui/skeleton";
import type { Listing } from "@/lib/domain/types";

import { ListingCard } from "./ListingCard";

const grid = "grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";

export function ListingGrid({ listings, columns }: { listings: Listing[]; columns?: 3 }) {
  return (
    <ul className={columns === 3 ? "grid gap-4 sm:grid-cols-2 xl:grid-cols-3" : grid}>
      {listings.map((listing, i) => (
        <li key={listing.id} className="flex [&>article]:w-full">
          <ListingCard listing={listing} priority={i < 2} />
        </li>
      ))}
    </ul>
  );
}

export function ListingGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className={grid} aria-busy="true" aria-label="A carregar anúncios">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="overflow-hidden rounded-xl border border-border bg-card">
          <Skeleton className="aspect-[4/3] w-full rounded-none" />
          <div className="space-y-2 p-3">
            <Skeleton className="h-5 w-1/2" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-3 w-2/3" />
          </div>
        </div>
      ))}
    </div>
  );
}
