// PicoSpace Gallery core utility — pure, unit-tested.
// Largest peak-to-trough fall as a fraction of the peak.
export const maxDrawdown = (values) => {
  let peak = -Infinity, worst = 0;
  for (const v of values) {
    peak = Math.max(peak, v);
    if (peak > 0) worst = Math.max(worst, (peak - v) / peak);
  }
  return worst;
};
export const currentDrawdown = (values) => {
  const peak = Math.max(...values);
  return peak > 0 ? (peak - values[values.length - 1]) / peak : 0;
};
// Gain needed to recover from a drawdown fraction.
export const recoveryGain = (drawdown) => drawdown / (1 - drawdown);
