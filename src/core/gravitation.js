// PicoSpace Gallery core utility — pure, unit-tested.
// Newtonian gravitation, escape velocity and orbits.
export const GRAVITATIONAL_CONSTANT=6.674e-11;
export const gravitationalForce=(m1,m2,r)=>GRAVITATIONAL_CONSTANT*m1*m2/(r*r);
export const escapeVelocity=(massKg,radiusM)=>Math.sqrt(2*GRAVITATIONAL_CONSTANT*massKg/radiusM);
export const orbitalPeriod=(massKg,radiusM)=>2*Math.PI*Math.sqrt(radiusM**3/(GRAVITATIONAL_CONSTANT*massKg));
export const surfaceGravity=(massKg,radiusM)=>GRAVITATIONAL_CONSTANT*massKg/(radiusM*radiusM);
