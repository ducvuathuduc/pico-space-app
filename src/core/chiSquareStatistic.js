// PicoSpace Gallery core utility — pure, unit-tested.
// Pearson chi-square: sum (observed - expected)^2 / expected.
export const chiSquareStatistic = (observed, expected) => {
  if (observed.length !== expected.length || observed.length === 0)
    throw new RangeError('observed/expected length mismatch');
  return observed.reduce((s, o, i) => {
    if (expected[i] <= 0) throw new RangeError('expected must be > 0');
    return s + ((o - expected[i]) ** 2) / expected[i];
  }, 0);
};
export const chiSquareDof = (categories, estimatedParams = 0) =>
  categories - 1 - estimatedParams;
