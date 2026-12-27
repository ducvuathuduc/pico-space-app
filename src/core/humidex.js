// PicoSpace Gallery core utility — pure, unit-tested.
// Canadian humidex from air temperature and dew point (degC).
export const vapourPressureHpa = (dewPointC) =>
  6.11 * Math.exp(5417.753 * (1 / 273.16 - 1 / (dewPointC + 273.15)));
export const humidex = (tempC, dewPointC) => tempC + 0.5555 * (vapourPressureHpa(dewPointC) - 10);
export const humidexComfort = (h) => (h < 30 ? 'comfortable' : h < 40 ? 'caution' : h < 46 ? 'dangerous' : 'extreme');
