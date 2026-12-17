// Related-exhibit recommendations (pure logic): similarity over material
// traits + composition, so "you may also like" needs no server or ML.
import { parseHex } from './color.js';
function colourDistance(a, b) {
  const ca = parseHex(a); const cb = parseHex(b);
  return Math.hypot(ca.r - cb.r, ca.g - cb.g, ca.b - cb.b) / 441.7;
}
export function similarity(a, b) {
  if (a.id === b.id) return 1;
  const traits = [
    1 - colourDistance(a.color, b.color),
    1 - Math.abs(a.material.metalness - b.material.metalness),
    1 - Math.abs(a.material.roughness - b.material.roughness),
    a.material.flatShading === b.material.flatShading ? 1 : 0,
    1 - Math.min(Math.abs(a.composition.spinSpeed - b.composition.spinSpeed), 1),
  ];
  return traits.reduce((n, v) => n + v, 0) / traits.length;
}
export function relatedExhibits(exhibits, id, limit = 3) {
  const self = exhibits.find((e) => e.id === id);
  if (!self) throw new Error(`unknown exhibit: ${id}`);
  return exhibits.filter((e) => e.id !== id)
    .map((exhibit) => ({ exhibit, score: similarity(self, exhibit) }))
    .sort((x, y) => y.score - x.score || x.exhibit.title.localeCompare(y.exhibit.title))
    .slice(0, limit);
}
