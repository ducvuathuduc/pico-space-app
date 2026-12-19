// Normalise crossfade weights so blended poses keep unit influence.
export function normalizeWeights(weights) {
  const sum = weights.reduce((s, w) => s + Math.max(0, w), 0);
  if (sum === 0) return weights.map(() => 0);
  return weights.map(w => +(Math.max(0, w) / sum).toFixed(4));
}
export function crossfade(t) { const k = Math.min(1, Math.max(0, t)); return [+(1-k).toFixed(4), +k.toFixed(4)]; }
