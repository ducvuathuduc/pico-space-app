// PicoSpace Gallery core utility — pure, unit-tested.
// Orbital mechanics: v = sqrt(mu*(2/r - 1/a)); circular speed sqrt(mu/r).
export const visVivaSpeed=(mu,r,a)=>Math.sqrt(mu*(2/r-1/a));
export const circularOrbitSpeed=(mu,r)=>Math.sqrt(mu/r);
export const orbitalEnergyPerMass=(mu,a)=>-mu/(2*a);
