// PicoSpace Gallery core utility — pure, unit-tested.
// Speed of sound in dry air (m/s) from temperature (degC).
export const speedOfSound = (tempC) => 331.3 + 0.606 * tempC;
export const machNumber = (speedMs, tempC) => speedMs / speedOfSound(tempC);
export const speedFromMach = (mach, tempC) => mach * speedOfSound(tempC);
export const machRegime = (mach) =>
  mach < 0.8 ? 'subsonic' : mach < 1.2 ? 'transonic' : mach < 5 ? 'supersonic' : 'hypersonic';
