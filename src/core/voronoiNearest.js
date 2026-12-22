// PicoSpace Gallery core utility — pure, unit-tested.
// Nearest exhibit zone (Voronoi cell) plus the margin to the runner-up,
// so zone-triggered narration does not flap on cell borders.
export function nearestZone(sites, point, marginThreshold = 0.25) {
  let best = null, bestD = Infinity, secondD = Infinity;
  for (const site of sites) {
    const d = Math.hypot(site.x - point[0], site.y - point[1]);
    if (d < bestD) { secondD = bestD; bestD = d; best = site; }
    else if (d < secondD) secondD = d;
  }
  if (!best) return null;
  const margin = secondD - bestD;
  return { id: best.id, distance: bestD, margin, confident: margin >= marginThreshold };
}
