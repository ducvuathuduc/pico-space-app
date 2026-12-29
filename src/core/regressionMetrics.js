// PicoSpace Gallery core utility — pure, unit-tested.
// MAE / MSE / RMSE / R^2 for paired actual vs predicted series.
export const meanAbsoluteError = (y, p) =>
  y.reduce((s, v, i) => s + Math.abs(v - p[i]), 0) / y.length;
export const meanSquaredError = (y, p) =>
  y.reduce((s, v, i) => s + (v - p[i]) ** 2, 0) / y.length;
export const rootMeanSquaredError = (y, p) => Math.sqrt(meanSquaredError(y, p));
export const rSquared = (y, p) => {
  const m = y.reduce((a, b) => a + b, 0) / y.length;
  const ssTot = y.reduce((s, v) => s + (v - m) ** 2, 0);
  const ssRes = y.reduce((s, v, i) => s + (v - p[i]) ** 2, 0);
  return ssTot === 0 ? (ssRes === 0 ? 1 : 0) : 1 - ssRes / ssTot;
};
