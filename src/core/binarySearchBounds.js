// PicoSpace Gallery core utility — pure, unit-tested.
// First index i with xs[i] >= target (xs sorted ascending).
export const lowerBound = (xs, target) => {
  let lo = 0, hi = xs.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (xs[mid] < target) lo = mid + 1; else hi = mid;
  }
  return lo;
};
// First index i with xs[i] > target.
export const upperBound = (xs, target) => {
  let lo = 0, hi = xs.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (xs[mid] <= target) lo = mid + 1; else hi = mid;
  }
  return lo;
};
export const countOccurrences = (xs, target) =>
  upperBound(xs, target) - lowerBound(xs, target);
