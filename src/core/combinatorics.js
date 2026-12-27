// PicoSpace Gallery core utility — pure, unit-tested.
// Factorials, permutations and combinations.
const checkInt = (n, name) => {
  if (!Number.isInteger(n) || n < 0) throw new RangeError(`${name} must be a non-negative integer`);
  return n;
};
export const factorial = (n) => {
  checkInt(n, 'n');
  let r = 1;
  for (let i = 2; i <= n; i++) r *= i;
  return r;
};
export const permutations = (n, r) => {
  checkInt(n, 'n'); checkInt(r, 'r');
  if (r > n) return 0;
  let p = 1;
  for (let i = 0; i < r; i++) p *= n - i;
  return p;
};
export const combinations = (n, r) => {
  checkInt(n, 'n'); checkInt(r, 'r');
  if (r > n) return 0;
  return permutations(n, r) / factorial(r);
};
export const combinationsWithRepetition = (n, r) => combinations(n + r - 1, r);
