// PicoSpace Gallery core utility — pure, unit-tested.
// Signed distance to a capsule (segment + radius): avatar body volume
// vs pedestals, hand vs grabbable handles.
import { pointSegmentDistance } from './pointSegmentDistance.js';
export function capsuleSignedDistance(point, a, b, radius) {
  const { distance, t, closest } = pointSegmentDistance(point, a, b);
  const signedDistance = distance - radius;
  return { signedDistance, inside: signedDistance < 0, axisT: t, closestOnAxis: closest };
}
