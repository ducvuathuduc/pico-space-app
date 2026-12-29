// PicoSpace Gallery core utility — pure, unit-tested.
// Height of the lifted condensation level (cloud base) above the surface.
// Rule of thumb: 125 m per degree Celsius of dew-point depression.
export const cloudBaseMetres = (tempC, dewPointC) =>
  Math.max(0, 125 * (tempC - dewPointC));
export const cloudBaseFeet = (tempC, dewPointC) =>
  cloudBaseMetres(tempC, dewPointC) * 3.28084;
export const dewPointDepression = (tempC, dewPointC) => tempC - dewPointC;
// Temperature at the LCL: dry adiabatic lapse ~9.8 C/km up to cloud base.
export const lclTemperatureC = (tempC, dewPointC) =>
  tempC - 9.8 * (cloudBaseMetres(tempC, dewPointC) / 1000);
