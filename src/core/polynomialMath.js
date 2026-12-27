// PicoSpace Gallery core utility — pure, unit-tested.
// Polynomials as coefficient arrays in descending powers.
export const evaluate = (coeffs, x) => coeffs.reduce((acc, c) => acc * x + c, 0);
export const degree = (coeffs) => {
  const first = coeffs.findIndex((c) => c !== 0);
  return first === -1 ? -Infinity : coeffs.length - 1 - first;
};
export const derivative = (coeffs) => {
  const n = coeffs.length - 1;
  if (n <= 0) return [0];
  return coeffs.slice(0, n).map((c, i) => c * (n - i));
};
export const add = (a, b) => {
  const len = Math.max(a.length, b.length);
  const pad = (p) => [...Array(len - p.length).fill(0), ...p];
  const [pa, pb] = [pad(a), pad(b)];
  return pa.map((c, i) => c + pb[i]);
};
