// PicoSpace Gallery core utility — pure, unit-tested.
// Benford's law: P(first digit d) = log10(1 + 1/d), d in 1..9.
export const benfordProbability = (d) => {
  if (!Number.isInteger(d) || d < 1 || d > 9) throw new RangeError('digit 1-9');
  return Math.log10(1 + 1 / d);
};
export const benfordExpectedCount = (d, n) => benfordProbability(d) * n;
export const benfordDistribution = () =>
  Array.from({ length: 9 }, (_, i) => benfordProbability(i + 1));
