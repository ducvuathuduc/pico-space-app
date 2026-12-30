// PicoSpace Gallery core utility — pure, unit-tested.
// Greenwich Mean Sidereal Time in degrees (IAU simplified polynomial).
export const gmstDegrees = (unixMs) => {
  const jd=unixMs/86400000+2440587.5;
  const t=(jd-2451545.0)/36525;
  let g=280.46061837+360.98564736629*(jd-2451545.0)+0.000387933*t*t-(t*t*t)/38710000;
  g%=360; return g<0?g+360:g;
};
// Local sidereal time adds east longitude.
export const localSiderealDegrees = (unixMs,lonDeg) => {
  const v=(gmstDegrees(unixMs)+lonDeg)%360; return v<0?v+360:v;
};
export const siderealDegreesToHours = (deg) => deg/15;
