// PicoSpace Gallery core utility — pure, unit-tested.
// Closed-form sums of common series.
export const arithmeticSum = (first, last, count) => count * (first + last) / 2;
export const geometricSum = (first, ratio, count) =>
  ratio === 1 ? first * count : first * (ratio ** count - 1) / (ratio - 1);
export const triangularNumber = (n) => n * (n + 1) / 2;
export const sumOfSquares = (n) => n * (n + 1) * (2 * n + 1) / 6;
export const sumOfCubes = (n) => triangularNumber(n) ** 2;
export const infiniteGeometricSum = (first, ratio) => {
  if (Math.abs(ratio) >= 1) throw new RangeError('series diverges for |ratio| >= 1');
  return first / (1 - ratio);
};
