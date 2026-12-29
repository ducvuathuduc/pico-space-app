// PicoSpace Gallery core utility — pure, unit-tested.
// Gini coefficient of a non-negative distribution, 0 (equal) .. 1.
export const giniCoefficient = (values) => {
  const xs = [...values].sort((a, b) => a - b);
  const n = xs.length, total = xs.reduce((a, b) => a + b, 0);
  if (n === 0 || total === 0) return 0;
  const weighted = xs.reduce((s, x, i) => s + (i + 1) * x, 0);
  return (2 * weighted) / (n * total) - (n + 1) / n;
};
// Lorenz-curve points: cumulative population share vs income share.
export const lorenzPoints = (values) => {
  const xs = [...values].sort((a, b) => a - b);
  const total = xs.reduce((a, b) => a + b, 0) || 1;
  let cum = 0;
  return xs.map((x, i) => { cum += x; return [(i + 1) / xs.length, cum / total]; });
};
