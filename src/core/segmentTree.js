// PicoSpace Gallery core utility — pure, unit-tested.
// Iterative segment tree for range sum and range minimum with point updates.
export const createSegmentTree = (values) => {
  const n = values.length;
  const size = 1 << Math.ceil(Math.log2(Math.max(1, n)));
  const sum = new Array(2 * size).fill(0);
  const min = new Array(2 * size).fill(Infinity);
  values.forEach((v, i) => { sum[size + i] = v; min[size + i] = v; });
  for (let i = size - 1; i > 0; i--) {
    sum[i] = sum[2 * i] + sum[2 * i + 1];
    min[i] = Math.min(min[2 * i], min[2 * i + 1]);
  }
  const update = (index, value) => {
    let i = size + index;
    sum[i] = value; min[i] = value;
    for (i >>= 1; i > 0; i >>= 1) {
      sum[i] = sum[2 * i] + sum[2 * i + 1];
      min[i] = Math.min(min[2 * i], min[2 * i + 1]);
    }
  };
  // Inclusive range query over [lo, hi].
  const query = (lo, hi, tree, identity, combine) => {
    let l = size + lo, r = size + hi, acc = identity;
    while (l <= r) {
      if (l % 2 === 1) acc = combine(acc, tree[l++]);
      if (r % 2 === 0) acc = combine(acc, tree[r--]);
      l >>= 1; r >>= 1;
    }
    return acc;
  };
  return {
    update,
    rangeSum: (lo, hi) => query(lo, hi, sum, 0, (a, b) => a + b),
    rangeMin: (lo, hi) => query(lo, hi, min, Infinity, Math.min),
  };
};
