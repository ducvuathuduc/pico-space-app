// PicoSpace Gallery core utility — pure, unit-tested.
// Intersection area of two circles: overlapping audio / influence zones
// around neighbouring exhibits.
export function circleOverlapArea(r1, r2, distance) {
  if (r1 <= 0 || r2 <= 0) return 0;
  if (distance >= r1 + r2) return 0;
  const small = Math.min(r1, r2);
  if (distance <= Math.abs(r1 - r2)) return Math.PI * small * small;
  const d = distance;
  const a1 = r1 * r1 * Math.acos((d * d + r1 * r1 - r2 * r2) / (2 * d * r1));
  const a2 = r2 * r2 * Math.acos((d * d + r2 * r2 - r1 * r1) / (2 * d * r2));
  const a3 = 0.5 * Math.sqrt(Math.max(0,
    (-d + r1 + r2) * (d + r1 - r2) * (d - r1 + r2) * (d + r1 + r2)));
  return a1 + a2 - a3;
}
