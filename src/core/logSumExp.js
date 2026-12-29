// PicoSpace Gallery core utility — pure, unit-tested.
// log(sum(exp(xs))) computed without overflow via the max-shift trick.
export const logSumExp = (xs) => {
  const m = Math.max(...xs);
  if (!Number.isFinite(m)) return m;
  return m + Math.log(xs.reduce((s, x) => s + Math.exp(x - m), 0));
};
export const logMeanExp = (xs) => logSumExp(xs) - Math.log(xs.length);
// log(exp(a) + exp(b)) for two values.
export const logAddExp = (a, b) => logSumExp([a, b]);
