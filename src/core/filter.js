// Exhibit filtering (pure logic): geometry set + material trait ranges,
// complementing free-text search for HUD browse controls.
export function filterExhibits(exhibits, { geometries, minMetalness, maxRoughness, flatShading } = {}) {
  if (!Array.isArray(exhibits)) throw new Error('filterExhibits needs an exhibit array');
  return exhibits.filter((e) => {
    if (geometries?.length && !geometries.includes(e.geometry)) return false;
    if (minMetalness !== undefined && e.material.metalness < minMetalness) return false;
    if (maxRoughness !== undefined && e.material.roughness > maxRoughness) return false;
    if (flatShading !== undefined && e.material.flatShading !== flatShading) return false;
    return true; });
}
export function geometryFacets(exhibits) {
  const counts = new Map();
  for (const e of exhibits) counts.set(e.geometry, (counts.get(e.geometry) ?? 0) + 1);
  return [...counts.entries()].map(([geometry, count]) => ({ geometry, count }))
    .sort((a, b) => a.geometry.localeCompare(b.geometry));
}
