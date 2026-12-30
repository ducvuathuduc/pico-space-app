// PicoSpace Gallery core utility — pure, unit-tested.
// Saturation vapour pressure (Magnus, kPa) and humidity ratio W (kg/kg dry air).
export const saturationVapourPressureKpa = (tempC) =>
  0.61094*Math.exp(17.625*tempC/(tempC+243.04));
export const humidityRatio = (tempC, rhPercent, pressureKpa=101.325) => {
  const pv=rhPercent/100*saturationVapourPressureKpa(tempC);
  return 0.621945*pv/(pressureKpa-pv);
};
// Moist-air enthalpy kJ/kg dry air: h = 1.006 T + W (2501 + 1.86 T).
export const moistAirEnthalpyKjKg = (tempC, w) => 1.006*tempC+w*(2501+1.86*tempC);
