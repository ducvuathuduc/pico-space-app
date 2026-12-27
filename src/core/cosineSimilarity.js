// PicoSpace Gallery core utility — pure, unit-tested.
export const dotProduct = (a, b) => a.reduce((s, x, i) => s + x * (b[i] ?? 0), 0);
export const magnitude = (a) => Math.sqrt(dotProduct(a, a));
export const cosineSimilarity = (a, b) => {
  const denom = magnitude(a) * magnitude(b);
  return denom === 0 ? 0 : dotProduct(a, b) / denom;
};
export const angleBetweenDeg = (a, b) =>
  (Math.acos(Math.max(-1, Math.min(1, cosineSimilarity(a, b)))) * 180) / Math.PI;
