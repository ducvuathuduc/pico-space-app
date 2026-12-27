// PicoSpace Gallery core utility — pure, unit-tested.
// Circular-orbit Hohmann transfer around a body with mu (km^3/s^2), radii in km.
export const hohmann = (mu, r1Km, r2Km) => {
  if (!(mu > 0 && r1Km > 0 && r2Km > 0)) throw new RangeError('inputs must be > 0');
  const a = (r1Km + r2Km) / 2;
  const dv1 = Math.sqrt(mu / r1Km) * (Math.sqrt((2 * r2Km) / (r1Km + r2Km)) - 1);
  const dv2 = Math.sqrt(mu / r2Km) * (1 - Math.sqrt((2 * r1Km) / (r1Km + r2Km)));
  const timeSec = Math.PI * Math.sqrt(a ** 3 / mu);
  return { dv1KmS: dv1, dv2KmS: dv2, totalKmS: Math.abs(dv1) + Math.abs(dv2), timeSec };
};
export const EARTH_MU = 398600.4418;
