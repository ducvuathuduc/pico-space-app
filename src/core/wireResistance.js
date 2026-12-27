// PicoSpace Gallery core utility — pure, unit-tested.
// Conductor resistance R = rho * L / A and AWG geometry.
export const COPPER_RHO = 1.68e-8; // ohm-metres at 20C
export const resistanceOhms = (lengthM, areaM2, rho = COPPER_RHO) => rho * lengthM / areaM2;
export const awgDiameterMm = (awg) => 0.127 * 92 ** ((36 - awg) / 39);
export const awgAreaMm2 = (awg) => Math.PI / 4 * awgDiameterMm(awg) ** 2;
export const loopVoltageDropV = (currentA, oneWayResistanceOhms) => 2 * currentA * oneWayResistanceOhms;
