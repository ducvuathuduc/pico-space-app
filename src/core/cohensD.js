// PicoSpace Gallery core utility — pure, unit-tested.
const mean = (xs) => xs.reduce((a, b) => a + b, 0) / xs.length;
const sampleVar = (xs) => {
  const m = mean(xs);
  return xs.reduce((s, x) => s + (x - m) ** 2, 0) / (xs.length - 1);
};
// Pooled standard deviation of two samples.
export const pooledSd = (a, b) => Math.sqrt(
  ((a.length - 1) * sampleVar(a) + (b.length - 1) * sampleVar(b)) /
  (a.length + b.length - 2));
// Standardised mean difference (Cohen's d).
export const cohensD = (a, b) => (mean(a) - mean(b)) / pooledSd(a, b);
export const effectSizeLabel = (d) => {
  const a = Math.abs(d);
  return a < 0.2 ? 'negligible' : a < 0.5 ? 'small' : a < 0.8 ? 'medium' : 'large';
};
