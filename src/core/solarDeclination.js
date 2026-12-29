// PicoSpace Gallery core utility — pure, unit-tested.
const rad = (d) => (d * Math.PI) / 180;
// Solar declination in degrees for a day of year (Cooper approximation).
export const solarDeclinationDeg = (dayOfYear) =>
  -23.44 * Math.cos(rad((360 / 365) * (dayOfYear + 10)));
// Equation of time in minutes (apparent minus mean solar time).
export const equationOfTimeMinutes = (dayOfYear) => {
  const b = rad((360 / 365) * (dayOfYear - 81));
  return 9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b);
};
// Sunrise hour angle in degrees; NaN inside polar day/night.
export const sunriseHourAngleDeg = (latDeg, dayOfYear) => {
  const cosH = -Math.tan(rad(latDeg)) * Math.tan(rad(solarDeclinationDeg(dayOfYear)));
  return cosH < -1 || cosH > 1 ? NaN : Math.acos(cosH) * 180 / Math.PI;
};
export const dayLengthHours = (latDeg, dayOfYear) =>
  (2 * sunriseHourAngleDeg(latDeg, dayOfYear)) / 15;
