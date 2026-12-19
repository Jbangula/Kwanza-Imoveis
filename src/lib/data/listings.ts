import { queryOptions } from "@tanstack/react-query";

import type { Listing, Plan } from "@/lib/domain/types";

/**
 * Camada de leitura. Sem dados de demonstração: devolve listas vazias até o Supabase
 * estar ligado e as queries realistas estarem implementadas.
 */
export const listingsQuery = () =>
  queryOptions({
    queryKey: ["listings", "all"],
    queryFn: async (): Promise<Listing[]> => [],
    staleTime: Infinity,
  });

export const listingQuery = (id: string) =>
  queryOptions({
    queryKey: ["listings", "detail", id],
    queryFn: async (): Promise<Listing | null> => null,
    staleTime: Infinity,
  });

export const plansQuery = () =>
  queryOptions({
    queryKey: ["plans"],
    queryFn: async (): Promise<Plan[]> => [],
    staleTime: Infinity,
  });
