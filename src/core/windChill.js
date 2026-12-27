// PicoSpace Gallery core utility — pure, unit-tested.
// Environment Canada wind chill (T in degC, wind in km/h).
export const windChillC = (tempC, windKmh) => {
  if (!(windKmh >= 0)) throw new RangeError('windKmh must be >= 0');
  const v = windKmh ** 0.16;
  return 13.12 + 0.6215 * tempC - 11.37 * v + 0.3965 * tempC * v;
};
export const isWindChillApplicable = (tempC, windKmh) => tempC <= 10 && windKmh > 4.8;
export const frostbiteRisk = (chillC) => (chillC >= -27 ? 'low' : chillC >= -39 ? 'moderate' : chillC >= -47 ? 'high' : 'extreme');
