// Painter's algorithm: draw farthest transparent objects first.
export function sortTransparent(objects, camera) {
  return [...objects]
    .map(o => ({ ...o, d: Math.hypot(o.x - camera.x, o.y - camera.y, o.z - camera.z) }))
    .sort((a, b) => b.d - a.d)
    .map(({ d, ...o }) => o);
}
