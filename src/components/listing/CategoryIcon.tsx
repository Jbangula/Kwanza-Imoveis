import {
  Briefcase,
  Building2,
  Car,
  Factory,
  Home,
  Hotel,
  MapPinned,
  Package,
  Smartphone,
  Sofa,
  Store,
  Trees,
  Warehouse,
  Wheat,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  casa: Home,
  apartamento: Building2,
  vivenda: Hotel,
  escritorio: Briefcase,
  loja: Store,
  armazem: Warehouse,
  "terreno-urbano": MapPinned,
  "terreno-rural": Trees,
  "terreno-agricola": Wheat,
  "terreno-industrial": Factory,
  veiculo: Car,
  eletronico: Smartphone,
  mobiliario: Sofa,
  diversos: Package,
};

export function CategoryIcon({ slug, className }: { slug: string; className?: string }) {
  const Icon = ICONS[slug] ?? Package;
  return <Icon className={className} aria-hidden="true" />;
}
