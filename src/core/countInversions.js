// PicoSpace Gallery core utility — pure, unit-tested.
// Number of inversions (pairs i<j with xs[i]>xs[j]) via merge sort, O(n log n).
export const countInversions = (values) => {
  const xs = [...values];
  const tmp = new Array(xs.length);
  const sort = (lo, hi) => {
    if (hi - lo <= 1) return 0;
    const mid = (lo + hi) >> 1;
    let count = sort(lo, mid) + sort(mid, hi);
    let i = lo, j = mid, t = lo;
    while (i < mid && j < hi) {
      if (xs[i] <= xs[j]) tmp[t++] = xs[i++];
      else { tmp[t++] = xs[j++]; count += mid - i; }
    }
    while (i < mid) tmp[t++] = xs[i++];
    while (j < hi) tmp[t++] = xs[j++];
    for (let k = lo; k < hi; k++) xs[k] = tmp[k];
    return count;
  };
  return sort(0, xs.length);
};
export const isSortedAscending = (xs) =>
  xs.every((x, i) => i === 0 || xs[i - 1] <= x);
