import { useSuspenseQuery } from "@tanstack/react-query";
import { useMemo } from "react";

import { listingsQuery } from "@/lib/data/listings";
import { DEMO_USER_ID, useDemoState } from "@/lib/demo/store";
import type { Listing } from "@/lib/domain/types";

/**
 * Todos os anúncios conhecidos: os de base mais os criados neste dispositivo, já com as decisões
 * de moderação da demonstração aplicadas.
 */
export function useCatalog(): { all: Listing[]; published: Listing[]; mine: Listing[] } {
  const { data: base } = useSuspenseQuery(listingsQuery());
  const { myListings, overrides } = useDemoState();

  return useMemo(() => {
    const all = [...myListings, ...base].map((listing) => {
      const override = overrides[listing.id];
      if (!override) return listing;
      return {
        ...listing,
        status: override.status ?? listing.status,
        featured: override.featured ?? listing.featured,
      };
    });
    return {
      all,
      published: all.filter((l) => l.status === "aprovado"),
      mine: all.filter((l) => l.seller.id === DEMO_USER_ID),
    };
  }, [base, myListings, overrides]);
}
