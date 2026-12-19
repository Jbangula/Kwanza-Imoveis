import { queryOptions } from "@tanstack/react-query";

import { DEMO_LISTINGS, DEMO_PLANS } from "@/lib/demo/listings";
import type { Listing, Plan } from "@/lib/domain/types";

/**
 * Camada de leitura de dados. As páginas só conhecem estas queries; hoje devolvem os dados de
 * demonstração e, depois de o Supabase estar ligado, passam a ler as tabelas reais sem que as
 * páginas mudem.
 */
export const listingsQuery = () =>
  queryOptions({
    queryKey: ["listings", "all"],
    queryFn: async (): Promise<Listing[]> => DEMO_LISTINGS,
    staleTime: Infinity,
  });

export const listingQuery = (id: string) =>
  queryOptions({
    queryKey: ["listings", "detail", id],
    queryFn: async (): Promise<Listing | null> => DEMO_LISTINGS.find((l) => l.id === id) ?? null,
    staleTime: Infinity,
  });

export const plansQuery = () =>
  queryOptions({
    queryKey: ["plans"],
    queryFn: async (): Promise<Plan[]> => DEMO_PLANS,
    staleTime: Infinity,
  });
