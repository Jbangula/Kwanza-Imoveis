import { useSyncExternalStore } from "react";

import type {
  AgencyProfile,
  InquiryThread,
  Listing,
  ListingReport,
  ListingStatus,
  SavedSearch,
  UserRole,
} from "@/lib/domain/types";

/**
 * Estado do modo de demonstração, guardado apenas neste dispositivo.
 * Nada aqui é enviado para um servidor; desaparece quando os dados reais forem ligados.
 */
export interface DemoSession {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
}

export interface ListingOverride {
  status: ListingStatus | null;
  featured: boolean | null;
}

export interface DemoState {
  session: DemoSession | null;
  favorites: string[];
  savedSearches: SavedSearch[];
  threads: InquiryThread[];
  myListings: Listing[];
  reports: ListingReport[];
  overrides: Record<string, ListingOverride>;
  agency: AgencyProfile | null;
}

const STORAGE_KEY = "kwanza-imoveis-demo-v1";

const EMPTY: DemoState = {
  session: null,
  favorites: [],
  savedSearches: [],
  threads: [],
  myListings: [],
  reports: [],
  overrides: {},
  agency: null,
};

let state: DemoState = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function load(): void {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) state = { ...EMPTY, ...(JSON.parse(raw) as Partial<DemoState>) };
  } catch {
    state = EMPTY;
  }
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot(): DemoState {
  load();
  return state;
}

function getServerSnapshot(): DemoState {
  return EMPTY;
}

/** Devolve false quando o dispositivo não tem espaço para guardar (por exemplo, muitas fotografias). */
export function updateDemoState(updater: (prev: DemoState) => DemoState): boolean {
  load();
  const next = updater(state);
  try {
    if (typeof window !== "undefined") window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    return false;
  }
  state = next;
  listeners.forEach((l) => l());
  return true;
}

export function useDemoState(): DemoState {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function resetDemoState(): void {
  updateDemoState(() => EMPTY);
}

export const DEMO_USER_ID = "demo-user";

export function demoSessionFor(role: UserRole): DemoSession {
  const names: Record<UserRole, string> = {
    utilizador: "Utilizador de demonstração",
    agente: "Agente de demonstração",
    moderador: "Moderador de demonstração",
    admin: "Administrador de demonstração",
    master: "Master de demonstração",
  };
  return { id: DEMO_USER_ID, name: names[role], email: "demo@exemplo.ao", phone: "", role };
}
