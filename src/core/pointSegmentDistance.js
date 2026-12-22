// PicoSpace Gallery core utility — pure, unit-tested.
// Closest point on a 3D segment: guide ropes, handrails, laser beams.
export function pointSegmentDistance(point, a, b) {
  const ab = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
  const len2 = ab[0] ** 2 + ab[1] ** 2 + ab[2] ** 2;
  let t = 0;
  if (len2 > 0) {
    t = ((point[0] - a[0]) * ab[0] + (point[1] - a[1]) * ab[1] + (point[2] - a[2]) * ab[2]) / len2;
    t = Math.max(0, Math.min(1, t));
  }
  const closest = [a[0] + ab[0] * t, a[1] + ab[1] * t, a[2] + ab[2] * t];
  const distance = Math.hypot(point[0] - closest[0], point[1] - closest[1], point[2] - closest[2]);
  return { distance, t, closest };
}
