// PicoSpace Gallery core utility — pure, unit-tested.
// Per-group sample size, normal approximation, two-sided alpha, given power.
// n = 2 (zA + zB)^2 p(1-p) / delta^2 using baseline rate p.
export const sampleSizePerGroup = (baselineRate, mde, zAlpha = 1.96, zBeta = 0.84) => {
  if (!(baselineRate > 0 && baselineRate < 1 && mde > 0)) throw new RangeError('need 0 < p < 1, mde > 0');
  const n = (2 * (zAlpha + zBeta) ** 2 * baselineRate * (1 - baselineRate)) / mde ** 2;
  return Math.ceil(n);
};
export const totalSampleSize = (baselineRate, mde) => 2 * sampleSizePerGroup(baselineRate, mde);
export const daysToRun = (totalSample, visitorsPerDay) => Math.ceil(totalSample / visitorsPerDay);
