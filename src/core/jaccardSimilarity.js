// PicoSpace Gallery core utility — pure, unit-tested.
const sets = (a, b) => [new Set(a), new Set(b)];
export const intersectionSize = (a, b) => {
  const [sa, sb] = sets(a, b);
  return [...sa].filter((x) => sb.has(x)).length;
};
export const jaccardSimilarity = (a, b) => {
  const [sa, sb] = sets(a, b);
  const union = new Set([...sa, ...sb]).size;
  return union === 0 ? 1 : intersectionSize(a, b) / union;
};
export const diceCoefficient = (a, b) => {
  const [sa, sb] = sets(a, b);
  return sa.size + sb.size === 0 ? 1 : (2 * intersectionSize(a, b)) / (sa.size + sb.size);
};
