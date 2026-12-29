// PicoSpace Gallery core utility — pure, unit-tested.
// Quickselect: kth smallest (0-based) without fully sorting. Input untouched.
export const kthSmallest = (values, k) => {
  const xs = [...values];
  if (k < 0 || k >= xs.length) throw new RangeError('k out of range');
  let lo = 0, hi = xs.length - 1;
  while (lo < hi) {
    const pivot = xs[(lo + hi) >> 1];
    let i = lo, j = hi;
    while (i <= j) {
      while (xs[i] < pivot) i++;
      while (xs[j] > pivot) j--;
      if (i <= j) { [xs[i], xs[j]] = [xs[j], xs[i]]; i++; j--; }
    }
    if (k <= j) hi = j;
    else if (k >= i) lo = i;
    else break;
  }
  return xs[k];
};
export const medianQuickselect = (values) => {
  const n = values.length;
  return n % 2 === 1
    ? kthSmallest(values, (n - 1) / 2)
    : (kthSmallest(values, n / 2 - 1) + kthSmallest(values, n / 2)) / 2;
};
