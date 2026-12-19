import { Link } from "@tanstack/react-router";
import { Bath, BedDouble, ImageOff, MapPin, Maximize2, Star } from "lucide-react";

import { getCategory, operationLabel, pricePeriod } from "@/lib/domain/categories";
import { formatArea, formatKz, formatLocation, formatUsd } from "@/lib/domain/format";
import type { Listing } from "@/lib/domain/types";

import { FavoriteButton } from "./FavoriteButton";
import { SellerBadge } from "./SellerBadge";

export function ListingCard({ listing, priority }: { listing: Listing; priority?: boolean }) {
  const photo = listing.photos[0];
  const category = getCategory(listing.category);

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-card">
      <div className="relative aspect-[4/3] bg-muted">
        {photo ? (
          <img
            src={photo.srcSmall}
            srcSet={`${photo.srcSmall} 480w, ${photo.src} 960w`}
            sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 92vw"
            alt={photo.alt}
            width={480}
            height={360}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            className="size-full object-cover"
          />
        ) : (
          <div className="flex size-full items-center justify-center text-muted-foreground">
            <ImageOff className="size-8" aria-hidden="true" />
            <span className="sr-only">Sem fotografia</span>
          </div>
        )}
        <div className="absolute top-2 left-2 flex flex-wrap gap-1.5">
          {listing.featured ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-highlight px-2 py-0.5 text-xs font-bold text-highlight-foreground">
              <Star className="size-3 fill-current" aria-hidden="true" /> Destaque
            </span>
          ) : null}
          <span className="rounded-full bg-primary-deep/85 px-2 py-0.5 text-xs font-semibold text-primary-foreground">
            {operationLabel(listing.operation)}
          </span>
        </div>
        <FavoriteButton listingId={listing.id} title={listing.title} className="absolute top-2 right-2 z-10" />
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-3">
        <p className="text-lg leading-tight font-extrabold text-primary-deep">
          {formatKz(listing.priceAoa)}
          <span className="text-sm font-semibold text-muted-foreground">{pricePeriod(listing.operation)}</span>
        </p>
        {listing.priceUsd ? <p className="-mt-1 text-xs text-muted-foreground">≈ {formatUsd(listing.priceUsd)}</p> : null}
        <h3 className="line-clamp-2 text-sm font-semibold text-foreground">
          <Link
            to="/anuncios/$id"
            params={{ id: listing.id }}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-hidden"
          >
            {listing.title}
          </Link>
        </h3>
        <p className="flex items-center gap-1 text-xs text-muted-foreground">
          <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate">{formatLocation(listing)}</span>
        </p>
        <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 pt-2 text-xs text-foreground/80">
          <span className="font-medium">{category?.label ?? "Anúncio"}</span>
          {listing.bedrooms ? (
            <span className="inline-flex items-center gap-1">
              <BedDouble className="size-3.5" aria-hidden="true" />
              <span className="sr-only">Quartos:</span> {listing.bedrooms}
            </span>
          ) : null}
          {listing.bathrooms ? (
            <span className="inline-flex items-center gap-1">
              <Bath className="size-3.5" aria-hidden="true" />
              <span className="sr-only">Casas de banho:</span> {listing.bathrooms}
            </span>
          ) : null}
          {listing.areaM2 ? (
            <span className="inline-flex items-center gap-1">
              <Maximize2 className="size-3.5" aria-hidden="true" />
              <span className="sr-only">Área:</span> {formatArea(listing.areaM2)}
            </span>
          ) : null}
          <span className="ml-auto">
            <SellerBadge status={listing.seller.verification} compact />
          </span>
        </div>
      </div>
    </article>
  );
}
