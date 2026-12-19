// A fixation is gaze staying within a radius for a minimum duration.
export function isFixation(samples, radiusDeg = 1.5, minMs = 120) {
  if (samples.length < 2) return false;
  const c = samples[0];
  const within = samples.every(s => Math.hypot(s.x - c.x, s.y - c.y) <= radiusDeg);
  return within && (samples[samples.length - 1].t - c.t) >= minMs;
}
