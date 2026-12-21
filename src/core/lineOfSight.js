// PicoSpace Gallery core utility — pure, unit-tested.

// 2D (floor-plan x/z) line-of-sight past circular pedestals: drives label
// visibility and whether exhibit audio is occluded by furniture.
export function segmentCircleDistance(a, b, center) {
  const abx = b.x-a.x, abz = b.z-a.z;
  const len2 = abx*abx + abz*abz;
  const t = len2 === 0 ? 0 : Math.min(1, Math.max(0,
    ((center.x-a.x)*abx + (center.z-a.z)*abz) / len2));
  return Math.hypot(center.x-(a.x+abx*t), center.z-(a.z+abz*t));
}
export function hasLineOfSight(a, b, obstacles) {
  return obstacles.every(o => segmentCircleDistance(a, b, o) > o.r);
}
export function blockingObstacle(a, b, obstacles) {
  return obstacles.find(o => segmentCircleDistance(a, b, o) <= o.r) ?? null;
}
