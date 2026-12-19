import { ChevronLeft, ChevronRight, ImageOff } from "lucide-react";
import { useState } from "react";

import type { ListingPhoto } from "@/lib/domain/types";
import { cn } from "@/lib/utils";

export function Gallery({ photos, title }: { photos: ListingPhoto[]; title: string }) {
  const [index, setIndex] = useState(0);
  const current = photos[Math.min(index, photos.length - 1)];

  if (!current) {
    return (
      <div className="flex aspect-[4/3] items-center justify-center rounded-xl bg-muted text-muted-foreground">
        <ImageOff className="size-10" aria-hidden="true" />
        <span className="sr-only">Este anúncio não tem fotografias</span>
      </div>
    );
  }

  const go = (delta: number) => setIndex((i) => (i + delta + photos.length) % photos.length);
  const arrow =
    "absolute top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-card/95 text-foreground shadow-sm hover:bg-card";

  return (
    <section aria-label={`Fotografias de ${title}`}>
      <div className="relative overflow-hidden rounded-xl bg-muted">
        <img
          src={current.src}
          srcSet={`${current.srcSmall} 480w, ${current.src} 960w`}
          sizes="(min-width: 1024px) 720px, 100vw"
          alt={current.alt}
          width={960}
          height={720}
          fetchPriority="high"
          decoding="async"
          className="aspect-[4/3] w-full object-cover"
        />
        {photos.length > 1 ? (
          <>
            <button type="button" onClick={() => go(-1)} className={cn(arrow, "left-2")} aria-label="Fotografia anterior">
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
            <button type="button" onClick={() => go(1)} className={cn(arrow, "right-2")} aria-label="Fotografia seguinte">
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
          </>
        ) : null}
        <p className="absolute right-2 bottom-2 rounded-full bg-primary-deep/85 px-2.5 py-1 text-xs font-semibold text-primary-foreground" aria-live="polite">
          {Math.min(index, photos.length - 1) + 1} / {photos.length}
        </p>
      </div>
      {photos.length > 1 ? (
        <ul className="scrollbar-none mt-2 flex gap-2 overflow-x-auto">
          {photos.map((photo, i) => (
            <li key={`${photo.srcSmall}-${i}`} className="shrink-0">
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Ver fotografia ${i + 1}`}
                aria-current={i === index}
                className={cn(
                  "block overflow-hidden rounded-md border-2",
                  i === index ? "border-primary" : "border-transparent opacity-80",
                )}
              >
                <img src={photo.srcSmall} alt="" width={96} height={72} loading="lazy" decoding="async" className="h-16 w-22 object-cover" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}
