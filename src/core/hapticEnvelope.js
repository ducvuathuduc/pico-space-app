// Attack/decay envelope so controller pulses do not click at full force.
export function envelope(t, duration, attack = 0.02) {
  if (t < 0 || t > duration) return 0;
  if (t < attack) return +(t / attack).toFixed(4);
  return +(1 - (t - attack) / Math.max(0.001, duration - attack)).toFixed(4);
}
