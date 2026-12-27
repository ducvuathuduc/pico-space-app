// PicoSpace Gallery core utility — pure, unit-tested.
// Generalised means of a numeric sample.
const check = (xs) => {
  if (!xs.length) throw new RangeError('sample must not be empty');
  return xs;
};
export const arithmeticMean = (xs) => check(xs).reduce((a, b) => a + b, 0) / xs.length;
export const geometricMean = (xs) => {
  check(xs);
  if (xs.some((x) => x <= 0)) throw new RangeError('geometric mean needs positive values');
  return Math.exp(xs.reduce((a, x) => a + Math.log(x), 0) / xs.length);
};
export const harmonicMean = (xs) => {
  check(xs);
  if (xs.some((x) => x === 0)) throw new RangeError('harmonic mean undefined for zero');
  return xs.length / xs.reduce((a, x) => a + 1 / x, 0);
};
export const rootMeanSquare = (xs) => Math.sqrt(arithmeticMean(check(xs).map((x) => x * x)));
export const weightedMean = (xs, weights) => {
  if (xs.length !== weights.length || !xs.length) throw new RangeError('values and weights must align');
  return xs.reduce((a, x, i) => a + x * weights[i], 0) / weights.reduce((a, b) => a + b, 0);
};
