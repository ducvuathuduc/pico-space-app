// PicoSpace Gallery core utility — pure, unit-tested.
// Wilson score lower bound: ranks exhibits by positive-rating ratio
// without a single 5-star vote beating hundreds of good ratings.
export function wilsonLowerBound(positive, total, z = 1.96) {
  if (total <= 0) return 0;
  const p = positive / total;
  const denom = 1 + (z * z) / total;
  const centre = p + (z * z) / (2 * total);
  const margin = z * Math.sqrt((p * (1 - p) + (z * z) / (4 * total)) / total);
  return Math.max(0, (centre - margin) / denom);
}
export function rankByWilson(items) {
  return [...items]
    .map((item) => ({ ...item, score: wilsonLowerBound(item.positive, item.total) }))
    .sort((a, b) => b.score - a.score);
}
