// PicoSpace Gallery core utility — pure, unit-tested.
// Julian Date for a UTC instant (JD 2451545.0 = 2000-01-01 12:00 TT approx).
export const julianDateFromUnixMs = (ms) => ms/86400000 + 2440587.5;
export const unixMsFromJulianDate = (jd) => (jd-2440587.5)*86400000;
// Modified Julian Date MJD = JD - 2400000.5.
export const modifiedJulianDate = (ms) => julianDateFromUnixMs(ms)-2400000.5;
