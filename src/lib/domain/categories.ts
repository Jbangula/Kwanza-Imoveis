import type { CategoryGroup, Operation, SellerType } from "./types";

export interface Category {
  slug: string;
  label: string;
  plural: string;
  group: CategoryGroup;
  /** Categorias com quartos, casas de banho e infra-estruturas. */
  hasRooms: boolean;
  hasArea: boolean;
}

export const CATEGORY_GROUPS: { id: CategoryGroup; label: string }[] = [
  { id: "imoveis", label: "Imóveis" },
  { id: "terrenos", label: "Terrenos" },
  { id: "bens", label: "Outros bens" },
];

export const CATEGORIES: Category[] = [
  { slug: "casa", label: "Casa", plural: "Casas", group: "imoveis", hasRooms: true, hasArea: true },
  { slug: "apartamento", label: "Apartamento", plural: "Apartamentos", group: "imoveis", hasRooms: true, hasArea: true },
  { slug: "vivenda", label: "Vivenda", plural: "Vivendas", group: "imoveis", hasRooms: true, hasArea: true },
  { slug: "escritorio", label: "Escritório", plural: "Escritórios", group: "imoveis", hasRooms: false, hasArea: true },
  { slug: "loja", label: "Loja", plural: "Lojas", group: "imoveis", hasRooms: false, hasArea: true },
  { slug: "armazem", label: "Armazém", plural: "Armazéns", group: "imoveis", hasRooms: false, hasArea: true },
  { slug: "terreno-urbano", label: "Terreno urbano", plural: "Terrenos urbanos", group: "terrenos", hasRooms: false, hasArea: true },
  { slug: "terreno-rural", label: "Terreno rural", plural: "Terrenos rurais", group: "terrenos", hasRooms: false, hasArea: true },
  { slug: "terreno-agricola", label: "Terreno agrícola", plural: "Terrenos agrícolas", group: "terrenos", hasRooms: false, hasArea: true },
  { slug: "terreno-industrial", label: "Terreno industrial", plural: "Terrenos industriais", group: "terrenos", hasRooms: false, hasArea: true },
  { slug: "veiculo", label: "Veículo", plural: "Veículos", group: "bens", hasRooms: false, hasArea: false },
  { slug: "eletronico", label: "Eletrónico", plural: "Eletrónicos", group: "bens", hasRooms: false, hasArea: false },
  { slug: "mobiliario", label: "Mobiliário", plural: "Mobiliário", group: "bens", hasRooms: false, hasArea: false },
  { slug: "diversos", label: "Diversos", plural: "Diversos", group: "bens", hasRooms: false, hasArea: false },
];

export function getCategory(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export const OPERATIONS: { value: Operation; label: string; verb: string }[] = [
  { value: "venda", label: "Venda", verb: "Comprar" },
  { value: "arrendamento", label: "Arrendamento", verb: "Arrendar" },
  { value: "temporada", label: "Temporada", verb: "Estadias curtas" },
];

export function operationLabel(op: Operation): string {
  return OPERATIONS.find((o) => o.value === op)?.label ?? op;
}

/** Sufixo do preço consoante a operação. */
export function pricePeriod(op: Operation): string {
  if (op === "arrendamento") return "/mês";
  if (op === "temporada") return "/noite";
  return "";
}

export const SELLER_TYPES: { value: SellerType; label: string }[] = [
  { value: "particular", label: "Particular" },
  { value: "agente", label: "Agente" },
  { value: "imobiliaria", label: "Imobiliária" },
];

export function sellerTypeLabel(type: SellerType): string {
  return SELLER_TYPES.find((s) => s.value === type)?.label ?? type;
}

export const DOCUMENTATION_OPTIONS = [
  "Direito de superfície",
  "Título de propriedade",
  "Escritura pública",
  "Croquis de localização",
  "Declaração da administração",
  "Livrete e título (veículo)",
  "Fatura / recibo",
  "Sem documentação",
];

export const REPORT_REASONS = [
  "Suspeita de burla ou fraude",
  "Anúncio duplicado",
  "Informação errada ou enganosa",
  "Imóvel ou bem já não disponível",
  "Conteúdo ofensivo ou ilegal",
  "Outro motivo",
];
