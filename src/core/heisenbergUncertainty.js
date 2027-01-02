// PicoSpace Gallery core utility — pure, unit-tested.
// Uncertainty principle: dx*dp >= hbar/2; minimum dx for given dp and vice versa.
export const HBAR=1.054571817e-34;
export const minPositionUncertainty=(dp)=>HBAR/(2*dp);
export const minMomentumUncertainty=(dx)=>HBAR/(2*dx);
