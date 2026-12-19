export function Logo({ className }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className ?? ""}`}>
      <svg viewBox="0 0 64 64" className="size-8 shrink-0" aria-hidden="true">
        <rect width="64" height="64" rx="14" className="fill-primary" />
        <path d="M12 31 32 13l20 18" fill="none" className="stroke-highlight" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M23 30v21M23 41l15-12M29 37l11 14" fill="none" className="stroke-primary-foreground" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="font-display text-lg font-extrabold tracking-tight">
        Kwanza <span className="text-primary">Imóveis</span>
      </span>
    </span>
  );
}
