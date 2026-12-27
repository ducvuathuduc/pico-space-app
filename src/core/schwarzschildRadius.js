// PicoSpace Gallery core utility — pure, unit-tested.
const G = 6.6743e-11, C = 299792458;
// Event-horizon radius (metres) for a non-rotating black hole of mass kg.
export const schwarzschildRadiusM = (massKg) => (2 * G * massKg) / C ** 2;
export const photonSphereM = (massKg) => 1.5 * schwarzschildRadiusM(massKg);
export const iscoM = (massKg) => 3 * schwarzschildRadiusM(massKg);
export const EARTH_MASS_KG = 5.972e24;
export const SUN_MASS_KG = 1.9885e30;
