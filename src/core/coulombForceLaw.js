// PicoSpace Gallery core utility — pure, unit-tested.
// F = k q1 q2 / r^2 (signed: positive = repulsive), U = k q1 q2 / r.
export const COULOMB_CONSTANT=8.987551787e9;
export const coulombForceN=(q1C,q2C,rM)=>COULOMB_CONSTANT*q1C*q2C/(rM*rM);
export const coulombPotentialEnergyJ=(q1C,q2C,rM)=>COULOMB_CONSTANT*q1C*q2C/rM;
