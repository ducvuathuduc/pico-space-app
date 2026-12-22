// PicoSpace Gallery core utility — pure, unit-tested.
// Bridson Poisson-disk sampling with a seeded RNG: evenly scattered
// dust motes / floor sparkles with a guaranteed minimum spacing.
export function poissonDisk(width, height, radius, seed = 1, k = 30) {
  let state = seed >>> 0 || 1;
  const rng = () => { // mulberry32
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const cell = radius / Math.SQRT2;
  const cols = Math.max(1, Math.ceil(width / cell));
  const rows = Math.max(1, Math.ceil(height / cell));
  const grid = new Array(cols * rows).fill(-1);
  const points = [], active = [];
  const insert = (p) => {
    const idx = points.length; points.push(p); active.push(idx);
    grid[Math.floor(p[1] / cell) * cols + Math.floor(p[0] / cell)] = idx;
  };
  insert([rng() * width, rng() * height]);
  while (active.length) {
    const pick = Math.floor(rng() * active.length);
    const base = points[active[pick]];
    let placed = false;
    for (let i = 0; i < k && !placed; i++) {
      const angle = rng() * Math.PI * 2;
      const dist = radius * (1 + rng());
      const p = [base[0] + Math.cos(angle) * dist, base[1] + Math.sin(angle) * dist];
      if (p[0] < 0 || p[0] >= width || p[1] < 0 || p[1] >= height) continue;
      const gx = Math.floor(p[0] / cell), gy = Math.floor(p[1] / cell);
      let ok = true;
      for (let yy = Math.max(0, gy - 2); yy <= Math.min(rows - 1, gy + 2) && ok; yy++)
        for (let xx = Math.max(0, gx - 2); xx <= Math.min(cols - 1, gx + 2) && ok; xx++) {
          const other = grid[yy * cols + xx];
          if (other >= 0 && Math.hypot(points[other][0] - p[0], points[other][1] - p[1]) < radius) ok = false;
        }
      if (ok) { insert(p); placed = true; }
    }
    if (!placed) active.splice(pick, 1);
  }
  return points;
}
