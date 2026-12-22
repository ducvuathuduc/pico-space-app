// PicoSpace Gallery core utility — pure, unit-tested.
// Ordinary least squares over [x, y] points with R^2, for visitor-count
// and dwell-time trend lines in the ops dashboard.
export function linearRegression(points) {
  const n = points.length;
  if (!n) return { slope: 0, intercept: 0, r2: 0, predict: () => 0 };
  const meanX = points.reduce((s, p) => s + p[0], 0) / n;
  const meanY = points.reduce((s, p) => s + p[1], 0) / n;
  let sxy = 0, sxx = 0, syy = 0;
  for (const [x, y] of points) {
    sxy += (x - meanX) * (y - meanY);
    sxx += (x - meanX) ** 2;
    syy += (y - meanY) ** 2;
  }
  const slope = sxx === 0 ? 0 : sxy / sxx;
  const intercept = meanY - slope * meanX;
  const r2 = sxx === 0 || syy === 0 ? 0 : (sxy * sxy) / (sxx * syy);
  return { slope, intercept, r2, predict: (x) => slope * x + intercept };
}
