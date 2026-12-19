import { getCategory } from "./categories";
import type { Listing } from "./types";

/** Filtros da pesquisa, tal como vivem no URL de /anuncios. */
export interface ListingSearch {
  q?: string;
  categoria?: string;
  operacao?: string;
  provincia?: string;
  municipio?: string;
  bairro?: string;
  precoMin?: number;
  precoMax?: number;
  anunciante?: string;
  quartos?: number;
  banhos?: number;
  areaMin?: number;
  ordenar?: string;
  pagina?: number;
}

export const SORT_OPTIONS = [
  { value: "recentes", label: "Mais recentes" },
  { value: "preco-asc", label: "Preço: mais baixo" },
  { value: "preco-desc", label: "Preço: mais alto" },
  { value: "destaques", label: "Destaques primeiro" },
];

export const PAGE_SIZE = 12;

const TEXT_KEYS = ["q", "categoria", "operacao", "provincia", "municipio", "bairro", "anunciante", "ordenar"] as const;
const NUMBER_KEYS = ["precoMin", "precoMax", "quartos", "banhos", "areaMin", "pagina"] as const;

/** Lê os parâmetros do URL, ignorando valores vazios ou inválidos. */
export function parseListingSearch(raw: Record<string, unknown>): ListingSearch {
  const out: ListingSearch = {};
  for (const key of TEXT_KEYS) {
    const value = raw[key];
    if (typeof value === "string" && value.trim() !== "") out[key] = value.trim().slice(0, 80);
    else if (typeof value === "number") out[key] = String(value);
  }
  for (const key of NUMBER_KEYS) {
    const value = raw[key];
    const n = typeof value === "number" ? value : typeof value === "string" ? Number(value) : NaN;
    if (Number.isFinite(n) && n > 0) out[key] = Math.floor(n);
  }
  return out;
}

function normalise(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function filterListings(listings: Listing[], search: ListingSearch): Listing[] {
  const q = search.q ? normalise(search.q) : "";
  const bairro = search.bairro ? normalise(search.bairro) : "";
  return listings.filter((l) => {
    if (search.categoria) {
      const group = getCategory(l.category)?.group;
      if (l.category !== search.categoria && group !== search.categoria) return false;
    }
    if (search.operacao && l.operation !== search.operacao) return false;
    if (search.provincia && l.province !== search.provincia) return false;
    if (search.municipio && l.municipality !== search.municipio) return false;
    if (bairro && !normalise(l.neighborhood).includes(bairro)) return false;
    if (search.precoMin !== undefined && l.priceAoa < search.precoMin) return false;
    if (search.precoMax !== undefined && l.priceAoa > search.precoMax) return false;
    if (search.anunciante && l.seller.type !== search.anunciante) return false;
    if (search.quartos !== undefined && (l.bedrooms ?? 0) < search.quartos) return false;
    if (search.banhos !== undefined && (l.bathrooms ?? 0) < search.banhos) return false;
    if (search.areaMin !== undefined && (l.areaM2 ?? 0) < search.areaMin) return false;
    if (q) {
      const haystack = normalise(
        [l.title, l.description, l.neighborhood, l.municipality, l.province].join(" "),
      );
      if (!haystack.includes(q)) return false;
    }
    return true;
  });
}

export function sortListings(listings: Listing[], order: string | undefined): Listing[] {
  const byRecent = (a: Listing, b: Listing) => b.createdAt.localeCompare(a.createdAt);
  const sorted = [...listings];
  switch (order) {
    case "preco-asc":
      return sorted.sort((a, b) => a.priceAoa - b.priceAoa);
    case "preco-desc":
      return sorted.sort((a, b) => b.priceAoa - a.priceAoa);
    case "destaques":
      return sorted.sort((a, b) => Number(b.featured) - Number(a.featured) || byRecent(a, b));
    default:
      return sorted.sort(byRecent);
  }
}

/** Texto curto que descreve uma pesquisa, usado nas pesquisas guardadas. */
export function describeSearch(search: ListingSearch): string {
  const parts: string[] = [];
  if (search.q) parts.push(`“${search.q}”`);
  if (search.categoria) {
    const groups: Record<string, string> = { imoveis: "Imóveis", terrenos: "Terrenos", bens: "Outros bens" };
    parts.push(getCategory(search.categoria)?.plural ?? groups[search.categoria] ?? search.categoria);
  }
  if (search.operacao) parts.push(search.operacao);
  const place = [search.bairro, search.municipio, search.provincia].filter(Boolean).join(", ");
  if (place) parts.push(place);
  if (search.quartos) parts.push(`${search.quartos}+ quartos`);
  return parts.length > 0 ? parts.join(" · ") : "Todos os anúncios";
}
