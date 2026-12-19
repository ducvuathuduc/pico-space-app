// Estimate wait from queue length and average dwell per visitor.
export function waitMinutes(queueLength, dwellSeconds = 45, capacity = 1) {
  if (queueLength <= 0) return 0;
  return +(Math.ceil(queueLength / capacity) * dwellSeconds / 60).toFixed(2);
}
export function waitLabel(minutes) {
  if (minutes <= 0) return 'no wait';
  if (minutes < 5) return 'short wait';
  return 'long wait';
}
