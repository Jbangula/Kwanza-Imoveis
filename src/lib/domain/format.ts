const NBSP = "\u00a0";

function groupThousands(value: number): string {
  return String(Math.round(value)).replace(/\B(?=(\d{3})+(?!\d))/g, NBSP);
}

/** Preço em kwanzas: 45 000 000 Kz. Formatação manual para ser igual no servidor e no browser. */
export function formatKz(value: number): string {
  return `${groupThousands(value)}${NBSP}Kz`;
}

export function formatUsd(value: number): string {
  return `US$${NBSP}${groupThousands(value)}`;
}

/** Versão curta para espaços pequenos: 45 M Kz, 850 mil Kz. */
export function formatKzCompact(value: number): string {
  if (value >= 1_000_000_000) return `${trim(value / 1_000_000_000)}${NBSP}mil${NBSP}M${NBSP}Kz`;
  if (value >= 1_000_000) return `${trim(value / 1_000_000)}${NBSP}M${NBSP}Kz`;
  if (value >= 1_000) return `${trim(value / 1_000)}${NBSP}mil${NBSP}Kz`;
  return formatKz(value);
}

function trim(n: number): string {
  return (Math.round(n * 10) / 10).toString().replace(".", ",");
}

export function formatArea(value: number): string {
  if (value >= 10_000) return `${trim(value / 10_000)}${NBSP}ha`;
  return `${groupThousands(value)}${NBSP}m²`;
}

const MONTHS = ["jan.", "fev.", "mar.", "abr.", "mai.", "jun.", "jul.", "ago.", "set.", "out.", "nov.", "dez."];

/** Data curta em pt-AO (UTC, para não variar entre servidor e browser). */
export function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()] ?? ""} ${d.getUTCFullYear()}`;
}

export function formatLocation(parts: { neighborhood: string; municipality: string; province: string }): string {
  return [parts.neighborhood, parts.municipality, parts.province].filter((p) => p.trim() !== "").join(", ");
}

/** Só dígitos, com indicativo de Angola, para ligações tel: e wa.me. */
export function phoneDigits(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.startsWith("244")) return digits;
  return `244${digits}`;
}
