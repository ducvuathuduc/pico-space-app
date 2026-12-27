// PicoSpace Gallery core utility — pure, unit-tested.
export const sharpeFromStats = (meanReturn, riskFree, stdev) => {
  if (!(stdev > 0)) throw new RangeError('stdev must be > 0');
  return (meanReturn - riskFree) / stdev;
};
export const annualisedSharpe = (dailySharpe, periodsPerYear = 252) =>
  dailySharpe * Math.sqrt(periodsPerYear);
export const annualisedVolatility = (dailyStdev, periodsPerYear = 252) =>
  dailyStdev * Math.sqrt(periodsPerYear);
// Sharpe from a return series (sample stdev), risk-free per period.
export const sharpeOfSeries = (returns, riskFreePerPeriod = 0) => {
  const n = returns.length;
  const mean = returns.reduce((a, b) => a + b, 0) / n;
  const sd = Math.sqrt(returns.reduce((a, r) => a + (r - mean) ** 2, 0) / (n - 1));
  return sharpeFromStats(mean, riskFreePerPeriod, sd);
};
