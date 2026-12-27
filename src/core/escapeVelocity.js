// PicoSpace Gallery core utility — pure, unit-tested.
// Newtonian gravitation at a body's surface (SI units).
export const G = 6.674e-11;
const pos = (x, n) => { if (!(x > 0)) throw new RangeError(`${n} must be > 0`); return x; };
export const surfaceGravity = (massKg, radiusM) => G * pos(massKg, 'massKg') / pos(radiusM, 'radiusM') ** 2;
export const escapeVelocityKmS = (massKg, radiusM) => Math.sqrt(2 * G * pos(massKg, 'massKg') / pos(radiusM, 'radiusM')) / 1000;
export const circularOrbitVelocityKmS = (massKg, radiusM) => Math.sqrt(G * pos(massKg, 'massKg') / pos(radiusM, 'radiusM')) / 1000;
