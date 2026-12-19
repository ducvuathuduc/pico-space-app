// Split a frame-time budget across subsystems by weight (largest remainder).
export function allocateFrameBudget(totalMs, weights) {
  const entries = Object.entries(weights);
  const sum = entries.reduce((s, [, w]) => s + w, 0) || 1;
  const out = {};
  for (const [k, w] of entries) out[k] = +(totalMs * w / sum).toFixed(3);
  return out;
}
export function overBudget(spentMs, budgetMs) { return spentMs > budgetMs; }
