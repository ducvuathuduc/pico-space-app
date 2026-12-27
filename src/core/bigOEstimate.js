// PicoSpace Gallery core utility — pure, unit-tested.
const KINDS = {
  constant: () => 1,
  log: (n) => Math.log2(n),
  linear: (n) => n,
  nlogn: (n) => n * Math.log2(n),
  quadratic: (n) => n ** 2,
  cubic: (n) => n ** 3,
  exponential: (n) => 2 ** n,
};
export const operations = (kind, n) => {
  if (!KINDS[kind]) throw new RangeError(`unknown kind: ${kind}`);
  return KINDS[kind](n);
};
export const timeSeconds = (kind, n, opsPerSecond = 1e8) =>
  operations(kind, n) / opsPerSecond;
export const growthFactor = (kind, n) => operations(kind, 2 * n) / operations(kind, n);
