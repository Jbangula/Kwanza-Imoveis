import apartamento from "@/assets/demo/apartamento.webp";
import apartamentoSm from "@/assets/demo/apartamento-sm.webp";
import armazem from "@/assets/demo/armazem.webp";
import armazemSm from "@/assets/demo/armazem-sm.webp";
import casa from "@/assets/demo/casa.webp";
import casaSm from "@/assets/demo/casa-sm.webp";
import diversos from "@/assets/demo/diversos.webp";
import diversosSm from "@/assets/demo/diversos-sm.webp";
import eletronico from "@/assets/demo/eletronico.webp";
import eletronicoSm from "@/assets/demo/eletronico-sm.webp";
import escritorio from "@/assets/demo/escritorio.webp";
import escritorioSm from "@/assets/demo/escritorio-sm.webp";
import loja from "@/assets/demo/loja.webp";
import lojaSm from "@/assets/demo/loja-sm.webp";
import mobiliario from "@/assets/demo/mobiliario.webp";
import mobiliarioSm from "@/assets/demo/mobiliario-sm.webp";
import terrenoAgricola from "@/assets/demo/terreno-agricola.webp";
import terrenoAgricolaSm from "@/assets/demo/terreno-agricola-sm.webp";
import terrenoUrbano from "@/assets/demo/terreno-urbano.webp";
import terrenoUrbanoSm from "@/assets/demo/terreno-urbano-sm.webp";
import veiculo from "@/assets/demo/veiculo.webp";
import veiculoSm from "@/assets/demo/veiculo-sm.webp";
import vivenda from "@/assets/demo/vivenda.webp";
import vivendaSm from "@/assets/demo/vivenda-sm.webp";

import type { ListingPhoto } from "@/lib/domain/types";

const SOURCES = {
  apartamento: [apartamento, apartamentoSm],
  armazem: [armazem, armazemSm],
  casa: [casa, casaSm],
  diversos: [diversos, diversosSm],
  eletronico: [eletronico, eletronicoSm],
  escritorio: [escritorio, escritorioSm],
  loja: [loja, lojaSm],
  mobiliario: [mobiliario, mobiliarioSm],
  "terreno-agricola": [terrenoAgricola, terrenoAgricolaSm],
  "terreno-urbano": [terrenoUrbano, terrenoUrbanoSm],
  veiculo: [veiculo, veiculoSm],
  vivenda: [vivenda, vivendaSm],
} as const;

export type DemoPhotoKey = keyof typeof SOURCES;

/** Fotografia ilustrativa gerada para a demonstração. */
export function demoPhoto(key: DemoPhotoKey, alt: string): ListingPhoto {
  const [src, srcSmall] = SOURCES[key];
  return { src, srcSmall, alt };
}
