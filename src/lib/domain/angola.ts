/**
 * Províncias de Angola (divisão administrativa de 2024, 21 províncias) com os principais
 * municípios. A lista de municípios é parcial: o formulário aceita outros valores.
 */
export interface Province {
  name: string;
  municipalities: string[];
}

export const PROVINCES: Province[] = [
  { name: "Bengo", municipalities: ["Dande", "Ambriz", "Nambuangongo", "Pango Aluquém"] },
  { name: "Benguela", municipalities: ["Benguela", "Lobito", "Catumbela", "Baía Farta", "Cubal", "Ganda"] },
  { name: "Bié", municipalities: ["Cuíto", "Andulo", "Camacupa", "Catabola", "Chinguar"] },
  { name: "Cabinda", municipalities: ["Cabinda", "Cacongo", "Buco-Zau", "Belize"] },
  { name: "Cuando", municipalities: ["Mavinga", "Cuito Cuanavale", "Rivungo", "Dirico"] },
  { name: "Cubango", municipalities: ["Menongue", "Cuchi", "Cuangar", "Calai"] },
  { name: "Cuanza Norte", municipalities: ["Cazengo", "Cambambe", "Lucala", "Golungo Alto"] },
  { name: "Cuanza Sul", municipalities: ["Sumbe", "Porto Amboim", "Cela", "Amboim", "Libolo"] },
  { name: "Cunene", municipalities: ["Cuanhama", "Ombadja", "Namacunde", "Cahama"] },
  { name: "Huambo", municipalities: ["Huambo", "Caála", "Bailundo", "Londuimbali", "Longonjo"] },
  { name: "Huíla", municipalities: ["Lubango", "Matala", "Humpata", "Chibia", "Caconda"] },
  { name: "Icolo e Bengo", municipalities: ["Catete", "Bom Jesus", "Cabiri", "Calumbo", "Quiçama"] },
  { name: "Luanda", municipalities: ["Luanda", "Belas", "Talatona", "Viana", "Cacuaco", "Cazenga", "Kilamba Kiaxi"] },
  { name: "Lunda Norte", municipalities: ["Dundo", "Chitato", "Cuango", "Lucapa"] },
  { name: "Lunda Sul", municipalities: ["Saurimo", "Cacolo", "Dala", "Muconda"] },
  { name: "Malanje", municipalities: ["Malanje", "Cacuso", "Calandula", "Cangandala"] },
  { name: "Moxico", municipalities: ["Luena", "Camanongue", "Léua", "Lumbala Nguimbo"] },
  { name: "Moxico Leste", municipalities: ["Cazombo", "Luau", "Luacano", "Cameia"] },
  { name: "Namibe", municipalities: ["Moçâmedes", "Tômbwa", "Bibala", "Virei"] },
  { name: "Uíge", municipalities: ["Uíge", "Negage", "Maquela do Zombo", "Sanza Pombo"] },
  { name: "Zaire", municipalities: ["Mbanza Kongo", "Soyo", "Nzeto", "Tomboco"] },
];

export const PROVINCE_NAMES = PROVINCES.map((p) => p.name);

export function municipalitiesOf(province: string | undefined): string[] {
  if (!province) return [];
  return PROVINCES.find((p) => p.name === province)?.municipalities ?? [];
}

export function isProvince(name: string): boolean {
  return PROVINCE_NAMES.includes(name);
}
