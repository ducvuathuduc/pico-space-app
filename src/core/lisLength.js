// PicoSpace Gallery core utility — pure, unit-tested.
// Length of the longest strictly increasing subsequence, O(n log n)
// via patience sorting tails.
export const lisLength = (values) => {
  const tails = [];
  for (const x of values) {
    let lo = 0, hi = tails.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (tails[mid] < x) lo = mid + 1; else hi = mid;
    }
    tails[lo] = x;
  }
  return tails.length;
};
// Length of the longest non-decreasing subsequence.
export const lndsLength = (values) => {
  const tails = [];
  for (const x of values) {
    let lo = 0, hi = tails.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (tails[mid] <= x) lo = mid + 1; else hi = mid;
    }
    tails[lo] = x;
  }
  return tails.length;
};
