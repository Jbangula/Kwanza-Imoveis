import { z } from "zod";

import { getCategory } from "./categories";
import { isProvince } from "./angola";
import type { Listing, ListingStatus, UserRole } from "./types";

export const MAX_PHOTOS = 15;

/** Quem pode aprovar, rejeitar, ocultar e destacar anúncios. */
export function canModerate(role: UserRole | undefined): boolean {
  return role === "moderador" || role === "admin" || role === "master";
}

export function canUseAgencyPanel(role: UserRole | undefined): boolean {
  return role === "agente" || role === "admin" || role === "master";
}

/**
 * Estado com que um anúncio fica quando o autor o guarda.
 * O autor nunca publica directamente: submeter coloca o anúncio em moderação.
 */
export function statusAfterAuthorSave(action: "rascunho" | "submeter"): ListingStatus {
  return action === "submeter" ? "pendente" : "rascunho";
}

/** O autor nunca define destaque nem estado público; isso cabe à moderação. */
export function sanitiseAuthorListing(listing: Listing, action: "rascunho" | "submeter"): Listing {
  return { ...listing, featured: false, status: statusAfterAuthorSave(action) };
}

const angolaPhone = /^(\+?244)?9\d{8}$/;

export function isAngolaMobile(value: string): boolean {
  return angolaPhone.test(value.replace(/[\s-]/g, ""));
}

const optionalCount = (max: number, label: string) =>
  z
    .number({ message: `${label}: indique um número.` })
    .int(`${label}: use um número inteiro.`)
    .min(0, `${label}: não pode ser negativo.`)
    .max(max, `${label}: valor demasiado alto.`)
    .nullable();

export const listingDraftSchema = z.object({
  title: z.string().trim().min(3, "Dê um título ao rascunho (mínimo 3 caracteres).").max(100, "O título tem no máximo 100 caracteres."),
  photos: z.array(z.unknown()).max(MAX_PHOTOS, `Pode adicionar até ${MAX_PHOTOS} fotografias.`),
});

export const listingSubmitSchema = z.object({
  title: z.string().trim().min(10, "O título deve ter pelo menos 10 caracteres.").max(100, "O título tem no máximo 100 caracteres."),
  description: z.string().trim().min(30, "Descreva o anúncio com pelo menos 30 caracteres.").max(4000, "A descrição tem no máximo 4000 caracteres."),
  category: z.string().refine((v) => getCategory(v) !== undefined, "Escolha uma categoria."),
  operation: z.enum(["venda", "arrendamento", "temporada"], { message: "Escolha a operação." }),
  priceAoa: z
    .number({ message: "Indique o preço em kwanzas." })
    .int("O preço em kwanzas não leva casas decimais.")
    .positive("O preço deve ser superior a zero.")
    .max(1_000_000_000_000, "Preço demasiado alto."),
  priceUsd: z.number({ message: "Preço em USD inválido." }).positive("O preço em USD deve ser superior a zero.").nullable(),
  province: z.string().refine(isProvince, "Escolha a província."),
  municipality: z.string().trim().min(2, "Indique o município.").max(80),
  neighborhood: z.string().trim().max(80, "O bairro tem no máximo 80 caracteres."),
  areaM2: z.number({ message: "Área inválida." }).positive("A área deve ser superior a zero.").nullable(),
  bedrooms: optionalCount(50, "Quartos"),
  bathrooms: optionalCount(50, "Casas de banho"),
  parking: optionalCount(200, "Estacionamento"),
  photos: z
    .array(z.unknown())
    .min(1, "Adicione pelo menos uma fotografia.")
    .max(MAX_PHOTOS, `Pode adicionar até ${MAX_PHOTOS} fotografias.`),
  videoUrl: z
    .string()
    .trim()
    .url("Indique uma ligação de vídeo válida.")
    .refine((v) => v.startsWith("https://"), "A ligação do vídeo deve começar por https://.")
    .nullable(),
  phone: z.string().refine(isAngolaMobile, "Indique um número angolano válido, por exemplo 923 456 789."),
});

export type ListingFieldErrors = Record<string, string>;

/** Valida um anúncio e devolve uma mensagem por campo. */
export function validateListing(input: unknown, action: "rascunho" | "submeter"): ListingFieldErrors {
  const schema = action === "submeter" ? listingSubmitSchema : listingDraftSchema;
  const result = schema.safeParse(input);
  if (result.success) return {};
  const errors: ListingFieldErrors = {};
  for (const issue of result.error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (errors[key] === undefined) errors[key] = issue.message;
  }
  return errors;
}

export const STATUS_LABELS: Record<ListingStatus, string> = {
  rascunho: "Rascunho",
  pendente: "Em moderação",
  aprovado: "Publicado",
  rejeitado: "Rejeitado",
  oculto: "Oculto",
};
