// PicoSpace Gallery core utility — pure, unit-tested.
// Gutenberg-Richter energy release: log10(E joules) = 1.5M + 4.8.
export const energyJoules = (magnitude) => 10 ** (1.5 * magnitude + 4.8);
export const energyRatio = (m1, m2) => 10 ** (1.5 * (m1 - m2));
export const tntEquivalentTonnes = (magnitude) => energyJoules(magnitude) / 4.184e9;
export const magnitudeFromEnergyJoules = (joules) => {
  if (!(joules > 0)) throw new RangeError('joules must be > 0');
  return (Math.log10(joules) - 4.8) / 1.5;
};
