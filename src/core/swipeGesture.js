// Classify a 2D swipe by dominant axis once it passes a distance threshold.
export function classifySwipe(dx, dy, minDistance = 0.08) {
  if (Math.hypot(dx, dy) < minDistance) return null;
  if (Math.abs(dx) >= Math.abs(dy)) return dx > 0 ? 'right' : 'left';
  return dy > 0 ? 'down' : 'up';
}
