// PicoSpace Gallery core utility — pure, unit-tested.
// Weighted random choice with an injectable RNG, so spotlight / ambient
// track selection is testable and reproducible.
export function pickWeighted(items, rng = Math.random) {
  const total = items.reduce((sum, item) => sum + Math.max(0, item.weight), 0);
  if (total <= 0) throw new Error('total weight must be positive');
  let roll = rng() * total;
  for (const item of items) {
    if (item.weight <= 0) continue;
    if (roll < item.weight) return item;
    roll -= item.weight;
  }
  return items[items.length - 1];
}
