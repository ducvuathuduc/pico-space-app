// Exponential smoothing of hand-tracking confidence so UI hints do not flicker.
export function smoothConfidence(prev, sample, alpha = 0.35) {
  const a = Math.min(1, Math.max(0, alpha));
  const s = Math.min(1, Math.max(0, sample));
  return +(prev + a * (s - prev)).toFixed(4);
}
export function poseUsable(confidence, threshold = 0.6) { return confidence >= threshold; }
