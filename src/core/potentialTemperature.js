// PicoSpace Gallery core utility — pure, unit-tested.
// Potential temperature theta = T (p0/p)^(Rd/cp), Rd/cp = 0.286, p0 = 1000 hPa.
export const potentialTemperatureK = (tempK, pressureHpa, referenceHpa = 1000) =>
  tempK * (referenceHpa / pressureHpa) ** 0.286;
// Virtual temperature from temperature and specific humidity q (kg/kg).
export const virtualTemperatureK = (tempK, specificHumidity) =>
  tempK * (1 + 0.61 * specificHumidity);
// Dry adiabatic temperature change over a height change in metres.
export const dryAdiabaticTempC = (surfaceTempC, heightMetres) =>
  surfaceTempC - 0.0098 * heightMetres;
