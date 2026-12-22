// PicoSpace Gallery core utility — pure, unit-tested.
// Ray vs finite vertical cylinder (pedestal bodies): side surface only,
// caps are handled by the floor/pedestal-top logic elsewhere.
export function rayCylinder(origin, dir, center, radius, halfHeight) {
  const len = Math.hypot(dir[0], dir[1], dir[2]);
  if (!len || radius <= 0) return null;
  const d = dir.map((v) => v / len);
  const ox = origin[0] - center[0], oz = origin[2] - center[2];
  const a = d[0] * d[0] + d[2] * d[2];
  if (a < 1e-12) return null; // ray parallel to the cylinder axis
  const b = 2 * (ox * d[0] + oz * d[2]);
  const c = ox * ox + oz * oz - radius * radius;
  const disc = b * b - 4 * a * c;
  if (disc < 0) return null;
  const root = Math.sqrt(disc);
  for (const t of [(-b - root) / (2 * a), (-b + root) / (2 * a)]) {
    if (t <= 0) continue;
    const point = [origin[0] + d[0] * t, origin[1] + d[1] * t, origin[2] + d[2] * t];
    if (Math.abs(point[1] - center[1]) > halfHeight) continue;
    const normal = [(point[0] - center[0]) / radius, 0, (point[2] - center[2]) / radius];
    return { t, point, normal };
  }
  return null;
}
