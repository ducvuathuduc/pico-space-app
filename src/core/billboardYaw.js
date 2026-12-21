// PicoSpace Gallery core utility — pure, unit-tested.

// Yaw-only billboarding keeps pedestal labels upright while facing the
// visitor; pitch is offered separately and clamped so labels never flip.
export function wrapAngle(a) {
  const t = Math.PI * 2;
  return ((a + Math.PI) % t + t) % t - Math.PI;
}
export function yawToFace(from, to) {
  return Math.atan2(to.x - from.x, to.z - from.z);
}
export function pitchToFace(from, to, maxPitch = Math.PI / 3) {
  const dx = to.x - from.x, dz = to.z - from.z;
  const horiz = Math.hypot(dx, dz);
  const pitch = Math.atan2(to.y - from.y, horiz);
  return Math.min(maxPitch, Math.max(-maxPitch, pitch));
}
export function shortestYawDelta(fromYaw, toYaw) {
  return wrapAngle(toYaw - fromYaw);
}
