// PicoSpace Gallery core utility — pure, unit-tested.
// Rotational kinetic energy and moments of inertia.
export const discInertia = (massKg, radiusM) => 0.5 * massKg * radiusM ** 2;
export const ringInertia = (massKg, radiusM) => massKg * radiusM ** 2;
export const rotationalEnergyJ = (inertiaKgM2, angularSpeedRadS) =>
  0.5 * inertiaKgM2 * angularSpeedRadS ** 2;
export const rpmToRadS = (rpm) => rpm * 2 * Math.PI / 60;
export const radSToRpm = (radS) => radS * 60 / (2 * Math.PI);
