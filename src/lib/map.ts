/**
 * Posição de um ponto no mapa dos bairros (em % da imagem), pela mesma projeção
 * do gerador do mapa (scripts/build-map.mjs).
 */
import map from '../data/map.json';

const scale = 2 ** map.zoom * 256;

export const toPct = (lat: number, lng: number) => {
  const r = (lat * Math.PI) / 180;
  const x = ((lng + 180) / 360) * scale - map.x0;
  const y = ((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2) * scale - map.y0;
  return { left: (x / map.width) * 100, top: (y / map.height) * 100 };
};

export { map };
