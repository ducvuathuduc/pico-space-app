// PicoSpace Gallery core utility — pure, unit-tested.
// Infinite square well levels: E_n = n^2 h^2 / (8 m L^2).
export const PLANCK=6.62607015e-34, EV_JOULES=1.602176634e-19;
export const energyJoules=(n,massKg,widthM)=>
  n*n*PLANCK*PLANCK/(8*massKg*widthM*widthM);
export const energyEv=(n,massKg,widthM)=>energyJoules(n,massKg,widthM)/EV_JOULES;
export const transitionEv=(nFrom,nTo,massKg,widthM)=>
  Math.abs(energyEv(nTo,massKg,widthM)-energyEv(nFrom,massKg,widthM));
