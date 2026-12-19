// Clamp a hand target to the avatar arm's reachable sphere.
export function clampReach(shoulder, target, armLength) {
  const dx = target.x - shoulder.x, dy = target.y - shoulder.y, dz = target.z - shoulder.z;
  const d = Math.hypot(dx, dy, dz);
  if (d <= armLength || d === 0) return { ...target, clamped: false };
  const k = armLength / d;
  return { x: +(shoulder.x + dx * k).toFixed(4), y: +(shoulder.y + dy * k).toFixed(4),
           z: +(shoulder.z + dz * k).toFixed(4), clamped: true };
}
