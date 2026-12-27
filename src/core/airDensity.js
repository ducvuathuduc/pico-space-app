// PicoSpace Gallery core utility — pure, unit-tested.
// Dry-air density from pressure (hPa) and temperature (degC), ideal gas.
export const airDensity = (pressureHpa, tempC) => {
  if (!(pressureHpa > 0)) throw new RangeError('pressureHpa must be > 0');
  return (pressureHpa * 100) / (287.05 * (tempC + 273.15));
};
// ISA pressure at altitude (metres), troposphere formula.
export const pressureAtAltitude = (altM) =>
  1013.25 * Math.max(0, 1 - 2.25577e-5 * altM) ** 5.25588;
// Exponential density falloff, scale height ~8500 m.
export const densityAtAltitude = (altM, seaLevel = 1.225) =>
  seaLevel * Math.exp(-altM / 8500);
