// PicoSpace Gallery core utility — pure, unit-tested.
// Coriolis parameter f = 2 * Omega * sin(latitude).
export const EARTH_OMEGA = 7.2921e-5; // rad/s
export const coriolisParameter = (latDeg) => 2 * EARTH_OMEGA * Math.sin(latDeg * Math.PI / 180);
export const inertialPeriodHours = (latDeg) => {
  const f = Math.abs(coriolisParameter(latDeg));
  if (f === 0) throw new RangeError('inertial period is infinite at the equator');
  return 2 * Math.PI / f / 3600;
};
export const deflectionDirection = (latDeg) => (latDeg > 0 ? 'right' : latDeg < 0 ? 'left' : 'none');
