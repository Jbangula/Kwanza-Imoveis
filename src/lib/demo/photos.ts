import type { ListingPhoto } from "@/lib/domain/types";

export type DemoPhotoKey = string;

/** Sem imagens de demonstração — devolve placeholder vazio. */
export function demoPhoto(_key: DemoPhotoKey, alt: string): ListingPhoto {
  return { src: "", srcSmall: "", alt };
}
