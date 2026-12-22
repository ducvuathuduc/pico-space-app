// PicoSpace Gallery core utility — pure, unit-tested.
// Shoelace area + centroid for exhibit floor zones and play-area shapes.
export function polygonAreaCentroid(points) {
  let twice = 0, cx = 0, cy = 0;
  for (let i = 0; i < points.length; i++) {
    const [x1, y1] = points[i];
    const [x2, y2] = points[(i + 1) % points.length];
    const cross = x1 * y2 - x2 * y1;
    twice += cross; cx += (x1 + x2) * cross; cy += (y1 + y2) * cross;
  }
  const area = twice / 2;
  if (Math.abs(area) < 1e-12 || !points.length) {
    const n = points.length || 1;
    return { area: 0, centroid: [
      points.reduce((s, p) => s + p[0], 0) / n,
      points.reduce((s, p) => s + p[1], 0) / n] };
  }
  return { area, centroid: [cx / (6 * area), cy / (6 * area)] };
}
