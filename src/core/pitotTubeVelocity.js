// PicoSpace Gallery core utility — pure, unit-tested.
// Pitot tube: v = sqrt(2 * delta_p / rho) from stagnation pressure rise.
export const velocityFromPressureRise=(deltaPPa,density)=>
  Math.sqrt(2*deltaPPa/density);
export const pressureRiseFromVelocity=(velocityMs,density)=>
  0.5*density*velocityMs*velocityMs;
