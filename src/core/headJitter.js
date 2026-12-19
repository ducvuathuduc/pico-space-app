// RMS angular jitter across pose samples; high jitter suggests tracking loss.
export function rmsJitter(samplesDeg) {
  if (samplesDeg.length < 2) return 0;
  const mean = samplesDeg.reduce((s, v) => s + v, 0) / samplesDeg.length;
  const varSum = samplesDeg.reduce((s, v) => s + (v - mean) ** 2, 0);
  return +Math.sqrt(varSum / samplesDeg.length).toFixed(4);
}
export function trackingStable(samplesDeg, limitDeg = 0.5) {
  return rmsJitter(samplesDeg) <= limitDeg;
}
