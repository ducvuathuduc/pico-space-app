// Smooth acceleration for smooth locomotion reduces vection discomfort.
export function rampSpeed(current, target, accelPerSecond, dtSeconds) {
  const step = accelPerSecond * dtSeconds;
  if (current < target) return +Math.min(target, current + step).toFixed(4);
  return +Math.max(target, current - step).toFixed(4);
}
export function stoppingDistance(speed, decelPerSecond) {
  return decelPerSecond > 0 ? +(speed * speed / (2 * decelPerSecond)).toFixed(4) : Infinity;
}
