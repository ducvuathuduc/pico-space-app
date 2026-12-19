// Estimate resting-stick drift as the mean offset; deadzone must exceed it.
export function estimateDrift(samples) {
  if (!samples.length) return { x: 0, y: 0, magnitude: 0 };
  const x = samples.reduce((s, p) => s + p.x, 0) / samples.length;
  const y = samples.reduce((s, p) => s + p.y, 0) / samples.length;
  return { x: +x.toFixed(4), y: +y.toFixed(4), magnitude: +Math.hypot(x, y).toFixed(4) };
}
export function recommendedDeadzone(drift, margin = 0.03) {
  return +Math.min(0.35, drift.magnitude + margin).toFixed(4);
}
