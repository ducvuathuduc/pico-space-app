// Exhibit sorting (pure logic, non-mutating), keys map to catalogue fields.
const KEYS = { catalogue: null, title: (e) => e.title.toLowerCase(),
  spinSpeed: (e) => e.composition.spinSpeed, satellites: (e) => e.composition.satellites,
  metalness: (e) => e.material.metalness };
export const SORT_KEYS = Object.keys(KEYS);
export function sortExhibits(exhibits, key = 'catalogue', dir = 'asc') {
  if (!(key in KEYS)) throw new Error(`unknown sort key: ${key}`);
  const out = [...exhibits];
  if (key === 'catalogue') return dir === 'desc' ? out.reverse() : out;
  const get = KEYS[key]; const sign = dir === 'desc' ? -1 : 1;
  return out.sort((a, b) => { const va = get(a); const vb = get(b);
    return sign * (va < vb ? -1 : va > vb ? 1 : a.title.localeCompare(b.title)); });
}
