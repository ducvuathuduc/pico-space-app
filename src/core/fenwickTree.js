// PicoSpace Gallery core utility — pure, unit-tested.
// Fenwick (binary indexed) tree for prefix sums with point updates.
export const createFenwick = (size) => {
  const bit = new Array(size + 1).fill(0);
  const add = (index, delta) => {
    for (let i = index + 1; i <= size; i += i & -i) bit[i] += delta;
  };
  const prefixSum = (index) => {
    let s = 0;
    for (let i = index + 1; i > 0; i -= i & -i) s += bit[i];
    return s;
  };
  return {
    add,
    prefixSum,
    rangeSum: (lo, hi) => prefixSum(hi) - (lo > 0 ? prefixSum(lo - 1) : 0),
    total: () => prefixSum(size - 1),
  };
};
export const fenwickFromArray = (values) => {
  const f = createFenwick(values.length);
  values.forEach((v, i) => f.add(i, v));
  return f;
};
