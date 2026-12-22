// PicoSpace Gallery core utility — pure, unit-tested.
// Barycentric weights for a 2D point in a triangle: mesh picking,
// gradient interpolation across exhibit facets.
export function barycentric(point, a, b, c) {
  const denom = (b[1] - c[1]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[1] - c[1]);
  if (Math.abs(denom) < 1e-12) return null;
  const w0 = ((b[1] - c[1]) * (point[0] - c[0]) + (c[0] - b[0]) * (point[1] - c[1])) / denom;
  const w1 = ((c[1] - a[1]) * (point[0] - c[0]) + (a[0] - c[0]) * (point[1] - c[1])) / denom;
  const w2 = 1 - w0 - w1;
  const eps = -1e-9;
  return { weights: [w0, w1, w2], inside: w0 >= eps && w1 >= eps && w2 >= eps };
}
export function interpolateBarycentric(weights, values) {
  return weights[0] * values[0] + weights[1] * values[1] + weights[2] * values[2];
}
