export type Operation = "venda" | "arrendamento" | "temporada";
export type SellerType = "particular" | "agente" | "imobiliaria";
export type ListingStatus = "rascunho" | "pendente" | "aprovado" | "rejeitado" | "oculto";
export type VerificationStatus = "nao_verificado" | "pendente" | "verificado";
export type UserRole = "utilizador" | "agente" | "moderador" | "admin" | "master";
export type CategoryGroup = "imoveis" | "terrenos" | "bens";

export interface ListingPhoto {
  src: string;
  /** Versão reduzida para cartões e redes lentas. */
  srcSmall: string;
  alt: string;
}

export interface Seller {
  id: string;
  name: string;
  type: SellerType;
  verification: VerificationStatus;
  phone: string;
  whatsapp: string;
}

export interface Listing {
  id: string;
  title: string;
  description: string;
  category: string;
  operation: Operation;
  priceAoa: number;
  priceUsd: number | null;
  province: string;
  municipality: string;
  neighborhood: string;
  areaM2: number | null;
  bedrooms: number | null;
  bathrooms: number | null;
  parking: number | null;
  water: boolean | null;
  electricity: boolean | null;
  documentation: string | null;
  photos: ListingPhoto[];
  videoUrl: string | null;
  seller: Seller;
  featured: boolean;
  status: ListingStatus;
  createdAt: string;
}

export interface SavedSearch {
  id: string;
  label: string;
  alerts: boolean;
  search: Record<string, string | number>;
  createdAt: string;
}

export interface InquiryMessage {
  id: string;
  from: "eu" | "anunciante";
  text: string;
  at: string;
}

export interface InquiryThread {
  id: string;
  listingId: string;
  listingTitle: string;
  sellerName: string;
  messages: InquiryMessage[];
}

export interface ListingReport {
  id: string;
  listingId: string;
  listingTitle: string;
  reason: string;
  details: string;
  status: "aberta" | "resolvida";
  createdAt: string;
}

export interface AgencyProfile {
  name: string;
  nif: string;
  address: string;
  phone: string;
}

export interface Plan {
  id: string;
  name: string;
  audience: string;
  priceAoa: number;
  period: string;
  features: string[];
  recommended: boolean;
}
