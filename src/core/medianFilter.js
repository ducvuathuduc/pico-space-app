// PicoSpace Gallery core utility — pure, unit-tested.
// Causal median filter: kills single-frame tracking spikes without the
// lag a moving average adds.
export function median(values) {
  if (!values.length) return NaN;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}
export function medianFilterSeries(values, window = 3) {
  const w = Math.max(1, Math.floor(window));
  return values.map((_, i) => median(values.slice(Math.max(0, i - w + 1), i + 1)));
}
