// PicoSpace Gallery core utility — pure, unit-tested.
// Moments of inertia for rod, disk, sphere and hoop.
export const rodInertia=(massKg,lengthM)=>massKg*lengthM*lengthM/12;
export const diskInertia=(massKg,radiusM)=>0.5*massKg*radiusM*radiusM;
export const sphereInertia=(massKg,radiusM)=>0.4*massKg*radiusM*radiusM;
export const hoopInertia=(massKg,radiusM)=>massKg*radiusM*radiusM;
export const rotationalEnergy=(inertia,omega)=>0.5*inertia*omega*omega;
