// PicoSpace Gallery core utility — pure, unit-tested.
// Kepler's third law for orbits around the Sun (AU / years / km/s).
const pos = (x, n) => { if (!(x > 0)) throw new RangeError(`${n} must be > 0`); return x; };
export const orbitalPeriodYears = (semiMajorAu) => pos(semiMajorAu, 'semiMajorAu') ** 1.5;
export const orbitalVelocityKmS = (semiMajorAu) => 29.78 / Math.sqrt(pos(semiMajorAu, 'semiMajorAu'));
export const synodicPeriodDays = (p1Days, p2Days) => {
  pos(p1Days, 'p1Days'); pos(p2Days, 'p2Days');
  if (p1Days === p2Days) throw new RangeError('periods must differ');
  return 1 / Math.abs(1 / p1Days - 1 / p2Days);
};
export const semiMajorAuFromPeriodYears = (years) => pos(years, 'years') ** (2 / 3);
